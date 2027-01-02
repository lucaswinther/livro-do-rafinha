// Os coadjuvantes modelados no Blender. Uma figura se usa igual a uma peça de papel (posição, escala, pulinho, tremida),
// mas anda, pisca, bate asa, chora e dorme sozinha.
import * as THREE from 'three/webgpu';
import { float, color } from 'three/tsl';
import { buildBicho } from './turma.js';
import { peca } from './palco.js';
import { pinta, contorno, riscada } from './tinta.js';
import { clamp, mix } from './passo.js';

/** [modelo, jeito de mexer, largura, altura, humor, lado para onde olha] */
const LISTA = {
  vovo: ['vovo', 'gente', 2.1, 3.3], maria: ['maria', 'gente', 1.9, 2.75], papai: ['pai', 'gente', 2.2, 3.75], mamae: ['mae', 'gente', 2.1, 3.6], medica: ['medica', 'gente', 2.2, 3.7], profe: ['profe', 'gente', 2.2, 3.6], vagalume: ['vagalume', 'gente', 2.6, 3.9], guaxi: ['guaxi', 'gente', 2.0, 2.7], bolao: ['bolao', 'gente', 3.0, 3.7], caramelo: ['caramelo', 'quatro', 2.0, 1.75, '', 0.9], tigrada: ['tigrada', 'quatro', 2.0, 1.75, '', 0.9], leao: ['leao', 'quatro', 2.8, 2.5, '', 0.85], elefante: ['elefante', 'quatro', 3.4, 2.9, '', 0.75], ponei: ['ponei', 'quatro', 2.8, 2.9, '', 0.95], leitoa: ['leitoa', 'quatro', 2.0, 1.6, '', 0.85], palhaco: ['palhaco', 'gente', 2.4, 4.0], clara: ['clara', 'gente', 1.9, 2.95], dudu: ['dudu', 'gente', 2.2, 2.75], lagartixa: ['lagartixa', 'gente', 2.4, 3.3], ana: ['ana', 'gente', 1.8, 2.6], leo: ['leo', 'gente', 1.8, 2.55], nina: ['nina', 'gente', 1.8, 2.5], bruxa: ['bruxa', 'gente', 2.8, 3.9], 'bruxa-triste': ['bruxa', 'gente', 2.8, 3.9, 'triste'], gigante: ['gigante', 'gente', 4.6, 5.5, 'dorme'],
  'urso-papai': ['papai', 'gente', 3.0, 4.3], 'urso-mamae': ['mamae', 'gente', 2.7, 3.7], 'urso-bebe': ['bebe', 'gente', 1.9, 2.4], 'urso-triste': ['bebe', 'gente', 1.9, 2.4, 'triste'],
  pata: ['pata', 'ave', 2.8, 3.1], 'patinho-amarelo': ['amarelo', 'ave', 1.5, 1.65], 'patinho-cinza': ['cinza', 'ave', 2.0, 2.2], 'patinho-triste': ['cinza', 'ave', 2.0, 2.2, 'triste'], pato: ['amarelo', 'ave', 1.5, 1.5, '', -1], galinha: ['galinha', 'ave', 1.5, 1.6, '', -0.75], passarinho: ['azul', 'ave', 0.8, 0.8, 'voa', 1],
  ruiva: ['ruiva', 'ave', 1.75, 1.85, '', -0.75], galo: ['galo', 'ave', 1.7, 1.95, '', 0.75], burro: ['burro', 'quatro', 2.6, 3.0, '', 0.95], gato: ['gato', 'quatro', 1.8, 1.7, '', 0.9], cabritinho: ['cabritinho', 'quatro', 1.5, 1.45, '', 0.95], cabrito: ['cabrito', 'quatro', 1.9, 1.95, '', 0.95], cabritao: ['cabritao', 'quatro', 2.5, 2.65, '', 0.95], trol: ['trol', 'gente', 3.0, 3.4],
  sapo: ['sapo', 'gente', 1.9, 1.9], lebre: ['lebre', 'gente', 1.8, 2.75], jabuti: ['jabuti', 'gente', 1.9, 2.1], rato: ['rato', 'gente', 1.3, 1.45], urubu: ['urubu', 'ave', 2.0, 2.3], biscoito: ['biscoito', 'gente', 2.0, 2.3],
  pinoquio: ['pinoquio', 'gente', 2.0, 2.75], menino: ['menino', 'gente', 2.0, 2.75], gepeto: ['gepeto', 'gente', 2.3, 3.7], fada: ['fada', 'gente', 2.4, 3.1], saci: ['saci', 'gente', 1.9, 2.85], curupira: ['curupira', 'gente', 1.9, 2.95],
  // Era uma vez
  branca: ['branca', 'gente', 2.2, 3.35], cinderela: ['cinderela', 'gente', 2.2, 3.5], bela: ['bela', 'gente', 2.2, 3.4], rapunzel: ['rapunzel', 'gente', 2.2, 3.35], aurora: ['aurora', 'gente', 2.2, 3.35], rainha: ['rainha', 'gente', 2.4, 3.9], rainhamae: ['rainhamae', 'gente', 2.4, 3.75], gelada: ['gelada', 'gente', 2.4, 3.95], sereia: ['sereia', 'gente', 2.4, 3.2], genio: ['genio', 'gente', 3.0, 4.2],
  principe: ['principe', 'gente', 2.3, 3.8], aladim: ['aladim', 'gente', 2.0, 2.9], peter: ['peter', 'gente', 2.0, 2.8], kai: ['kai', 'gente', 1.9, 2.75], gerda: ['gerda', 'gente', 1.9, 2.7], gancho: ['gancho', 'gente', 2.6, 3.9], anao: ['anao', 'gente', 1.7, 2.35], fera: ['fera', 'gente', 3.0, 4.2], rena: ['rena', 'quatro', 2.6, 2.9, '', 0.95],
  madrasta: ['madrasta', 'gente', 2.4, 3.8], irma: ['irma', 'gente', 2.3, 3.35], princesa: ['princesa', 'gente', 2.2, 3.35], wendy: ['wendy', 'gente', 2.0, 3.0], rei: ['rei', 'gente', 2.5, 3.95], mago: ['mago', 'gente', 2.5, 4.3], cacador: ['cacador', 'gente', 2.4, 3.85], pirata: ['pirata', 'gente', 2.4, 3.6], dragao: ['dragao', 'gente', 3.4, 3.5], tritao: ['tritao', 'gente', 2.8, 3.9],
  cisne: ['cisne', 'cisne', 5.0, 4.0, '', 1.15], bocao: ['bocao', 'quatro', 7, 6], vaca: ['vaca', 'quatro', 2.9, 2.35, '', -0.95], ovelha: ['ovelha', 'quatro', 2.0, 1.6, '', -0.9],
};
const guardadas = {}, usadas = new Set(), vai = (v, alvo, k, dt) => v + (alvo - v) * -Math.expm1(-k * dt), v3 = new THREE.Vector3();
const junto = (g, geo, c, mole = 0) => { const k = color(c), m = new THREE.Mesh(geo, pinta(new THREE.MeshBasicNodeMaterial(), k, { mole: float(mole), risca: mole ? 0.28 : 0.62 })); g.add(m, riscada(m, contorno(k, 0.8, 1.7))); return m; };
/** Vassoura da bruxa, em pé do lado dela. */
function vassoura() { const g = new THREE.Group(); junto(g, new THREE.CylinderGeometry(0.022, 0.022, 1.15, 10).translate(0, 0.85, 0), '#a8703c'); junto(g, new THREE.CylinderGeometry(0.045, 0.155, 0.34, 14).translate(0, 0.20, 0), '#e2b04e'); junto(g, new THREE.CylinderGeometry(0.052, 0.052, 0.05, 14).translate(0, 0.38, 0), '#c0504a'); return g; }

