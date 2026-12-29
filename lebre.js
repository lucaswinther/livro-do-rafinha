// A lebre e a tartaruga: a lebre dorme no meio da corrida e o Tito, devagar e sempre, chega primeiro.
import { anima, espera, ate, estala, murcha, treme, pulinho, brota } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, poe, gotas, caes, vozes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, feliz, calmo, viagem } from './super.js';

export async function lebre(J) { await aposta(J); await corrida(J); await premio(J); }

async function aposta(J) {
  let L, T, b; const { rafa } = J; await J.pagina(() => { comodo(J, 'floresta'); b = O('bandeira-largada', 1.2, -0.5, { s: 1.15, ordem: 24 }); J.chao.add(b); L = gente(J, 'lebre', 2.2, -0.5); L.userData.olha = -0.3; T = gente(J, 'jabuti', 0.1, -0.55); T.userData.olha = 0.4; rafa.poe(-3.0, -0.6, 0.6); olha(J, 0, 11.8); toca('feliz'); });
  await J.narra('Essa é a lebre. Ela corre muito!'); fx('vento'); L.userData.olha = 1.1; await anda(L, 4.8, 9); L.userData.olha = -1.1; await anda(L, 2.2, 9); L.userData.olha = -0.3; feliz(L); await J.narra('Eu sou a mais rápida da floresta!'); calmo(L); J.narra('E esse é o Tito, a tartaruga! Toca nele!'); await vozes(J, [T], ['boing']); await J.narra('Eu ando devagar, mas eu não desisto!');
  L.userData.feliz = true; await J.narra('Vamos apostar uma corrida?'); calmo(L); L.userData.olha = T.userData.olha = 1.0; J.narra('Toca na bandeira pra começar!'); await toques(J, { x: 1.2, y: 2.6, lx: 2.6, ly: 1.3 }, 1, () => [1.2, 2.7], () => fx('buzina')); treme(b, 0.05); J.confete(1.2, 14); await J.narra('Um, dois, três e já!'); fx('vento'); fumaca(J, 2.2, 0, 10); anda(L, 11, 12); await anda(T, 1.6, 0.9);
}

async function corrida(J) {
  let V, T, L, foi = 0; const { rafa, cam } = J, FIM = 30, M = 15; await J.pagina(() => { comodo(J, 'floresta', [['arvore', M + 1.4, 0.1, 1.05, 18]]); J.chao.add(O('chegada', FIM + 1.2, -0.5, { s: 1.15, ordem: 24 })); T = figura('jabuti', 0, -0.6, { z: 0.2 }); T.userData.olha = 1.0; L = figura('lebre', M, -0.35, { humor: 'dorme' }); L.userData.olha = 0.2; J.chao.add(T, L); rafa.poe(-1.8, -0.55, 1); olha(J, 1.2, 11.2, 7.6); cam.segue = () => Math.min(T.position.x + 1.2, FIM); toca('feliz');
    viagem(J, { fim: FIM, vel: 3.0, item: 'coracao', n: 8, y0: 0.2, noAr: 1.6, s: 0.6, voa: false, onde: (q, t) => { V = q; T.position.x = q.x; T.position.y = -0.6 + Math.abs(Math.sin(q.x * 2.4)) * 0.07; rafa.x = q.x - 1.9; rafa.v = q.v; rafa.olha = q.v > 0.5 ? 1.5 : 0.9; if (!foi && Math.random() < 0.03) J.ped.solta('zzz', M + 0.4, 2, { vx: 0.3, vy: 0.8, g: 0, vida: 1.6 }); if (!foi && q.x > FIM - 5) { foi = 1; L.userData.humor = ''; L.userData.olha = 1.1; fx('ops'); } if (foi && L.position.x < FIM - 2.6) L.position.x = Math.min(FIM - 2.6, L.position.x + 0.13); } }); });
  await J.narra('A lebre foi tão rápida que parou pra dormir!'); J.narra('Vai, Tito! Toca pra ele andar!'); const v = V.vai('passo'); await ate(() => T.position.x > 5); J.narra('Devagar e sempre!'); await ate(() => T.position.x > M - 1.5); J.narra('Ela está dormindo!'); await v; T.userData.feliz = true; rafa.humor = 'festa'; J.confete(FIM, 34); fx('vitoria'); await J.narra('O Tito ganhou! O Tito ganhou!'); L.userData.humor = 'triste';
}

async function premio(J) {
  let L, T; const { rafa } = J; await J.pagina(() => { comodo(J, 'floresta'); T = gente(J, 'jabuti', 0.2, -0.55); T.userData.olha = 0.3; L = gente(J, 'lebre', 2.7, -0.5, { humor: 'triste' }); L.userData.olha = -0.5; rafa.poe(-2.4, -0.6, 0.6); olha(J, 0.1, 11.5); toca('feliz'); });
  const m = poe(J, 'medalha', 0.2, 3.4, { s: 0.9, py: 0.5, modo: 'frente', ordem: 20 }); fx('estrela'); J.narra('A medalha é do Tito! Toca na medalha!'); await toques(J, { x: 0.2, y: 3.4, lx: 1.2, ly: 1.2 }, 1, () => [0.2, 3.3], () => fx('pega')); await leva(m, 0.2, 0.30, 0.6, 0.2, 0.36); fx('vitoria'); J.confete(0.2, 24); feliz(T); await J.narra('Parabéns, Tito!'); await J.narra('Desculpa, Tito! Eu não vou mais me gabar!'); L.userData.humor = ''; feliz(L); pulinho(L, 0.4); coracoes(J, 1.5, 2.4, 12);
  J.narra('Toca nos dois pra eles pularem!'); await vozes(J, [T, L], ['boing', 'pulo'], (g) => { if (g === T) { const y = m.position.y; anima(0.45, (_, u) => { m.position.y = y + Math.sin(Math.PI * u) * 0.3; }); } }); feliz(T, L); rafa.humor = 'festa'; await fimDeFesta(J, 'Devagarinho também se chega longe!', 'Fim! Viva o Tito e a lebre!');
}
