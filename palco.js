// O palco: folhas de papel em pé, uma atrás da outra, como num livro que abre em relevo.
import * as THREE from 'three/webgpu';
import { texture, uniform, vec3, vec4, mix } from 'three/tsl';
import { RECORTES } from './recortes.js';
import { CAPAS, CAPAS2, CAPAS3 } from './capas.js';
import { OBJETOS } from './objetos.js';
import { abre, U } from './tinta.js';

const PX = 150, folhas = {}, mats = {}, geos = {}, ONDE = {};
for (const [f, r] of Object.entries({ ...RECORTES, ...OBJETOS, capas: CAPAS, capas2: CAPAS2, capas3: CAPAS3 })) for (const [n, p] of Object.entries(r.pos)) ONDE[n] = { f, p, w: r.w, h: r.h };
/** Abre folhas de desenho, cada uma só uma vez. */
export const openFolhas = (...nomes) => Promise.all(nomes.map((n) => (folhas[n] ??= abre(n + '.webp', true).then((t) => { if (!RECORTES[n] && !OBJETOS[n] && !n.startsWith('capas')) t.wrapS = THREE.RepeatWrapping; folhas[n].t = t; return t; }))));

/** Figura sozinha num arquivo, fora das folhas grandes. */
export const avulsa = (n, w, h) => { ONDE[n] = { f: n, p: [0, 0, w, h], w, h }; return openFolhas(n); };

/** Três jeitos de colar no palco: 'fundo' fica atrás de todo mundo, 'meio' se mistura com os personagens, 'frente' tampa tudo. */
function material(f, modo) {
  const k = f + modo; if (mats[k]) return mats[k];
  const m = (mats[k] = new THREE.MeshBasicNodeMaterial({ depthWrite: false, depthTest: modo === 'meio', side: THREE.DoubleSide }));
  // O fundo entra na fila das coisas opacas, desenhada antes dos personagens, mas com a borda macia.
  if (modo === 'fundo') Object.assign(m, { transparent: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor }); else m.transparent = true;
  const c = texture(folhas[f].t), some = uniform(1).onObjectUpdate(({ object }) => object.userData.some ?? 1), luz = uniform(0).onObjectUpdate(({ object }) => object.userData.luz ?? 0);
  m.colorNode = vec4(mix(c.rgb, vec3(1, 0.98, 0.90), luz).mul(U.tom), c.a.mul(some)); return m;
}
const ORDEM = { fundo: -1000, meio: 10, frente: 1000 };
const chapa = (w, h, u0, v0, u1, v1, px, py) => { const g = new THREE.PlaneGeometry(w, h); g.translate(w * (0.5 - px), h * (0.5 - py), 0); const a = g.attributes.uv; for (let i = 0; i < 4; i++) a.setXY(i, a.getX(i) ? u1 : u0, a.getY(i) ? v1 : v0); return g; };
export const medida = (nome) => [ONDE[nome].p[2] / PX, ONDE[nome].p[3] / PX];
/** Peça recortada. O ponto de apoio é o meio da base, ou (px, py). */
export function peca(nome, x = 0, y = 0, { s = 1, px = 0.5, py = 0, vira = false, ordem = 0, modo = 'fundo', z = 0 } = {}) {
  const { f, p: [a, b, w, h], w: W, h: H } = ONDE[nome], k = nome + px + ',' + py, g = (geos[k] ??= chapa(w / PX, h / PX, a / W, 1 - (b + h) / H, (a + w) / W, 1 - b / H, px, py)), m = new THREE.Mesh(g, material(f, modo));
  m.position.set(x, y, z); m.scale.set(vira ? -s : s, s, 1); m.renderOrder = ORDEM[modo] + ordem; m.userData = { nome, larg: (w / PX) * s, alt: (h / PX) * s, some: 1, luz: 0 }; return m;
}
/** Faixa comprida que se repete: morros, campo, capim, parede. v0 e v1 recortam a altura. */
export function faixa(nome, { x0, x1, y, h, passo, ordem = 0, modo = 'fundo', v0 = 0, v1 = 1 }) {
  const t = folhas[nome].t, w = passo ?? ((h / (v1 - v0)) * t.image.width) / t.image.height, m = new THREE.Mesh(chapa(x1 - x0, h, x0 / w, v0, x1 / w, v1, 0, 0), material(nome, modo));
  m.position.set(x0, y, 0); m.renderOrder = ORDEM[modo] + ordem; m.userData = { some: 1, luz: 0 }; m.frustumCulled = false; return m;
}
/** Retângulo de uma cor só, para completar onde o papel acaba. */
export function cor(c, { x0, x1, y0, y1, ordem = 0, modo = 'fundo' }) {
  const m = new THREE.MeshBasicNodeMaterial({ depthWrite: false, depthTest: false, transparent: modo !== 'fundo' }); m.colorNode = vec3(uniform(new THREE.Color(c))).mul(U.tom);
  const o = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), m); o.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0); o.renderOrder = ORDEM[modo] + ordem; o.frustumCulled = false; return o;
}

