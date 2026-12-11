/**
 * One full-screen pass draws the whole hero: a dot-grid ground, the portrait
 * as a stochastic stipple, an ember dot haze that trails the lens, and the
 * lens itself, a glass sphere that shows the smooth photograph underneath.
 * A click sends water ripples through the dots, and the lens leaves a rose
 * stain on the portrait wherever it has just been.
 * Everything is worked out in CSS pixels so the dot pitch is identical on
 * every screen density.
 */

export const stippleVert = /* glsl */ `
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export const stippleFrag = /* glsl */ `
precision highp float;

uniform vec2  uRes;      // canvas size, css px
uniform float uDpr;
uniform sampler2D uTex;  // portrait with alpha
uniform vec4  uRect;     // portrait x, y (from bottom), w, h, css px
uniform vec2  uMouse;    // lens centre, css px from bottom-left
uniform vec2  uTail;     // lagging point the haze trails back to
uniform float uLensR;    // current lens radius, css px
uniform float uHaze;     // 0..1, how fast the lens is moving
uniform float uReveal;   // 0..1 intro
uniform float uTime;
uniform vec3  uTrail[TRAIL];  // recent lens positions: x, y, birth time
uniform vec3  uRip[RIPS];     // click ripples: x, y, start time

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

/** Portrait sample at a css-pixel position; colour plus feathered alpha. */
vec4 portrait(vec2 p) {
  vec2 q = (p - uRect.xy) / uRect.zw;
  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) return vec4(0.0);
  vec4 c = texture2D(uTex, q);
  // Dissolve the bottom edge so the bust has no hard crop.
  c.a *= smoothstep(0.0, 0.22, q.y);
  return c;
}

float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

/** A round dot in a cell, anti-aliased by the pixel size. */
float dotIn(vec2 p, float cell, float r) {
  vec2 f = (fract(p / cell) - 0.5) * cell;
  float px = 1.0 / uDpr;
  return 1.0 - smoothstep(r - px, r + px, length(f));
}

/** Distance from p to the segment a-b. */
float segDist(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
  return length(p - a - ab * t);
}

/** Water ripples: displacement in css px (xy) and crest brightness (z). */
vec3 ripples(vec2 p) {
  vec3 acc = vec3(0.0);
  for (int i = 0; i < RIPS; i++) {
    vec3 r = uRip[i];
    float age = uTime - r.z;
    if (r.z < 0.0 || age < 0.0 || age > 3.2) continue;
    vec2 d = p - r.xy;
    float dist = length(d);
    float front = age * 640.0;
    float x = dist - front;
    // A short train of waves behind the front, fading with age and distance.
    float env = exp(-x * x / 9000.0) * exp(-age * 0.95) * smoothstep(0.0, 24.0, dist);
    float w = sin(x * 0.075) * env;
    acc.xy += (d / max(dist, 1e-3)) * w * 9.0;
    acc.z += max(w, 0.0) * env;
  }
  return acc;
}

/** Rose stain left behind on the portrait along the lens' recent path. */
float stain(vec2 p, float R) {
  float s = 0.0;
  for (int i = 0; i < TRAIL; i++) {
    vec3 tr = uTrail[i];
    if (tr.z < 0.0) continue;
    float age = uTime - tr.z;
    float fade = 1.0 - smoothstep(0.15, 2.4, age);
    float d = length(p - tr.xy) / (R * 0.95);
    s = max(s, exp(-d * d * 1.6) * fade);
  }
  return s;
}

