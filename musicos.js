// Os músicos de Bremen: o burrinho, a Paçoca, o gato e o galo vão cantar, sobem um no outro e espantam os dois levados do bolo.
import { anima, espera, estala, pulinho, treme } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { O, comodo, olha, gente, anda, leva, vozes, fimDeFesta } from './comodo.js';
import { brilho, feliz, calmo } from './super.js';

export async function musicos(J) { await burrinho(J); await estrada(J); await casinha(J); await festa(J); }
const NOITE = '#b4bdf2', som = (J, x, y, n = 6) => J.estrelas(x, y, n);

async function burrinho(J) {
  let b; const { rafa } = J, X = 1.0; await J.pagina(() => { comodo(J, 'fazenda'); J.chao.add(O('celeiro', -4.0, 0.0, { s: 0.92, ordem: 20 }), O('placa-musica', 4.2, -0.55, { s: 1.15, ordem: 30 })); b = gente(J, 'burro', X, -0.5); b.userData.olha = 0.3; rafa.poe(-1.9, -0.6, 0.6); olha(J, 0.1, 12); toca('feliz'); });
  fx('io'); await J.narra('Era uma vez um burrinho que queria ser músico!'); J.narra('Toca no burrinho pra ele cantar!'); await toques(J, { x: X, y: 1.0, lx: 1.5, ly: 1.8 }, [2, 1.2], () => [X, 1.0], () => { fx('io'); pulinho(b, 0.3); b.userData.feliz = true; espera(1).then(() => { b.userData.feliz = false; }); som(J, X + 0.5, 2.4); }); await espera(1);
  rafa.humor = 'festa'; b.userData.feliz = true; coracoes(J, X, 2.6, 8); await J.narra('Vamos pra Bremen, a cidade da música!');
}

const TURMA = [['caramelo', 7, 'au', 'A Paçoca quer ir também! Toca nela!', 0.95], ['gato', 13, 'miau', 'Olha, um gatinho cantor! Toca nele!', 1], ['galo', 19, 'cocorico', 'O galo canta bem alto! Toca nele!', 1]];
async function estrada(J) {
  let x = 0, v = 0, b; const { rafa, cam } = J, F = []; await J.pagina(() => {
    comodo(J, 'fazenda', [[2.5, 'arvore'], [9, 'placa-musica'], [15.5, 'arvore'], [22.5, 'placa-musica']].map(([q, n]) => [n, q, n === 'arvore' ? 0.1 : -0.3, 0.95, 18])); b = figura('burro', 0, -0.5); b.userData.olha = 1.1; J.chao.add(b); TURMA.forEach(([n, q, , , s]) => { const g = figura(n, q, -0.55, { s }); g.userData.olha = -0.8; J.chao.add(g); F.push({ g, q, vai: 0 }); }); rafa.poe(1.9, -0.75, 1.1); olha(J, 0.8, 11.4); toca('corre'); cam.segue = () => x - 0.3;
    J.vive((t) => { const g = v ? Math.abs(Math.sin(t * 8)) * 0.07 : 0; b.position.set(x, -0.5 + g, 0); rafa.x = x + 1.9; rafa.a.pose = v ? (a) => { a.legs.forEach((m, i) => { m.rotation.x = Math.sin(t * 9) * (i ? -0.6 : 0.6); }); a.arms.forEach((m, i) => { m.rotation.x = Math.sin(t * 9) * (i ? 0.5 : -0.5); }); } : null; F.forEach((k, i) => { if (!k.vai) return; const alvo = x - 2.0 - i * 1.5; k.g.position.x = k.q + (alvo - k.q) * k.vai; if (!k.g.userData.pula) k.g.position.y = -0.55 - i * 0.06 + (v ? Math.abs(Math.sin(t * 9 + i)) * 0.08 : 0); }); });
  });
  const ate_ = async (p) => { v = 1; const a = x, d = (p - a) / 3; let s = 0; J.vive((t, dt) => { if (v && (s += dt) > 0.32) { s = 0; fx('casco'); } }); await anima(d, (k) => { x = a + (p - a) * k; }, 'reto'); v = 0; };
  for (let i = 0; i < 3; i++) { const [, q, s, fala] = TURMA[i], k = F[i]; if (i) J.narra('Lá vão eles!'); await ate_(q - 3.4); J.narra(fala); await toques(J, { x: q, y: 0.3, lx: 1.3, ly: 1.5 }, 1, () => [q, 0.4], () => { fx(s); pulinho(k.g, 0.4); }); feliz(k.g); som(J, q, 1.5, 8); await espera(0.8); await anima(0.8, (u) => { k.vai = u; k.g.position.y = -0.55; }); k.vai = 1; k.g.userData.olha = 1; calmo(k.g); }
  await ate_(20.5); rafa.a.pose = null; feliz(b, F.map((k) => k.g)); rafa.humor = 'festa'; fx('vitoria'); J.confete(x, 16); await J.narra('Agora são quatro músicos!');
}