/** Câmera de teatro: sempre de frente. O que está em z = 0 fica do tamanho certo, sem escorregar. */
export class Camera {
  constructor() { this.c = new THREE.PerspectiveCamera(24, 1, 0.5, 400); this.x = 0; this.larg = 9; this.alt = 6; this.h = 6; this.pe = -1.15; this.alvo = null; this.forma = 1.8; this.treme = 0; this.t = 0; }
  /** Enquadra: centro, largura que tem que caber e altura mínima, em d segundos. */
  quadro(x, larg = 9, alt = 6, d = 1.2) { this.segue = null; this.vai = d > 0 ? { x0: this.x, l0: this.larg, a0: this.alt, x, larg, alt, t: 0, d } : null; if (!d) Object.assign(this, { x, larg, alt }); }
  anda(dt) {
    this.t += dt; const v = this.vai; if (v) { v.t += dt; const u = Math.min(1, v.t / v.d), k = u * u * (3 - 2 * u); this.x = v.x0 + (v.x - v.x0) * k; this.larg = v.l0 + (v.larg - v.l0) * k; this.alt = v.a0 + (v.alt - v.a0) * k; if (u >= 1) this.vai = null; }
    if (this.segue && !v) this.x += (this.segue() - this.x) * -Math.expm1(-3.4 * dt);
    this.treme = Math.max(0, this.treme - dt * 1.6);
    const h = (this.h = Math.max(this.alt, (this.larg * (this.forma < 1 ? 0.84 : 1)) / this.forma)), baixo = (this.baixo = this.pe - Math.max(0, h - 7.5) * 0.36); this.cy = baixo + h / 2; const k = this.treme * 0.09;
    this.c.aspect = this.forma; this.c.position.set(this.x + Math.sin(this.t * 61) * k, this.cy + Math.cos(this.t * 53) * k, h / 2 / Math.tan((12 * Math.PI) / 180)); this.c.updateProjectionMatrix();
  }
  /** Ponto da tela (0 a 1) no palco. */
  mundo(u, v) { return [this.x + (u - 0.5) * this.h * this.forma, this.cy - (v - 0.5) * this.h]; }
  tela(x, y) { return [(x - this.x) / (this.h * this.forma) + 0.5, 0.5 - (y - this.cy) / this.h]; }
}
/** Camada que acompanha a câmera um pouco: f = 1 anda com o chão, f = 0 fica parada no céu, f > 1 passa na frente. */
export class Camada extends THREE.Group {
  constructor(f, horizonte = 1.45) { super(); this.f = f; this.hz = horizonte; }
  ajeita(cam) { const s = (Math.max(cam.h, 4) / 6.4) ** (1 - this.f); this.scale.set(s, s, 1); this.position.set(cam.x - s * cam.x * this.f, this.hz * (1 - s), 0); }
}

