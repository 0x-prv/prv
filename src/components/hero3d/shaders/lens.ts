export const lensVert = /* glsl */ `
varying vec3 vWorld;
varying vec3 vNrm;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNrm = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const lensFrag = /* glsl */ `
uniform sampler2D uTex;
uniform vec3  uCam;
uniform vec3  uAccent;
uniform float uHalf;
uniform float uOnPortrait;
uniform float uTime;

varying vec3 vWorld;
varying vec3 vNrm;

void main() {
  vec3 N = normalize(vNrm);
  vec3 V = normalize(vWorld - uCam);
  float fres = pow(1.0 - clamp(dot(-V, N), 0.0, 1.0), 3.0);

  // The portrait plane sits just behind the sphere, so true refraction would
  // magnify it into abstraction. Sample roughly 1:1 instead and displace along
  // the surface normal: reads as a lens bulge while staying recognisable.
  vec2 baseUv = (vWorld.xy / uHalf) * 0.5 + 0.5;
  baseUv.y = 1.0 - baseUv.y;

  float bulge = 0.05 + fres * 0.09;
  vec2 dir = N.xy;

  // Per-channel displacement; the split widens at the rim for rainbow edges.
  vec2 uvR = baseUv - dir * bulge * 0.90;
  vec2 uvG = baseUv - dir * bulge;
  vec2 uvB = baseUv - dir * bulge * 1.10;

  float inside =
    step(0.0, uvG.x) * step(uvG.x, 1.0) *
    step(0.0, uvG.y) * step(uvG.y, 1.0);

  vec3 img = vec3(
    texture2D(uTex, clamp(uvR, 0.0, 1.0)).r,
    texture2D(uTex, clamp(uvG, 0.0, 1.0)).g,
    texture2D(uTex, clamp(uvB, 0.0, 1.0)).b
  );
  // Same shadow lift as the points, so the lens reveals a readable face.
  img = pow(max(img, 0.0), vec3(0.5)) * 1.04;

  // A few thin contour lines, suppressed in the darkest areas so they do not
  // scribble over the background.
  float lum = dot(img, vec3(0.299, 0.587, 0.114));
  float bands = fract(lum * 5.0 - uTime * 0.03);
  float line = smoothstep(0.972, 0.998, bands) * smoothstep(0.07, 0.26, lum);
  vec3 contour = mix(uAccent, vec3(1.0, 0.25, 0.12), 0.45) * line * 0.5;

  // Glossy black when the lens is off the portrait.
  vec3 gloss = vec3(0.02);
  float spec = pow(max(dot(reflect(V, N), normalize(vec3(0.4, 0.8, 0.6))), 0.0), 48.0);
  gloss += vec3(spec * 0.8);

  float onImg = inside * uOnPortrait;
  vec3 col = mix(gloss, img + contour, onImg);

  // Thin accent rim in both states.
  col += uAccent * pow(fres, 2.5) * mix(0.95, 0.45, onImg);

  gl_FragColor = vec4(col, mix(0.90, 0.97, onImg));
}
`;
