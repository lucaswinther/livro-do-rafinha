// Movimento dos personagens: junta a passada (passo.js) com gestos, molas e expressão.
import * as THREE from 'three/webgpu';
import { walker, stride, sway, spring, solveLeg, approach, smooth, clamp, mix, wrap, TAU } from './passo.js';

const PI = Math.PI, MOODS = ['festa', 'tonto', 'carrega', 'tchau', 'cansado', 'triste'];
const dot = () => ({ x: 0, v: 0 });
const bump = (t, a, b, c, d) => smooth((t - a) / (b - a)) * (1 - smooth((t - c) / (d - c)));

/** Junta macia nos membros: cada malha do membro guarda o ângulo que a placa de vídeo usa para dobrar. */
export function hinge(limb, [y1, z1, s1], [y2, z2, s2], loose = 1, shoe = 99) {
  const A = new THREE.Vector4(y1, z1, s1, 0), B = new THREE.Vector4(y2, z2, s2, 0), C = A.clone(), D = new THREE.Vector4(y2, z2, -1, 0);
  // A primeira malha pode ser a roupa, que acompanha só um pouco a dobra; as últimas, o calçado, que gira inteiro.
  limb.children.forEach((k, i) => k.traverse((m) => { if (m.isMesh) { m.userData.jointA = loose !== 1 && !i ? C : A; m.userData.jointB = i >= shoe ? D : B; } }));
  limb.userData.bend = (a, b) => { A.w = a; B.w = D.w = b; C.w = a * loose; };
}

export function rig(a, s) {
  a.walk = walker(s, a.legs.map((l) => l.position.toArray()));
  a.root = a.legs.map((l) => l.position.clone());
  a.tailAt = a.tail?.position.clone();
  a.legs.forEach((l) => { l.rotation.order = 'ZXY'; });
  a.arms?.forEach((m) => { m.rotation.order = 'XZY'; });
  Object.assign(a, {
    t: Math.random() * 9, since: 0, mood: '', w: Object.fromEntries(MOODS.map((m) => [m, 0])), sit: 0, hips: 0, bow: 0, lift: 0, last: 0,
    pitch: dot(), bank: dot(), squash: dot(), tilt: dot(), drag: dot(), flop: dot(), tw: dot(), tp: dot(), hx: dot(), hy: dot(), seat: dot(), rise: 0, cues: [],
    out: { arm: [0, 0], elbow: [0, 0] }, leg: {},
  });
  return a;
}

/** Gesto curto por cima do que o corpo já está fazendo: pega, susto, late, passa. */
const CUES = { pega: 0.62, susto: 0.5, late: 0.55 };
export const cue = (a, name) => { if (!a.cues.some((c) => c.name === name)) a.cues.push({ name, t: 0, len: CUES[name] }); };

/** Pulo com preparação, tempo no ar e amortecida. Devolve altura, agachada e se está no ar. */
const hop = { up: 0, dip: 0, air: 0, u: 0 };
function jump(c, ready, fly, land, height) {
  hop.up = hop.dip = hop.air = hop.u = 0;
  if (c < ready) hop.dip = Math.sin(smooth(c / ready) * PI * 0.5) * (1 - smooth((c - ready * 0.72) / (ready * 0.28)) * 0.7);
  else if (c < ready + fly) { const u = (c - ready) / fly; hop.u = u; hop.air = 1; hop.up = 4 * u * (1 - u) * height; }
  else { const u = (c - ready - fly) / land; if (u < 1) hop.dip = Math.sin(PI * Math.min(1, u * 0.75 + 0.25)) * (1 - u * 0.3); }
  return hop;
}

