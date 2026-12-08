/**
 * The lens, drawn in a fixed full-viewport orthographic scene so it can go
 * anywhere on the page. Orthographic is the whole trick: every camera ray is
 * parallel to -z, so the point of the page a fragment looks through is simply
 * its own screen position. No ray-plane intersection, and the see-through
 * view is 1:1 by construction.
 *
 * World units are CSS pixels with the origin at the viewport centre, y up.
 */
export const overlayLensVert = /* glsl */ `
varying vec2 vScreen;
varying vec3 vNrm;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vScreen = world.xy;
  vNrm = normalize(normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const overlayLensFrag = /* glsl */ `
uniform sampler2D uTex;
uniform vec2  uRes;        // viewport size, CSS px
uniform vec2  uCentre;     // lens centre, world (= screen) units
uniform float uR;          // lens radius, px
uniform vec4  uHeroRect;   // portrait visible rect, viewport px (x,y,w,h)
uniform float uHeroLive;   // 1 when the portrait is on screen
uniform vec4  uCrop;       // visible sub-rect of the asset (x,y,w,h), y down
uniform vec2  uTexel;
uniform float uSharp;
uniform float uBarrel;
uniform float uCa;
uniform vec3  uLineCol;
uniform float uLineStrength;

varying vec2 vScreen;
varying vec3 vNrm;

/** World (centre-origin, y up) to viewport px (top-left origin, y down). */
vec2 toViewport(vec2 p) {
  return vec2(p.x + uRes.x * 0.5, uRes.y * 0.5 - p.y);
}

/** Viewport px to asset uv. w is 0 outside the portrait. */
vec3 assetUv(vec2 vp) {
  vec2 f = (vp - uHeroRect.xy) / max(uHeroRect.zw, vec2(1.0));
  float inside =
    step(0.0, f.x) * step(f.x, 1.0) * step(0.0, f.y) * step(f.y, 1.0) * uHeroLive;
  vec2 uv = uCrop.xy + f * uCrop.zw;   // y still measured downward
  return vec3(uv.x, 1.0 - uv.y, inside);
}

void main() {
  vec3 N = normalize(vNrm);
  // Orthographic: the view direction is constant.
  vec3 V = vec3(0.0, 0.0, -1.0);
  float fres = pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 3.0);

  vec2 rel = vScreen - uCentre;
  float r = clamp(length(rel) / max(uR, 1e-4), 0.0, 1.0);

  // Gentle barrel: a touch of magnification toward the rim, no fisheye.
  vec2 warped = uCentre + rel * (1.0 - uBarrel * r * r);

  // Chromatic split confined to the rim, so the centre stays clean.
  float rim = smoothstep(0.76, 1.0, r);
  vec2 dir = rel / max(length(rel), 1e-4);
  vec2 ca = dir * uR * uCa * rim;

  vec3 c = assetUv(toViewport(warped));
  vec4 g = texture2D(uTex, c.xy);
  float rC = texture2D(uTex, assetUv(toViewport(warped - ca)).xy).r;
  float bC = texture2D(uTex, assetUv(toViewport(warped + ca)).xy).b;
  vec3 base = max(vec3(rC, g.g, bC), 0.0);

  // Small unsharp mask: the head is only ~420px tall in the source photo, so
  // at lens scale it arrives soft however it is filtered.
  vec3 blur = (
      texture2D(uTex, c.xy + vec2( uTexel.x, 0.0)).rgb +
      texture2D(uTex, c.xy + vec2(-uTexel.x, 0.0)).rgb +
      texture2D(uTex, c.xy + vec2(0.0,  uTexel.y)).rgb +
      texture2D(uTex, c.xy + vec2(0.0, -uTexel.y)).rgb
    ) * 0.25;
  base = max(base + (base - blur) * uSharp, 0.0);

  vec3 img = clamp(pow(base, vec3(0.82)) * 1.08, 0.0, 1.0);

  // Glossy black sphere, seen wherever the portrait is not.
  vec3 R = reflect(V, N);
  float wrap = pow(max(dot(R, normalize(vec3(-0.55, 0.25, 0.8))), 0.0), 14.0);
  vec3 gloss = vec3(0.016) + vec3(0.1, 0.1, 0.12) * wrap * 0.5;
  gloss += vec3(0.09, 0.09, 0.11) * fres;

  float onImg = smoothstep(0.3, 0.72, g.a) * c.z;
  vec3 col = mix(gloss, img, onImg);

  // Contour lines ruled at constant latitude on the sphere, so the middle one
  // reads as a straight rule and the others bow with the surface.
  float lat = N.y;
  float lines = 0.0;
  lines += (1.0 - smoothstep(0.0, 0.015, abs(lat - 0.33))) * 0.70;
  lines += (1.0 - smoothstep(0.0, 0.012, abs(lat - 0.01))) * 1.0;
  lines += (1.0 - smoothstep(0.0, 0.016, abs(lat + 0.35))) * 0.75;
  lines *= 1.0 - smoothstep(0.86, 1.0, r);
  col += uLineCol * lines * uLineStrength;

  // Thin rainbow at the very rim, and nowhere else.
  float ring = smoothstep(0.93, 0.988, r) * (1.0 - smoothstep(0.988, 1.0, r));
  vec3 spectral = 0.5 + 0.5 * cos(vec3(0.0, 2.09, 4.19) + r * 26.0);
  col += spectral * ring * 0.10;

  // A red rim is what reads as "lens" against the page when the sphere is
  // off the portrait and otherwise almost invisible on black.
  float redRim = smoothstep(0.962, 0.993, r) * (1.0 - smoothstep(0.993, 1.0, r));
  col += uLineCol * redRim * mix(0.5, 0.22, onImg);

  // Specular: a broad wash from the upper left plus a tight catchlight.
  vec3 Lk = normalize(vec3(-0.46, 0.64, 0.62));
  float wash = pow(max(dot(N, Lk), 0.0), 3.2);
  float glint = pow(max(dot(R, Lk), 0.0), 190.0);
  col += vec3(1.0, 0.99, 0.97) * wash * mix(0.16, 0.04, onImg);
  col += vec3(1.0) * glint * mix(0.70, 0.24, onImg);

  col += vec3(1.0) * pow(fres, 3.0) * mix(0.28, 0.1, onImg);

  // Feather the silhouette so the sphere does not alias against the page.
  float edge = 1.0 - smoothstep(0.985, 1.0, r);
  gl_FragColor = vec4(col, edge);
}
`;
