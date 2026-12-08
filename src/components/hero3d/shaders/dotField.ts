import { RIPPLE_CHUNK } from "./ripple";

export const dotFieldVert = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

/**
 * The ordered dot matrix, evaluated per pixel rather than drawn as geometry.
 *
 * Rather than displace dots and ask where they landed, the fragment asks
 * which dot could have landed on it: undo the field offset at this pixel,
 * find the lattice cell there, then measure the distance back to that cell's
 * displaced centre. One inverse step is enough because the displacement is
 * small next to the search radius, and it keeps the whole grid to a few
 * cell tests per pixel however many ripples are running.
 */
export const dotFieldFrag = /* glsl */ `
precision highp float;

uniform vec2  uRes;     // viewport px
uniform float uPitch;   // grid pitch px
uniform float uTime;
uniform float uDotR;
uniform vec3  uDotCol;

varying vec2 vUv;

${RIPPLE_CHUNK}

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  // Page pixel, origin top-left, y down.
  vec2 p = vec2(vUv.x * uRes.x, (1.0 - vUv.y) * uRes.y);

  // Step back along the local displacement to find which cells to test.
  vec2 guess = p - fieldOffset(p);
  vec2 cell = floor(guess / uPitch);

  float best = 1e9;
  float bright = 0.0;

  // The displacement can carry a dot about a cell, so test the 3x3 around
  // the guess; anything further is below the dot radius anyway.
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = cell + vec2(float(i), float(j));
      vec2 home = (c + 0.5) * uPitch;
      vec2 at = home + fieldOffset(home);
      float d = distance(p, at);
      if (d < best) {
        best = d;
        bright = hash21(c);
      }
    }
  }

  // A sparse scatter of brighter dots, breathing slowly.
  float isBright = step(0.988, bright);
  float tw = 0.5 + 0.5 * sin(uTime * 1.4 + bright * 180.0);
  float r = uDotR + isBright * (0.35 + tw * 0.3);

  float a = (1.0 - smoothstep(r - 0.6, r + 0.35, best));
  if (a <= 0.002) discard;

  vec3 col = mix(uDotCol, vec3(1.0), isBright * (0.35 + tw * 0.5));
  float alpha = a * mix(0.30, 0.22 + tw * 0.62, isBright);

  gl_FragColor = vec4(col, alpha);
}
`;
