/* Passada: onde cada pé pisa, quanto o joelho dobra e a que altura fica o quadril.

Trechos adaptados de dois projetos com licença MIT:
- Gait Motion (github.com/na-bey/gait-motion): as tabelas WALK, RUN e RISE, a curva `sample`, a altura do
  quadril pela perna de apoio, o joelho por dois círculos e o balanço de braços e tronco.
  Copyright (c) 2026 Gait Motion contributors
- Motion Lab (patch.gg/blendi/motion-lab): `approach`, `bendPath` e a ideia de prender o pé no chão enquanto
  ele apoia, com um passinho de acerto quando sobra longe do corpo.
  Copyright (c) 2026 blendi

MIT License
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and
to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of
the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO
THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF
CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
IN THE SOFTWARE. */

export const TAU = Math.PI * 2, RAD = Math.PI / 180;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, w) => a + (b - a) * w;
export const smooth = (t) => { const u = clamp(t); return u * u * (3 - 2 * u); };
export const approach = (v, goal, rate, dt) => v + (goal - v) * -Math.expm1(-rate * dt);
export const wrap = (a) => a - TAU * Math.floor(a / TAU + 0.5);
const frac = (v) => v - Math.floor(v);

// Fase, coxa para a frente, joelho dobrado, ponta do pé para baixo (graus). A última linha fecha o ciclo.
const WALK = [[0, 22, 5, -17], [0.10, 21, 16, 0], [0.18, 13, 14, 0], [0.33, -5, 5, 0], [0.47, -14, 9, 7], [0.50, -14, 14, 12], [0.59375, -2, 44, 54], [0.69, 13, 62, 49], [0.78, 24, 55, 24], [0.88, 25, 19, -10], [0.96, 23, 5, -19], [1, 22, 5, -17]];
const RUN = [[0, 24, 19, -6], [0.08, 22, 37, 0], [0.15, 19, 44, 2], [0.24, 6, 37, 14], [0.35, -11, 26, 49], [0.43, -9, 52, 70], [0.5, 0, 76, 85], [0.65, 27, 98, 76], [0.75, 40, 75, 32], [0.86, 34, 29, -5], [0.94, 26, 17, -10], [1, 24, 19, -6]];
/** Sobe e desce do quadril em meia passada de corrida, em cm para uma perna de 85 cm. */
const RISE = [[0, 81.8], [0.1, 81.5], [0.2, 80.3], [0.3, 79.8], [0.4, 81.6], [0.5, 83.5], [0.6, 85.1], [0.7, 85.8], [0.8, 86.35], [0.9, 84.45], [1, 81.8]];
const WALK_ON = 0.59375, RUN_ON = 0.35;

/** Curva cúbica por partes, com tangente plana onde o movimento muda de sentido. */
export function sample(rows, t, k) {
  t = frac(t);
  let i = 0;
  while (rows[i + 1][0] < t) i++;
  const a = rows[i], b = rows[i + 1], h = b[0] - a[0], s = (t - a[0]) / h, n = rows.length - 1;
  const slope = (j) => {
    j %= n;
    const p = j ? rows[j - 1] : rows[n - 1], q = rows[j], r = rows[j + 1];
    const u = (q[k] - p[k]) / (q[0] - p[0] + (j ? 0 : 1)), v = (r[k] - q[k]) / (r[0] - q[0]);
    return u * v > 0 ? 2 * u * v / (u + v) : 0;
  };
  return mix(a[k], b[k], s * s * (3 - 2 * s)) + h * s * (1 - s) * ((1 - s) * slope(i) - s * slope(i + 1));
}

/** Curva a passada reta num arco: assim o pé apoiado fica parado no chão também quando o corpo faz curva. */
function bendPath(p, c) {
  if (Math.abs(c) < 1e-4) return p;
  const r = 1 / c, turn = p.z * c, side = r - p.x;
  p.x = r - side * Math.cos(turn); p.z = side * Math.sin(turn); p.yaw += turn;
  return p;
}

/** Joelho por dois círculos (sempre para a frente). Recebe a distância do quadril ao tornozelo; devolve ângulos. */
export function solveLeg(out, dx, dy, dz, a, b) {
  out.roll = Math.atan2(dx, -dy);
  const down = Math.hypot(dx, dy) * (dy > 0 ? -1 : 1), d = clamp(Math.hypot(down, dz), Math.abs(a - b) + 0.012, a + b - 0.0015);
  out.knee = Math.PI - Math.acos(clamp((a * a + b * b - d * d) / (2 * a * b), -1, 1));
  out.thigh = Math.atan2(dz, down) + Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1));
  return out;
}

