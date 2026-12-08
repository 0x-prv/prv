export const portraitVert = /* glsl */ `
uniform float uIntro;
uniform float uTime;
uniform vec2  uPointer;
uniform float uSize;
uniform float uDpr;
uniform vec2  uLensCentre;
uniform float uDiscR;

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

  // Only the depth-dependent residual lives here; the bulk of the parallax is
  // on the group, which the lens shares, so the two stay aligned.
  float depth = aTarget.z + 0.15;
  pos.xy += uPointer * depth * 0.03;

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  float d = distance(pos.xy, uLensCentre);
  vLensMix = 1.0 - smoothstep(uDiscR * 0.55, uDiscR * 2.3, d);
  vLum = aLum;

  // Normalised so a point on the plane sits at ~1.0; perspective then only
  // nudges size. Lands around 1.5-2.6 device px: fine sand, not confetti.
  float persp = 3.2 / max(0.001, -mv.z);
  gl_PointSize = uSize * (0.72 + aLum * 0.55) * uDpr * persp * (0.6 + t * 0.4);
}
`;

export const portraitFrag = /* glsl */ `
uniform vec3 uTint;

varying float vLum;
varying float vLensMix;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float alpha = smoothstep(0.5, 0.1, d);
  if (alpha < 0.01) discard;

  // Near-white at the highlights, deep grey in shadow: contrast on the face.
  vec3 base = mix(vec3(0.21), vec3(0.91), pow(vLum, 0.85));
  vec3 col = mix(base, uTint, vLensMix * 0.45);

  gl_FragColor = vec4(col, alpha * (0.34 + vLum * 0.66));
}
`;
