export const portraitVert = /* glsl */ `
uniform float uIntro;
uniform float uTime;
uniform vec2  uPointer;
uniform float uSize;
uniform float uDpr;
uniform vec3  uLens;
uniform float uLensR;

attribute vec3  aTarget;
attribute float aLum;
attribute float aSeed;

varying float vLum;
varying float vLensMix;

void main() {
  // Staggered ease-out so the cloud converges in a wave, not a single snap.
  float e = 1.0 - pow(1.0 - uIntro, 3.0);
  float t = clamp((e - aSeed * 0.25) / 0.75, 0.0, 1.0);
  t = 1.0 - pow(1.0 - t, 3.0);

  vec3 pos = mix(position, aTarget, t);
  pos.z += sin(uTime * 0.6 + aSeed * 6.2831) * 0.004;

  // Depth-weighted parallax: lit (forward) points travel further.
  float depth = aTarget.z + 0.17;
  pos.xy += uPointer * depth * 0.09;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  float d = distance(pos.xy, uLens.xy);
  vLensMix = 1.0 - smoothstep(uLensR * 0.25, uLensR * 1.15, d);
  vLum = aLum;

  // uDpr is the raw pixel ratio; the z term normalises to 1.0 at the plane so
  // perspective only subtly changes size. Result lands around 2-4 device px.
  float persp = 3.2 / max(0.001, -mv.z);
  gl_PointSize = uSize * (0.45 + aLum) * uDpr * persp * (0.55 + t * 0.45);
}
`;

export const portraitFrag = /* glsl */ `
uniform vec3 uTint;

varying float vLum;
varying float vLensMix;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float alpha = smoothstep(0.5, 0.12, d);
  if (alpha < 0.01) discard;

  vec3 base = mix(vec3(0.46), vec3(1.0), vLum);
  vec3 col = mix(base, uTint, vLensMix * 0.75);

  gl_FragColor = vec4(col, alpha * (0.40 + vLum * 0.60));
}
`;
