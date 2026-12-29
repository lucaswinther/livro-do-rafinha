// O que as histórias do dia a dia dividem: cômodos do Blender, gente que anda e brincadeiras de toque.
import { peca, faixa, anima, espera, ate, estala, treme, pulinho } from './palco.js';
import { figura } from './figura.js';
import { fx } from './som.js';
import { U } from './tinta.js';
import { acaso } from './historia.js';

export const O = (n, x, y, o) => peca('m-' + n, x, y, o);
/** Cômodo modelado no Blender. itens: [objeto, x, y, tamanho, ordem]. */
export function comodo(J, nome, itens = [], tom = '#ffffff') {
  J.limpa(); J.ceu(false); U.tom.value.set(tom); const f = (J.chao = J.camada(1)); f.add(faixa(nome, { x0: -28.8, x1: 57.6, y: -7.5, h: 22.5, passo: 9.6, ordem: 1 }));
  for (const [n, x, y, s = 1, ordem = 6] of itens) { const o = O(n, x, y, { s, ordem }); f.add(o); J.enfeite(o, () => { fx('plim'); treme(o, 0.05); }); } return f;
}
export const olha = (J, x = 0.1, larg = 11, alt = 7.3) => { J.cam.quadro(x, larg, alt, 0); J.cam.pe = -1.8; };
/** Alguém do elenco em cena. */
export const gente = (J, n, x, y = -0.5, o = {}) => { const g = figura(n, x, y, o); J.chao.add(g); J.enfeite(g, () => { fx('risada'); g.userData.feliz = true; espera(1.6).then(() => { g.userData.feliz = false; }); }); return g; };
/** A Paçoca e a Panqueca, lado a lado. */
export const caes = (J, x, y = -0.55, d = 1.7) => ['caramelo', 'tigrada'].map((n, i) => { const g = figura(n, x + i * d, y - i * 0.12, { z: -0.3 + i * 0.1 }); J.chao.add(g); J.enfeite(g, () => { fx('au'); pulinho(g, 0.3); g.userData.feliz = true; espera(1.6).then(() => { g.userData.feliz = false; }); }); return g; });
export const anda = (o, x, v = 2.6) => { const a = o.position.x; return anima(Math.max(0.2, Math.abs(x - a) / v), (k) => { o.position.x = a + (x - a) * k; }, 'reto'); };
/** Move uma peça até (x, y) num arquinho. */
export const leva = (o, x, y, d = 0.6, alto = 0.9, s = null) => { const a = o.position.x, b = o.position.y, r = o.scale.y; return anima(d, (k, u) => { o.position.set(a + (x - a) * k, b + (y - b) * k + Math.sin(Math.PI * u) * alto, 0); if (s) o.scale.set(r + (s - r) * k, r + (s - r) * k, 1); }); };
export const gotas = (J, x, y, n, l = 0.6, v = 2) => { for (let i = 0; i < n; i++) J.ped.solta('gota', x + acaso(-l, l), y + acaso(-0.3, 0.3), { vx: acaso(-v, v), vy: acaso(1, 3.5), vida: 0.9, s: 0.8 }); };
export const bolhas = (J, x, y, n, l = 0.8) => { for (let i = 0; i < n; i++) J.ped.solta('sabao', x + acaso(-l, l), y + acaso(-0.4, 0.5), { vx: acaso(-0.8, 0.8), vy: acaso(0.6, 2), g: -0.4, vida: 1.6, s: acaso(0.25, 0.6) }); };
/** Coloca uma peça na cena com um estalinho. */
export const poe = (J, n, x, y, o = {}) => { const p = O(n, x, y, o); J.chao.add(p); estala(p, 0.45); return p; };
/** Festa do fim: confete no toque, a frase final e mais um pouquinho de confete. */
export async function fimDeFesta(J, fala, fim) {
  fx('vitoria'); J.confete(0, 30); J.livre((x, y) => { J.confete(x, 10, y); fx('estrela'); }); await J.narra(fala); for (let i = 0; i < 3; i++) { J.confete(J.cam.x + acaso(-4, 4), 12); await espera(0.5); } await J.narra(fim);
}
/** Cada bichinho faz a sua voz: G = figuras, S = sons. Termina quando todos cantaram (depois do primeiro toque o jogo segue sozinho). */
export async function vozes(J, G, S, cada = () => {}) {
  let n = 0; const faz = (g, i) => { fx(S[i]); pulinho(g, 0.3); g.userData.feliz = true; espera(1.4).then(() => { g.userData.feliz = false; }); cada(g, i); }, ja = new Set();
  const A = G.map((g, i) => J.alvo(g, () => { faz(g, i); if (!ja.has(g)) { ja.add(g); n++; } })); J.dica(() => { const g = G.find((k) => !ja.has(k)); return g ? [g.position.x, g.position.y + 0.9 * Math.abs(g.scale.y)] : null; }); await ate(() => n >= G.length); A.forEach((a) => a.fora()); J.dica(null); G.forEach((g, i) => J.enfeite(g, () => faz(g, i))); await espera(0.7);
}
