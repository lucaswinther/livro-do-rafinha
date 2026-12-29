// Quem anda pelo palco: caminha, corre, pula em cima das coisas, carrega e conversa por balões.
import * as THREE from 'three/webgpu';
import { animate, cue } from './gente.js';
import { peca, estala, murcha, espera, ate } from './palco.js';
import { fx, conversa } from './som.js';

const perto = (v, alvo, k, dt) => v + (alvo - v) * -Math.expm1(-k * dt);
export class Ator {
  constructor(a, { alto, voz = [300, 1], pe = 0.9 }) {
    Object.assign(this, { a, alto, voz, base: new THREE.Group(), x: 0, y: 0, tam: 1, yaw: 0, olha: 0, v: 0, alvo: null, passo: 2.6, humor: '', pulo: null, achata: 0, t: 0 });
    this.base.add(a.g); this.sombra = peca('sombra', 0, 0, { py: 0.5, s: pe, ordem: 600 }); this.sPe = pe; this.some();
  }
  get visivel() { return this.base.visible; }
  some() { this.a.senta = false; if (this.fantasia) { this.fantasia.removeFromParent(); this.fantasia = null; this.a.head.scale.setScalar(1); } this.base.visible = this.sombra.visible = false; this.solta(); this.balao?.removeFromParent(); this.balao = null; return this; }
  /** Coloca no palco, já parado. olha: -1 esquerda, 0 de frente, 1 direita. */
  poe(x, y = 0, olha = 0) { Object.assign(this, { x, y, olha, v: 0, alvo: null, pulo: null, humor: '', tam: 1, achata: 0 }); this.a.senta = false; this.ok?.(); this.ok = null; this.yaw = this.rumo(); this.base.visible = this.sombra.visible = true; const w = this.a.g; w.position.set(x, 0, 0); w.rotation.y = this.yaw; for (let i = 0; i < 6; i++) animate(this.a, 0.05, 0, ''); return this; }
  rumo() { return this.olha * 0.62; }
  /** Vai andando ou correndo até x. */
  vai(x, passo = 2.6) { this.ok?.(); this.alvo = x; this.passo = passo; return new Promise((ok) => { this.ok = ok; }); }
  para() { this.alvo = null; this.ok?.(); this.ok = null; }
  /** Pula para (x, y) com altura h por cima do caminho. */
  pula(x = this.x, y = this.y, { h = 0.9, d = 0.6, quieto = false } = {}) { if (this.pulo) return ate(() => !this.pulo); this.alvo = null; this.ok?.(); this.ok = null; if (!quieto) fx('pulo'); this.pulo = { x0: this.x, y0: this.y, x, y, h, d, t: -0.11 }; return ate(() => !this.pulo); }
  cue(n) { cue(this.a, n); }
  leva(nome, s = 1) { this.solta(); this.carga = peca(nome, 0, 0, { s, modo: 'meio', ordem: 3 }); this.base.parent.add(this.carga); estala(this.carga, 0.4); this.humor = 'carrega'; }
  solta() { this.carga?.removeFromParent(); this.carga = null; if (this.humor === 'carrega') this.humor = ''; }
  /** Balão de figura em cima da cabeça, com a vozinha dele. */
  async diz(nome, d = 1.6, silabas = 5) { this.balao?.removeFromParent(); const b = (this.balao = peca(nome, 0, 0, { modo: 'frente', ordem: 60, px: 0.5 })); this.base.parent.add(b); this.segura(); conversa(this.voz[0], silabas, this.voz[1]); await estala(b, 0.45); await espera(d); if (this.balao === b) this.balao = null; await murcha(b); }
  papo(silabas = 4) { conversa(this.voz[0], silabas, this.voz[1]); }
  segura() { const y = this.y + this.a.g.position.y; if (this.balao) this.balao.position.set(this.x + 0.25, y + this.alto * this.tam + 0.05, 0); if (this.carga) this.carga.position.set(this.x, y + this.a.lift + this.alto * this.tam * 0.985, 0.05); }
  anda(dt) {
    if (!this.base.visible) return; const g = this.a.g; this.t += dt; let quer = 0, ar = 0, rumo = this.rumo();
    if (this.pulo) {
      const p = this.pulo; p.t += dt; if (p.t < 0) { this.achata = 1; if (Math.abs(p.x - p.x0) > 0.1) rumo = Math.sign(p.x - p.x0) * 1.0; }
      else { const u = Math.min(1, p.t / p.d); this.achata = u < 1 ? -0.5 * (1 - u) : 1; this.x = p.x0 + (p.x - p.x0) * u; this.y = p.y0 + (p.y - p.y0) * u; ar = 4 * u * (1 - u) * p.h; if (Math.abs(p.x - p.x0) > 0.1) { rumo = Math.sign(p.x - p.x0) * 1.0; quer = p.corre ?? 0; } if (u >= 1) { this.pulo = null; this.v = p.corre ?? 0; p.fim?.(); } }
    } else if (this.alvo !== null) {
      const falta = this.alvo - this.x, m = Math.abs(falta), s = Math.sign(falta); quer = Math.min(this.passo, Math.sqrt(9 * m) + 0.25); rumo = s * 1.25; this.v = perto(this.v, quer, 9, dt); const anda = Math.min(m, this.v * dt); this.x += s * anda; if (m - anda < 0.015) { this.alvo = null; const ok = this.ok; this.ok = null; ok?.(); }
    }
    if (!quer) this.v = perto(this.v, 0, 14, dt); this.yaw = perto(this.yaw, rumo, 11, dt); this.achata = perto(this.achata, 0, 13, dt);
    g.position.set(this.x, ar, 0); g.rotation.y = this.yaw; this.base.position.y = this.y; const k = this.achata * 0.13; this.base.scale.set(1, 1 - k, 1);
    if (this.tam !== 1 || this.base.scale.x !== 1) { this.base.scale.set(this.tam, this.tam * (1 - k), this.tam); } this.base.position.x = this.x * (1 - this.tam);
    animate(this.a, dt, this.pulo ? 0 : this.v, this.humor); this.a.pose?.(this.a); if (this.v > 1 && !this.pulo && this.pisa) { const n = Math.floor(this.a.step / Math.PI); if (n !== this.ultimo) { this.ultimo = n; fx('passo'); } }
    const alto = ar + this.a.lift, s = this.sPe * this.tam * (1 - Math.min(0.5, alto * 0.28)); this.sombra.position.set(this.x, this.y + 0.02, 0); this.sombra.scale.set(s, s, 1); this.sombra.userData.some = this.semSombra ? 0 : 1 - Math.min(0.6, alto * 0.35); this.segura();
  }
}
