// O Curupira: pegadas viradas para trás levam ao guardião da mata, e juntos eles plantam árvores para os bichos.
import { anima, espera, ate, estala, murcha, treme, pulinho, brota } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, poe, gotas, caes, vozes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, feliz, calmo, viagem } from './super.js';


export async function curupira(J) { await pegadas(J); await guarda(J); await planta(J); await festa(J); }

async function pegadas(J) {
  let P; const { rafa } = J; await J.pagina(() => { comodo(J, 'floresta'); caes(J, -5.0, -0.7, 1.5); rafa.poe(-1.9, -0.55, 0.6); olha(J, 0.1, 12.2); toca('feliz'); });
  await J.narra('O Rafinha foi passear na mata!'); P = [-0.3, 1.2, 2.7, 4.2].map((x, i) => { const o = O('pegada', x, -0.15 - (i % 2) * 0.5, { s: 0.75, py: 0.5, ordem: 60 + i }); o.rotation.z = Math.PI / 2; J.chao.add(o); estala(o); return { o, x, y: o.position.y }; }); fx('estrela'); await J.narra('Olha! Pegadas no chão!'); J.narra('De quem será? Toca nas pegadas!'); await todas(J, P.slice(0, 3), async (k) => { fx('fareja'); treme(k.o, 0.15, 0.4); J.estrelas(k.x, k.y, 6); await espera(0.3); }, 2.2);
  rafa.olha = -0.6; await J.narra('Elas apontam pra lá…'); rafa.olha = 0.9; fx('assobio'); await J.narra('Mas o assobio veio de cá!'); await J.narra('Que pegadas malucas!'); await rafa.vai(4.8, 4);
}

async function guarda(J) {
  let C, a; const { rafa } = J, X = 1.8; await J.pagina(() => { comodo(J, 'floresta'); C = figura('curupira', X, -0.55, { z: -0.9 }); C.userData.olha = 0; C.visible = false; J.chao.add(C); a = O('arvorona', X, -0.95, { s: 1.0, ordem: 60 }); J.chao.add(a); rafa.poe(-2.6, -0.6, 0.6); olha(J, 0, 11.4, 7.8); toca('feliz'); J.vive((t) => { if (!a.userData.treme && !a.foi) a.rotation.z = Math.sin(t * 2) * 0.01; }); });
  fx('assobio'); J.narra('Tem alguém atrás da árvore! Toca nela!'); await toques(J, { x: X, y: 1.2, lx: 1.8, ly: 2.4 }, 1, () => [X, 0.9], () => fx('folha')); a.foi = true; await treme(a, 0.06, 0.6); C.visible = true; C.userData.olha = -1; await anda(C, -0.4, 3.2); C.position.z = 0.3; C.userData.olha = 0.1; feliz(C); fx('vitoria'); J.confete(-0.4, 14); await J.narra('Oi! Eu sou o Curupira!'); calmo(C); C.userData.olha = 1.4; await J.narra('Olha os pés dele! São virados pra trás!'); C.userData.olha = 0.1; await J.narra('Eu cuido da mata e dos bichinhos!');
  J.narra('Toca no Curupira pra ele assobiar!'); await vozes(J, [C], ['assobio'], () => { for (let i = 0; i < 5; i++) J.ped.solta('nota', -0.4 + acaso(-0.5, 0.5), 2.2, { vx: acaso(-0.8, 0.8), vy: 1.6, g: 0, vida: 1.3, s: 0.8 }); }); const b = figura('passarinho', 8, 3.0, { s: 1.2 }), l = figura('leitoa', 8, -0.7, { s: 0.85 }); J.chao.add(b, l); anima(1.4, (k) => { b.position.x = 8 - 5.6 * k; }); await anda(l, 3.9, 5); l.userData.olha = -0.6; feliz(l, b); rafa.humor = 'festa'; await J.narra('Os bichinhos vieram correndo!');
}

async function planta(J) {
  let C, T; const { rafa } = J, X = [-0.6, 1.6, 3.8]; await J.pagina(() => { comodo(J, 'floresta', [['tronco-caido', 0.8, -0.1, 0.7, 18]]); T = X.map((x, i) => { const o = O('terra', x, -0.85, { s: 0.6, ordem: 60 + i }); J.chao.add(o); return { o, x, y: -0.4 }; }); C = gente(J, 'curupira', -2.0, -0.55); C.userData.olha = 0.5; rafa.poe(-3.9, -0.6, 0.6); olha(J, 0.1, 12); toca('feliz'); });
  C.userData.humor = 'triste'; await J.narra('Aqui faltam árvores pros passarinhos!'); C.userData.humor = ''; J.narra('Vamos plantar! Toca na terra!'); const M = []; await todas(J, T, async (k) => { fx('pulo'); const o = O('mudinha', k.x, -0.7, { s: 0.9, ordem: 66 + M.length }); M.push(o); J.chao.add(o); await brota(o); fx('estrela'); J.estrelas(k.x, 0.2, 7); }, 1.8); feliz(C); fx('assobio'); await J.narra('Agora o Curupira faz mágica!');
  for (let i = 0; i < 3; i++) { const x = M[i].position.x; murcha(M[i], 0.2); const o = O('arvorona', x, -0.8, { s: [0.68, 0.8, 0.68][i], ordem: 70 + i }); J.chao.add(o); fx('boing'); brota(o, 1); fumaca(J, x, 0, 8); J.estrelas(x, 2, 10); await espera(0.45); } fx('vitoria'); J.cam.treme = 0.2; rafa.humor = 'festa'; await J.narra('Uau! Viraram árvores grandonas!');
}

async function festa(J) {
  let C, G; const { rafa } = J; await J.pagina(() => { comodo(J, 'floresta', [['arvorona', -4.6, 0.0, 0.85, 18], ['arvorona', 4.8, 0.0, 0.85, 18]]); C = gente(J, 'curupira', 0.9, -0.55); C.userData.olha = -0.2; G = [gente(J, 'leitoa', 3.3, -0.6), gente(J, 'gato', -3.2, -0.6), gente(J, 'passarinho', 2.4, 2.8, { s: 1.2 })]; G[0].userData.olha = -0.5; G[1].userData.olha = 0.5; rafa.poe(-1.1, -0.6, 0.3); olha(J, 0, 12.4); toca('festa'); });
  J.narra('Toca nos bichinhos pra fazer festa!'); await vozes(J, G, ['oinc', 'miau', 'piu'], (g) => coracoes(J, g.position.x, g.position.y + 1.8, 4)); feliz(C, G); rafa.humor = 'festa'; coracoes(J, 0, 2.6, 12); await fimDeFesta(J, 'Quem cuida da mata é amigo do Curupira!', 'Fim! Viva o Curupira!');
}