export function animate(a, dt, speed, mood = '') {
  const w = a.walk, s = w.s, g = a.g, four = !!a.four, o = a.out;
  a.t += dt; const t = a.t;
  if (mood !== a.mood) { a.mood = mood; a.since = 0; } else a.since += dt;
  for (const m of MOODS) a.w[m] = approach(a.w[m], m === mood ? 1 : 0, m === 'festa' ? 16 : 11, dt);
  const W = a.w, high = g.position.y > 0.05, scale = g.scale.x;

  // ---- comemoração: pulos de verdade, com giro de vez em quando
  let lift = 0, dip = 0, turn = 0, tuck = 0, tip = 0, bow = 0, fly = false;
  if (mood === 'festa') {
    const long = four ? 0.92 : 1.02, n = Math.floor(a.since / long), c = a.since - n * long, spin = n % 3 === 1;
    if (four && n % 4 > 1) bow = 1;
    else {
      const j = four ? jump(c, 0.2, 0.44, 0.2, 0.5) : jump(c, 0.26, 0.5, 0.22, spin ? 0.72 : 0.56);
      lift = j.up; dip = j.dip; fly = !!j.air; tuck = j.air * Math.sin(PI * j.u);
      if (spin && j.air) turn = smooth(j.u) * TAU * (n % 2 ? 1 : -1);
      tip = four && j.air ? mix(-0.32, 0.26, j.u) : 0;
    }
  }
  // ---- gestos curtos
  let grab = 0, cheer = 0, fright = 0, bark = 0;
  for (const c of a.cues) {
    c.t += dt; const u = c.t / c.len;
    if (c.name === 'pega') { grab = bump(u, 0, 0.16, 0.34, 0.52); cheer = bump(u, 0.36, 0.56, 0.8, 1); }
    if (c.name === 'susto') { fright = bump(u, 0, 0.12, 0.6, 1); const j = jump(c.t, 0.05, 0.3, 0.14, 0.42); lift += j.up; dip += j.dip * 0.6; fly ||= !!j.air; }
    if (c.name === 'late') { bark = Math.max(bump(u, 0, 0.14, 0.2, 0.44), bump(u, 0.48, 0.62, 0.68, 0.95)); lift += bark * 0.05; }
  }
  a.cues = a.cues.filter((c) => c.t < c.len);

  // ---- passada e apoio
  w.free = fly || lift > 0.02;
  stride(w, dt, speed, g.position.x, g.position.z, g.rotation.y, scale, high);
  const go = w.go, idle = 1 - go, run = w.run, ph = w.phase * TAU;
  a.step = w.phase * TAU;

  // ---- o peso do corpo: freia, arranca e deita na curva, com um balancinho no final
  const push = dt > 0 ? clamp((speed - a.last) / dt / scale, -40, 40) : 0; a.last = speed;
  const wind = clamp(speed * w.spin, -24, 24);
  spring(a.pitch, clamp(push * (four ? 0.006 : 0.011), -0.34, 0.2), dt, 2.5, 0.42);
  spring(a.bank, clamp(-wind * (four ? 0.013 : 0.0165), -0.3, 0.3), dt, 2.6, 0.55);
  spring(a.squash, -dip * 0.13 + (fly ? 0.07 : 0), dt, 4.2, 0.45);
  const vy = dt > 0 ? clamp((w.hip + lift - a.rise) / dt, -5, 5) : 0; a.rise = w.hip + lift;
  const bounce = spring(a.flop, clamp(vy * 0.16, -0.7, 0.7), dt, 3.4, 0.35), brake = Math.max(0, -a.pitch.x);

  a.lift = lift; a.inner.position.y = lift;
  a.inner.rotation.y = turn;
  const fat = 1 + a.squash.x; a.inner.scale.set(1 / Math.sqrt(fat), fat, 1 / Math.sqrt(fat));

  const still = w.still, breath = Math.sin(t * 2.4), c = a.chest, look = spring(a.hy, clamp(w.spin * 0.075, -0.5, 0.5) * go + (a.gx ?? 0) * 0.34 * idle, dt, 2.1, 0.7);
  let hip = w.hip + breath * 0.006 * idle - brake * 0.12;

  if (four) {
    // ---- filhotes: passo, trote, galope, sentar e chamar para brincar
    const rest = !mood && !high && still > (s.sit ?? 1) && !bark, sit = spring(a.seat, rest ? 1 : 0, dt, 1.7, 0.72);
    a.bow = approach(a.bow, bow, 10, dt);
    const G = w.gallop, wag = Math.sin(t * (12 + 7 * W.festa + 5 * a.bow)), dizzy = W.tonto;
    const gallop = (-Math.cos(ph - 0.25 * TAU) * 0.095 - 0.045) * G, trot = Math.sin(ph * 2 + 0.4) * 0.028 * run * (1 - G) * go;
    c.position.y = s.pivot + hip - s.hip - sit * 0.085 - a.bow * 0.055 - dip * 0.075;
    c.position.z = s.mid + sit * -0.03 - a.bow * 0.05;
    c.position.x = Math.sin(t * 7) * 0.05 * dizzy;
    c.rotation.set(gallop + trot + tip + a.pitch.x * 0.7 - sit * 0.37 + a.bow * 0.34 - bark * 0.09, wag * (0.035 + 0.05 * a.bow) * idle + Math.sin(ph) * 0.05 * go * (1 - G), a.bank.x + Math.sin(ph) * 0.05 * go * (1 - G) + Math.sin(t * 7) * 0.12 * dizzy);
    const gather = Math.cos(ph - 0.88 * TAU) * G;
    a.body.scale.set(1 + gather * 0.03, 1 + breath * 0.012 + gather * 0.05, 1 - gather * 0.07);
    const nod = -c.rotation.x * 0.82, puzzled = bump(t % 7.3, 0, 0.35, 2.1, 2.6) * idle * (mood ? 0 : 1);
    a.head.rotation.set(nod + Math.sin(ph * 2) * 0.03 * go - bark * 0.3 + (a.gy ?? 0) * -0.12 * idle - W.festa * 0.12, look + Math.sin(t * 7 + 1) * 0.25 * dizzy, puzzled * 0.24 * (Math.floor(t / 7.3) % 2 ? 1 : -1) - a.bank.x * 0.6 + Math.sin(t * 7 + 1) * 0.25 * dizzy);
    a.tongue.rotation.x = Math.sin(t * 9) * 0.03 * (1 + run) + bounce * 0.25; a.tongue.scale.setScalar(1 + run * 0.18);
    const wide = spring(a.drag, run * 0.16 + G * 0.12, dt, 2.4, 0.5);
    a.ears.forEach((e, i) => { const side = i ? 1 : -1; e.rotation.set(-wide * 0.8 - bark * 0.15, 0, side * (0.05 + wide - bounce * 0.95 + a.bank.x * side * 0.5)); });
    a.tail.rotation.set(spring(a.tp, -0.55 * G - bounce * 0.5 + sit * 0.35 + a.bow * 0.3, dt, 3, 0.4), spring(a.tw, clamp(-w.spin * 0.1, -0.6, 0.6), dt, 2.4, 0.4) + wag * mix(0.5, 0.2, G), 0);
    c.updateMatrix();
    w.feet.forEach((f, i) => {
      const L = a.legs[i], front = i < 2, r = L.position.copy(a.root[i]);
      r.y -= s.pivot; r.z -= s.mid; r.applyMatrix4(c.matrix);
      // Ombro e quadril deslizam um pouco com a pata, como a escápula de um cachorro de verdade.
      const hold = sit * (front ? 0.02 : 0.1) + a.bow * (front ? 0.12 : -0.02) - (front ? 0 : 0.05 * G * go), z = f.zz + hold;
      r.z += clamp((z - f.rz) * 0.34, -0.075, 0.075) * go;
      const fold = tuck * (front ? 0.09 : 0.06), y = f.y + fold;
      leg(a, L, r, f.x + (sit * (front ? -0.02 : 0.045)) * Math.sign(f.rx), y, z + fold * (front ? 0.6 : -0.7), f.pitch + tuck * 0.7, f.yaw + sit * (front ? 0 : 0.35) * Math.sign(f.rx));
    });
    a.rest = 0.05 + run * 0.13 + bark * 0.3 + (W.festa + a.bow) * 0.06;
    face(a, dt, mood, run, fright);
    return;
  }

  // ---- quem anda em pé
  sway(w, o);
  const wave = Math.sin(t * 9.5), dz = W.tonto, tired = W.cansado + W.triste * 0.9, carry = W.carrega;
  // No tchau ele acena, põe a mão na cintura, dá um pulinho no lugar e acena de novo.
  const loop = a.since % 6.6, hello = W.tchau * bump(loop, -0.4, 0.05, 3.1, 3.5), bored = mood ? 0 : smooth((still - 4.5) / 0.5) * (still % 9 > 4.5 ? 1 : 0);
  a.hips = approach(a.hips, Math.max(W.tchau * bump(loop, 3.2, 3.6, 6.2, 6.6), bored * bump(still % 9, 4.5, 5, 8.5, 9)), 9, dt);
  const shift = Math.sin(t * 0.9) * idle * (1 - Math.max(...Object.values(W)) * 0.4), giddy = t * 6.2;
  hip -= dip * s.crouch + tired * s.crouch * 0.45 + Math.abs(shift) * 0.008 + a.hips * 0.012;
  const hx = o.side + shift * s.hip * 0.045 + Math.cos(giddy) * 0.05 * dz - a.bank.x * 0.12, hz = Math.sin(giddy) * 0.05 * dz + a.pitch.x * 0.05 + tired * 0.02 - dip * 0.05 + (s.ahead ?? 0) * run * go; // correndo, o corpo vai na frente dos pés
  const roll = o.hipRoll * 1.5 + shift * 0.045, hipYaw = o.hipYaw * 1.8;
  const bob = Math.sin(ph * 2 - 0.6) * 0.03 * run * go;
  c.rotation.set(o.lean * 1.3 + a.pitch.x + bob + dip * 0.26 + tired * 0.34 + grab * 0.26 - cheer * 0.1 - fright * 0.2 - W.festa * 0.05 + Math.sin(giddy) * 0.1 * dz, o.chestYaw * 2.1 + Math.sin(t * 0.7) * 0.05 * idle + grab * 0.1, -roll * 0.55 + a.bank.x + Math.cos(giddy) * 0.15 * dz + hello * 0.05 - shift * 0.03);
  // Só o peito inclina: a cintura dobra e o quadril fica em pé, encaixado em cima das pernas.
  const lean = c.rotation.x, seat = lean * 0.22 - run * go * (s.tuck ?? 0.08) - tired * 0.16, low = s.pivot - s.hip;
  c.position.set(hx - Math.sin(c.rotation.z) * low, s.pivot + hip - s.hip, s.mid + hz + (s.ahead ?? 0) * 0.35 * run * go);
  a.body.userData.bend(seat - lean, 0);
  const puff = tired * (0.5 + 0.5 * Math.sin(t * 8.5));
  a.body.scale.set(1 + puff * 0.035, 1 + breath * 0.012 * idle + puff * 0.02, 1 + puff * 0.05);

  a.head.rotation.set(-c.rotation.x * 0.72 - run * 0.03 + spring(a.hx, -bounce * 0.16, dt, 3.2, 0.5) + (a.gy ?? 0) * -0.1 * idle + tired * (0.12 + puff * 0.12) - fright * 0.12,
    -c.rotation.y * 0.8 + look + Math.sin(giddy - 1) * 0.12 * dz, spring(a.tilt, -a.bank.x * 0.55 + shift * 0.05 + hello * 0.1 - a.hips * 0.09, dt, 2.2, 0.5) + Math.cos(giddy - 1) * 0.26 * dz);

  // Braços: cada gesto diz onde quer o braço e quanto manda; o que sobra é da passada.
  for (let i = 0; i < 2; i++) {
    const side = i ? 1 : -1, right = !!i, m = a.arms[i];
    let x = o.arm[i] * mix(1.4, 1.7, w.chest) + (0.03 + breath * 0.02) * idle, z = (s.open ?? 0.09) + go * 0.03 + run * go * 0.1 + brake * 0.9, y = 0, e = o.elbow[i] * 1.08 + 0.16 * idle, h = 0;
    const to = (k, X, Z, Y, E, H = 0) => { if (k > 0.001) { x = mix(x, X, k); z = mix(z, Z, k); y = mix(y, Y, k); e = mix(e, E, k); h = mix(h, H, k); } };
    to(carry, -0.12 + o.arm[i] * 0.12, 2.5 + Math.sin(ph * 2) * 0.05 * go, PI / 2, 0.55);
    to(tired, -0.42, 0.16, -0.25, 0.3);
    to(dz, Math.sin(giddy + i * 2) * 0.5, 1.05 + Math.cos(giddy + i) * 0.3, 0, 0.7);
    to(a.hips, 0.42, 0.72, -PI / 2, 1.62);
    if (right) to(hello, -0.2, 1.74 + wave * 0.05, PI / 2, 0.92 + wave * 0.42, wave * 0.25); else to(hello, 0.42, 0.72, -PI / 2, 1.62);
    to(W.festa, fly ? -0.1 : mix(-0.2, 0.75, dip), fly ? 2.12 + Math.sin(t * 15 + i) * 0.14 : mix(1.75, 0.35, dip), fly ? PI / 2 : mix(PI / 2, 0, dip), fly ? 0.3 : 0.6);
    to(grab, -1.5, 0.05, 0.2, 0.25);
    if (right) to(cheer, -2.35, 0.25, 0, 0.35 + 0.9 * (1 - cheer)); else to(cheer, 0.3, 0.2, 0, 1.4);
    to(fright, -0.5, 1.9, PI / 2, 0.8);
    m.rotation.set(x, side * y, side * z); m.userData.a = -e; m.userData.bend(-e, h);
  }
  // Sentado: o quadril fica onde está, as coxas vêm para a frente e as mãos descansam nos joelhos.
  a.colo = approach(a.colo ?? 0, a.senta ? 1 : 0, 9, dt); a.sono = approach(a.sono ?? 0, mood === 'dorme' ? 1 : 0, 5, dt);
  if (a.colo > 0.001) { const calmo = a.colo * (mood || a.cues.length ? 0 : 1); a.arms.forEach((m, i) => { const e = i ? 1 : -1; m.rotation.x = mix(m.rotation.x, -0.46, calmo); m.rotation.z = mix(m.rotation.z, e * 0.20, calmo); m.userData.bend(mix(-m.userData.a, 0.30, calmo) * -1, 0); }); }
  if (a.sono > 0.001) { a.head.rotation.z += a.sono * 0.24; a.head.rotation.x += a.sono * (0.16 + Math.sin(t * 1.5) * 0.02); }
  if (a.tuft) { a.tuft.rotation.x = clamp(-bounce * 0.07 - run * 0.03, -0.09, 0.09); a.tuft.rotation.z = a.tilt.x * -0.15; }
  if (a.cap) a.cap.position.y = a.capY + Math.max(0, bounce) * 0.02;
  if (a.tail) a.tail.rotation.set(spring(a.tp, -0.5 * run - bounce * 0.55 - fright * 0.5, dt, 2.2, 0.35), spring(a.tw, clamp(-w.spin * 0.13, -0.8, 0.8) + o.hipYaw * 2.2, dt, 1.7, 0.35) + Math.sin(t * 3.1) * 0.16 * idle, 0);

  if (a.tail) { const k = seat - lean, y = a.tailAt.y - s.pivot, z = a.tailAt.z; a.tail.position.y = s.pivot + y * Math.cos(k) - z * Math.sin(k); a.tail.position.z = y * Math.sin(k) + z * Math.cos(k); a.tail.rotation.x += k * 0.6; }

  const cy = Math.cos(hipYaw), sy = Math.sin(hipYaw), tap = a.hips * Math.max(0, Math.sin(t * 8)) * 0.3;
  w.feet.forEach((f, i) => {
    const r = a.root[i], L = a.legs[i], side = Math.sign(r.x);
    L.position.set(hx + r.x * cy, hip + r.x * roll, hz - r.x * sy + clamp((f.zz - f.rz) * 0.3, -0.17 * s.hip, 0.17 * s.hip) * go);
    const fold = tuck * s.crouch * 1.1, toes = i && tap && f.planted ? -tap : 0;
    if (a.colo > 0.001) { const k = a.colo, e = side, ba = Math.sin(t * 2.2 + i * 2) * 0.05; L.position.set(mix(L.position.x, r.x, k), mix(L.position.y, r.y, k), mix(L.position.z, r.z, k)); L.rotation.set(-1.42 * k, e * 0.26 * k, 0); L.userData.bend((1.42 + ba) * k, -0.02); return; }
    leg(a, L, L.position, f.x + tuck * side * 0.03, f.y + fold + (toes ? s.foot * (Math.cos(toes) - 1) + s.heel * Math.sin(toes) : 0), f.zz - fold * (i ? 0.9 : 0.2), f.pitch + tuck * 0.5 + toes, f.yaw + side * (s.out ?? 0.1) * (1 - run));
  });
  face(a, dt, mood, run, fright);
}

