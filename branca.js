// Branca de Neve: o espelho que fala, a casinha dos sete anõezinhos e a maçã do soninho.
import { cena, um, puf, quem, deitado, levanta, zzz, anima, espera, estala, murcha, treme, pulinho, figura, fx, toca, acaso, coracoes, todas, O, anda, leva, poe, vozes, fimDeFesta, brilho, feliz, calmo } from './encanto.js';

const CORES = ['#ef5350', '#ff9a3c', '#ffd23f', '#66bb5a', '#4fb6ea', '#7a6fe0', '#ff8fc0'];
export async function branca(J) { await espelho(J); await casinha(J); await bagunca(J); await anoes(J); await maca(J); }

async function espelho(J) {
  let b, r, e; const { rafa } = J; await cena(J, 'salao', () => { e = O('espelho-magico', 4.2, -0.3, { s: 1.0, ordem: 30 }); J.chao.add(e); b = quem(J, 'branca', -0.9, 0.3); r = quem(J, 'rainha', 1.9, 0.5); rafa.poe(-3.6, -0.6, 0.6); });
  await J.narra('Era uma vez a Branca de Neve!'); feliz(b); await J.narra('E esta é a rainha, com o espelho que fala!'); calmo(b); J.narra('Toca no espelho mágico!'); await um(J, 4.2, 1.5, 'estrela', 1.5, 2); treme(e, 0.05); brilho(J, 4.2, 1.6, 10); await J.narra('A mais querida é a Branca de Neve!'); r.userData.olha = -0.5; r.userData.humor = 'triste'; fx('ops'); await J.narra('A rainha ficou com ciúme…'); b.userData.olha = -1; rafa.olha = -0.8; J.narra('E a Branca foi passear na floresta!'); rafa.vai(-7, 3.4); await anda(b, -5, 3);
}
async function casinha(J) {
  let b, c; const { rafa } = J, X = 2.2; await cena(J, 'floresta', () => { c = O('casinha-anoes', X, -0.75, { s: 1.15, ordem: 30 }); J.chao.add(c); b = quem(J, 'branca', -1.6, 0.6, -0.6); rafa.poe(-3.9, -0.6, 0.6); });
  await J.narra('Olha! Uma casinha bem pequenina!'); J.narra('Toca na porta!'); await um(J, X, 0.3, 'toc', 1.8); treme(c, 0.03); await espera(0.4); fx('toc'); await J.narra('Toc, toc, toc! Tem alguém aí?'); b.userData.olha = 0.9; await Promise.all([rafa.vai(-0.6, 3), anda(b, 0.5, 3)]);
}
async function bagunca(J) {
  let b, v, L; const { rafa } = J; await cena(J, 'cozinha', () => { b = quem(J, 'branca', 3.2, -0.5, -0.4); rafa.poe(-4.2, -0.6, 0.6); L = [[-2.4, -0.7], [-0.7, -1.1], [0.8, -0.6], [1.9, -1.15]].map(([x, y]) => { const o = O('sujeira', x, y, { s: 1.25, py: 0.5, ordem: 60 }); J.chao.add(o); return { o, x, y }; }); v = O('vassoura', 1.9, -0.4, { s: 0.8, modo: 'frente', ordem: 30 }); J.chao.add(v); });
  fx('ops'); await J.narra('Xiii! Que bagunça!'); J.narra('Toca na sujeira pra arrumar a casinha!'); await todas(J, L, async (k) => { await leva(v, k.x + 0.3, k.y, 0.3, 0.4); fx('sopro'); treme(v, 0.3, 0.4); murcha(k.o, 0.35); J.estrelas(k.x, k.y, 8); await espera(0.35); }, 2); feliz(b); rafa.humor = 'festa'; fx('vitoria'); J.confete(0, 16); await J.narra('Ficou tudo limpinho!');
}
async function anoes(J) {
  let b, A; const { rafa } = J; await cena(J, 'brincar', () => { A = CORES.map((c, i) => { const y = i % 2 ? -1.05 : -0.35, g = figura('anao', -2.1 + i * 0.98, y, { roupa: c, humor: 'dorme', s: 0.86, z: i % 2 ? 0.3 : -0.5 }); J.chao.add(g); return { o: g, x: g.position.x, y: y + 0.95 }; }); b = quem(J, 'branca', 5.0, -0.5, -0.4, { s: 0.95 }); rafa.poe(-4.3, -0.6, 0.6); J.vive(() => { if (Math.random() < 0.03) { const k = A[Math.floor(acaso(0, 7))]; if (!k.foi) zzz(J, k.x, 1.9); } }); }, { larg: 12.6, som: 'ninar' });
  fx('ronco'); await J.narra('São os sete anõezinhos! Estão dormindo!'); J.narra('Toca neles pra acordar!'); await todas(J, A, async (k, i) => { k.o.userData.humor = ''; fx(i % 2 ? 'boing' : 'risada'); pulinho(k.o, 0.5); feliz(k.o); J.estrelas(k.x, k.y + 1, 6); await espera(0.35); }, 1.1); toca('festa'); feliz(b); rafa.humor = 'festa'; J.confete(0.5, 20); await J.narra('Bom dia! Você quer morar com a gente?'); coracoes(J, 2, 3, 12); await J.narra('Oba! Agora a Branca tem sete amigos!');
}
async function maca(J) {
  let b, r, m, A, c; const { rafa } = J, X = 0.6; await cena(J, 'floresta', () => { b = quem(J, 'branca', -0.6, 0.6, -0.6); r = quem(J, 'rainha', 3.2, -0.6, -0.5); m = O('macazinha', 1.9, 0.85, { s: 0.8, py: 0.5, modo: 'frente', ordem: 30 }); J.chao.add(m); rafa.poe(-3.7, -0.6, 0.6); });
  await J.narra('A rainha trouxe uma maçã mágica!'); await leva(m, -0.1, 1.5, 0.7, 0.6); fx('nhac'); await J.narra('Nhac! A maçã dava um soninho…'); m.visible = false; b.userData.humor = 'dorme'; toca('ninar'); await espera(0.5);
  await cena(J, 'floresta', () => { c = O('cama-flores', X, -0.95, { s: 1.15, ordem: 60 }); J.chao.add(c); b = deitado(J, 'branca', X + 1.75, 0.55); A = CORES.slice(0, 6).map((q, i) => { const g = figura('anao', i < 3 ? -4.2 + i * 1.05 : 3.1 + (i - 3) * 1.05, i % 2 ? -1.0 : -0.5, { roupa: q, humor: 'triste', s: 0.8, z: i % 2 ? 0.3 : -0.4 }); g.userData.olha = i < 3 ? 0.6 : -0.6; J.chao.add(g); return g; }); rafa.poe(-5.4, -0.5, 0.6); J.vive(() => { if (b.userData.humor === 'dorme' && Math.random() < 0.02) zzz(J, X - 1.3, 1.6); }); }, { larg: 13.4, som: 'ninar' });
  await J.narra('A Branca de Neve dormiu!'); J.narra('Toca nela pra maçã pular fora!'); await um(J, X - 0.6, 0.7, 'boing', 2.6, 1.6); const q = poe(J, 'macazinha', X - 0.8, 1.2, { s: 0.7, py: 0.5, modo: 'frente', ordem: 30 }); await anima(0.9, (k, u) => { q.position.set(X - 0.8 + 3.5 * u, 1.2 + Math.sin(Math.PI * u) * 3 - 1.6 * u, 0); q.rotation.z = -8 * u; }, 'reto'); murcha(q); toca('festa'); await levanta(b, X, 0.1); feliz(b, A); for (const g of A) { g.userData.humor = ''; pulinho(g, 0.5); } rafa.humor = 'festa'; J.confete(X, 24); await J.narra('Ela acordou! Viva!');
  r = quem(J, 'rainha', 8, -0.6, -0.9, { z: -0.9 }); await anda(r, 2.7, 4); r.userData.humor = 'triste'; await J.narra('Desculpa, Branca! Eu fui boba.'); r.userData.humor = ''; feliz(r); coracoes(J, 1.7, 3.4, 16); await fimDeFesta(J, 'E todos viraram amigos!', 'Fim! Viva a Branca de Neve!');
}
