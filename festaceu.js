// A festa no céu: o sapo Juca se esconde no violão do Seu Urubu, dança nas nuvens e desce de paraquedas de folha.
import { anima, espera, ate, estala, murcha, treme, pulinho, brota } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, poe, gotas, caes, vozes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, feliz, calmo, viagem } from './super.js';

export async function festaceu(J) { await lagoa(J); await voo(J); await festa(J); await desce(J); }
const viola = (J, x, y, s = 0.75, o = {}) => { const v = O('violao', x, y, { s, ...o }); J.chao.add(v); return v; };

async function lagoa(J) {
  let S, U, v; const { rafa } = J; await J.pagina(() => { comodo(J, 'fazenda', [['arvore', 5.2, 0.1, 0.9, 18]]); J.chao.add(O('lagoa', -1.0, -1.35, { s: 0.75, ordem: 30 })); S = gente(J, 'sapo', -1.2, -0.75); S.userData.olha = 0.2; U = gente(J, 'urubu', 3.4, -0.45); U.userData.olha = -0.6; v = viola(J, 1.8, -0.6, 0.8, { ordem: 60 }); rafa.poe(-3.9, -0.6, 0.6); olha(J, 0, 12.4); toca('feliz'); });
  J.narra('Esse é o sapo Juca! Toca nele!'); await vozes(J, [S], ['boing']); await J.narra('Hoje tem festa lá no céu!'); S.userData.feliz = true; pulinho(S, 0.4); await J.narra('Oba! Eu quero ir!'); S.userData.feliz = false; S.userData.humor = 'triste'; fx('ops'); await J.narra('Mas o sapo não tem asas pra voar!');
  await J.narra('O Seu Urubu vai levar o violão…'); S.userData.humor = ''; pulinho(S, 0.3); J.narra('Toca no violão pro Juca se esconder!'); await toques(J, { x: 1.8, y: 0.8, lx: 1.1, ly: 1.8 }, 1, () => [1.8, 0.7], () => fx('pulo')); const y0 = S.position.y; await anima(0.9, (k, u) => { S.position.x = -1.2 + 3.0 * k; S.position.y = y0 + 0.9 * k + Math.sin(Math.PI * u) * 1.6; S.userData.some = 1 - 0.95 * Math.max(0, (u - 0.5) * 2); S.rotation.z = -Math.PI * 2 * u; }, 'reto'); S.visible = false; fx('puf'); treme(v, 0.08); J.estrelas(1.8, 0.8, 12); rafa.humor = 'festa'; fx('risada'); await J.narra('Ele entrou no violão! Que sapeca!');
}

async function voo(J) {
  let V, U, v, n; const { rafa, cam } = J, FIM = 26; await J.pagina(() => { comodo(J, 'nuvens'); U = figura('urubu', 0, 2, { sombra: false, humor: 'voa', s: 0.9 }); U.userData.olha = 1.0; v = viola(J, 0, 0, 0.55, { py: 0.5, ordem: 60 }); n = O('nuvem-feliz', -2.2, 0, { s: 0.9, modo: 'frente', ordem: 5 }); J.chao.add(U, n); rafa.poe(-2.2, 0.5, 0.7); rafa.semSombra = true; olha(J, 1.4, 11.5, 7.6); cam.segue = () => Math.min(U.position.x + 1.6, FIM + 0.5); toca('corre');
    viagem(J, { fim: FIM, vel: 4, item: 'coracao', n: 8, y0: 1.6, s: 0.6, onde: (q, t) => { V = q; U.position.set(q.x, q.y, -0.4); v.position.set(q.x + 0.25, q.y - 0.35, 0); v.rotation.z = 0.5 + Math.sin(t * 2.2) * 0.12; rafa.x = q.x - 2.4; rafa.y = 0.75 + Math.sin(t * 1.6) * 0.15; n.position.set(rafa.x, rafa.y - 0.95, 0); } }); });
  await J.narra('Lá vão eles, pertinho das nuvens!'); J.narra('Toca pra voar bem alto!'); await V.vai('vento'); rafa.semSombra = false; fx('vitoria'); J.estrelas(FIM, 2.6, 14); rafa.humor = 'festa'; await J.narra('Chegaram na festa!');
}

