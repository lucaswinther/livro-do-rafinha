// Os três cabritinhos: o pequenininho, o médio e o grandão atravessam a ponte do monstrinho resmungão, que no fim só estava com fome.
import { anima, espera, estala, murcha, treme, pulinho } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, gotas, vozes, fimDeFesta } from './comodo.js';
import { feliz } from './super.js';

export async function cabritos(J) { await fome(J); await ponte(J); await amigo(J); await festa(J); }
const TRES = [['cabritinho', 'bee', 'casco'], ['cabrito', 'bee', 'casco'], ['cabritao', 'beegrave', 'cascao']];
export const BY = -1.72, piso = (x) => -0.5 + (Math.abs(x) < 3.8 ? 1.35 * Math.cos(Math.PI * x / 7.6) : 0);
/** O rio com a ponte. A água da frente cobre os pés de quem está dentro dele. */
export function rio(J) { comodo(J, 'fazenda'); J.chao.add(O('rio', 0, -3.05, { s: 1.0, ordem: 30 }), O('ponte-arco', 0, BY, { s: 1.0, ordem: 40 }), O('capim-doce', 5.0, -0.7, { s: 0.9, ordem: 44 })); for (const x of [-1.05, 1.05]) { const o = O('onda-rio', x, -2.05, { s: 0.6, modo: 'frente', ordem: 40 }); J.chao.add(o); J.vive((t) => { o.position.x = x + Math.sin(t * 1.3 + x) * 0.08; o.position.y = -2.05 + Math.sin(t * 2 + x) * 0.04; }); } olha(J, 0, 13, 7.8); J.cam.pe = -2.05; }

async function fome(J) {
  let G; const { rafa } = J; await J.pagina(() => { comodo(J, 'fazenda', [['arvore', -4.4, 0.1, 0.95, 18]]); G = [['cabritinho', -0.9], ['cabrito', 1.1], ['cabritao', 3.6]].map(([n, x]) => { const g = gente(J, n, x, -0.5); g.userData.olha = -0.4; return g; }); rafa.poe(-3.0, -0.6, 0.6); olha(J, 0.2, 12.4); toca('feliz'); });
  fx('bee'); await J.narra('Era uma vez três cabritinhos!'); J.narra('O pequenininho, o médio e o grandão! Toca neles!'); await vozes(J, G, TRES.map((k) => k[1])); G.forEach((g) => { g.userData.humor = 'triste'; }); await J.narra('Eles estavam com fome. O capim daqui acabou!'); G.forEach((g) => { g.userData.humor = ''; g.userData.olha = 0.9; pulinho(g, 0.3); }); rafa.humor = 'festa'; fx('estrela'); await J.narra('Do outro lado da ponte tem capim docinho!');
}

async function ponte(J) {
  let T, G; const { rafa } = J; await J.pagina(() => { rio(J); G = TRES.map(([n]) => { const g = figura(n, -12, -0.5); g.userData.olha = 1.1; J.chao.add(g); return g; }); T = figura('trol', 0.9, -2.9, { s: 0.62, sombra: false, z: 0.5 }); T.visible = false; J.chao.add(T); rafa.poe(4.6, -0.75, -0.6); toca('corre'); });
  const passa = async (g, x, som, v) => { const a = g.position.x, d = Math.abs(x - a) / v; let s = 1; await anima(d, (k, u) => { const q = a + (x - a) * u, i = (piso(q + 0.1) - piso(q - 0.1)) / 0.2; g.position.x = q; g.position.y = piso(q) + Math.abs(Math.sin(u * d * 9)) * 0.08; g.rotation.z = Math.atan(i) * 0.6; const n = Math.floor(u * d / 0.36); if (n !== s) { s = n; fx(som); if (som === 'cascao') J.cam.treme = 0.12; } }, 'reto'); g.position.y = piso(x); g.rotation.z = 0; };
  const sai = (sobe) => { T.visible = true; return anima(0.6, (k) => { const q = Math.max(0.05, sobe ? k : 1 - k); T.position.y = -2.7 + 0.75 * q; T.scale.setScalar(0.62 * q); }, sobe ? 'mola' : 'vai').then(() => { T.visible = sobe; }); };
  const FALA = [['O pequenininho foi primeiro! Toca nele!', 'Sou eu, o pequenininho! Meu irmão é bem maior!'], ['Agora o médio! Toca nele!', 'Sou eu, o médio! Meu irmão é bem maior!']];
  for (let i = 0; i < 2; i++) { const g = G[i], [, , som] = TRES[i]; await passa(g, -4.4, som, 6); J.narra(FALA[i][0]); await toques(J, { x: -4.4, y: 0.2, lx: 1.3, ly: 1.4 }, 1, () => [-4.4, 0.2], () => { fx('bee'); pulinho(g, 0.3); }); await espera(0.5); await passa(g, -0.6, som, 2.4); fx('splash'); gotas(J, 0.9, -1.4, 10); await sai(true); T.userData.olha = -0.5; await J.narra('Quem está fazendo barulho na minha ponte?'); g.userData.olha = 0.6; fx('bee'); await J.narra(FALA[i][1]); await J.narra('Então pode passar!'); fx('splash'); gotas(J, 0.9, -1.4, 6); sai(false); g.userData.olha = 1.1; feliz(g); await passa(g, 4.0, som, 3.2); await anda(g, 12, 6); }
  const g = G[2]; await passa(g, -4.4, 'cascao', 5); J.narra('Lá vem o grandão! Toca nele!'); await toques(J, { x: -4.4, y: 0.8, lx: 1.6, ly: 2.0 }, 1, () => [-4.4, 0.8], () => { fx('beegrave'); pulinho(g, 0.3); }); await espera(0.5); await passa(g, -1.5, 'cascao', 2.2);
  fx('splash'); gotas(J, 0.9, -1.2, 12); const y0 = -2.6; T.visible = true; await anima(0.9, (k, u) => { T.scale.setScalar(0.62 * Math.min(1, 0.1 + k * 2)); T.position.x = 0.9 + 0.8 * k; T.position.y = y0 + (piso(1.7) - y0) * k + Math.sin(Math.PI * u) * 1.2; }); T.userData.olha = -0.9; fx('pousa'); J.cam.treme = 0.3; await J.narra('Da minha ponte ninguém passa!');
  J.narra('Toca no grandão pra dar uma cabeçada!'); await toques(J, { x: -1.5, y: 2.0, lx: 1.7, ly: 2.0 }, 1, () => [-1.5, 2.0], () => fx('beegrave')); await anima(0.35, (k) => { g.position.x = -1.5 - 0.6 * k; g.position.y = piso(g.position.x); }); await anima(0.25, (k) => { g.position.x = -2.1 + 2.0 * k; g.position.y = piso(g.position.x); g.rotation.z = -0.25 * k; }); fx('boing'); J.cam.treme = 0.5; J.estrelas(0.9, 1.8, 14); anima(0.4, (k) => { g.rotation.z = -0.25 * (1 - k); });
  const x1 = T.position.x, y1 = T.position.y; await anima(1.0, (k, u) => { T.position.x = x1 - 0.8 * u; T.position.y = y1 + (-2.1 - y1) * u * u + Math.sin(Math.PI * u) * 2.4; T.rotation.z = -Math.PI * 2 * u; }, 'reto'); T.rotation.z = 0; fx('splash'); gotas(J, 0.9, -1.0, 26, 0.9, 4); treme(T, 0.1); await J.narra('Tchibum! Caiu na água!'); feliz(g); rafa.humor = 'festa'; fx('vitoria'); await passa(g, 3.6, 'cascao', 3); await J.narra('Os três cabritinhos passaram!');
}

