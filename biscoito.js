// O homem-biscoito: a vovó e o Rafinha fazem um biscoito que sai correndo. No fim ele descobre que ganhou amigos.
import { anima, espera, ate, estala, murcha, treme, pulinho, brota } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, poe, gotas, caes, vozes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, feliz, calmo, viagem } from './super.js';
import { rio, piso } from './cabritos.js';

export async function biscoito(J) { await faz(J); await foge(J); await ponte(J); await amigo(J); }

async function faz(J) {
  let v, f, m, h, C; const { rafa } = J, X = 0.3, FX = 4.2; await J.pagina(() => { comodo(J, 'cozinha', [['janela-b', -3.6, 3.0, 0.95]]); f = O('fogao', FX, -0.5, { s: 1.0, ordem: 30 }); m = O('massa-biscoito', X, 0.22, { s: 0.62, modo: 'frente', ordem: 8 }); J.chao.add(f, O('mesa', X, -1.15, { s: 0.85, modo: 'frente', ordem: 6 }), m); v = gente(J, 'vovo', -1.5, -0.4); v.userData.olha = 0.4; rafa.poe(-3.4, -0.6, 0.6); olha(J, 0.2, 12.2); toca('feliz'); });
  await J.narra('A vovó e o Rafinha vão fazer biscoito!'); const k = poe(J, 'forminha', X, 3.0, { s: 0.7, py: 0.5, modo: 'frente', ordem: 20 }); J.narra('Toca na forminha!'); await toques(J, { x: X, y: 3.0, lx: 1.3, ly: 1.3 }, 1, () => [X, 3], () => fx('pega')); await leva(k, X, 0.7, 0.5, 0.2, 0.55); fx('pousa'); treme(m, 0.03); await espera(0.3); murcha(k); murcha(m); h = O('homem-massa', X, 0.28, { s: 0.85, modo: 'frente', ordem: 10 }); J.chao.add(h); fx('boing'); estala(h); await J.narra('Olha! É um homenzinho de biscoito!');
  C = [-1.5, 0.3, 2.1].map((x, i) => { const o = poe(J, 'confeito', x, 3.3, { s: 0.8, py: 0.5, modo: 'frente', ordem: 20 + i }); return { o, x, y: 3.3 }; }); J.narra('Vamos colocar os botões! Toca nas balinhas!'); let n = 0; await todas(J, C, async (q) => { fx('plim'); const i = n++; await leva(q.o, X, 1.18 - i * 0.2, 0.6, 0.4, 0.17); }, 1.4); fx('estrela'); const T = [h, ...C.map((q) => q.o)], D = T.map((o) => [o.position.x - X, o.position.y - 0.28]);
  await espera(0.3); await anima(0.8, (q, u) => { T.forEach((o, i) => { o.position.set(X + (FX - X) * q + D[i][0], 0.28 + D[i][1] + Math.sin(Math.PI * u) * 1.2, 0); }); }); T.forEach((o) => murcha(o, 0.2)); fx('range'); await J.narra('Agora vai pro forno!'); for (let i = 0; i < 3; i++) { fx('toc'); J.ped.solta('fumaca', FX, 1.7, { vy: 1.2, g: 0, vida: 1.1, s: 0.6, cresce: 0.5 }); await treme(f, 0.05, 0.4); } fx('sino');
  const b = figura('biscoito', FX, 0.1, { s: 0.95, sombra: false }); J.chao.add(b); b.position.z = 0.4; b.userData.olha = -0.4; fumaca(J, FX, 0.8, 12); fx('boing'); await anima(0.8, (q, u) => { b.position.x = FX - 1.5 * q; b.position.y = 0.1 - 0.8 * q + Math.sin(Math.PI * u) * 1.6; b.userData.some = Math.min(1, 0.2 + u); }, 'reto'); fx('pousa'); feliz(b); await J.narra('Uau! O biscoito ganhou vida!'); b.userData.olha = 1.1; fx('risada'); J.narra('Corre, corre! Você não me pega!'); await espera(0.8); fx('vento'); await anda(b, 10, 7);
}

