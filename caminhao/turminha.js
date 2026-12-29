// Quem vai no caminhão: o Rafinha no volante, a Paçoca e a Panqueca no banco de trás.
import * as THREE from 'three/webgpu';
import { rig, animate, cue } from './movimento.js';
import { buildRafinha, openRafinha } from './rafinha.js';
import { buildBicho, openElenco } from './turma.js';

export const abreTurminha = () => Promise.all([openRafinha(), openElenco(['caramelo', 'tigrada'])]);
const vai = (v, alvo, k, dt) => v + (alvo - v) * -Math.expm1(-k * dt), sombreia = (g) => g.traverse((o) => { if (o.isMesh && o.material.side !== THREE.BackSide) o.castShadow = true; });

export class Motorista {
  constructor() {
    const a = (this.a = buildRafinha()), y = 0.84; a.hold = new THREE.Group(); a.hold.position.y = -y; a.hold.add(a.body, a.head, ...a.arms); a.chest = new THREE.Group(); a.chest.position.y = y; a.chest.add(a.hold); a.inner = new THREE.Group(); a.inner.add(a.chest, ...a.legs, ...a.suit); a.g = new THREE.Group(); a.g.add(a.inner); a.g.scale.setScalar(0.95);
    rig(a, { hip: 0.66, a: 0.3, b: 0.175, foot: 0.185, heel: -0.15, toe: 0.17, split: 0.5, flick: 0.6, reach: [0.15, 0.33], jog: [2.2, 4.4], top: 3.1, clear: 0.05, kick: 2.1, trail: 6.5, bounce: 3, ahead: 0.08, narrow: 0.6, settle: 0.06, crouch: 0.2, roll: 0.8, pivot: 0.84, mid: 0, out: 0.12 });
    a.uniforme(['#ff9a3c', '#fff8e6', '#2f86c8', '#e23b3b']); a.senta = true; this.g = a.g; this.feliz = 0; this.olha = 0; this.vira = 0; this.t = 0; sombreia(a.g);
  }
  viva(d = 1.6) { this.feliz = Math.max(this.feliz, d); }
  anda(dt, v, volante) {
    const a = this.a; this.t += dt; this.feliz = Math.max(0, this.feliz - dt); this.f = vai(this.f ?? 0, this.feliz > 0 ? 1 : 0, 9, dt); this.vira = vai(this.vira, this.olha, 5, dt); a.senta = true; animate(a, dt, 0, this.feliz > 0 ? 'ri' : '');
    const f = this.f, b = Math.sin(this.t * 15), q = Math.sin(this.t * 11) * Math.min(1, v / 5) * 0.012; a.inner.position.y = q + f * Math.abs(Math.sin(this.t * 7.5)) * 0.10;
    a.arms.forEach((m, i) => { const e = i ? 1 : -1, w = volante * e * 0.25; m.rotation.set(-1.12 * (1 - f) - w * (1 - f) - 0.1 * f, e * (Math.PI / 2) * f, e * (-0.10 * (1 - f) + (2.2 + b * 0.16) * f)); m.userData.bend(-0.35 * (1 - f) - 0.3 * f, 0); });
    a.head.rotation.y += this.vira * 0.75; a.head.rotation.z += b * 0.05 * f;
  }
}
export class Cachorra {
  constructor(nome, alto = 1.62) {
    const a = (this.a = buildBicho('e-' + nome)), y = a.rig.cintura, volta = (...k) => { const p = new THREE.Group(), q = new THREE.Group(); p.position.y = -y; p.add(...k); q.position.y = y; q.add(p); return q; };
    this.g = new THREE.Group(); this.dentro = new THREE.Group(); this.dentro.add(volta(a.body, a.head, a.tail), ...a.legs, ...a.arms, ...a.suit); this.g.add(this.dentro); this.g.scale.setScalar(alto / a.topo); this.t = Math.random() * 6; this.pisca = 2; this.feliz = 0; this.F = 0; this.b = 0; this.fase = Math.random() * 3; sombreia(this.g);
  }
  viva(d = 1.6) { this.feliz = Math.max(this.feliz, d); }
  anda(dt, v) {
    const a = this.a, t = (this.t += dt); this.feliz = Math.max(0, this.feliz - dt); const F = (this.F = vai(this.F, this.feliz > 0 ? 1 : 0, 8, dt)), vento = Math.min(1, v / 6);
    this.dentro.position.y = Math.abs(Math.sin(t * 6.5 + this.fase)) * 0.30 * F + Math.sin(t * 12 + this.fase) * 0.012 * vento; const r = Math.sin(t * 2.4) * 0.01; this.dentro.scale.set(1 - r * 0.5, 1 + r, 1);
    a.head.rotation.set(Math.sin(t * 1.5 + this.fase) * 0.05 - F * 0.10 - vento * 0.06, Math.sin(t * 0.7 + this.fase) * 0.22 * (1 - F), Math.sin(t * 1.2 + this.fase) * 0.06 + Math.sin(t * 8) * 0.05 * F);
    for (const l of [...a.arms, ...a.legs]) { l.rotation.set(0, 0, 0); l.userData.bend(0, 0); } a.arms.forEach((l) => { l.rotation.x = -this.dentro.position.y * 0.9; }); a.legs.forEach((l) => { l.rotation.x = this.dentro.position.y * 0.9; });
    a.tail.rotation.set(-0.1, 0, Math.sin(t * (F > 0.3 ? 18 : 8 + vento * 5)) * (0.35 + F * 0.35)); a.whip(dt);
    this.pisca -= dt; if (this.pisca < 0) this.pisca = 1.8 + Math.random() * 3; const w = a.eyes.userData; w.lid = this.pisca < 0.16 ? Math.sin((this.pisca / 0.16) * Math.PI) : 0; w.look.set(Math.sin(t * 0.7) * 0.3, 0.05); for (const l of a.lids) l.rotation.x = 0.04 + w.lid * 1.42;
    a.ears.forEach((e, i) => { const b = e.userData.tip; b.rotation.z = 0; b.position.y = a.rig.olho[1] + 0.15 + F * 0.022; });
    this.b = vai(this.b, F > 0.4 ? 0.8 + Math.sin(t * 9) * 0.2 : vento > 0.4 || Math.sin(t * 0.5 + this.fase) > 0.1 ? 0.7 : 0, 12, dt); const b = Math.max(0.001, this.b); a.tongue.scale.set(0.55 + 0.45 * b, b, b < 0.05 ? 0.001 : 1); const k = b < 0.12 ? 1 : 0.001; a.ears.forEach((e) => { e.scale.setScalar(k); e.rotation.z = 0; });
  }
}
export { cue };