async function amigo(J) {
  let T, K, G; const { rafa } = J, X = 1.7; await J.pagina(() => { comodo(J, 'fazenda', [['arvore', 4.6, 0.1, 0.95, 18]]); T = gente(J, 'trol', X, -0.6, { s: 0.9, humor: 'triste' }); T.userData.olha = -0.3; G = [figura('cabritinho', -4.6, -0.4)]; G[0].userData.olha = 0.8; J.chao.add(...G); rafa.poe(-2.6, -0.6, 0.6); olha(J, 0.1, 12.4); toca('ninar'); J.vive(() => { if (Math.random() < 0.05 && T.userData.humor === 'triste') J.ped.solta('gota', X + acaso(-0.7, 0.7), acaso(0.3, 2), { vx: 0, vy: 0, vida: 0.7, s: 0.6 }); }); });
  await J.narra('O monstrinho ficou triste. Ele só estava com fome!'); K = [-1.6, 0, 1.6].map((x, i) => { const o = O('macazinha', x - 0.6, 3.6, { s: 0.85, py: 0.5, modo: 'frente', ordem: 20 + i }); J.chao.add(o); estala(o); return { o, x: x - 0.6, y: 3.6 }; }); J.narra('Vamos dar maçãs pra ele? Toca nas maçãs!'); let vez = Promise.resolve(); await todas(J, K, (k) => (vez = vez.then(async () => { fx('pega'); await leva(k.o, X - 0.05, 1.25, 0.7, 0.5, 0.5); fx('nhac'); murcha(k.o, 0.2); for (let q = 0; q < 6; q++) J.ped.solta('migalha', X, 1.2, { vx: acaso(-1.5, 1.5), vy: acaso(1, 3), vida: 0.7 }); T.userData.humor = ''; pulinho(T, 0.2); await espera(0.45); })), 1.3);
  T.userData.humor = 'feliz'; toca('feliz'); coracoes(J, X, 2.8, 12); fx('vitoria'); await J.narra('Que delícia! Obrigado!'); rafa.humor = 'festa'; await J.narra('Quer ser nosso amigo?'); pulinho(T, 0.6); fx('risada'); coracoes(J, X, 2.8, 10); await J.narra('Quero sim!');
}

async function festa(J) {
  let G, T; const { rafa } = J; await J.pagina(() => { comodo(J, 'fazenda', [['arvore', -4.8, 0.2, 0.9, 18]]); [[-3.6, 1], [-1.2, 0.85], [1.3, 0.9], [3.9, 1]].forEach(([x, s], i) => J.chao.add(O('capim-doce', x, -1.55, { s, modo: 'frente', ordem: 20 + i }))); G = [['cabritinho', -3.9, 0.5], ['cabrito', 1.45, 0.3], ['cabritao', 3.9, -0.5]].map(([n, x, o]) => { const g = gente(J, n, x, -0.5); g.userData.olha = o; return g; }); T = gente(J, 'trol', -1.9, -0.45, { s: 0.85, humor: 'feliz' }); T.userData.olha = 0.3; rafa.poe(0, -0.7, 0); olha(J, 0, 12.8); J.cam.pe = -1.95; toca('festa'); });
  await J.narra('Agora todo mundo come capim docinho!'); J.narra('Toca nos amigos pra eles pularem!'); await vozes(J, [G[0], T, G[1], G[2]], ['bee', 'risada', 'bee', 'beegrave'], (g) => { fx('nhac'); coracoes(J, g.position.x, 1.6, 4); }); feliz(G, T); rafa.humor = 'festa'; await fimDeFesta(J, 'E a ponte agora é de todos!', 'Fim! Viva os três cabritinhos!');
}
