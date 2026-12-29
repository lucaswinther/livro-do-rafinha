// O Rafinha vai ao circo: balões, palhaço, malabares, elefante na bola, leão medroso no aro e canhão de confete.
import { anima, espera, ate, murcha, treme, pulinho, estala } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, poe, fimDeFesta } from './comodo.js';

export async function circo(J) { await chegada(J); await palhaco(J); await malabares(J); await elefante(J); await leao(J); await final(J); }
const boia = (J, o, a = 0.1) => { const y = o.position.y, f = acaso(0, 6); J.vive((t) => { if (!o.userData.solto) { o.position.y = y + Math.sin(t * 1.9 + f) * a; o.rotation.z = Math.sin(t * 1.4 + f) * 0.05; } }); };

async function chegada(J) {
  let t, B; const { rafa } = J; await J.pagina(() => { comodo(J, 'rua'); t = O('tenda', 2.7, -0.35, { s: 0.92, ordem: 30 }); J.chao.add(t); B = ['balao-vermelho', 'balao-azul', 'balao-amarelo'].map((n, i) => { const x = -1.9 + i * 1.15, o = O(n, x, 1.5 + (i % 2) * 0.4, { s: 0.85, modo: 'frente', ordem: 20 + i }); J.chao.add(o); boia(J, o); return { o, x, y: 2.6 + (i % 2) * 0.4 }; }); rafa.poe(-3.8, -0.55, 0.7); rafa.humor = 'festa'; olha(J); toca('festa'); });
  await J.narra('Oba! O circo chegou!'); rafa.humor = ''; J.narra('Toca nos balões e conta comigo!'); let n = 0; const V = ['Um!', 'Dois!', 'Três!'];
  await todas(J, B, async (k) => { const i = n++; fx('plim'); J.narra(V[i]); J.estrelas(k.x, k.y, 7); k.o.userData.solto = true; await pulinho(k.o, 0.4); const x = k.o.position.x, y = k.o.position.y; anima(2.6, (q) => { k.o.position.set(x + Math.sin(q * 5) * 0.3, y + q * 7, 0); }, 'cai'); await espera(0.7); }, 0.9);
  rafa.humor = 'festa'; J.narra('Agora toca na tenda pra entrar!'); await toques(J, { x: 2.7, y: 1.4, lx: 2, ly: 2.2 }, 1, () => [2.7, 0.7], () => { fx('vitoria'); treme(t, 0.03, 0.7); }); rafa.humor = ''; await rafa.vai(2.2, 3.4);
}

async function palhaco(J) {
  let p; const { rafa } = J, X = 1.3; await J.pagina(() => { comodo(J, 'picadeiro'); p = gente(J, 'palhaco', X, -0.45); p.userData.olha = -0.2; rafa.poe(-2.5, -0.55, 0.6); olha(J); toca('festa'); });
  p.userData.feliz = true; await J.narra('Olha o palhaço Pipoca!'); p.userData.feliz = false; J.narra('Aperta o nariz dele!');
  await toques(J, { x: X, y: 2.1, lx: 1.1, ly: 1.0 }, [3, 0.7], () => [X - 0.1, 2.1], (k) => { fx('buzina'); p.userData.feliz = true; pulinho(p, 0.25 + k * 0.1); J.confete(X, 8, 2.4); rafa.humor = 'ri'; espera(0.7).then(() => { p.userData.feliz = false; }); }, 1); await espera(0.5);
  p.userData.feliz = true; fx('risadao'); rafa.humor = 'ri'; J.confete(X, 16); await J.narra('Fom, fom! Que palhaço engraçado!');
}

async function malabares(J) {
  let p, B, roda = 0; const { rafa } = J, X = 1.2; await J.pagina(() => { comodo(J, 'picadeiro'); p = gente(J, 'palhaco', X, -0.45); p.userData.olha = 0; rafa.poe(-3.4, -0.55, 0.6); B = ['bolinha-vermelha', 'bolinha-azul', 'bolinha-amarela'].map((n, i) => { const x = -1.7 + i * 0.95, o = O(n, x, 0.1, { s: 1.15, py: 0.5, modo: 'frente', ordem: 20 + i }); J.chao.add(o); boia(J, o, 0.08); return { o, x, y: 0.1 }; }); olha(J); toca('festa'); });
  J.narra('Ele quer fazer malabares! Joga as bolinhas pra ele!'); const lugar = (i, t) => { const a = t * 2.6 + i * 2.094; return [X + Math.cos(a) * 1.55, 2.0 + Math.abs(Math.sin(a * 0.5 + 0.8)) * 2.2]; };
  J.vive((t) => { B.forEach((k, i) => { if (k.voa) { const [x, y] = lugar(i, t); k.o.position.x += (x - k.o.position.x) * k.voa; k.o.position.y += (y - k.o.position.y) * k.voa; k.o.rotation.z = t * 4; k.voa = Math.min(1, k.voa + 0.02); } }); });
  await todas(J, B, async (k) => { fx('pulo'); k.voa = 0.06; k.o.userData.solto = true; roda++; p.userData.feliz = true; J.estrelas(k.x, k.y, 6); await espera(0.6); fx('pega'); }, 1.3); await espera(0.6); fx('vitoria'); rafa.humor = 'festa'; J.confete(X, 14); await J.narra('Uau! Três bolinhas no ar!');
}

