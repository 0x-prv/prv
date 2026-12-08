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
  vLensMix = 1.0 - smoothstep(uDiscR * 0.5, uDiscR * 1.95, d);
  vLum = aLum;

  // Normalised so a point on the plane sits at ~1.0; perspective then only
  // nudges size. Grain size barely tracks luminance now that density carries
  // the tone, so the stipple stays one even material of fine sand.
  float persp = 3.2 / max(0.001, -mv.z);
  gl_PointSize = uSize * (0.80 + aLum * 0.45) * uDpr * persp * (0.6 + t * 0.4);
}
`;

export const portraitFrag = /* glsl */ `
uniform vec3 uTint;

varying float vLum;
varying float vLensMix;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  // Solid core with just enough falloff to antialias a ~2px sprite. A long
  // falloff would throw away most of each grain's coverage and leave the
  // whole portrait dim however dense the stipple gets.
  float alpha = smoothstep(0.5, 0.36, d);
  if (alpha < 0.01) discard;

  // Density already carries the tone, so every surviving grain is close to
  // #e8e8e8 (0.910). Shadow grains are only slightly duller, which keeps the
  // sand looking like one material rather than a grey-to-white gradient.
  float shade = pow(vLum, 0.5);
  vec3 base = mix(vec3(0.38), vec3(0.910, 0.910, 0.910), shade);
  vec3 col = mix(base, uTint, vLensMix * 0.40);

  gl_FragColor = vec4(col, alpha * (0.72 + shade * 0.28));
}
`;