/** Quanto cada pata está adiantada no ciclo: passo, trote e galope. Ordem: frente esq., frente dir., trás esq., trás dir. */
const GAITS = [[0.75, 0.25, 0, 0.5], [0.5, 0, 0, 0.5], [0.58, 0.44, 0, 0.88]];

/** `s` descreve o corpo: comprimentos da perna, do pé e da passada. */
export function walker(s, roots) {
  return {
    s, phase: 0, go: 0, run: 0, chest: 0, gallop: 0, duty: 0.6, rate: 0, strikes: 0, hip: s.hip, still: 0, moving: false, free: false, x: NaN, z: 0, yaw: 0, vx: 0, vz: 0, spin: 0,
    feet: roots.map(([x, , z], i) => ({ rx: x * (s.wide ?? 1), rz: z, off: s.four ? GAITS[0][i] : i * 0.5, x: x * (s.wide ?? 1), z, yaw: 0, y: 0, pitch: 0, gap: 0, planted: false, ax: 0, az: 0, ayaw: 0, fx: x, fz: z, fyaw: 0, step: 0, ease: 1 })),
  };
}

const spot = { x: 0, z: 0, yaw: 0 };
/** Avança a passada. x, z, yaw e scale são do corpo no mundo; speed já é a velocidade no chão. */
export function stride(w, dt, speed, x, z, yaw, scale, airborne) {
  const s = w.s, v = speed / scale, sin = Math.sin(yaw), cos = Math.cos(yaw);
  const jumped = !(Math.hypot(x - w.x, z - w.z) < 1.2);
  if (jumped) { w.vx = w.vz = w.spin = 0; w.feet.forEach((f) => { f.planted = false; f.x = f.rx; f.z = f.rz; f.yaw = 0; f.gap = 0; f.ease = 1; }); }
  else if (dt > 0) {
    w.vx = approach(w.vx, (x - w.x) / dt, 22, dt); w.vz = approach(w.vz, (z - w.z) / dt, 22, dt);
    w.spin = approach(w.spin, wrap(yaw - w.yaw) / dt, 16, dt);
  }
  w.x = x; w.z = z; w.yaw = yaw;
  const world = (f) => { f.ax = x + (f.x * cos + f.z * sin) * scale; f.az = z + (f.z * cos - f.x * sin) * scale; f.ayaw = yaw + f.yaw; f.planted = true; };
  const local = (f) => { const a = (f.ax - x) / scale, b = (f.az - z) / scale; f.x = a * cos - b * sin; f.z = a * sin + b * cos; f.yaw = wrap(f.ayaw - yaw); };

  const on = v > (w.moving ? 0.35 : 0.6) && !airborne && !w.free;
  w.go = approach(w.go, on ? clamp(v / 1.1) : 0, 13, dt);
  // As pernas trocam de andar para correr depressa; o tronco entra e sai da corrida mais devagar.
  w.run = approach(w.run, on ? smooth((v - s.jog[0]) / (s.jog[1] - s.jog[0])) : 0, 14, dt);
  w.chest = approach(w.chest, on ? smooth((v - s.jog[0] * 0.8) / (s.jog[1] - s.jog[0])) : 0, 6.5, dt);
  if (s.four) {
    w.gallop = approach(w.gallop, on ? smooth((v - s.gallop[0]) / (s.gallop[1] - s.gallop[0])) : 0, 7, dt);
    w.feet.forEach((f, i) => { f.off = mix(mix(GAITS[0][i], GAITS[1][i], w.run), GAITS[2][i], w.gallop); });
  }
  const A = mix(mix(s.reach[0], s.reach[1], w.run), s.reach[2] ?? s.reach[1], w.gallop);
  if (on) {
    if (!w.moving) { w.phase = w.duty = 0.6; w.moving = true; }
    // Cadência e apoio saem da velocidade: a passada cobre exatamente o chão que o corpo anda.
    const rate = Math.min(mix(0.6, 0.32, w.run) * v / (2 * A), s.top);
    w.rate = rate; w.duty = clamp(2 * A * rate / v, 0.13, 0.64);
    w.phase += rate * dt; w.still = 0;
  } else { w.moving = false; w.still += dt; }

  const back = Math.hypot(w.vx, w.vz), ux = back > 0.4 ? (w.vx * cos - w.vz * sin) / back : 0, uz = back > 0.4 ? (w.vx * sin + w.vz * cos) / back : 1;
  const curve = back > 0.8 ? clamp(w.spin / back * scale, -1.5, 1.5) : 0, step = Math.max(0.001, (1 - w.duty) / Math.max(0.1, w.rate));
  let busy = w.feet.some((f) => f.ease < 1);
  for (const f of w.feet) {
    let pose = 0, lift = 0, toes = 0;
    if (on) {
      f.ease = 1;
      const p = frac(w.phase + f.off), stand = mix(WALK_ON, RUN_ON, w.run);
      if (p < w.duty) {
        if (!f.planted) { world(f); w.strikes++; } else local(f);
        // Se o corpo se afastar demais do pé (parede, curva fechada), ele cede em vez de esticar a perna.
        const far = Math.hypot(f.x - f.rx, f.z - f.rz), most = A * 1.3 + 0.03;
        if (far > most) { f.x = f.rx + (f.x - f.rx) * most / far; f.z = f.rz + (f.z - f.rz) * most / far; f.yaw = clamp(f.yaw, -0.7, 0.7); world(f); }
        pose = p / w.duty * stand;
      } else {
        if (f.planted) { f.planted = false; f.fx = f.x; f.fz = f.z; f.fyaw = f.yaw; }
        const u = (p - w.duty) / (1 - w.duty), u2 = u * u, u3 = u2 * u, pull = -Math.min(v * step, mix(1.3, s.trail ?? 1.3, w.run) * A);
        spot.x = f.rx * mix(1, s.narrow ?? 1, w.run); spot.z = A * uz; spot.yaw = 0; bendPath(spot, curve); spot.x += A * ux; spot.z += f.rz;
        const h0 = 2 * u3 - 3 * u2 + 1, h1 = u3 - 2 * u2 + u, h2 = 3 * u2 - 2 * u3, h3 = u3 - u2;
        f.x = mix(f.fx, spot.x, smooth(u)); f.z = h0 * f.fz + h1 * pull + h2 * spot.z + h3 * pull; f.yaw = mix(f.fyaw, spot.yaw, smooth(u));
        // No ar a perna abre além do apoio e a ponta do pé da frente sobe: é o que faz a corrida parecer corrida.
        f.z = f.rz + (f.z - f.rz) * (1 + (s.split ?? 0) * w.run * smooth(u / 0.22) * smooth((1 - u) / 0.2));
        pose = stand + u * (1 - stand);
        toes = -(s.flick ?? 0) * w.run * smooth((pose - 0.68) / 0.16) * smooth((1 - pose) / 0.05);
        lift = smooth((pose - stand) / 0.1) * smooth((1 - pose) / 0.075);
      }
      const get = (k) => mix(sample(WALK, pose, k), sample(RUN, pose, k), w.run);
      f.pitch = get(3) * RAD * (s.roll ?? 1) + toes;
      const thigh = get(1) * RAD, bend = get(2) * RAD, tall = s.a * Math.cos(thigh) + s.b * Math.cos(thigh - bend);
      f.gap = lift * Math.max(s.clear * mix(0.5, 1, w.run), (s.a + s.b) * 0.95 - tall) * mix(1, s.kick ?? 1, w.run);
      f.knee = bend;
    } else if (airborne || w.free) {
      f.planted = false; f.ease = 1; f.x = approach(f.x, f.rx, 10, dt); f.z = approach(f.z, f.rz, 10, dt); f.yaw = approach(f.yaw, 0, 10, dt);
      f.pitch = approach(f.pitch, airborne ? 0.35 : 0, 9, dt); f.gap = approach(f.gap, 0, 12, dt); f.knee = 0.1;
    } else {
      // Parado: o pé fica onde pisou; se sobrou longe do corpo, um de cada vez dá um passinho para o lugar.
      if (f.planted) local(f);
      const far = Math.hypot(f.x - f.rx, f.z - f.rz) + Math.abs(f.yaw) * 0.12;
      if (f.ease >= 1 && (!f.planted || (!busy && far > s.settle))) { f.fx = f.x; f.fz = f.z; f.fyaw = f.yaw; f.from = f.gap; f.ease = 0; f.planted = false; busy = true; }
      if (f.ease < 1) {
        f.ease = Math.min(1, f.ease + dt / 0.17);
        const e = smooth(f.ease);
        f.x = mix(f.fx, f.rx, e); f.z = mix(f.fz, f.rz, e); f.yaw = mix(f.fyaw, 0, e);
        f.gap = (f.from ?? 0) * (1 - e) + Math.sin(Math.PI * f.ease) * s.clear * 0.8;
        if (f.ease >= 1) world(f);
      } else f.gap = 0;
      f.pitch = approach(f.pitch, 0, 20, dt); f.knee = 0.08;
    }
    // O pé rola: apoia no calcanhar com a ponta para cima e na ponta com o calcanhar no ar.
    const c = Math.cos(f.pitch), q = Math.sin(f.pitch), pivot = f.pitch > 0 ? s.toe : s.heel;
    f.ank = s.foot * c + pivot * q; f.y = f.ank + f.gap; f.zz = f.z + pivot * (1 - c) + s.foot * q;
  }

  // Altura do quadril: andando, a perna de apoio manda; correndo, segue a curva com o tempo no ar.
  const L = s.a + s.b;
  let tall = s.hip;
  for (const f of w.feet) if (f.planted && !s.four) {
    const reach = Math.sqrt(s.a * s.a + s.b * s.b + 2 * s.a * s.b * Math.cos(Math.max(0.09, (f.knee ?? 0) * 0.8)));
    tall = Math.min(tall, f.ank + Math.sqrt(Math.max(0.0004, reach * reach - (f.zz - f.rz) ** 2)));
  }
  const touch = Math.sqrt((L * 0.985) ** 2 - (A * (s.four ? 0.6 : 0.5)) ** 2) + s.foot;
  if (s.four) {
    const a = w.phase * TAU, trot = -Math.cos(a * 2 - 0.9) * 0.02 * w.run * (1 - w.gallop), leap = Math.cos(a - 0.88 * TAU) * 0.05 * w.gallop;
    tall = mix(s.hip, touch, w.go) + trot + leap;
  } else if (w.run > 0.01) {
    const q = frac(w.phase * 2), d = Math.min(0.94, w.duty * 2), r = q < d ? q / d * 0.7 : 0.7 + (q - d) / (1 - d) * 0.3;
    tall = mix(tall, touch + (sample(RISE, r, 1) - 81.8) / 85 * s.hip * s.bounce, w.run);
  }
  w.hip = jumped ? tall : approach(w.hip, tall, 30, dt);
  return w;
}

