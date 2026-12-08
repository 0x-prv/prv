import { RIPPLE_CHUNK } from "./ripple";

/**
 * The portrait as a halftone on the page's dot lattice: one dot per cell,
 * size driven by brightness, sharp white on black. Ripples displace the dots
 * in page pixels, the same field the background uses, so a wave crossing the
 * boundary between them stays one continuous wave.
 */
export const portraitVert = /* glsl */ `
uniform float uIntro;
uniform float uTime;
uniform vec2  uPointer;
uniform float uSize;
uniform float uDpr;
uniform vec4  uHeroRect;   // portrait visible rect in viewport px
uniform vec2  uHalfVis;    // visible plane half-extents, world units

attribute vec3  aTarget;
attribute float aLum;
attribute float aSeed;

varying float vLum;

${RIPPLE_CHUNK}

void main() {
  // Staggered ease-out so the cloud converges in a wave, not a single snap.
  float e = 1.0 - pow(1.0 - uIntro, 3.0);
  float t = clamp((e - aSeed * 0.25) / 0.75, 0.0, 1.0);
  t = 1.0 - pow(1.0 - t, 3.0);

  vec3 pos = mix(position, aTarget, t);

  // Only the depth-dependent residual lives here; the bulk of the parallax
  // is on the group, which the lens shares, so the two stay aligned.
  float depth = aTarget.z + 0.15;
  pos.xy += uPointer * depth * 0.03;

  // Into page pixels, displace with the shared field, and back. Going
  // through viewport space is what keeps this wave identical to the one
  // crossing the background behind it.
  if (uHeroRect.z > 1.0) {
    vec2 f = vec2(
      pos.x / uHalfVis.x * 0.5 + 0.5,
      0.5 - pos.y / uHalfVis.y * 0.5
    );
    vec2 px = uHeroRect.xy + f * uHeroRect.zw;
    vec2 moved = px + fieldOffset(px) * t;
    vec2 back = (moved - uHeroRect.xy) / uHeroRect.zw;
    pos.x = (back.x - 0.5) * 2.0 * uHalfVis.x;
    pos.y = (0.5 - back.y) * 2.0 * uHalfVis.y;
  }

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  vLum = aLum;

  // Halftone: dot area tracks tone, so the radius goes as a root of it.
  // Full-size cells just touch their neighbours, which is what lets the
  // highlights read as solid white without the grid closing up everywhere.
  float persp = 3.2 / max(0.001, -mv.z);
  float scale = pow(aLum, 0.55) * 1.06;
  gl_PointSize = max(1.0, uSize * uDpr * persp * scale * (0.35 + t * 0.65));
}
`;

export const portraitFrag = /* glsl */ `
varying float vLum;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c) * 2.0;

  // Hard-edged dot with a single pixel of feathering: a halftone cell is a
  // solid shape, and any more falloff than this turns it back into a blur.
  float a = 1.0 - smoothstep(0.86, 1.0, d);
  if (a <= 0.01) discard;

  // Near-white throughout. Tone is the dot's size, not its brightness, so
  // shading the dots as well would double-count it and flatten the face.
  vec3 col = mix(vec3(0.74), vec3(0.97), pow(vLum, 0.6));

  gl_FragColor = vec4(col, a);
}
`;