async function festa(J) {
  let G, S, v; const { rafa } = J; await J.pagina(() => { comodo(J, 'nuvens'); G = [['galo', -1.9], ['pata', 0.1], ['ruiva', 4.5], ['urubu', 2.6]].map(([n, x], i) => { const g = gente(J, n, x, -0.4 - (i % 2) * 0.15, { s: n === 'pata' ? 0.75 : 0.95 }); g.userData.olha = x > 1 ? -0.4 : 0.4; return g; }); v = viola(J, 1.4, -0.85, 0.8, { modo: 'frente', ordem: 5 }); rafa.poe(-4.2, -0.6, 0.5); olha(J, 0.1, 13); toca('festa'); });
  J.narra('Toca nos passarinhos pra eles dançarem!'); await vozes(J, G, ['cocorico', 'qua', 'coco', 'risada'], (g) => { for (let i = 0; i < 4; i++) J.ped.solta('nota', g.position.x + acaso(-0.6, 0.6), 1.8, { vx: acaso(-0.6, 0.6), vy: 1.6, g: 0, vida: 1.3, s: 0.8 }); });
  fx('toc'); await treme(v, 0.1, 0.8); J.narra('O violão está mexendo! Toca nele!'); await toques(J, { x: 1.4, y: 0.3, lx: 1.2, ly: 1.9 }, 1, () => [1.4, 0.2], () => fx('boing')); S = gente(J, 'sapo', 1.4, 0.2); S.userData.olha = 0; murcha(v, 0.3); J.confete(1.4, 20); await anima(0.8, (k, u) => { S.position.y = 0.2 - 1.2 * k + Math.sin(Math.PI * u) * 2; S.userData.some = Math.min(1, 0.2 + u * 1.6); }, 'reto'); fx('pousa'); feliz(G, S); await J.narra('Surpresa! É o sapo Juca!'); J.narra('Dança, Juca! Toca no sapo!');
  await toques(J, S, [4, 0.6], () => [1.4, 0], (n) => { fx(n % 2 ? 'pandeiro' : 'zabumba'); S.userData.olha = n % 2 ? 0.8 : -0.8; pulinho(S, 0.6); G.forEach((g) => pulinho(g, 0.25)); J.confete(1.4, 8); }); rafa.humor = 'festa'; await espera(0.6); await J.narra('Todo mundo adorou a dança do sapo!');
}

async function desce(J) {
  let S, f; const { rafa } = J, X = 0.9; await J.pagina(() => { comodo(J, 'fazenda', [['arvore', 5.0, 0.1, 0.9, 18]]); J.chao.add(O('lagoa', X, -1.4, { s: 0.85, ordem: 30 })); S = figura('sapo', X, 3.6, { sombra: false, s: 0.85 }); S.userData.olha = 0; J.chao.add(S, (f = O('nuvem-feliz', X, 2.8, { s: 0.9, modo: 'frente', ordem: 5 }))); rafa.poe(-3.6, -0.6, 0.6); olha(J, 0, 12.4, 8.2); toca('feliz'); J.nuvem = f; });
  await J.narra('A festa acabou. Como o Juca vai descer?'); const p = poe(J, 'folha-paraquedas', -2.0, 3.0, { s: 0.75, py: 0.5, modo: 'frente', ordem: 20 }); fx('estrela'); J.vive((t) => { if (!p.foi) p.position.y = 3.0 + Math.sin(t * 2) * 0.1; }); J.narra('Uma folha bem grandona! Toca nela!'); await toques(J, { x: -2.0, y: 3.0, lx: 1.6, ly: 1.4 }, 1, () => [-2, 3], () => fx('pega')); p.foi = true; await leva(p, X, 6.0, 0.6, 0.4); S.userData.doisBracos = true; J.narra('Virou um paraquedas!'); murcha(f, 0.4);
  await anima(4.6, (k, u) => { const y = 3.6 - 4.6 * u, d = Math.sin(u * 9) * 0.9 * (1 - u); S.position.set(X + d, y, -0.4); p.position.set(X + d, y + 2.55, 0); S.rotation.z = p.rotation.z = -Math.cos(u * 9) * 0.12 * (1 - u); if (Math.random() < 0.06) J.ped.solta('folha', X + acaso(-2, 2), y + 2, { vx: 0.5, vy: -0.5, g: 0.6, vida: 1.6, s: 0.35 }); }, 'reto'); S.userData.doisBracos = false; fx('splash'); gotas(J, X, -0.7, 26, 1.0, 4); murcha(p, 0.4); S.rotation.z = 0; feliz(S); rafa.humor = 'festa'; await J.narra('Tchibum! Caiu direitinho na lagoa!');
  const G = [figura('passarinho', -7, 2.6, { s: 1.2 }), figura('urubu', 9, 3.0, { sombra: false, humor: 'voa', s: 0.85 })]; J.chao.add(...G); G[1].userData.olha = -0.8; anima(1.6, (k) => { G[0].position.x = -7 + 5.4 * k; G[1].position.x = 9 - 5.4 * k; }); await espera(1.2); coracoes(J, X, 1.4, 10); await fimDeFesta(J, 'Na próxima festa, o Juca é convidado!', 'Fim! Viva o sapo Juca!');
}
