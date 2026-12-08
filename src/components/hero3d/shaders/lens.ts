export const lensVert = /* glsl */ `
uniform vec3  uLensPos;
uniform float uLensR;

varying vec3 vLocal;
varying vec3 vNrm;

void main() {
  // Rebuild the sphere point in the portrait group's own space. The mesh is a
  // child of that group, so this matches its transform exactly and the lens
  // inherits the head tilt and parallax for free.
  vLocal = uLensPos + position * uLensR;
  vNrm = normalize(normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const lensFrag = /* glsl */ `
uniform sampler2D uTex;
uniform vec3  uCamLocal;
uniform vec3  uLensPos;
uniform float uLensR;
uniform vec2  uHalf;
uniform vec4  uCrop;
uniform float uBarrel;
uniform float uCa;
uniform vec2  uTexel;
uniform float uSharp;
uniform vec3  uLineCol;
uniform float uLineStrength;

varying vec3 vLocal;
varying vec3 vNrm;

/** Plane xy in group space to asset uv (textures upload with flipY). */
vec2 planeToUv(vec2 p) {
  vec2 a = p / uHalf * 0.5 + 0.5;
  float u = uCrop.x + a.x * uCrop.z;
  float vTop = uCrop.y + (1.0 - a.y) * uCrop.w;
  return vec2(u, 1.0 - vTop);
}

/** Where a ray from the camera through p lands on the portrait plane z = 0. */
vec2 toPlane(vec3 p) {
  vec3 d = p - uCamLocal;
  return uCamLocal.xy + d.xy * (-uCamLocal.z / d.z);
}

void main() {
  vec3 N = normalize(vNrm);
  vec3 V = normalize(vLocal - uCamLocal);
  float fres = pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 3.0);

  // The exact point of the portrait this pixel looks through: 1:1, upright,
  // and aligned with the particles because both live in the same space.
  vec2 hit = toPlane(vLocal);

  // Lens footprint on the plane, for a normalised radius across the disc.
  vec2 centre = toPlane(uLensPos);
  float discR = uLensR * (uCamLocal.z / (uCamLocal.z - uLensPos.z));
  vec2 rel = hit - centre;
  float r = clamp(length(rel) / max(discR, 1e-4), 0.0, 1.0);

  // Gentle barrel: a touch of magnification toward the rim, no fisheye.
  vec2 warped = centre + rel * (1.0 - uBarrel * r * r);

  // Chromatic split confined to the rim, so the centre stays clean.
  float rim = smoothstep(0.76, 1.0, r);
  vec2 dir = rel / max(length(rel), 1e-4);
  vec2 ca = dir * discR * uCa * rim;

  vec2 uvC = planeToUv(warped);
  vec4 g = texture2D(uTex, uvC);
  float rC = texture2D(uTex, planeToUv(warped - ca)).r;
  float bC = texture2D(uTex, planeToUv(warped + ca)).b;
  vec3 base = max(vec3(rC, g.g, bC), 0.0);

  // The head is only ~420px tall in the source photograph, so at lens scale
  // it arrives soft however it is filtered. A small unsharp mask restores the
  // edge definition that makes it read as a real photograph under glass.
  vec3 blur = (
      texture2D(uTex, uvC + vec2( uTexel.x, 0.0)).rgb +
      texture2D(uTex, uvC + vec2(-uTexel.x, 0.0)).rgb +
      texture2D(uTex, uvC + vec2(0.0,  uTexel.y)).rgb +
      texture2D(uTex, uvC + vec2(0.0, -uTexel.y)).rgb
    ) * 0.25;
  base = max(base + (base - blur) * uSharp, 0.0);

  // Clean and bright: a light lift only, no fill, no contour scribble.
  vec3 img = clamp(pow(base, vec3(0.82)) * 1.08, 0.0, 1.0);

  // Glossy black marble, seen only where the portrait is not.
  vec3 R = reflect(V, N);
  float key = pow(max(dot(R, normalize(vec3(0.38, 0.72, 0.58))), 0.0), 72.0);
  float wrap = pow(max(dot(R, normalize(vec3(-0.55, 0.25, 0.8))), 0.0), 14.0);
  vec3 gloss = vec3(0.014) + vec3(key) * 0.95 + vec3(0.1, 0.1, 0.12) * wrap * 0.5;
  gloss += vec3(0.09, 0.09, 0.11) * fres;

  float onImg = smoothstep(0.3, 0.72, g.a);
  vec3 col = mix(gloss, img, onImg);

  // Contour lines ruled on the sphere itself. Holding them at constant
  // latitude on the normal, rather than at constant screen y, is what bows
  // them: near the equator one reads as a straight rule, off-centre ones
  // curve with the surface and sell the shape as a sphere.
  float lat = N.y;
  float lines = 0.0;
  lines += (1.0 - smoothstep(0.0, 0.015, abs(lat - 0.33))) * 0.70;
  lines += (1.0 - smoothstep(0.0, 0.012, abs(lat - 0.01))) * 1.0;
  lines += (1.0 - smoothstep(0.0, 0.016, abs(lat + 0.35))) * 0.75;
  // Fade them out at the silhouette, where constant latitude smears wide.
  lines *= 1.0 - smoothstep(0.86, 1.0, r);
  col += uLineCol * lines * uLineStrength;

  // A thin rainbow at the very rim, and nowhere else.
  float ring = smoothstep(0.93, 0.988, r) * (1.0 - smoothstep(0.988, 1.0, r));
  vec3 spectral = 0.5 + 0.5 * cos(vec3(0.0, 2.09, 4.19) + r * 26.0);
  col += spectral * ring * 0.10;

  // Specular. A broad wash from the upper left seats the sphere in the page
  // light, and a tight lobe on top of it is the glass catchlight. Both are
  // damped but not removed over the portrait, so the glint survives there.
  vec3 Lk = normalize(vec3(-0.46, 0.64, 0.62));
  float wash = pow(max(dot(N, Lk), 0.0), 3.2);
  float glint = pow(max(dot(R, Lk), 0.0), 190.0);
  col += vec3(1.0, 0.99, 0.97) * wash * mix(0.14, 0.035, onImg);
  col += vec3(1.0) * glint * mix(0.62, 0.22, onImg);

  // Edge definition, kept well below the image brightness.
  col += vec3(1.0) * pow(fres, 3.0) * mix(0.3, 0.1, onImg);

  gl_FragColor = vec4(col, 1.0);
}
`;