// ---- animação de papel: tudo no mesmo relógio, então pausar ou voltar ao começo nunca deixa sobra
const vivos = new Set(), CURVA = { sai: (t) => 1 - (1 - t) ** 3, vai: (t) => t * t * (3 - 2 * t), reto: (t) => t, cai: (t) => t * t, mola: (t) => 1 - Math.exp(-6 * t) * Math.cos(t * 10) };
/** Anima de 0 a 1 em d segundos; f recebe o valor já na curva e o tempo puro. */
export const anima = (d, f, curva = 'vai') => new Promise((ok) => { f(0, 0); vivos.add({ t: 0, d, f, c: CURVA[curva], ok }); });
export const espera = (d) => anima(d, () => {}, 'reto');
/** Espera uma coisa acontecer (ou o tempo máximo passar). */
export const ate = (cond, max = 1e9) => new Promise((ok) => vivos.add({ t: 0, d: max, cond, ok }));
export function andaPapel(dt) {
  for (const a of [...vivos]) {
    if (!vivos.has(a)) continue; a.t += dt; const u = Math.min(1, a.t / a.d);
    if (a.cond) { if (a.cond(a.t) || u >= 1) { vivos.delete(a); a.ok(u < 1); } } else { a.f(u >= 1 ? 1 : a.c(u), u); if (u >= 1) { vivos.delete(a); a.ok(); } }
  }
}
export const paraTudo = () => vivos.clear();
const elastico = (u) => (u >= 1 ? 1 : 1 - Math.exp(-5.5 * u) * Math.cos(u * 12));
/** A peça brota do chão, de y0 até y1 da altura dela. */
export const brota = (m, d = 0.7, de = 0, ate1 = 1) => { const s = Math.abs(m.userData.s0 ??= m.scale.y); m.visible = true; return anima(d, (_, u) => { m.scale.y = s * Math.max(0.001, de + (ate1 - de) * elastico(u)); }, 'reto'); };
/** Aparece crescendo do próprio meio. */
export const estala = (m, d = 0.5) => { const sx = m.scale.x, sy = m.scale.y; m.visible = true; return anima(d, (_, u) => { const k = Math.max(0.001, elastico(u)); m.scale.set(sx * k, sy * k, 1); }, 'reto'); };
export const murcha = (m, d = 0.25) => { const sx = m.scale.x, sy = m.scale.y; return anima(d, (k) => { m.scale.set(sx * (1 - k) || 0.001, sy * (1 - k) || 0.001, 1); }).then(() => m.removeFromParent()); };
/** Chacoalhadinha de quem foi tocado. */
export const treme = (m, k = 0.08, d = 0.6) => { if (m.userData.treme) return; m.userData.treme = true; const r = m.rotation.z; return anima(d, (_, u) => { m.rotation.z = r + Math.sin(u * 22) * k * (1 - u); }, 'reto').then(() => { m.userData.treme = false; }); };
export const pulinho = (m, h = 0.35, d = 0.45) => { if (m.userData.pula) return; m.userData.pula = true; const y = m.position.y, s = m.scale.y; return anima(d, (_, u) => { m.position.y = y + Math.sin(Math.PI * u) * h; m.scale.y = s * (1 + Math.sin(u * Math.PI * 2) * 0.10); }, 'reto').then(() => { m.userData.pula = false; }); };

// ---- pedacinhos que voam: palha, tábua, tijolo, estrela, coração, fumaça
export class Pedacos {
  constructor(cena) { this.cena = cena; this.l = []; this.guardados = {}; this.vivos = {}; }
  /** Pega um pedaço já usado, se houver: criar peça nova no meio da brincadeira dá engasgo. */
  pega(nome, x, y, s, modo, ordem) { const m = this.guardados[nome + modo]?.pop() ?? this.vivos[nome]?.() ?? peca(nome, 0, 0, { py: 0.5, modo }); if (m.userData.fica) m.userData.olha = null; m.renderOrder = ORDEM[modo] + ordem; m.position.set(x, y, 0); m.scale.set(s, s, 1); m.visible = true; if (!m.parent) this.cena.add(m); return m; }
  devolve(m, modo) { m.visible = false; (this.guardados[m.userData.nome + modo] ??= []).push(m); }
  solta(nome, x, y, { vx = 0, vy = 3, g = 9, gira = 0, vida = 1.6, s = 1, cresce = 0, chao = null, modo = 'frente', ordem = 5, rot = 0 } = {}) { if (this.l.length > 130) return; const m = this.pega(nome, x, y, s, modo, ordem); m.rotation.z = rot; m.userData.some = 1; this.l.push({ m, modo, vx, vy, g, gira, vida, t: 0, s, cresce, chao }); return m; }
  anda(dt) {
    this.l = this.l.filter((p) => {
      p.t += dt; p.vy -= p.g * dt; const m = p.m; m.position.x += p.vx * dt; m.position.y += p.vy * dt; if (m.userData.fica) m.userData.olha = Math.sign(p.vx || 1) * 1.0;
      if (p.chao !== null && m.position.y < p.chao && p.vy < 0) { m.position.y = p.chao; p.vy *= -0.34; p.vx *= 0.55; p.gira *= 0.4; }
      m.rotation.z += p.gira * dt; const k = Math.max(0.01, (p.s + p.cresce * p.t) * Math.min(1, p.t * 9 + 0.2)); m.scale.set(k, k, 1); m.userData.some = Math.min(1, (p.vida - p.t) * 3); if (p.t > p.vida) { this.devolve(m, p.modo); return false; } return true;
    });
  }
  limpa() { for (const p of this.l) this.devolve(p.m, p.modo); this.l = []; }
}