async function foge(J) {
  let V, B, G; const { rafa, cam } = J, FIM = 28; await J.pagina(() => { comodo(J, 'fazenda', [4, 11, 18, 25].map((x) => ['arvore', x, 0.15, 0.95, 18])); B = figura('biscoito', 3.4, -0.5); B.userData.olha = 1.1; G = [figura('gato', -2, -0.45), figura('caramelo', -3.8, -0.55)]; J.chao.add(B, ...G); rafa.poe(0, -0.6, 1.2); olha(J, 1.6, 11.4, 7.6); cam.segue = () => Math.min(rafa.x + 1.5, FIM + 1); toca('corre');
    viagem(J, { fim: FIM, vel: 4.4, item: 'confeito', n: 8, y0: 0.2, noAr: 1.2, s: 0.7, voa: false, onde: (q, t) => { V = q; rafa.x = q.x; rafa.v = q.v; rafa.olha = q.v > 0.5 ? 1.6 : 0.9; B.position.x = q.x + 3.4 + Math.sin(t * 1.3) * 0.4; B.position.y = -0.5 + Math.abs(Math.sin(t * 9)) * 0.12 * Math.min(1, q.v); G.forEach((g, i) => { g.position.x = q.x - 1.9 - i * 1.9; }); } }); });
  await J.narra('O gatinho e a Paçoca também querem brincar!'); J.narra('Pega o biscoito! Toca pra correr!'); await V.vai('pulo'); fx('risada'); await J.narra('Ele corre muito, muito rápido!');
}

async function ponte(J) {
  let B, P; const { rafa } = J; await J.pagina(() => { rio(J); P = J.chao.children.find((o) => o.position.y < -1.6 && o.position.y > -1.8); P.visible = false; B = figura('biscoito', -3.6, -0.5); B.userData.olha = 0.6; J.chao.add(B); rafa.poe(-5.3, -0.6, 0.6); toca('ninar'); });
  fx('ops'); B.userData.humor = 'triste'; await J.narra('Ih… um rio! Biscoito não pode molhar!'); J.narra('Vamos ajudar! Toca no rio pra fazer uma ponte!'); await toques(J, { x: 0, y: -0.9, lx: 3.0, ly: 1.7 }, 1, () => [0, 0.1], () => fx('martelo')); P.visible = true; const y = P.position.y; await anima(0.9, (k, u) => { P.position.y = y + 5 * (1 - u); }, 'cai'); fx('pousa'); J.cam.treme = 0.4; gotas(J, 0, -1.4, 16, 2.6, 3); J.estrelas(0, 1.4, 14); toca('feliz');
  B.userData.humor = ''; feliz(B); B.userData.olha = 1.1; await J.narra('Uma ponte! Que legal!'); calmo(B); J.narra('Toca no biscoito pra ele passar!'); await toques(J, { x: -3.6, y: 0.5, lx: 1.3, ly: 1.6 }, 1, () => [-3.6, 0.6], () => { fx('pulo'); }); const passa = (f, x0, x1, d) => anima(d, (k, u) => { const x = x0 + (x1 - x0) * u; f(x, piso(x) + Math.abs(Math.sin(u * 22)) * 0.08); }, 'reto'); await Promise.all([passa((x, h) => { B.position.x = x; B.position.y = h; }, -3.6, 4.6, 3), passa((x, h) => { rafa.x = x; rafa.y = h; rafa.olha = 1.4; rafa.v = 2.4; }, -5.3, 2.6, 3)]); rafa.olha = 0.8; B.userData.olha = -0.7; feliz(B); fx('vitoria'); J.estrelas(4, 1.6, 12); await J.narra('Passou sequinho, sequinho!');
}

async function amigo(J) {
  let B, G; const { rafa } = J; await J.pagina(() => { comodo(J, 'fazenda', [['arvore', -4.9, 0.1, 0.95, 18]]); J.chao.add(O('piquenique', 0.2, -1.25, { s: 0.8, ordem: 30 })); B = gente(J, 'biscoito', 1.6, -0.5); B.userData.olha = -0.4; const v = gente(J, 'vovo', -3.1, -0.4), g = gente(J, 'gato', 3.4, -0.45), c = gente(J, 'caramelo', 5.0, -0.6); v.userData.olha = 0.4; g.userData.olha = c.userData.olha = -0.6; G = [v, g, c]; rafa.poe(-0.9, -0.6, 0.5); olha(J, 0.1, 13); toca('feliz'); });
  B.userData.humor = 'triste'; await J.narra('Vocês vão me comer?'); await J.narra('Não! Você é nosso amigo!'); B.userData.humor = ''; feliz(B); coracoes(J, 1.6, 2.2, 8); J.narra('Toca no biscoito pra dar um abraço!'); await toques(J, { x: 1.6, y: 0.6, lx: 1.3, ly: 1.5 }, 1, () => [1.6, 0.6], () => fx('coracao')); await rafa.vai(0.6, 3); rafa.olha = 0.8; pulinho(B, 0.4); rafa.humor = 'festa'; coracoes(J, 1.1, 2.4, 14); fx('risada'); feliz(G); await J.narra('Que abraço docinho!'); await fimDeFesta(J, 'Agora eles brincam juntos todo dia!', 'Fim! Viva o homem-biscoito!');
}