class Boneco {
  constructor(modelo, jeito) {
    const a = (this.a = buildBicho('e-' + modelo)), y = a.rig.cintura; Object.assign(this, { modelo, jeito, eixo: new THREE.Group(), g: new THREE.Group() });
    const volta = (...k) => { const p = new THREE.Group(), q = new THREE.Group(); p.position.y = -y; p.add(...k); q.position.y = y; q.add(p); return q; };
    this.peito = jeito === 'quatro' ? volta(a.body, a.head, a.tail) : volta(a.body, a.head, ...(modelo === 'mae' ? [] : [a.tail]), ...a.arms); this.g.add(this.peito, ...a.legs, ...(jeito === 'quatro' ? a.arms : []), ...a.suit); this.eixo.add(this.g);
    if (jeito === 'gente') a.arms.forEach((m) => { m.rotation.order = 'XZY'; });
    if (modelo === 'bruxa') { this.vara = vassoura(); this.vara.position.set(0.60, 0, 0.16); this.g.add(this.vara); }
    if (modelo === 'pinoquio') { this.nariz = new THREE.Group(); junto(this.nariz, new THREE.CylinderGeometry(0.030, 0.040, 1, 16).rotateX(Math.PI / 2).translate(0, 0, 0.5), '#e6b577', 1); this.nariz.position.set(0, -0.095, 0.33); a.head.add(this.nariz); }
    if (modelo === 'gancho') { const g = new THREE.Group(), j = a.rig.membros[0].j2; junto(g, new THREE.CylinderGeometry(0.062, 0.075, 0.09, 16).translate(0, 0, 0), '#8a5a34'); junto(g, new THREE.TorusGeometry(0.075, 0.019, 10, 24, Math.PI * 1.45).rotateZ(-Math.PI * 0.95).translate(0, -0.15, 0), '#dfe5f2'); g.position.set(0, j[0] - 0.06, 0.01); a.arms[1].add(g); this.gancho = g; }
    const o = a.rig.olho; this.gotas = [1, -1].map((s) => { const g = new THREE.Group(); junto(g, new THREE.SphereGeometry(0.030, 12, 10).scale(1, 1.35, 0.7), '#6cc4f4'); g.position.set(s * (o[0] + 0.055), 0, o[2] + a.rig.raio * 0.55); g.visible = false; a.head.add(g); return g; });
  }
  comeca(o, humor, lado) { Object.assign(this, { o, lado, yaw: lado, t: Math.random() * 6, passo: 0, anda1: 0, v: 0, antes: null, pisca: 1 + Math.random() * 2, F: 0, T: humor === 'triste' ? 1 : 0, S: humor === 'dorme' ? 1 : 0, V: humor === 'voa' ? 1 : 0, bico: 0, ri: 0 }); o.add(this.eixo); }
  anda(dt, cam) {
    const { a, o, jeito } = this, u = o.userData; let q = o; while (q.parent) { if (!q.visible) return; q = q.parent; } if (!q.isScene || !q.visible) return;
    const sy = Math.abs(o.scale.y), some = clamp(u.some ?? 1, 0.001, 1); this.eixo.scale.set(this.k * some, this.k * some, this.k * some * sy / Math.abs(o.scale.z || 1)); this.eixo.position.y = u.sobe * (jeito === 'quatro' && u.sobe ? 1 : 1);
    o.getWorldPosition(v3); this.g.visible = Math.abs(v3.x - cam.x) < cam.h * cam.forma / 2 + u.larg; const vx = this.antes === null ? 0 : clamp((v3.x - this.antes) / Math.max(dt, 0.004), -6, 6); this.antes = v3.x; if (!this.g.visible) return;
    const t = (this.t += dt); if (u.pula) this.ri = 0.9; this.ri = Math.max(0, this.ri - dt); const h = u.humor;
    this.v = vai(this.v, vx, 9, dt); const A = (this.anda1 = vai(this.anda1, h === 'voa' ? 0 : clamp(Math.abs(this.v) / 1.6 - 0.25, 0, 1), 10, dt)); this.passo += dt * (6 + Math.abs(this.v) * 2.2) * (A > 0.02 ? 1 : 0); const ph = this.passo;
    const F = (this.F = vai(this.F, (h === 'feliz' || u.feliz || this.ri > 0) && h !== 'dorme' ? 1 : 0, 8, dt)), T = (this.T = vai(this.T, h === 'triste' && this.ri <= 0 ? 1 : 0, 6, dt)), S = (this.S = vai(this.S, h === 'dorme' ? 1 : 0, 4, dt)), V = (this.V = vai(this.V, h === 'voa' ? 1 : 0, 6, dt)), on = (1 - S) * (1 - T);
    const rumo = u.olha ?? (A > 0.25 ? Math.sign(this.v) * (jeito === 'gente' ? 0.95 : 1.1) : this.lado); this.yaw = vai(this.yaw, rumo, 8, dt); this.g.rotation.y = this.yaw + Math.sin(t * 0.8) * 0.05 * on * (u.quieto ? 0 : 1);
    const respira = Math.sin(t * (S > 0.5 ? 1.9 : 2.4)) * (0.008 + S * 0.012); this.g.scale.set(1 - respira * 0.5, 1 + respira, 1 - respira * 0.5);
    const bal = Math.sin(t * 1.9) * 0.025 * on + Math.sin(ph) * 0.05 * A + Math.sin(t * 8) * 0.05 * F * (jeito === 'gente' ? 1 : 0.4); if (jeito !== 'quatro' && jeito !== 'cisne') { this.peito.rotation.set(T * 0.05 + S * 0.03, Math.sin(ph) * 0.08 * A, bal); a.body.userData.bend(-this.peito.rotation.x); }
    const lado = Math.max(-0.5, Math.min(0.5, -this.yaw * (jeito === 'cisne' || jeito === 'quatro' ? 0.42 : 0.3))); a.head.rotation.set((jeito === 'quatro' ? Math.sin(t * 1.5) * 0.05 + Math.sin(ph * 2) * 0.05 * A : 0) - F * 0.09 + T * (this.modelo === 'lagartixa' ? 0.04 : 0.20) + S * 0.16, lado * (1 - A * 0.5) + Math.sin(t * 0.7 + 1) * 0.14 * on, -bal * 0.7 + Math.sin(t * 1.2) * 0.045 * on + S * 0.12);
    if (u.quieto) a.head.rotation.set(0, 0, 0);
    if (jeito === 'gente') {
      const senta = this.modelo === 'gigante'; a.arms.forEach((m, i) => { const e = i ? 1 : -1, segura = this.vara && i; let x = -0.10 + Math.sin(t * 1.7 + i) * 0.05 + Math.sin(ph + i * Math.PI) * 0.45 * A, z = senta ? 0.30 : 0.42 + Math.sin(t * 1.5 + i) * 0.03, c = senta ? 0.75 : 0.40; const para = (k, X, Z, E) => { x = mix(x, X, k); z = mix(z, Z, k); c = mix(c, E, k); }; if (senta) x -= 0.25; if (segura) { x = -0.42; z = 0.62; c = 0.30; } else { para(F, -1.15, (this.vara ? 0.9 : 0.30) + Math.sin(t * 13) * 0.16, this.vara ? 1.3 : 0.45); para(T, -0.12, 0.26, 0.25); } m.rotation.set(x, 0, e * z); m.userData.bend(-c, 0); });
      if (!senta) a.legs.forEach((l, i) => { l.rotation.set(Math.sin(ph + i * Math.PI) * 0.5 * A, 0, 0); l.userData.bend(Math.max(0, Math.cos(ph + i * Math.PI)) * 0.7 * A, 0); });
    } else if (jeito === 'ave') {
      const bate = Math.max(F, V, A * 0.35); a.arms.forEach((m, i) => { const e = i ? 1 : -1; m.rotation.set(0, 0, e * mix(0.30 + Math.sin(t * 2 + i) * 0.03, 1.05 + Math.sin(t * (V > 0.5 ? 26 : 17)) * 0.75, bate)); }); a.legs.forEach((l, i) => l.rotation.set(Math.sin(ph + i * Math.PI) * 0.6 * A + V * 0.9, 0, 0));
    } else if (jeito === 'cisne') { const b = u.bate ?? 0; a.arms.forEach((m, i) => { const e = i ? 1 : -1; m.rotation.set(0, 0, e * (0.10 + Math.sin(t * 2.2) * 0.05 + F * (0.5 + Math.sin(t * 9) * 0.45) + V * (0.75 + Math.sin(t * 3.4) * 0.35 + Math.sin(b * Math.PI * 2) * 0.8))); }); } else {
      for (const [l, d] of [[a.arms, 0], [a.legs, Math.PI * 0.5]]) l.forEach((m, i) => { const f = ph + d + i * Math.PI; m.rotation.set(Math.sin(f) * 0.45 * A, 0, 0); m.userData.bend(Math.max(0, Math.cos(f)) * 0.6 * A, 0); }); a.tail.rotation.set(0.05, 0, Math.sin(t * 2.3) * 0.35 + F * Math.sin(t * 9) * 0.3); if (this.modelo === 'caramelo' || this.modelo === 'tigrada') { a.tail.rotation.set(-0.1, 0, Math.sin(t * (F > 0.3 ? 17 : 8)) * (0.35 + F * 0.35)); a.whip(dt); }
    }
    if (this.modelo === 'vagalume') { const bt = u.voando ? 1 : F * 0.7; a.tail.scale.set(0.93 + Math.sin(t * (bt > 0.3 ? 38 : 3.2)) * (0.05 + bt * 0.22), 1, 1); if (u.voando) { const k = u.voando; this.g.rotation.z = -k * 0.42; a.legs.forEach((l, i) => { l.rotation.set(0.35 + Math.sin(t * 3 + i) * 0.12, 0, 0); l.userData.bend(0.35, 0); }); const m = a.arms[k > 0 ? 1 : 0]; m.rotation.set(-0.3, 0, (k > 0 ? 1 : -1) * 1.75); m.userData.bend(0, 0); } else this.g.rotation.z = 0; }
    if (u.pendura) { const m = a.arms[1]; m.rotation.set(-3.0, 0, 0.72); m.scale.set(1, 2.1, 1); m.userData.bend(0, 0); a.legs.forEach((l, i) => { l.rotation.set(-0.35 + i * 0.5 + Math.sin(t * 3 + i) * 0.15, 0, 0); l.userData.bend(0.5, 0); }); } else if (this.modelo === 'dudu') a.arms[1].scale.set(1, 1, 1);
    if (!u.pendura && u.joga) { const m = a.arms[u.joga > 0 ? 1 : 0]; m.rotation.set(-1.7, 0, 0); m.userData.bend(0, 0); }
    if (u.voando && jeito === 'quatro') { a.arms.forEach((m, i) => { m.rotation.set(-1.25 + Math.sin(t * 5 + i) * 0.08, 0, 0); m.userData.bend(0.1, 0); }); a.legs.forEach((m, i) => { m.rotation.set(1.15 + Math.sin(t * 5 + i) * 0.10, 0, 0); m.userData.bend(0.2, 0); }); }
    if (this.nariz) this.nariz.scale.z = Math.max(0.12, u.nariz ?? 0.14);
    if (this.modelo === 'saci') { const h = Math.abs(Math.sin(ph * 0.7)) * A; this.eixo.position.y += h * 0.32; a.legs.forEach((l) => { l.rotation.set(-0.15 * h, 0, 0); l.userData.bend(0.35 * h, 0); }); }
    if (u.puxa) { const f = u.forca ?? 0; if (jeito === 'gente') { a.arms.forEach((m, i) => { m.rotation.set(-1.45, 0, (i ? 1 : -1) * -0.10); m.userData.bend(-0.12, 0); }); a.legs.forEach((l, i) => { l.rotation.set(i ? -0.35 * f : 0.25 * f, 0, 0); }); } this.g.rotation.order = 'YXZ'; this.g.rotation.x = -0.24 * f; } else this.g.rotation.x = 0;
    if (u.doisBracos) a.arms.forEach((m, i) => { m.rotation.set(0, 0, (i ? 1 : -1) * 2.45); m.userData.bend(0, 0); });
    if (this.modelo === 'guaxi' || this.modelo === 'lagartixa') { a.tail.rotation.set(0, Math.sin(t * 2.1) * 0.22 + Math.sin(t * 9) * 0.25 * F, Math.sin(t * 1.6) * 0.06 - T * 0.2); a.whip(dt); }
    if (this.modelo === 'mae') { a.tail.rotation.set(Math.sin(ph * 2) * 0.16 * A, 0, Math.sin(t * 1.7) * 0.05 + Math.sin(ph) * 0.12 * A + Math.sin(t * 9) * 0.14 * F); a.whip(dt); }
    this.pisca -= dt; if (this.pisca < 0) this.pisca = 1.8 + Math.random() * 3; const w = a.eyes.userData; w.lid = Math.max(S, T * 0.05, this.pisca < 0.16 ? Math.sin(this.pisca / 0.16 * Math.PI) : 0); w.look.set(Math.sin(t * 0.7) * 0.3 * on, Math.sin(t * 0.9) * 0.12 * on - T * 0.15); for (const l of a.lids) l.rotation.x = 0.04 + w.lid * 1.42;
    a.ears.forEach((e, i) => { const s = i ? 1 : -1, b = e.userData.tip; b.rotation.z = -s * T * 0.55; b.position.y = a.rig.olho[1] + 0.15 + F * 0.022 + T * 0.018 - S * 0.02; });
    const abre = jeito === 'ave' || jeito === 'cisne' ? F * Math.abs(Math.sin(t * 9)) : F > 0.4 ? 0.8 + Math.sin(t * 8) * 0.2 : S > 0.5 && this.modelo === 'gigante' ? 0.45 + Math.sin(t * 1.9) * 0.3 : on > 0.6 && Math.sin(t * 0.5) > 0.1 ? 0.7 : 0; this.bico = vai(this.bico, abre, 13, dt); const b = clamp(this.bico, 0.001, 1.1);
    if (jeito === 'ave' || jeito === 'cisne') a.jaw.rotation.x = 0.06 + b * 0.42; else { a.tongue.scale.set(0.55 + 0.45 * b, b, b < 0.05 ? 0.001 : 1); const k = b < 0.12 ? 1 : 0.001; a.ears.forEach((e) => { e.scale.setScalar(k); e.rotation.z = T > 0.5 ? Math.PI : 0; }); }
    this.gotas.forEach((g, i) => { g.visible = T > 0.6; if (!g.visible) return; const f = (t * 0.55 + i * 0.5) % 1; g.position.y = a.rig.olho[1] - a.rig.raio * 0.95 - f * 0.17; g.scale.setScalar(Math.min(1, f * 5, (1 - f) * 5)); });
    if (u.sombra) { const alto = Math.max(0, o.position.y - u.chao); u.sombra.position.y = 0.02 - alto / (sy || 1); u.sombra.userData.some = some * (1 - Math.min(0.75, alto * 0.7)); }
  }
}
/** Põe alguém do elenco em cena. Aceita os mesmos ajustes da peça de papel; z negativo passa atrás dos outros. */
export function figura(nome, x = 0, y = 0, { s = 1, py = 0, vira = false, z = -0.4, humor, sombra = true, roupa } = {}) {
  const [modelo, jeito, larg, alt, h = '', lado = 0] = LISTA[nome], b = guardadas[modelo]?.pop() ?? new Boneco(modelo, jeito), o = new THREE.Group(); b.k = alt / b.a.topo; o.position.set(x, y, z); o.scale.setScalar(s);
  o.geometry = { boundingBox: new THREE.Box3(new THREE.Vector3(-larg / 2, -alt * py, 0), new THREE.Vector3(larg / 2, alt * (1 - py), 0)), computeBoundingBox() {} };
  o.userData = { nome, larg: larg * s, alt: alt * s, some: 1, luz: 0, humor: humor ?? h, sobe: -alt * py, chao: y }; if (sombra && !py && h !== 'voa' && jeito !== 'cisne') { const m = (o.userData.sombra = peca('sombra', 0, 0.02, { py: 0.5, s: larg / 2.7, ordem: 600 })); o.add(m); }
  b.a.suit.forEach((m) => { m.userData.roupa = roupa ? new THREE.Color(roupa) : undefined; }); b.comeca(o, o.userData.humor, vira ? -lado : lado); o.boneco = b; o.solta = () => { b.roupas?.forEach((r) => r.removeFromParent()); b.roupas = null; if (!usadas.delete(b)) return; b.eixo.removeFromParent(); (guardadas[modelo] ??= []).push(b); }; usadas.add(b); return o;
}
export const andaFiguras = (dt, cam) => { for (const b of usadas) b.anda(dt, cam); };
/** Fim da cena: quem trabalhou volta para o camarim. O passarinho dos enfeites fica com as peças soltas. */
export const guardaFiguras = () => { for (const b of [...usadas]) if (!b.o.userData.fica) b.o.solta(); };