/** Tronco e braços de quem anda em pé. Ângulos em radianos; `i` 0 é o lado -x. */
export function sway(w, out) {
  const a = w.phase * TAU, g = w.go;
  out.hipYaw = -mix(4.8, 6.3, w.run) * Math.cos(a + 0.2) * RAD * g; out.hipRoll = 3.2 * Math.sin(a + 0.45) * RAD * g;
  out.chestYaw = mix(4.3, 7.2, w.chest) * Math.cos(a - 0.25) * RAD * g; out.lean = mix(3, 7.5, w.chest) * RAD * g;
  out.side = mix(2.3, 1.25, w.run) * Math.sin(a + 0.35) / 85 * w.s.hip * g;
  for (let i = 0; i < 2; i++) {
    const p = (w.phase + i * 0.5) * TAU, back = Math.cos(p - 0.19);
    out.arm[i] = mix(5 + 16 * back, 13 + 31 * back, w.chest) * RAD * g;
    out.elbow[i] = mix(20 - 10 * Math.cos(p - 0.52), 82 - 16 * Math.cos(p - 0.61), w.chest) * RAD * g;
  }
  return out;
}

/** Mola com sobra: rabo, orelhas e corpo passam um pouco do ponto e voltam. */
export function spring(s, goal, dt, hertz, damp) {
  const k = (hertz * TAU) ** 2, c = 2 * damp * hertz * TAU, n = Math.max(1, Math.ceil(dt / 0.009)), h = dt / n;
  for (let i = 0; i < n; i++) { s.v += ((goal - s.x) * k - s.v * c) * h; s.x += s.v * h; }
  return s.x;
}
