// Rafinha e o Capitão Vaga-Lume: vestir a capa, voar, ajudar o Tatu Bolão, farejar com a Panqueca e a Paçoca e fazer as pazes com o Guaxi.
import { anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { abreFantasia } from './fantasia.js';
import { O, comodo, olha, gente, anda, leva, poe, fimDeFesta } from './comodo.js';

let cor = 0;
export async function heroi(J) { await abreFantasia(J.rafa.a); J.rafa.a.heroi(null); await sumiu(J); await veste(J); await voo(J); await tatu(J); await fareja(J); await maquina(J); await pazes(J); await festa(J); J.rafa.a.heroi(null); }

/** A capa balança com a corrida e com o vento. */
const vento = (J, forca = 0) => J.vive((t) => { const c = J.rafa.a.capaHeroi; if (c) c.rotation.x = 0.04 + forca + Math.min(0.55, Math.abs(J.rafa.v) * 0.14) + Math.sin(t * (5 + forca * 6)) * (0.03 + forca * 0.08); });
const brilho = (J, x, y, n = 3) => { for (let i = 0; i < n; i++) J.ped.solta('estrela', x + acaso(-0.3, 0.3), y + acaso(-0.3, 0.3), { vx: acaso(-0.8, 0.8), vy: acaso(-0.6, 0.6), g: 0.6, vida: 0.8, s: acaso(0.2, 0.4) }); };
const caes = (J, x, y = -0.55, d = 1.7) => ['caramelo', 'tigrada'].map((n, i) => { const g = figura(n, x + i * d, y - i * 0.12, { z: -0.3 + i * 0.1 }); J.chao.add(g); J.enfeite(g, () => { fx('au'); pulinho(g, 0.3); g.userData.feliz = true; espera(1.6).then(() => { g.userData.feliz = false; }); }); return g; });
const parque = (J) => { comodo(J, 'rua', [['arvore', -4.4, 0.15, 0.95, 18]]); J.chao.add(O('escorregador', 3.5, -0.1, { s: 1, ordem: 24 }), O('balanco', -2.0, 0.0, { s: 0.95, ordem: 22 })); };
const TRALHA = [['ursinho', 0.8], ['carrinho', 0.75], ['tambor', 0.8]];

async function sumiu(J) {
  let T, cap; const { rafa } = J; await J.pagina(() => { parque(J); T = TRALHA.map(([n, s], i) => { const o = O(n, 0.0 + i * 1.65, -0.85 - (i % 2) * 0.15, { s, ordem: 60 + i }); J.chao.add(o); return o; }); rafa.poe(-3.3, -0.55, 0.7); rafa.humor = 'festa'; olha(J); toca('feliz'); });
  await J.narra('O Rafinha foi brincar no parquinho!'); rafa.humor = ''; fx('vento'); rafa.cue('susto'); T.forEach((o) => treme(o, 0.12, 1.2)); await espera(0.7);
  await Promise.all(T.map(async (o, i) => { await espera(i * 0.25); fx('cai'); const x = o.position.x, y = o.position.y, s = o.scale.y; await anima(1.1, (k) => { o.position.set(x + (8.5 - x) * k, y + (4.6 - y) * k, 0); o.rotation.z = -k * 7; o.scale.setScalar(s * (1 - k * 0.5)); }, 'cai'); o.visible = false; })); rafa.humor = 'triste'; await J.narra('Ih! Um vento levou todos os brinquedos!');
  const l = poe(J, 'luzinha', 0.6, 2.2, { s: 1.5, py: 0.5, modo: 'frente', ordem: 20 }); fx('estrela'); J.vive((t) => { l.position.y = 2.2 + Math.sin(t * 2.4) * 0.15; }); J.narra('Toca na luzinha pra chamar um herói!'); await toques(J, { x: 0.6, y: 2.2, lx: 1.2, ly: 1.1 }, 3, () => [0.6, 2.1], () => { fx('plim'); brilho(J, 0.6, 2.2, 8); pulinho(l, 0.3); });
  murcha(l); cap = figura('vagalume', 7, 4.4, { sombra: false, z: -0.2 }); J.chao.add(cap); cap.userData.voando = -1; cap.userData.olha = -0.9; fx('vitoria'); await anima(1.5, (k) => { cap.position.set(7 - 6.2 * k, 4.4 - 4.9 * k + Math.sin(Math.PI * k) * 0.8, -0.2); brilho(J, cap.position.x + 0.6, cap.position.y + 1.6, 1); }, 'sai'); cap.userData.voando = 0; cap.userData.olha = -0.4; cap.userData.feliz = true; fx('pousa'); J.estrelas(0.8, 1.6, 12); rafa.humor = 'festa'; await J.narra('É o Capitão Vaga-Lume!'); await J.narra('Ele acende a barriga e ajuda todo mundo!');
}

async function veste(J) {
  let cap; const { rafa } = J; await J.pagina(() => { parque(J); cap = gente(J, 'vagalume', 3.5, -0.4, {}); cap.userData.olha = -0.45; rafa.poe(-3.0, -0.55, 0.5); olha(J); toca('feliz'); });
  await J.narra('O Capitão precisa de um ajudante. É o Rafinha!'); J.narra('Escolhe uma capa de herói!'); const V = ['vermelha', 'azul', 'verde'].map((n, i) => { const x = -1.55 + i * 1.45, o = poe(J, 'capinha-' + n, x, 3.0, { s: 0.95, py: 0.5, modo: 'frente', ordem: 20 + i }); J.vive((t) => { if (!o.foi) { o.rotation.z = Math.sin(t * 2 + i) * 0.05; } }); return { o, x }; });
  let q = null; const A = V.map((k) => J.alvo({ x: k.x, y: 3.0, lx: 0.76, ly: 0.95 }, () => { q ??= k; })); J.dica(() => { const k = V[Math.floor(J.t / 2) % 3]; return [k.x, 2.9]; }); await ate(() => q); A.forEach((a) => a.fora()); J.dica(null); fx('pega'); cor = V.indexOf(q); for (const k of V) if (k !== q) murcha(k.o); await leva(q.o, -3.0, 0.9, 0.7, 0.8, 0.7); await murcha(q.o, 0.12); rafa.a.heroi(cor); vento(J); fx('puf'); J.estrelas(-3, 1.2, 12); rafa.humor = 'festa'; await espera(0.5);
  const m = poe(J, 'mascara', 0.2, 2.8, { s: 1.15, py: 0.5, modo: 'frente', ordem: 20 }); J.vive((t) => { m.rotation.z = Math.sin(t * 2.2) * 0.07; }); J.narra('Agora a máscara! Toca nela!'); await toques(J, { x: 0.2, y: 2.8, lx: 1.2, ly: 0.8 }, 1, () => [0.2, 2.7], () => fx('pega')); rafa.humor = ''; await leva(m, -3.0, 1.35, 0.7, 0.7, 0.75); m.removeFromParent(); rafa.a.heroi(cor, true); fx('vitoria'); J.estrelas(-3, 1.6, 14); J.confete(-3, 14); cap.userData.feliz = true; rafa.humor = 'festa'; await J.narra('Super Rafinha! Que herói lindo!');
}

async function voo(J) {
  const { rafa, cam } = J, L = [], FIM = 27; let x = 0, y = 1.4, vy = 0, solto = false, v = 0, nuvem, cap; await J.pagina(() => {
    comodo(J, 'cidade'); nuvem = O('nuvem-luz', 0, 2, { s: 0.95, ordem: 90 }); J.chao.add(nuvem); cap = figura('vagalume', 3, 2, { s: 0.72, sombra: false, z: -0.2 }); cap.userData.voando = 1; cap.userData.olha = 0.95; J.chao.add(cap);
    for (let i = 0; i < 8; i++) { const o = O('luzinha', 5 + i * 2.8, 2.0 + Math.sin(i * 1.4) * 0.9, { s: 1.05, py: 0.5, ordem: 95 }); J.chao.add(o); L.push({ o, y0: o.position.y }); }
    rafa.poe(0, 1.4, 0.9); rafa.semSombra = true; rafa.a.senta = true; vento(J, 0.55); olha(J, 1.6, 10.4, 7.2); toca('corre');
    J.vive((t, dt) => { v += ((solto && x < FIM ? 2.7 : 0) - v) * Math.min(1, dt * 2); x += v * dt; if (solto) { vy -= 3.0 * dt; y = Math.min(2.2, Math.max(0.5, y + vy * dt)); if (y <= 0.5 || y >= 2.2) vy = 0; } const b = y + Math.sin(t * 2.2) * 0.08; nuvem.position.set(x, b - 0.45, 0); rafa.x = x; rafa.y = b; cap.position.set(x + 2.9, b + 0.25 + Math.sin(t * 1.7) * 0.18, -0.2); if (solto) brilho(J, x - 1.1, b, Math.random() < 0.25 ? 1 : 0);
      L.forEach((k, i) => { if (k.foi) return; k.o.position.y = k.y0 + Math.sin(t * 2.4 + i) * 0.12; if (k.o.position.x < x + 1.3) { k.foi = true; fx('estrela'); J.estrelas(k.o.position.x, k.o.position.y, 7); murcha(k.o, 0.15); } }); }); cam.segue = () => x + 1.6;
  });
  await J.narra('Vamos voar pela cidade!'); solto = true; J.narra('Toca pra voar e pegar as luzinhas!'); const l = J.livre(() => { vy = Math.min(2.6, vy + 2.1); fx('pulo'); brilho(J, x, y - 0.4, 3); }); J.dica(() => [x + 1.6, y + 0.5]); await ate(() => x >= FIM); l.fora(); J.dica(null); solto = false; fx('vitoria'); rafa.humor = 'festa'; await J.narra('Quantas luzinhas! Muito bem!'); rafa.semSombra = false; rafa.a.senta = false;
}

async function tatu(J) {
  let b, cap; const { rafa } = J, X = 1.5; let giro = true; await J.pagina(() => { comodo(J, 'rua', [['arvore', -4.4, 0.15, 0.95, 18]]); b = O('tatu-bola', 9, 0.55, { s: 1.1, py: 0.5, ordem: 70 }); J.chao.add(b); rafa.poe(-3.0, -0.55, 0.7); cap = gente(J, 'vagalume', -1.0, -0.35, { s: 0.9 }); cap.userData.olha = 0.6; vento(J); olha(J); toca('corre'); });
  const rola = (de, para, d) => { fx('desaba'); return anima(d, (k) => { b.position.x = de + (para - de) * k; b.rotation.z = -(b.position.x) / 1.1; b.position.y = 0.55 + Math.abs(Math.sin(k * 14)) * 0.18; if (Math.random() < 0.3) J.ped.solta('fumaca', b.position.x, -0.4, { vy: 0.9, g: 0, vida: 0.7, s: 0.4, cresce: 0.5 }); }, 'reto'); };
  J.narra('Olha! O Tatu Bolão está rolando sem parar!'); await rola(8, 2.0, 1.5); rafa.cue('susto'); J.cam.treme = 0.6; await rola(2.0, 9, 1.6); await espera(0.5);
  const c = O('caminha-luz', X, -0.85, { s: 0.25, ordem: 55 }); J.chao.add(c); estala(c); J.narra('Faz uma caminha de luz pra ele! Toca, toca, toca!'); await toques(J, { x: X, y: 0, lx: 2.4, ly: 1.6 }, 4, () => [X, 0.5], (k) => { fx('bolha'); cap.userData.feliz = true; const a = c.scale.y, s = 0.25 + k * 0.25; anima(0.35, (q) => c.scale.setScalar(a + (s - a) * q)); brilho(J, X, 0, 9); }); cap.userData.feliz = false; await espera(0.5);
  rola(8, X, 1.3).then(() => { giro = false; }); await ate(() => !giro); fx('boing'); const r0 = b.rotation.z; await anima(0.9, (k, u) => { b.position.y = 1.05 + Math.abs(Math.sin(u * Math.PI * 2)) * 1.3 * (1 - u); b.rotation.z = r0 + (Math.round(r0 / 6.283) * 6.283 - r0) * k; }); J.estrelas(X, 1.6, 12); fx('puf'); b.removeFromParent();
  const g = gente(J, 'bolao', X, -0.35, { s: 0.92 }); g.position.z = -0.1; estala(g); fx('tonto'); await J.roda({ get x() { return X; }, y: -0.35, alto: 3.5, visivel: true }, 1.8); g.userData.feliz = true; await J.narra('Parou! Ele não era mau. Só estava tonto!');
  J.narra('Faz um carinho no Tatu Bolão!'); await toques(J, g, 3, () => [X, 1.3], () => { fx('risada'); coracoes(J, X, 2.6, 5); }); rafa.humor = 'festa'; fx('vitoria'); await J.narra('Agora ele é nosso amigo!');
}

async function fareja(J) {
  let D, m; const { rafa, cam } = J, FIM = 13; let q = -1.0; await J.pagina(() => { comodo(J, 'rua', [['arvore', 4.4, 0.15, 1.0, 18], ['arvore', 9.4, 0.15, 0.9, 18]]); for (let i = 0; i < 11; i++) J.chao.add(O('patinha', 2.4 + i * 1.05, -1.05 + (i % 2) * 0.24, { s: 0.55, ordem: 40 })); m = O('maquina', FIM + 3.4, -0.45, { s: 0.85, ordem: 50 }); J.chao.add(m); rafa.poe(-3.2, -0.5, 0.8); D = caes(J, -1.0); vento(J); olha(J, 0.8, 10.6, 7.2); cam.segue = () => Math.min(FIM - 0.2, D[0].position.x + 1.8); toca('corre'); });
  fx('au'); D.forEach((d) => { d.userData.feliz = true; }); await J.narra('A Panqueca e a Paçoca vieram ajudar!'); D.forEach((d) => { d.userData.feliz = false; }); J.vive((t, dt) => { D.forEach((d, i) => { const alvo = q + i * 1.7, f = alvo - d.position.x; d.position.x += Math.sign(f) * Math.min(Math.abs(f), 3.7 * dt); }); });
  J.narra('Elas vão farejar os brinquedos! Toca, toca!'); const passo = (FIM - 1.6 + 1.0) / 6; await toques(J, { get x() { return cam.x; }, y: 1.6, lx: 9, ly: 6 }, 6, () => [D[0].position.x + 0.8, 0.2], (k) => { q = -1.0 + passo * k; rafa.vai(q - 2.2, 3.7); fx(k % 2 ? 'fareja' : 'au'); }); await ate(() => Math.abs(D[0].position.x - q) < 0.05 && rafa.alvo === null, 7);
  D.forEach((d) => { d.userData.feliz = true; pulinho(d, 0.4); }); fx('au'); treme(m, 0.02, 0.8); J.estrelas(FIM + 2.6, 2.4, 12); rafa.humor = 'festa'; await J.narra('Au, au! Elas acharam os brinquedos!');
}

async function maquina(J) {
  let m, g, T, C; const { rafa } = J, MX = 1.0; await J.pagina(() => { comodo(J, 'rua'); m = O('maquina', MX + 0.3, -0.5, { s: 0.88, ordem: 40 }); J.chao.add(m); const cx = m.position.x - 0.45; T = TRALHA.map(([n], i) => { const o = O(n, cx + [-0.42, 0.42, 0.0][i], [0.72, 0.72, 1.30][i], { s: 0.40, ordem: 42 + i }); J.chao.add(o); return o; }); g = gente(J, 'guaxi', 4.4, -0.5); g.userData.olha = -0.4; rafa.poe(-3.9, -0.55, 0.7); vento(J); olha(J); toca('lobo'); });
  await J.narra('É o Guaxi! Ele pegou tudo com a máquina dele!'); toca('feliz'); C = [-2.35, -1.15, 0.05].map((x, i) => { const o = O('corda-luz', x, 3.6, { s: 1.0, py: 0.35, modo: 'frente', ordem: 20 + i }); J.chao.add(o); estala(o); J.vive((t) => { if (!o.foi) o.rotation.z = Math.sin(t * 2 + i) * 0.08; }); return { o, x, y: 3.2 }; }); fx('estrela');
  J.narra('Puxa as cordas de luz pra soltar os brinquedos!'); await todas(J, C, async (k, i) => { k.o.foi = true; k.o.rotation.z = 0; fx('range'); const y = k.o.position.y; await anima(0.35, (q) => { k.o.position.y = y - 0.8 * q; }); treme(m, 0.04, 0.6); fx('puf'); brilho(J, m.position.x, 2.6, 8); murcha(k.o); const o = T[i]; o.renderOrder = 1020 + i; await leva(o, -2.3 + i * 1.15, -1.0, 0.9, 2.6, 0.72); fx('pousa'); J.estrelas(o.position.x, 0, 7); rafa.humor = 'festa'; }, 1.15);
  await espera(0.3); fx('desaba'); treme(m, 0.08, 1.0); for (let i = 0; i < 10; i++) J.ped.solta('fumaca', m.position.x + acaso(-1, 1), 2 + acaso(-0.5, 1), { vy: acaso(0.5, 1.6), vx: acaso(-0.8, 0.8), g: 0, vida: 1.4, s: 0.7, cresce: 0.8 }); fx('vitoria'); await J.narra('Conseguimos! Os brinquedos estão livres!');
}

/** O vilão só queria companhia: ganha abraço, pede desculpa e é chamado para brincar. */
async function pazes(J) {
  let g, cap; const { rafa } = J; await J.pagina(() => { comodo(J, 'rua', [['arvore', 4.6, 0.15, 0.95, 18]]); TRALHA.forEach(([n, s], i) => J.chao.add(O(n, -4.4 + i * 1.0, -1.15 + (i % 2) * 0.3, { s: s * 0.8, ordem: 60 + i }))); g = gente(J, 'guaxi', 1.6, -0.5, { humor: 'triste' }); g.userData.olha = -0.35; cap = gente(J, 'vagalume', -3.6, -0.3, { s: 0.9 }); cap.userData.olha = 0.5; rafa.poe(-1.4, -0.55, 0.6); vento(J); olha(J); toca('ninar'); });
  fx('chora'); await J.narra('O Guaxi ficou triste. Ele só queria alguém pra brincar!'); J.narra('Dá um abraço no Guaxi! Toca nele!'); await toques(J, { x: 1.6, y: 0.8, lx: 1.2, ly: 1.6 }, 1, () => [1.6, 0.8], () => fx('plim')); await rafa.vai(0.35, 2.8); rafa.olha = 0.7; g.userData.humor = ''; g.userData.feliz = true; coracoes(J, 1, 2.2, 14); fx('estrela'); rafa.humor = 'ri'; toca('feliz'); await espera(0.8);
  g.userData.feliz = false; await J.narra('O Guaxi pediu desculpa e devolveu tudo!'); g.userData.feliz = true; cap.userData.feliz = true; fx('vitoria'); J.estrelas(1, 2, 12); rafa.humor = 'festa'; await J.narra('Vem brincar com a gente, Guaxi!');
}

async function festa(J) {
  let G, D; const { rafa } = J, RX = 0.1; await J.pagina(() => {
    comodo(J, 'rua'); J.chao.add(O('escorregador', 4.0, 0.15, { s: 0.85, ordem: 24 }), O('balanco', -3.9, 0.2, { s: 0.85, ordem: 22 })); G = [['vagalume', -1.75, 0.35, 0.86], ['bolao', 2.2, -0.35, 0.80], ['guaxi', -3.35, 0.5, 0.92]].map(([n, x, v, s]) => { const g = gente(J, n, x, -0.25, { s }); g.userData.olha = v; return g; });
    D = caes(J, -2.0, -1.0, 4.9); D[0].userData.olha = 0.9; D[1].userData.olha = -0.9; rafa.poe(RX, -0.6, 0); vento(J); olha(J); J.cam.pe = -1.95; toca('festa'); });
  await J.narra('Os brinquedos voltaram, e todo mundo brinca junto!'); const m = poe(J, 'medalha', RX, 3.5, { s: 0.95, py: 0.5, modo: 'frente', ordem: 30 }); J.vive((t) => { m.rotation.z = Math.sin(t * 2.4) * 0.08; }); J.narra('Uma medalha pro Super Rafinha! Toca nela!'); await toques(J, { x: RX, y: 3.5, lx: 1.1, ly: 1.2 }, 1, () => [RX, 3.3], () => fx('pega')); await leva(m, RX, 0.42, 0.8, 0.3, 0.36); fx('vitoria'); J.estrelas(RX, 0.8, 16); rafa.humor = 'festa'; for (const g of [...G, ...D]) g.userData.feliz = true; fx('au');
  await fimDeFesta(J, 'Herói de verdade é quem ajuda os amigos!', 'Fim! Viva o Super Rafinha!');
}