/** Touca de dormir e óculos da vovó, na cabeça do lobo. */
export function touca(rig) {
  const g = new THREE.Group(), o = rig.olho; junto(g, new THREE.SphereGeometry(0.40, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.5).scale(1, 0.72, 0.95), '#f59ac4'); for (let i = 0; i < 18; i++) { const t = i / 18 * Math.PI * 2; junto(g, new THREE.SphereGeometry(0.068, 12, 9).translate(Math.cos(t) * 0.40, 0, Math.sin(t) * 0.38), '#fffaf4'); } junto(g, new THREE.SphereGeometry(0.07, 14, 10).translate(0, 0.32, 0), '#ec5a5a'); g.position.set(0, o[1] + 0.20, -0.02); g.rotation.x = -0.12;
  const f = new THREE.Group(); for (const s of [1, -1]) { const m = junto(f, new THREE.TorusGeometry(o[3] ? o[3] * 0.5 : 0.105, 0.010, 8, 30), '#d9a63a'); m.position.set(s * o[0], o[1], o[2] + rig.raio + 0.03); m.rotation.y = s * rig.giro * 0.6; f.children.at(-1).position.copy(m.position); f.children.at(-1).rotation.copy(m.rotation); } const t = new THREE.Group(); t.add(g, f); t.touca = g; t.oculos = f; return t;
}

