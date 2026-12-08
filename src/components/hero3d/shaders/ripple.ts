/**
 * Shared GLSL for the ripple field. The background dot grid, the portrait
 * halftone and the lens all include this verbatim so a wave crossing the
 * page is the same wave in all three, computed from the same uniforms rather
 * than approximated separately.
 *
 * Everything is in viewport CSS pixels.
 */
export const RIPPLE_CHUNK = /* glsl */ `
#define MAX_RIPPLES 5

uniform vec3  uRipples[MAX_RIPPLES]; // xy = centre px, z = age s (<0 unused)
uniform vec2  uPointerPx;
uniform float uPointerAmp;

/** Radial displacement, px, from every live ripple at page point p. */
vec2 rippleOffset(vec2 p) {
  vec2 sum = vec2(0.0);
  for (int i = 0; i < MAX_RIPPLES; i++) {
    float age = uRipples[i].z;
    if (age < 0.0) continue;

    vec2 d = p - uRipples[i].xy;
    float r = length(d);
    if (r < 0.001) continue;

    // Distance behind the expanding front. The wave packet is a few
    // oscillations under a Gaussian, so it reads as 2-3 rings rather than
    // one hard edge, and the whole packet decays as it travels.
    float x = r - 650.0 * age;
    float env = exp(-age / 0.42) * exp(-(x * x) / (2.0 * 95.0 * 95.0));
    sum += (d / r) * (9.0 * sin(x * 0.085) * env);
  }
  return sum;
}

/** A soft outward push around the cursor, for the liquid feel on move. */
vec2 pointerPush(vec2 p) {
  vec2 d = p - uPointerPx;
  float r = length(d);
  if (r < 0.001 || uPointerAmp <= 0.0) return vec2(0.0);
  float f = exp(-(r * r) / (2.0 * 72.0 * 72.0));
  return (d / r) * 5.5 * f * uPointerAmp;
}

/** Total displacement applied to any dot at page point p. */
vec2 fieldOffset(vec2 p) {
  return rippleOffset(p) + pointerPush(p);
}
`;

/** Uniform block the chunk needs, ready to spread into a material. */
export function rippleUniforms() {
  return {
    uRipples: { value: new Float32Array(5 * 3).fill(-1) },
    uPointerPx: { value: [-9999, -9999] as [number, number] },
    uPointerAmp: { value: 0 },
  };
}