async function casinha(J) {
  let B, L, bolo; const { rafa } = J, CX = 2.2, TX = -2.3, S = ['io', 'au', 'miau', 'cocorico']; await J.pagina(() => {
    comodo(J, 'fazenda', [], NOITE); J.chao.add(O('cabana', CX, -0.35, { s: 1.0, ordem: 20 })); bolo = O('bolo', CX + 0.55, 0.42, { s: 0.42, ordem: 24 }); J.chao.add(bolo); L = [['guaxi', 0.0, 0.32], ['bolao', 1.15, 0.27]].map(([n, a, s]) => { const g = figura(n, CX + a, 0.42, { s, sombra: false, humor: 'feliz' }); J.chao.add(g); return g; });
    B = [['burro', -4.0, 1], ['caramelo', -5.6, 0.9], ['gato', -6.9, 0.95], ['galo', -8.0, 0.9]].map(([n, x, s], i) => { const g = figura(n, x, -0.6 - i * 0.05, { s, z: i * 0.05 }); g.userData.olha = 0.9; J.chao.add(g); return g; }); rafa.poe(-0.4, -1.1, 0.5); olha(J, 0, 12.6, 8.2); toca('ninar');
  });
  await J.narra('Ficou de noite. Olha, uma casinha com luz!'); L.forEach((g) => pulinho(g, 0.12)); fx('risada'); await J.narra('Dois levados pegaram o bolo da vovó!');
  J.narra('Vamos subir um em cima do outro! Toca no burrinho!'); await toques(J, { x: -4, y: 0.8, lx: 1.6, ly: 1.8 }, 1, () => [-4, 0.9], () => fx('casco')); await anda(B[0], TX, 3);
  let y = B[0].position.y; for (let i = 1; i < 4; i++) { y += [1.40, 1.02, 0.80][i - 1]; const g = B[i], x0 = g.position.x, y0 = g.position.y, x1 = TX - [0.25, 0.15, 0.1][i - 1]; fx('pulo'); await anima(0.8, (k, u) => { g.position.x = x0 + (x1 - x0) * k; g.position.y = y0 + (y - y0) * k + Math.sin(Math.PI * u) * 1.5; }); fx(S[i]); som(J, x1, y + 0.8, 5); await espera(0.3); }
  await J.narra('Que torre de bichinhos!'); J.narra('Agora todo mundo canta bem alto! Toca neles!'); await toques(J, { x: TX, y: 2.0, lx: 1.6, ly: 3.0 }, [3, 1.1], () => [TX, 2.0], () => { S.forEach((s, i) => espera(i * 0.09).then(() => fx(s))); feliz(B); J.cam.treme = 0.35; for (let i = 0; i < 5; i++) brilho(J, TX + acaso(-1, 1), acaso(0.5, 4.4), 3); L.forEach((g) => { g.userData.feliz = false; treme(g, 0.12, 0.7); }); });
  await espera(0.7); fx('boing'); J.narra('Ai, ai, ai! Que barulhão!'); await Promise.all(L.map(async (g, i) => { await espera(i * 0.25); const x0 = g.position.x, s0 = g.scale.y; g.userData.olha = 1.2; await anima(0.7, (k, u) => { g.position.set(x0 + 1.4 * k, 0.42 - 1.4 * k + Math.sin(Math.PI * u) * 1.4, 0.3); g.scale.setScalar(s0 + (0.8 - s0) * k); }); fx('pousa'); await anda(g, 12, 5); }));
  rafa.humor = 'festa'; fx('vitoria'); J.confete(0, 24); await J.narra('Os levados fugiram! Viva os músicos!');
}

async function festa(J) {
  let G, L; const { rafa } = J, S = ['zabumba', 'pandeiro', 'cavaco', 'chocalho']; await J.pagina(() => {
    comodo(J, 'brincar', [['janela-b', -3.4, 3.0, 0.95]]); G = [['burro', -3.7, 0.4, 0.95], ['caramelo', -1.75, 0.3, 0.95], ['gato', 1.6, -0.3, 1], ['galo', 3.6, -0.4, 1]].map(([n, x, o, s]) => { const g = gente(J, n, x, -0.35, { s }); g.userData.olha = o; return g; }); G.forEach((g, i) => { const [n, s] = [['tambor', 0.85], ['pandeiro', 0.6], ['violao', 0.42], ['chocalho', 0.75]][i], o = O(n, g.position.x + [0.2, 0.75, 0.75, -0.75][i], [-1.15, -1.0, -1.05, -1.05][i], { s, modo: 'frente', ordem: 20 + i }); J.chao.add(o); g.inst = o; }); rafa.poe(0, -0.6, 0); olha(J, 0, 14); toca('festa');
  });
  await J.narra('A casinha virou a casa dos músicos!'); J.narra('Toca nos bichinhos pra ouvir a banda!'); await vozes(J, G, ['io', 'au', 'miau', 'cocorico'], (g, i) => { espera(0.35).then(() => fx(S[i])); treme(g.inst, 0.18, 0.6); som(J, g.position.x, 1.9, 5); }); await espera(0.6);
  L = [['guaxi', 12, 5.0], ['bolao', -12, -5.1]].map(([n, x, p]) => { const g = figura(n, x, -0.95, { s: 0.75, z: 0.3 }); g.userData.olha = x > 0 ? -0.8 : 0.8; J.chao.add(g); return { g, p }; }); J.narra('Os levados voltaram e pediram desculpa!'); await Promise.all(L.map((k) => anda(k.g, k.p, 4.6))); const b = O('bolo', 0, 3.2, { s: 0.9, modo: 'frente', ordem: 30 }); J.chao.add(b); estala(b); fx('estrela'); await espera(1); await leva(b, 0, -1.25, 0.8, 0.4); fx('pousa'); feliz(L.map((k) => k.g), G); await J.narra('E teve bolo pra todo mundo!');
  feliz(G); rafa.humor = 'festa'; S.forEach((s, i) => espera(i * 0.2).then(() => fx(s))); await fimDeFesta(J, 'Juntos, eles fazem a música mais bonita!', 'Fim! Viva os músicos de Bremen!');
}