/** Resolve uma perna do quadril até o tornozelo e passa os ângulos para a malha. */
function leg(a, L, r, x, y, z, pitch, yaw) {
  const s = a.walk.s, k = solveLeg(a.leg, x - r.x, y - r.y, z - r.z, s.a, s.b);
  L.rotation.set(-k.thigh, yaw, k.roll);
  L.userData.bend(k.knee, clamp(pitch + k.thigh - k.knee, -1.3, 1.3));
}

/** Expressão: piscadas, olhar passeando, sobrancelhas e boca. */
function face(a, dt, mood, run, fright) {
  const t = a.t;
  if (a.eyes) {
    const u = a.eyes.userData;
    a.wink = (a.wink ?? Math.random() * 3) - dt;
    if (a.wink < 0) { a.wink = 1.6 + Math.random() * 3.2; a.shut = 0.17; }
    a.shut = Math.max(0, (a.shut ?? 0) - dt);
    u.lid = fright > 0.2 ? 0 : a.shut ? Math.sin(a.shut / 0.17 * PI) : mood === 'dorme' ? 1 : mood === 'tonto' ? 0.42 : mood === 'cansado' ? 0.3 : 0;
    if (a.lash) a.lash.visible = u.lid < 0.5;
    a.peek = (a.peek ?? 0) - dt;
    if (a.peek < 0) { a.peek = 0.9 + Math.random() * 2; a.gx = (Math.random() - 0.5) * 1.3; a.gy = (Math.random() - 0.5) * 0.7; }
    const k = 1 - Math.exp(-dt * 14), lead = clamp(a.walk.spin * 0.2, -0.6, 0.6);
    u.look.x += ((mood === 'tonto' ? Math.sin(t * 7) : clamp(a.gx + lead, -0.9, 0.9)) - u.look.x) * k; u.look.y += ((mood === 'tonto' ? Math.cos(t * 7) : mood === 'triste' ? -0.75 : a.gy) - u.look.y) * k;
    const brow = mood === 'triste' ? 0.055 : mood === 'festa' ? 0.035 : mood === 'tonto' || mood === 'cansado' ? 0.02 : run * -0.008;
    a.brows.position.y += (brow + fright * 0.05 - a.brows.position.y) * k;
  }
  if (a.lids) for (const l of a.lids) l.rotation.x = 0.05 + a.eyes.userData.lid * (a.dobra ?? 1.34) - fright * 0.1;
  if (a.mouth) a.mouth(a.open = approach(a.open ?? 0, mood === 'festa' || mood === 'tchau' || mood === 'ri' || a.cues.some((c) => c.name === 'pega') ? 1 : fright > 0.2 ? 0.55 : 0, 15, dt));
  a.whip?.(dt);
  if (a.grin) { a.grin.visible = mood === 'festa' || mood === 'tchau' || a.cues.some((c) => c.name === 'pega'); a.smile.visible = !a.grin.visible; }
}

/** Onde a sola de um pé está no mundo; os testes usam para medir escorregão. */
export function solePoint(a, i, out = new THREE.Vector3()) {
  const s = a.walk.s, L = a.legs[i], [A, B] = [L.children.at(-1).userData.jointA, L.children.at(-1).userData.jointB];
  const turnAt = (p, y, z, r) => { const dy = p.y - y, dz = p.z - z, c = Math.cos(r), q = Math.sin(r); p.y = y + dy * c - dz * q; p.z = z + dy * q + dz * c; };
  out.set(0, -(s.a + s.b + s.foot), 0); turnAt(out, B.x, B.y, B.w); turnAt(out, A.x, A.y, A.w);
  L.updateWorldMatrix(true, false); return out.applyMatrix4(L.matrixWorld);
}
export { wrap };
