// Peças comuns das histórias de herói: brilhos, fumacinha, corridas de fundo, voo e a turma toda.
import { murcha, ate } from './palco.js';
import { fx } from './som.js';
import { acaso } from './historia.js';
import { O, comodo } from './comodo.js';

export const brilho = (J, x, y, n = 3) => { for (let i = 0; i < n; i++) J.ped.solta('estrela', x + acaso(-0.4, 0.4), y + acaso(-0.4, 0.4), { vx: acaso(-0.9, 0.9), vy: acaso(-0.6, 0.8), g: 0.6, vida: 0.8, s: acaso(0.2, 0.4) }); };
export const fumaca = (J, x, y, n = 8, l = 0.8, s = 0.7) => { for (let i = 0; i < n; i++) J.ped.solta('fumaca', x + acaso(-l, l), y + acaso(-0.3, l), { vx: acaso(-0.8, 0.8), vy: acaso(0.2, 1.4), g: 0, vida: 0.9, s, cresce: 0.8 }); };
export const rua = (J, itens = [['arvore', -4.5, 0.15, 0.95, 18]]) => comodo(J, 'rua', itens);
export const feliz = (...G) => { for (const g of G.flat()) g.userData.feliz = true; };
export const calmo = (...G) => { for (const g of G.flat()) g.userData.feliz = false; };
/** Troca de cara: várias peças no mesmo lugar, só uma aparece. */
export function caras(J, nomes, x, y, o = {}) { const P = Object.fromEntries(nomes.map((n) => [n, O(n, x, y, o)])), k = { x, y, s: o.s ?? 1, gira: 0, P, mostra(n) { for (const [m, q] of Object.entries(P)) q.visible = m === n; return k; } }; J.chao.add(...Object.values(P)); J.vive(() => { for (const q of Object.values(P)) { q.position.x = k.x; q.position.y = k.y; q.scale.setScalar(k.s); q.rotation.z = k.gira; } }); return k.mostra(nomes[0]); }
/** Corrida ou voo para a direita: pega o que estiver no caminho; cada toque dá um impulso. Vai sozinha até o fim depois do primeiro toque. */
export async function viagem(J, { fim, vel = 3, item, n = 8, y0 = 1.4, faixaY = [0.5, 2.3], voa = true, onde, s = 0.8, noAr = 0.9, impulso = 2.1, corre = 1 }) {
  const V = { x: 0, y: y0, vy: 0, v: 0, solto: false, turbo: 0, pegou: 0 }, L = Array.from({ length: n }, (_, i) => { const o = O(item, 4.5 + i * (fim - 5) / (n - 1), y0 + noAr + Math.sin(i * 1.4) * 0.7, { s, py: 0.5, ordem: 95 }); J.chao.add(o); return { o, y: o.position.y }; });
  J.vive((t, dt) => {
    V.turbo = Math.max(0, V.turbo - dt); V.v += ((V.solto && V.x < fim ? vel * (V.turbo > 0 ? 1 + 0.5 * corre : 1) * Math.min(1, 0.15 + (fim - V.x) * 0.5) : 0) - V.v) * Math.min(1, dt * 2.5); V.x = Math.min(fim, V.x + V.v * dt); if (V.x >= fim) V.v = 0; if (V.solto && voa) { V.vy -= 3 * dt; V.y = Math.min(faixaY[1], Math.max(faixaY[0], V.y + V.vy * dt)); if (V.y <= faixaY[0] || V.y >= faixaY[1]) V.vy = 0; } onde(V, t, dt);
    L.forEach((k, i) => { if (k.foi) return; k.o.position.y = k.y + Math.sin(t * 2.4 + i) * 0.12; k.o.rotation.z = Math.sin(t * 2 + i) * 0.12; if (k.o.position.x < V.x + 0.9) { k.foi = true; V.pegou++; fx('estrela'); J.estrelas(k.o.position.x, k.o.position.y, 7); murcha(k.o, 0.15); } });
  });
  V.vai = async (som = 'pulo') => { V.solto = true; const l = J.livre(() => { V.turbo = 0.8; if (voa) V.vy = Math.min(2.6, V.vy + impulso); fx(som); brilho(J, V.x, V.y, 3); }); J.dica(() => [V.x + 1.6, V.y + 0.7]); await ate(() => V.x >= fim - 0.08); l.fora(); J.dica(null); V.solto = false; };
  return V;
}
