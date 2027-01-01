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

/** Vira a página e monta a cena. */
export const cena = (J, sala, monta, { x = 0, larg = 11.6, alt = 7.8, som = 'feliz', tom, itens = [] } = {}) => J.pagina(() => { comodo(J, sala, itens, tom); J.rafa.semSombra = false; olha(J, x, larg, alt); toca(som); monta(); });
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