void main() {
  vec2 p0 = gl_FragCoord.xy / uDpr;
  vec3 rip = ripples(p0);
  // The whole field is read through the ripple, like dots under water.
  vec2 p = p0 + rip.xy;
  vec3 col = vec3(0.0);

  // Haze field: a ring hugging the lens plus a streak back along its path.
  float R = max(uLensR, 1.0);
  float dm = length(p - uMouse);
  float ring = exp(-pow((dm - R * 1.05) / (R * 0.55), 2.0));
  float streak = exp(-pow(segDist(p, uMouse, uTail) / (R * 0.75), 2.0));
  float haze = uHaze * clamp(ring + streak * 0.75, 0.0, 1.0) * step(R, dm + R * 0.02);
  haze *= step(2.0, uLensR);

  // Ground: a faint dot lattice with the odd brighter grain.
  float gCell = 7.0;
  vec2 gId = floor(p / gCell);
  float gh = hash(gId);
  float ground = dotIn(p, gCell, 0.62) * (0.075 + step(gh, 0.05) * 0.32);

  // Portrait stipple on a finer lattice; tone carried by dot density.
  float cell = 3.0;
  vec2 id = floor(p / cell);
  vec2 centre = (id + 0.5) * cell;
  // During the intro each dot is read from a scattered spot that settles home.
  float scat = 1.0 - uReveal;
  vec2 jit = (vec2(hash(id + 5.3), hash(id + 8.7)) - 0.5) * scat * scat * 260.0;
  vec4 s = portrait(centre + jit);
  // The photo is low-key, so stretch its levels before reading tone off it.
  float t = pow(clamp((luma(s.rgb) - 0.02) / 0.5, 0.0, 1.0), 0.62);
  // A floor inside the silhouette so the black shirt still reads as form.
  float density = mix(0.09, 1.0, t) * s.a;
  float h1 = hash(id);
  float h2 = hash(id + 17.0);
  float on = step(h1, density) * step(h2, uReveal * 1.15 - 0.15 + s.a * 0.15);
  // A faint shimmer: a few dots trade places from moment to moment.
  float tw = hash(id + floor(uTime * 6.0) * 0.37);
  on = mix(on, step(h1, density * 0.9 + 0.05), step(tw, 0.035) * s.a);
  float stip = on * dotIn(p, cell, mix(0.62, 1.2, t)) * mix(0.55, 1.0, t);

  // Ripple crests catch the light on the ground too, so the rings read on black.
  ground = max(ground, dotIn(p, gCell, 1.1) * clamp(rip.z, 0.0, 1.0) * 0.55);
  ground *= 1.0 - s.a;
  float lum = max(ground, stip);
  // Where the lens is passing or has just been, the stipple warms to rose.
  float warm = clamp(max(haze * 1.4, stain(p0, R) * 0.8 * s.a), 0.0, 0.85);
  vec3 ink = mix(vec3(0.93, 0.91, 0.88), vec3(1.0, 0.36, 0.45), warm);
  col = ink * lum * (1.0 + rip.z * 1.8);

  // Ember haze dots on their own lattice, sized by the field.
  float hCell = 5.0;
  vec2 hId = floor(p / hCell);
  float hh = hash(hId + 3.1);
  float hazeDot = dotIn(p, hCell, mix(0.45, 1.1, haze)) * step(hh, haze * 0.85);
  vec3 ember = mix(vec3(1.0, 0.42, 0.24), vec3(1.0, 0.24, 0.5), hash(hId + 9.0));
  col = max(col, ember * hazeDot * (0.45 + haze * 0.55));

  // Lift pure black to the page ink so the hero meets the next section.
  col = max(col, vec3(0.031, 0.031, 0.039));

  // Lens.
  if (uLensR > 1.0 && dm < R + 2.0) {
    vec2 rel = (p0 - uMouse) / R;
    float r = length(rel);
    float r2 = min(r * r, 1.0);
    vec3 N = vec3(rel, sqrt(1.0 - r2));

    // Magnified in the middle; toward the rim the glass folds the image back
    // on itself, so a mirrored band of the face wraps the edge.
    float mag = 1.3;
    float fold = 1.0 - 1.7 * pow(r, 10.0);
    vec2 off = (p0 - uMouse) / mag * fold;
    // Ripples inside the lens, a touch stronger than outside.
    vec2 sp = uMouse + off + rip.xy * 0.9;
    float caAmt = smoothstep(0.6, 1.0, r) * 7.0;
    vec2 dir = rel / max(r, 1e-3);
    vec4 g = portrait(sp);
    float rC = portrait(sp - dir * caAmt).r;
    float bC = portrait(sp + dir * caAmt).b;
    vec3 photo = vec3(rC, g.g, bC);
    // Mostly monochrome so it sits in the page, with a breath of skin tone.
    vec3 mono = vec3(luma(photo));
    photo = mix(mono, photo, 0.3);
    photo = clamp((photo - 0.03) * 1.32, 0.0, 1.0);
    photo = pow(photo, vec3(0.78));
    // Rainbow caustics where the image folds back at the rim.
    float band = smoothstep(0.86, 0.93, r) * (1.0 - smoothstep(0.95, 0.995, r));
    photo += (0.5 + 0.5 * cos(vec3(0.0, 2.09, 4.19) + r * 22.0 + atan(rel.y, rel.x) * 2.0)) * band * 0.22;

    // Glossy black glass where there is no portrait behind.
    vec3 L = normalize(vec3(-0.45, 0.62, 0.64));
    vec3 Rf = reflect(vec3(0.0, 0.0, -1.0), N);
    float spec = pow(max(dot(Rf, L), 0.0), 90.0);
    float broad = pow(max(dot(N, L), 0.0), 3.0);
    float fres = pow(1.0 - N.z, 2.5);
    vec3 gloss = vec3(0.012) + vec3(0.07, 0.07, 0.08) * broad + vec3(0.16, 0.15, 0.17) * fres;
    // A rose bounce on the lower rim, from the haze around it.
    gloss += vec3(0.55, 0.12, 0.2) * fres * smoothstep(0.1, -0.7, N.y) * (0.3 + uHaze);

    float onImg = smoothstep(0.25, 0.7, g.a);
    vec3 lc = mix(gloss, photo, onImg);

    // Orbit lines ruled on the sphere, turning slowly.
    float a = uTime * 0.25;
    vec3 Nr = vec3(N.x, N.y * cos(a * 0.4) - N.z * sin(a * 0.4) * 0.3, N.z);
    float lines = 0.0;
    lines += 1.0 - smoothstep(0.0, 0.008, abs(Nr.y - 0.42 - 0.03 * sin(a)));
    lines += (1.0 - smoothstep(0.0, 0.007, abs(Nr.y + 0.02))) * 0.9;
    lines += (1.0 - smoothstep(0.0, 0.009, abs(Nr.y + 0.5 + 0.03 * cos(a)))) * 0.8;
    float lon = N.x + 0.25 * sin(N.y * 3.0 + a);
    lines += (1.0 - smoothstep(0.0, 0.012, abs(lon - 0.55))) * 0.6 * step(fract(N.y * 9.0), 0.55);
    lines *= 1.0 - smoothstep(0.82, 0.98, r);
    lc += vec3(1.0, 0.36, 0.3) * lines * 0.55;

    // Thin spectral rim, catchlight and edge.
    float rim = smoothstep(0.9, 0.985, r) * (1.0 - smoothstep(0.985, 1.0, r));
    lc += (0.5 + 0.5 * cos(vec3(0.0, 2.09, 4.19) + r * 30.0 + N.x * 4.0)) * rim * 0.22;
    lc += vec3(1.0) * spec * mix(0.85, 0.35, onImg);
    lc += vec3(1.0) * broad * mix(0.05, 0.03, onImg);
    lc += vec3(1.0, 0.45, 0.45) * smoothstep(0.965, 1.0, r) * 0.35;

    float px = 1.0 / R;
    float mask = 1.0 - smoothstep(1.0 - px * 1.5, 1.0, r);
    col = mix(col, lc, mask);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;
