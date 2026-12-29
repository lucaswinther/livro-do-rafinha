// Sofia, a irmãzinha: bebê sentadinha, modelada no Blender. Bate palminha, chora, dorme e balança os pezinhos.
import * as THREE from 'three/webgpu';
import { color } from 'three/tsl';
import { buildBicho } from './turma.js';
import { pinta, contorno, riscada } from './tinta.js';
import { spring, clamp, mix } from './passo.js';

const vai = (v, alvo, k, dt) => v + (alvo - v) * -Math.expm1(-k * dt), mola = () => ({ x: 0, v: 0 });
/** Florzinha de crochê, de um lado só do cabelo. */
function flor() {
  const g = new THREE.Group(), junto = (geo, c) => { const k = color(c), m = new THREE.Mesh(geo, pinta(new THREE.MeshBasicNodeMaterial(), k)); g.add(m, riscada(m, contorno(k, 0.75, 1.12))); return m; };
  for (let i = 0; i < 5; i++) { const t = i / 5 * Math.PI * 2 + 0.3; junto(new THREE.SphereGeometry(0.052, 14, 10).scale(1, 1, 0.5).translate(Math.cos(t) * 0.062, Math.sin(t) * 0.062, 0), '#fffaf0'); }
  junto(new THREE.SphereGeometry(0.040, 14, 10).scale(1, 1, 0.8).translate(0, 0, 0.026), '#ffc93c'); junto(new THREE.SphereGeometry(0.05, 12, 8).scale(1.1, 0.55, 0.35).rotateZ(-0.7).translate(0.112, -0.085, -0.012), '#7cb868'); return g;
}
export class Sofia {
  constructor() {
    const a = (this.a = buildBicho('sofia')); this.alto = 1.6; this.x = this.y = 0; this.s = 1.12; this.humor = ''; this.t = 0; this.pisca = 2; this.ri = 0;
    const grupo = (y, ...k) => { const p = new THREE.Group(), q = new THREE.Group(); p.position.y = -y; p.add(...k); q.position.y = y; q.add(p); return q; };
    this.peito = grupo(0.3, a.body, a.head, a.tail, ...a.arms); a.g = new THREE.Group(); a.g.add(this.peito, ...a.legs, ...a.suit); const f = flor(); f.position.set(0.215, 0.335, 0.20); f.rotation.set(-0.62, 0.55, -0.1); a.head.add(f);
    a.arms.forEach((m) => { m.rotation.order = 'XZY'; }); this.base = new THREE.Group(); this.base.add(a.g); this.m = { p: mola(), c: mola() }; this.abre = 0; this.bate = 0; this.choro = 0; this.sono = 0; this.some();
  }
  some() { this.base.visible = false; this.base.removeFromParent(); this.humor = ''; }
  /** onde: a cena ou um grupo, como o berço. */
  poe(onde, x, y, s = 1.12, humor = '') { Object.assign(this, { x, y, s, humor, ri: 0, pulou: 1 }); this.choro = humor === 'chora' ? 1 : 0; this.sono = humor === 'dorme' ? 1 : 0; onde.add(this.base); this.base.visible = true; this.anda(0.016); return this; }
  alegra(d = 1.6) { this.ri = d; this.pulou = 0; }
  anda(dt) {
    if (!this.base.visible) return; const a = this.a, t = (this.t += dt); this.ri = Math.max(0, this.ri - dt); this.pulou = Math.min(1, (this.pulou ?? 1) + dt * 2.2); const ri = this.ri > 0 && this.humor !== 'dorme';
    this.bate = vai(this.bate, ri ? 1 : 0, 9, dt); this.choro = vai(this.choro, this.humor === 'chora' ? 1 : 0, 6, dt); this.sono = vai(this.sono, this.humor === 'dorme' ? 1 : 0, 4, dt); const B = this.bate, C = this.choro, S = this.sono, on = (1 - S) * (1 - C);
    const alto = Math.sin(Math.PI * this.pulou) * 0.16, amassa = 1 + Math.sin(this.pulou * Math.PI * 2) * 0.06; this.base.position.set(this.x, this.y + alto, 0); this.base.scale.set(this.s, this.s * amassa * (1 + Math.sin(t * (S > 0.5 ? 1.5 : 2.6)) * 0.008), this.s);
    const bal = Math.sin(t * 2.1) * 0.05 * on + Math.sin(t * 8) * 0.05 * C; this.peito.rotation.set(0.02 + B * 0.05, Math.sin(t * 0.8) * 0.12 * on, bal); a.body.userData.bend(-this.peito.rotation.x, 0);
    a.head.rotation.set(-0.02 - B * 0.10 - C * 0.12 + S * 0.10, Math.sin(t * 0.8 + 0.6) * 0.16 * on, -bal * 0.6 + Math.sin(t * 1.3) * 0.06 * on + Math.sin(t * 9) * 0.05 * C + S * 0.2);
    a.arms.forEach((m, i) => { const e = i ? 1 : -1, palma = Math.sin(t * 15) * 0.16; let x = -0.62 + Math.sin(t * 2.4 + i * 2) * 0.16, z = 0.72 + Math.sin(t * 1.9 + i) * 0.10, c = 0.55; const para = (k, X, Z, E) => { x = mix(x, X, k); z = mix(z, Z, k); c = mix(c, E, k); }; para(B, -1.35, 0.04 + palma, 0.35); para(C, -0.7 + Math.sin(t * 11 + i) * 0.16, 1.25, 1.2); para(S, -0.3, 0.3, 0.9); m.rotation.set(x, 0, e * z); m.userData.bend(-c, 0); });
    a.legs.forEach((l, i) => { const e = i ? 1 : -1; l.rotation.set(-Math.max(0, Math.sin(t * (B > 0.5 ? 9 : 2.6) + i * 2.6)) * (0.05 + B * 0.12 + C * 0.14) * (1 - S), e * Math.sin(t * 1.7 + i) * 0.05, 0); });
    this.pisca -= dt; if (this.pisca < 0) this.pisca = 1.8 + Math.random() * 3; const u = a.eyes.userData; u.lid = Math.max(S, C, this.pisca < 0.16 ? Math.sin(this.pisca / 0.16 * Math.PI) : 0); u.look.set(Math.sin(t * 0.7) * 0.35 * on, Math.sin(t * 0.9) * 0.15 * on); for (const l of a.lids) l.rotation.x = 0.04 + u.lid * 1.42; a.brows.position.y = B * 0.02 + C * 0.012;
    // boca: o traço some quando a boquinha abre; no choro ela vira de ponta-cabeça
    this.abre = vai(this.abre, C > 0.4 ? 0.85 + Math.sin(t * 7) * 0.12 : ri ? 1 : on > 0.5 && Math.sin(t * 0.55) > -0.2 ? 0.8 : 0, 13, dt); const b = clamp(this.abre, 0.001, 1.1); a.tongue.scale.set(0.55 + 0.45 * b, b, b < 0.05 ? 0.001 : 1); a.tongue.rotation.z = C > 0.4 ? Math.PI : 0; const k = b < 0.12 ? 1 : 0.001; a.ears.forEach((o) => o.scale.setScalar(k * (1 - S * 0.3)));
    a.whip(dt);
  }
}