/** Veste o patinho para o frio: 'gorro', 'cachecol' ou 'botinhas'. */
export function veste(o, nome) {
  const b = o.boneco, a = b.a, poe = (pai, g) => { pai.add(g); (b.roupas ??= []).push(g); };
  if (nome === 'gorro') { const g = new THREE.Group(); junto(g, new THREE.SphereGeometry(0.375, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.5).scale(1, 0.86, 0.94), '#e8483e'); junto(g, new THREE.TorusGeometry(0.352, 0.058, 12, 36).rotateX(Math.PI / 2).scale(1, 1.1, 0.95), '#fffaf4'); junto(g, new THREE.SphereGeometry(0.095, 16, 12).translate(0, 0.38, 0), '#fffaf4'); g.position.set(0, 0.185, -0.03); g.rotation.x = -0.20; poe(a.head, g); }
  else if (nome === 'cachecol') { const g = new THREE.Group(), y = a.rig.membros[0].y; junto(g, new THREE.TorusGeometry(0.205, 0.066, 14, 36).rotateX(Math.PI / 2).scale(1, 1, 0.95), '#3f86e0'); junto(g, new THREE.CapsuleGeometry(0.055, 0.17, 6, 14).scale(1, 1, 0.5).translate(0.09, -0.13, 0.245), '#3f86e0'); for (const k of [-0.09, -0.17]) junto(g, new THREE.CapsuleGeometry(0.014, 0.075, 4, 8).rotateZ(Math.PI / 2).translate(0.09, k, 0.272), '#fffaf4'); g.position.set(0, y + 0.075, 0.01); poe(a.body, g); }
  else a.legs.forEach((l) => { const g = new THREE.Group(); junto(g, new THREE.CapsuleGeometry(0.062, 0.06, 6, 16).translate(0, -0.075, 0), '#f2b13a'); junto(g, new THREE.SphereGeometry(0.085, 18, 12).scale(0.9, 0.62, 1.35).translate(0, -0.115, 0.075), '#f2b13a'); junto(g, new THREE.TorusGeometry(0.062, 0.018, 8, 22).rotateX(Math.PI / 2).translate(0, -0.015, 0), '#fffaf4'); poe(l, g); });
}
/** Bola de neve e o boneco pronto. A base fica no chão. */
export function bolaNeve(r, x, y) { const g = new THREE.Group(); junto(g, new THREE.SphereGeometry(r, 32, 22), '#ffffff'); g.position.set(x, y, -0.3); g.userData = { larg: r * 2, alt: r * 2 }; return g; }
export function acabaBoneco(topo) {
  const g = new THREE.Group(), P = '#33263a'; for (const s of [1, -1]) { junto(g, new THREE.SphereGeometry(0.055, 12, 10).translate(s * 0.17, topo + 0.10, 0.49), P); const b = junto(g, new THREE.CylinderGeometry(0.030, 0.045, 0.95, 8), '#8a5a3a'); b.position.set(s * 1.0, topo - 0.75, 0); b.rotation.z = -s * 1.0; const c = g.children.at(-1); c.position.copy(b.position); c.rotation.copy(b.rotation); }
  junto(g, new THREE.ConeGeometry(0.075, 0.42, 14).rotateX(Math.PI / 2 - 0.05).translate(0, topo - 0.02, 0.70), '#f78f2e'); for (let i = -2; i < 3; i++) junto(g, new THREE.SphereGeometry(0.030, 10, 8).translate(i * 0.075, topo - 0.22 + i * i * 0.018, 0.48), P); for (const y of [0.55, 0.85, 1.15]) junto(g, new THREE.SphereGeometry(0.055, 12, 10).translate(0, topo - y - 0.05, 0.70), P);
  junto(g, new THREE.CylinderGeometry(0.60, 0.60, 0.07, 32).translate(0, topo + 0.42, 0), '#5a62c0'); junto(g, new THREE.CylinderGeometry(0.40, 0.37, 0.60, 32).translate(0, topo + 0.75, 0), '#5a62c0'); junto(g, new THREE.CylinderGeometry(0.385, 0.385, 0.13, 32).translate(0, topo + 0.52, 0), '#f27ab0'); junto(g, new THREE.TorusGeometry(0.50, 0.11, 12, 34).rotateX(Math.PI / 2).translate(0, topo - 0.46, 0), '#e8483e'); return g;
}
/** Dente grande e arredondado; de = 1 nasce de cima, -1 nasce de baixo. */
export function dente(de) { const g = new THREE.Group(); junto(g, new THREE.CapsuleGeometry(0.27, 0.30, 8, 22).scale(1.18, 1, 0.62).translate(0, 0.05 * de, 0), '#fffdf4'); return g; }
