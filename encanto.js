// O que as histórias da gaveta "Era uma vez" dividem: fadas, varinha, dança, voo e soninho.
import * as THREE from 'three/webgpu';
import { anima, espera, estala, murcha, treme, pulinho, brota } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso, clima } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, poe, gotas, bolhas, caes, vozes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, feliz, calmo, viagem } from './super.js';
export { anima, espera, estala, murcha, treme, pulinho, brota, figura, fx, toca, acaso, clima, toques, coracoes, todas, O, comodo, olha, gente, anda, leva, poe, gotas, bolhas, caes, vozes, fimDeFesta, brilho, fumaca, feliz, calmo, viagem };

/** Vira a página e monta a cena. frente: peça que emoldura os dois lados, mais perto da câmera; ar: o que flutua na cena. */
export const cena = (J, sala, monta, { x = 0, larg = 11.6, alt = 7.8, som = 'feliz', tom, itens = [], frente, ar } = {}) => J.pagina(() => {
  comodo(J, sala, itens, tom); J.rafa.semSombra = false; olha(J, x, larg, alt); J.cam.pe = -2.4; toca(som); let t = 0; J.cam.segue = () => x + Math.sin(t * 0.38) * 0.32; J.vive((_, dt) => { t += dt ?? 1 / 60; J.cam.pe = Math.max(-2.4, Math.max(0, J.cam.h - 7.5) * 0.36 - 7.35); });
  if (frente) moldura(J, frente, x); if (ar) flutua(J, ar); monta();
});
/** Folhas, cortinas ou pedras grandes nos cantos da tela: passam mais depressa que o chão quando a câmera anda. */
function moldura(J, n, x) {
  const alto = n === 'frente-cortina', L = [-1, 1].map((e) => { const o = O(n, 0, 0, { s: alto ? 0.9 : 0.95, vira: e > 0, modo: 'frente', ordem: 40 }); J.chao.add(o); return o; });
  const poe1 = () => { const c = J.cam, m = c.h * c.forma / 2; L.forEach((o, i) => { const e = i ? 1 : -1; o.position.set(c.x + e * (m - 0.25) - (c.x - x) * 0.9, alto ? c.baixo + c.h - o.userData.alt + 0.5 : c.baixo - 0.55, 0); }); }; J.vive(poe1);
}
const AR = { brilho: ['estrela', 0.10, 0.35, 0.16], petala: ['m-petala', 0.05, -0.7, 0.6], bolha: ['sabao', 0.10, 0.8, 0.22], neve: ['m-cristal', 0.12, -0.9, 0.15] };
function flutua(J, n) { const [peca, k, vy, s] = AR[n], sobe = vy > 0; J.vive(() => { if (Math.random() < k) J.ped.solta(peca, J.cam.x + acaso(-7, 7), sobe ? acaso(-0.8, 3.5) : 6.2, { vx: acaso(-0.3, 0.3), vy, g: 0.02, gira: acaso(-0.6, 0.6), vida: sobe ? 2.6 : 6, s: s * acaso(0.7, 1.3) }); }); }
/** Objeto encantado (ou bichinho de papel) que respira, dá pulinho e responde ao toque. */
export function amigo(J, n, x, y, s = 1, { frente = true, som = 'risada', voa = 0, vira = false, ordem = 8 } = {}) {
  const o = O(n, x, y, { s, vira, modo: frente ? 'frente' : 'fundo', ordem: frente ? ordem : 60 }), f = Math.random() * 6, e = vira ? -1 : 1; J.chao.add(o); o.y0 = y; o.som = som;
  J.vive((t) => { if (!o.parent || o.userData.murcha) return; o.scale.x = e * s * (1 + Math.sin(t * 2.6 + f) * 0.025); if (!o.userData.treme) o.rotation.z = Math.sin(t * 1.7 + f) * 0.035; if (voa && !o.solto) o.position.y = o.y0 + Math.sin(t * 2 + f) * voa; });
  J.enfeite(o, () => { fx(som); pulinho(o, 0.3); }); return o;
}
/** Alguém fala: o personagem se anima enquanto a voz conta. */
export const fala = async (J, g, txt) => { if (g.boneco) { const a = g.userData.feliz; if (g.userData.humor !== 'triste') g.userData.feliz = true; await J.narra(txt); g.userData.feliz = a; } else { fx(g.som ?? 'plim'); pulinho(g, 0.35); await J.narra(txt); } };
/** Todo mundo pula e toca música. */
export const festa = async (J, G, n = 5) => { for (let i = 0; i < n; i++) { G.forEach((g, k) => { if ((k + i) % 2) pulinho(g, 0.45); }); fx(i % 2 ? 'pandeiro' : 'zabumba'); J.confete(acaso(-4, 4), 7); await espera(0.45); } };
/** Passarinhos voando em volta. */
export const passaros = (J, n = 2, x = 0, y = 3.4) => Array.from({ length: n }, (_, i) => { const g = figura('passarinho', x, y, { sombra: false, z: 0.2 }); J.chao.add(g); J.vive((t) => { if (g.pousa) return; const u = t * 0.7 + i * 3.1; g.position.set(x + Math.sin(u) * (3.4 + i * 0.5), y + Math.sin(u * 2.1) * 0.5 + i * 0.4, 0.2); g.userData.olha = Math.cos(u) > 0 ? 1 : -1; }); J.enfeite(g, () => fx('piu')); return g; });
/** Some numa nuvem e aparece outro no lugar. */
export const vira = (J, o, n, x, lado, y = -0.5, op) => { puf(J, x, y + 1.2, 18); tira(o); const g = quem(J, n, x, lado, y, op); estala(g); return g; };
/** Um toque só, com a mãozinha em (x, y). */
export const um = (J, x, y, som = 'plim', lx = 1.5, ly = lx) => toques(J, { x, y, lx, ly }, 1, () => [x, y - 0.1], () => fx(som));
export const puf = (J, x, y, n = 16) => { fumaca(J, x, y, n, 0.9); J.estrelas(x, y + 0.4, 16); };
/** Personagem já olhando para um lado. */
export const quem = (J, n, x, lado = 0, y = -0.5, o = {}) => { const g = gente(J, n, x, y, o); g.userData.olha = lado; return g; };
/** Muda a cor da roupa de quem já está em cena. */
export const tinge = (g, c) => g.boneco.a.suit.forEach((m) => { m.userData.roupa = new THREE.Color(c); });
export const tira = (g) => { g.solta?.(); g.removeFromParent(); };
/** Fada flutuando, soltando brilhos. */
export function fada(J, x, y = 0.1, lado = -0.5) { const f = figura('fada', x, y, { sombra: false }); f.userData.olha = lado; J.chao.add(f); f.alto = y; J.vive((t) => { f.position.y = f.alto + Math.sin(t * 2) * 0.1; if (Math.random() < 0.15) brilho(J, f.position.x, f.position.y + 1.5, 1); }); return f; }
/** A varinha mágica: um toque e os brilhos voam até (X, Y). */
export async function varinha(J, x, y, X, Y) {
  const v = poe(J, 'varinha', x, y, { s: 0.85, modo: 'frente', ordem: 30 }); v.rotation.z = 0.3; await um(J, x - 0.2, y + 0.95, 'estrela', 1.4); await anima(0.6, (k, u) => { v.rotation.z = 0.3 + Math.sin(Math.PI * u * 2) * 0.6; });
  for (let i = 0; i < 12; i++) { brilho(J, x - 0.2 + (X - x + 0.2) * i / 11, y + 1 + (Y - y - 1) * i / 11, 3); await espera(0.05); } fx('vitoria'); murcha(v);
}
/** Dois amigos rodando no salão. */
export const danca = (J, a, b, X, d = 2.4, R = 1.15) => { const ya = a.position.y, yb = b.position.y; return anima(d, (_, u) => { const f = Math.PI + u * Math.PI * 4, h = Math.abs(Math.sin(u * Math.PI * 8)) * 0.16; a.position.set(X + Math.cos(f) * R, ya + h, Math.sin(f) * 0.5 - 0.3); b.position.set(X - Math.cos(f) * R, yb + h, -Math.sin(f) * 0.5 - 0.3); a.userData.olha = Math.cos(f) > 0 ? -0.7 : 0.7; b.userData.olha = -a.userData.olha; if (Math.random() < 0.12) J.ped.solta('nota', X + acaso(-2, 2), 2.6, { vx: acaso(-0.5, 0.5), vy: 1.4, g: 0, vida: 1.3, s: 0.8 }); }, 'reto'); };
/** Deitado na caminha, com a cabeça para a esquerda. */
export const deitado = (J, n, x, y, o = {}) => { const g = figura(n, x, y, { sombra: false, humor: 'dorme', z: 0, ...o }); g.rotation.z = Math.PI / 2; J.chao.add(g); return g; };
export const zzz = (J, x, y) => J.ped.solta('zzz', x, y, { vx: 0.3, vy: 0.8, g: 0, vida: 1.6 });
/** Levanta da caminha e fica de pé em x. */
export const levanta = async (g, x, y = -0.5) => { g.userData.humor = ''; const a = g.position.x, b = g.position.y; fx('pulo'); await anima(0.8, (k, u) => { g.rotation.z = Math.PI / 2 * (1 - k); g.position.x = a + (x - a) * k; g.position.y = b + (y - b) * k + Math.sin(Math.PI * u) * 1.2; }); };