async function elefante(J) {
  let e, b; const { rafa } = J, X = 1.9, H = [-0.35, 0.72, 1.62]; await J.pagina(() => { comodo(J, 'picadeiro'); J.chao.add(O('banquinho-circo', -0.6, -0.55, { s: 1.15, ordem: 40 })); b = O('bola-circo', X, 0.55, { s: 1.45, py: 0.5, ordem: 42 }); J.chao.add(b); e = gente(J, 'elefante', -2.3, H[0], { s: 0.72, sombra: false }); e.userData.olha = 0.6; rafa.poe(-4.6, -0.6, 0.6); olha(J, 0.0, 11.6); toca('feliz'); });
  await J.narra('A elefanta quer subir na bola!'); J.narra('Toca nela pra ajudar!'); const P = [[-0.6, H[1]], [X, H[2]]];
  J.emenda = true; for (const [i, [x, y]] of P.entries()) { await toques(J, { get x() { return e.position.x; }, y: e.position.y + 1, lx: 1.4, ly: 1.4 }, 1, () => [e.position.x, e.position.y + 1], () => fx('boing')); const x0 = e.position.x, y0 = e.position.y; await anima(0.8, (k, u) => { e.position.set(x0 + (x - x0) * k, y0 + (y - y0) * k + Math.sin(Math.PI * u) * 1.1, e.position.z); }); fx('pousa'); J.estrelas(x, y, 6); if (i) treme(b, 0.05); await espera(0.3); }
  J.emenda = false; fx('tromba'); e.userData.feliz = true; rafa.humor = 'festa'; J.narra('Ela conseguiu! Olha o equilíbrio!'); await anima(4, (_, u) => { const d = Math.sin(u * Math.PI * 4) * 0.9 * (1 - u * 0.3); b.position.x = X + d; b.rotation.z = -d / 1.05; e.position.x = X + d; e.position.y = H[2]; e.rotation.z = Math.sin(u * Math.PI * 8) * 0.05; }, 'reto'); fx('vitoria'); J.confete(X, 18); await J.narra('Palmas pra elefanta!');
}

async function leao(J) {
  let l, lado = 1; const { rafa } = J, X = 1.0, A = -1.7, B = 3.7, S = 1.12; await J.pagina(() => { comodo(J, 'picadeiro'); J.chao.add(O('aro-tras', X, -0.75, { s: S, ordem: 40 }), O('aro-frente', X, -0.75, { s: S, modo: 'frente', ordem: 6 })); l = gente(J, 'leao', A, -0.4, { s: 0.78, humor: 'triste' }); l.userData.olha = 0.7; rafa.poe(-4.0, -0.6, 0.6); olha(J); toca('feliz'); });
  await J.narra('O leão está com medo de pular no aro!'); J.narra('Faz um carinho nele!'); await toques(J, l, 2, () => [A, 0.7], () => { fx('plim'); coracoes(J, A, 1.8, 6); }); l.userData.humor = ''; l.userData.feliz = true; fx('rugido'); await J.narra('Agora ele ficou corajoso!'); l.userData.feliz = false; J.narra('Toca no aro pra ele pular!');
  J.emenda = true; for (let i = 0; i < 3; i++) { await toques(J, { x: X, y: 1.4, lx: 1.2, ly: 1.9 }, 1, () => [X, 1.5], () => fx('pulo')); const de = l.position.x, para = lado > 0 ? B : A; l.userData.olha = lado * 1.3; await espera(0.25); await anima(1.0, (k, u) => { l.position.x = de + (para - de) * u; l.position.y = -0.4 + Math.sin(Math.PI * u) * 1.45; l.rotation.z = lado * Math.cos(Math.PI * u) * 0.28; }, 'reto'); l.rotation.z = 0; fx('pousa'); J.estrelas(X, 1.6, 9); lado = -lado; l.userData.olha = lado * 0.7; rafa.cue('festa'); await espera(0.3); }
  J.emenda = false; fx('rugido'); l.userData.feliz = true; rafa.humor = 'festa'; J.confete(X, 16); await J.narra('Que leão corajoso!');
}

async function final(J) {
  let c, G; const { rafa } = J; await J.pagina(() => { comodo(J, 'picadeiro'); c = O('canhao', -3.6, -0.85, { s: 1.0, modo: 'frente', ordem: 6 }); J.chao.add(c); G = [gente(J, 'elefante', 3.9, -0.1, { s: 0.75 }), gente(J, 'leao', 2.2, -0.7, { s: 0.66 }), gente(J, 'palhaco', -1.0, -0.2, { s: 0.86 })]; G[0].userData.olha = -0.5; G[1].userData.olha = -0.4; rafa.poe(0.65, -0.65, 0); olha(J); toca('festa'); });
  await J.narra('Chegou a hora do canhão de confete!'); J.narra('Toca no canhão! Um, dois, três e…'); await toques(J, { x: -3.6, y: 0, lx: 1.5, ly: 1.4 }, 3, () => [-3.5, 0], (k) => { fx('puf'); treme(c, 0.08, 0.5); for (let i = 0; i < 4; i++) J.ped.solta('fumaca', -2.6 + acaso(-0.2, 0.2), 1.0, { vx: 1.4, vy: acaso(0.4, 1.4), g: 0, vida: 0.8, s: 0.5, cresce: 0.7 }); for (let i = 0; i < 16; i++) J.ped.solta('confete' + (1 + (i % 4)), -2.6, 0.9, { vx: acaso(2, 9), vy: acaso(4, 9), g: 7, gira: acaso(-9, 9), vida: 2.2, s: 1.2 }); G[k - 1].userData.feliz = true; rafa.humor = 'festa'; });
  await espera(0.4); fx('tromba'); await fimDeFesta(J, 'O circo é muito divertido!', 'Fim! Tchau, circo! Até a próxima!');
}
