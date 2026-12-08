import { RIPPLE_CHUNK } from "./ripple";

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

${RIPPLE_CHUNK}

/** World (centre-origin, y up) to viewport px (top-left origin, y down). */
vec2 toViewport(vec2 p) {
  return vec2(p.x + uRes.x * 0.5, uRes.y * 0.5 - p.y);
}

/** Viewport px to asset uv. w is 0 outside the portrait. */
vec3 assetUv(vec2 vp) {
  vec2 f = (vp - uHeroRect.xy) / max(uHeroRect.zw, vec2(1.0));
  // Feathered rather than clipped: where the lens straddles the edge of the
  // portrait the two halves have to blend, not meet at a hard line.
  vec2 fade = vec2(10.0) / max(uHeroRect.zw, vec2(1.0));
  float inside =
    smoothstep(0.0, fade.x, f.x) * smoothstep(1.0, 1.0 - fade.x, f.x) *
    smoothstep(0.0, fade.y, f.y) * smoothstep(1.0, 1.0 - fade.y, f.y) *
    uHeroLive;
  vec2 uv = uCrop.xy + clamp(f, 0.0, 1.0) * uCrop.zw;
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
  // A wave passing under the lens disturbs what it is looking at.
  vec2 wob = fieldOffset(toViewport(warped)) * 0.6;
  warped += vec2(wob.x, -wob.y);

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

  // Globe wireframe. Latitude and longitude are read off the surface normal,
  // so every line is a true great/small circle on the sphere and bows with
  // it, instead of being a straight rule drawn across a disc.
  float lat = N.y;
  float lon = atan(N.x, max(N.z, 1e-4));
  float lines = 0.0;

  // Two latitude ellipses, up near the top and down near the bottom.
  lines += (1.0 - smoothstep(0.0, 0.013, abs(lat - 0.42))) * 0.85;
  lines += (1.0 - smoothstep(0.0, 0.013, abs(lat + 0.44))) * 0.85;

  // A dashed meridian straight down the middle of the facing hemisphere.
  float meridian = 1.0 - smoothstep(0.0, 0.022, abs(lon));
  float dash = step(0.42, fract(lat * 7.5));
  lines += meridian * dash * step(0.0, N.z) * 0.9;

  // One sweeping S-curve: a latitude band whose height rides on longitude.
  float sCurve = 1.0 - smoothstep(0.0, 0.016, abs(lat - 0.30 * sin(lon * 1.5)));
  lines += sCurve * 0.6;

  lines *= 1.0 - smoothstep(0.82, 1.0, r);
  col += uLineCol * lines * uLineStrength;

  // Thin rainbow at the very rim, and nowhere else.
  float ring = smoothstep(0.93, 0.988, r) * (1.0 - smoothstep(0.988, 1.0, r));
  vec3 spectral = 0.5 + 0.5 * cos(vec3(0.0, 2.09, 4.19) + r * 26.0);
  col += spectral * ring * 0.10;

  // A red rim is what reads as "lens" against the page when the sphere is
  // off the portrait and otherwise almost invisible on black.
  float redRim = smoothstep(0.962, 0.993, r) * (1.0 - smoothstep(0.993, 1.0, r));
  col += uLineCol * redRim * mix(0.5, 0.22, onImg);

  // One broad, soft highlight in the upper left. Positioned in disc space
  // rather than as a specular lobe, because a lobe on a 125px sphere lands
  // as a hard little dot and the reference has a wide gradient bloom.
  vec2 hl = (rel / max(uR, 1e-4)) - vec2(-0.34, 0.36);
  float bloom = exp(-dot(hl, hl) / (2.0 * 0.26 * 0.26));
  bloom *= 1.0 - smoothstep(0.84, 1.0, r);
  col += vec3(1.0, 0.995, 0.98) * bloom * mix(0.40, 0.13, onImg);

  col += vec3(1.0) * pow(fres, 3.0) * mix(0.28, 0.1, onImg);

  // Glass, not a black ball: off the portrait the body is mostly clear so
  // text and cards underneath stay readable, and only what the lens itself
  // adds — bloom, lines, rim, fresnel — is opaque. Against the page's black
  // background that still reads as a dark sphere, because there is nothing
  // behind it to show through.
  float added = clamp(max(max(col.r, col.g), col.b), 0.0, 1.0);
  float glassA = 0.20 + added * 0.92;
  float edge = 1.0 - smoothstep(0.985, 1.0, r);
  gl_FragColor = vec4(col, mix(clamp(glassA, 0.0, 1.0), 1.0, onImg) * edge);
}
`;
