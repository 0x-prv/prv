/**
 * The red dot haze that surrounds the lens and trails behind it.
 *
 * It is drawn as one full-viewport quad rather than as particles, because it
 * has to work over any part of the page — empty black, the headline, a card
 * below the fold — where there is no particle field to recolour. The dots
 * come from hashing a screen-space lattice, so they stay put as the lens
 * sweeps over them instead of swimming with it.
 */
export const hazeVert = /* glsl */ `
varying vec2 vScreen;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vScreen = world.xy;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const hazeFrag = /* glsl */ `
uniform vec2  uRes;
uniform vec2  uCentre;   // lens centre, world units (= px, centre origin)
uniform vec2  uTrail;    // lagged centre: the far end of the wake
uniform float uR;        // lens radius, px
uniform float uStrength; // 0..1 wake strength, from lens speed
uniform float uMotion;   // 0..1, fades out ~0.5s after the lens stops
uniform float uTime;
uniform vec3  uHalo;
uniform vec3  uWake;

varying vec2 vScreen;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

/** Distance from p to segment ab. */
float segDist(vec2 p, vec2 a, vec2 b, out float along) {
  vec2 ab = b - a;
  along = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-6), 0.0, 1.0);
  return distance(p, a + ab * along);
}

void main() {
  // Screen-space stipple lattice. Jittering each cell keeps it from reading
  // as a grid, the same reason the portrait sampler jitters its own.
  float cell = 7.0;
  vec2 id = floor(vScreen / cell);
  vec2 jitter = vec2(hash21(id), hash21(id + 19.7)) - 0.5;
  vec2 dotPos = (id + 0.5 + jitter * 0.85) * cell;
  float d = distance(vScreen, dotPos);

  float rnd = hash21(id + 7.3);
  // A slow twinkle keeps the haze alive while the cursor is still.
  float tw = 0.65 + 0.35 * sin(uTime * 1.7 + rnd * 6.2831);
  float radius = mix(0.7, 1.7, hash21(id + 3.1));
  float dot1 = (1.0 - smoothstep(radius * 0.5, radius, d)) * tw;

  // Halo: a soft ring hugging the lens, thinning fast with distance.
  float dc = distance(vScreen, uCentre);
  float halo =
    (1.0 - smoothstep(uR * 0.86, uR * 2.45, dc)) * smoothstep(uR * 0.80, uR * 1.0, dc);

  // Wake: along the path the lens has just swept, strongest at the lens end.
  float along;
  float ds = segDist(vScreen, uTrail, uCentre, along);
  float wake =
    (1.0 - smoothstep(uR * 0.55, uR * 1.9, ds)) * mix(0.10, 1.0, along) * uStrength;

  // Thin the dots out as the field fades, so the edge dissolves into grain
  // rather than ending at a visible boundary.
  // The whole haze, halo included, only exists while the lens is moving.
  float field = clamp(halo * 0.85 + wake, 0.0, 1.4) * uMotion;
  float keep = step(rnd, clamp(field * 1.15, 0.0, 1.0));

  float a = dot1 * keep * clamp(field, 0.0, 1.0) * 0.9;
  if (a < 0.004) discard;

  vec3 col = mix(uHalo, uWake, clamp(wake * 1.3, 0.0, 1.0));
  gl_FragColor = vec4(col, a);
}
`;
