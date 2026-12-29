// A galinha ruiva: planta, colhe, mói e assa. Os preguiçosos dizem "Eu não!", o Rafinha ajuda, e no fim todos aprendem a ajudar.
import { anima, espera, ate, estala, murcha, treme, pulinho, brota } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, leva, poe, gotas, fimDeFesta } from './comodo.js';
import { brilho, fumaca, feliz } from './super.js';

export async function ruiva(J) { await graos(J); await planta(J); await colhe(J); await moinho(J); await forno(J); await mesa(J); }
const AMIGOS = [['gato', 1.3, 1, 'miau'], ['leitoa', 3.1, 0.95, 'oinc'], ['pata', 4.8, 0.8, 'qua']];
const amigos = (J, y = -0.35, dx = 0) => AMIGOS.map(([n, x, s]) => { const g = gente(J, n, x + dx, y, { s }); g.userData.olha = -0.6; return g; });
/** A galinha pergunta, cada amigo diz que não, e o Rafinha ajuda. */
async function quem(J, G, fala) { fx('coco'); await J.narra(fala); for (let i = 0; i < G.length; i++) { fx(AMIGOS[i][3]); treme(G[i], 0.12, 0.7); await espera(0.35); await J.narra('Eu não!'); } J.rafa.humor = 'festa'; fx('estrela'); J.estrelas(J.rafa.x, 2, 8); await J.narra('Eu ajudo!'); J.rafa.humor = ''; }

async function graos(J) {
  let r, G, K; const { rafa } = J; await J.pagina(() => { comodo(J, 'fazenda'); J.chao.add(O('celeiro', 3.4, 0.05, { s: 0.92, ordem: 20 })); r = gente(J, 'ruiva', -2.0, -0.45); r.userData.olha = 0.5; G = amigos(J); rafa.poe(-4.1, -0.6, 0.6); olha(J, 0.2, 13); toca('feliz'); });
  fx('coco'); await J.narra('Era uma vez uma galinha ruiva!'); K = [-1.3, 0.2, 1.7].map((x, i) => { const o = O('grao', x, 2.9, { s: 0.85, py: 0.5, modo: 'frente', ordem: 20 + i }); J.chao.add(o); estala(o); return { o, x, y: 2.9 }; }); J.vive((t) => K.forEach((k, i) => { if (!k.foi) k.o.position.y = 2.9 + Math.sin(t * 2 + i) * 0.08; })); J.narra('Ela achou uns grãozinhos de trigo! Toca neles!'); await todas(J, K, async (k) => { fx('pega'); await leva(k.o, -2.0, 0.6, 0.6, 0.6, 0.3); fx('coco'); r.userData.feliz = true; murcha(k.o, 0.15); J.estrelas(-2, 1.2, 6); }, 1.3);
  await quem(J, G, 'Quem me ajuda a plantar?');
}

async function planta(J) {
  let r, T, B; const { rafa } = J, X = [-0.6, 1.4, 3.4]; await J.pagina(() => { comodo(J, 'fazenda'); T = X.map((x, i) => { const o = O('terra', x, -0.72, { s: 0.62, ordem: 60 + i }); J.chao.add(o); return { o, x, y: -0.5 }; }); r = gente(J, 'ruiva', -2.4, -0.45); r.userData.olha = 0.6; rafa.poe(-4.2, -0.6, 0.7); olha(J, 0.1, 13); toca('feliz'); });
  J.narra('Vamos plantar! Toca na terra!'); await todas(J, T, async (k) => { const g = O('grao', -3.6, 1.2, { s: 0.45, py: 0.5, modo: 'frente', ordem: 30 }); J.chao.add(g); fx('pulo'); await leva(g, k.x, -0.5, 0.7, 1.4); fx('pousa'); murcha(g, 0.2); treme(k.o, 0.05, 0.4); }, 1.5);
  const w = poe(J, 'regador', 1.4, 3.0, { s: 1.05, py: 0.5, modo: 'frente', ordem: 40 }); J.vive((t) => { if (!w.foi) w.position.y = 3 + Math.sin(t * 2) * 0.08; }); J.narra('Agora um pouco de água! Toca no regador!'); await toques(J, { x: 1.4, y: 3.0, lx: 1.6, ly: 1.2 }, 1, () => [1.4, 2.9], () => fx('pega')); w.foi = true; await leva(w, 0.6, 2.2, 0.4, 0.2); anima(0.4, (k) => { w.rotation.z = 0.5 * k; }); fx('agua'); B = [];
  await anima(2.4, (k, u) => { w.position.x = 0.6 + 4.0 * k; if (Math.random() < 0.7) gotas(J, w.position.x - 1.3, 2.0, 1, 0.15, 0.4); T.forEach((q, i) => { if (!B[i] && u > (i + 0.6) / 3.3) { B[i] = O('trigo-broto', q.x, -0.54, { s: 1.1, ordem: 64 + i }); J.chao.add(B[i]); brota(B[i]); fx('estrela'); } }); }); murcha(w); await J.narra('Olha! Nasceram as plantinhas!');
  fx('vitoria'); B.forEach((b, i) => espera(i * 0.35).then(() => { murcha(b, 0.2); const t = O('trigo', X[i], -0.57, { s: 1.05, ordem: 66 + i }); J.chao.add(t); brota(t, 1); fx('boing'); J.estrelas(X[i], 0.8, 8); })); await espera(1.4); r.userData.feliz = true; rafa.humor = 'festa'; await J.narra('O trigo cresceu e ficou dourado!');
}

async function colhe(J) {
  let r, G, K; const { rafa } = J, X = [-1.2, 0.3, -0.45]; await J.pagina(() => { comodo(J, 'fazenda'); K = X.map((x, i) => { const o = O('trigo', x, -0.95 - (i === 2 ? 0.25 : 0), { s: 1.05, ordem: 60 + i }); J.chao.add(o); return { o, x, y: 0.2 }; }); r = gente(J, 'ruiva', -2.9, -0.45); r.userData.olha = 0.5; G = amigos(J, -0.3, 0.3); rafa.poe(-4.6, -0.6, 0.6); olha(J, 0.1, 13); toca('feliz'); });
  await quem(J, G, 'Quem me ajuda a colher?'); J.narra('Toca no trigo pra colher!'); await todas(J, K, async (k) => { fx('puf'); await leva(k.o, -4.2, 1.1, 0.8, 1.3, 0.45); fx('pega'); murcha(k.o, 0.2); J.estrelas(-4.2, 1.4, 6); }, 1.2); r.userData.feliz = true; rafa.humor = 'festa'; await J.narra('Quanto trigo! Agora vamos pro moinho!');
}

async function moinho(J) {
  let p, v = 0.5, r; const { rafa } = J, X = 1.8; await J.pagina(() => { comodo(J, 'fazenda'); J.chao.add(O('moinho', X, -0.5, { s: 1.15, ordem: 20 })); p = O('moinho-pas', X, 2.65, { s: 1.1, py: 0.5, ordem: 24 }); J.chao.add(p); J.vive((t, dt) => { v += (0.5 - v) * dt * 0.5; p.rotation.z -= v * dt; }); r = gente(J, 'ruiva', -1.3, -0.5); r.userData.olha = 0.5; rafa.poe(-3.4, -0.6, 0.6); olha(J, 0.1, 12.2, 7.9); toca('corre'); });
  await J.narra('O moinho transforma o trigo em farinha!'); J.narra('Toca no moinho pra ele girar!'); await toques(J, { x: X, y: 1.8, lx: 2.0, ly: 2.4 }, [3, 0.9], () => [X, 1.8], () => { v = Math.min(9, v + 4); fx('sopro'); for (let i = 0; i < 6; i++) J.ped.solta('vento', X + acaso(-2, 2), acaso(1.4, 4), { vx: 3, vy: 0, g: 0, vida: 0.7, s: 0.6 }); }); await espera(0.8);
  const s = [0, 1, 2].map((i) => { const o = O('saco-farinha', X, -0.2, { s: 0.9, modo: 'frente', ordem: 20 + i }); J.chao.add(o); o.visible = false; return o; }); for (let i = 0; i < 3; i++) { s[i].visible = true; fx('boing'); await leva(s[i], 0.4 + i * 1.35, -1.25, 0.5, 1.2); fumaca(J, 0.4 + i * 1.35, -0.8, 5, 0.4, 0.4); } r.userData.feliz = true; rafa.humor = 'festa'; fx('vitoria'); await J.narra('Farinha fofinha e branquinha!');
}

async function forno(J) {
  let r, m, f, q = 0; const { rafa } = J, X = 0.5, FX = 3.7; await J.pagina(() => { comodo(J, 'cozinha', [['janela-b', -3.4, 3.0, 0.95]]); f = O('fogao', FX, -0.5, { s: 1.05, ordem: 30 }); J.chao.add(f, O('mesa', X, -1.15, { s: 0.85, modo: 'frente', ordem: 6 })); m = O('tigela-massa', X, 0.36, { s: 1.0, modo: 'frente', ordem: 8 }); J.chao.add(m); r = gente(J, 'ruiva', -1.6, -0.4); r.userData.olha = 0.5; rafa.poe(-3.4, -0.6, 0.6); olha(J, 0.1, 12.2); toca('feliz'); });
  await J.narra('Agora vamos fazer o pão!'); J.narra('Amassa, amassa! Toca na massa!'); await toques(J, { x: X, y: 0.95, lx: 1.5, ly: 1.2 }, [4, 0.7], () => [X, 1.0], () => { fx('bolha'); fumaca(J, X, 1.4, 4, 0.5, 0.35); const s = 1; anima(0.4, (k, u) => { m.scale.set(s * (1 + Math.sin(u * Math.PI) * 0.12), s * (1 - Math.sin(u * Math.PI) * 0.18), 1); }); }); await espera(0.5);
  fx('pulo'); await leva(m, FX, 0.2, 0.7, 1.2, 0.35); murcha(m, 0.15); fx('range'); J.vive(() => { if (!q && Math.random() < 0.15) J.ped.solta('fumaca', FX + acaso(-0.5, 0.5), 1.7, { vy: 1.2, g: 0, vida: 1.1, s: 0.45, cresce: 0.5 }); }); await J.narra('Bem quentinho no forno!'); for (let i = 0; i < 3; i++) { fx('toc'); await treme(f, 0.03, 0.4); } fx('sino');
  const p = O('pao', FX, 0.6, { s: 0.3, py: 0.5, modo: 'frente', ordem: 20 }); q = 1; J.chao.add(p); await leva(p, 0.6, 2.2, 0.9, 0.8, 1.35); fx('vitoria'); J.estrelas(0.6, 2.4, 16); coracoes(J, 0.6, 3, 8); r.userData.feliz = true; rafa.humor = 'festa'; await J.narra('Hum! Que pão cheiroso!');
}

async function mesa(J) {
  let r, G, p, n = 0; const { rafa } = J; await J.pagina(() => { comodo(J, 'fazenda'); J.chao.add(O('celeiro', 0.2, 0.1, { s: 0.92, ordem: 20 }), O('mesa', -1.1, -1.35, { s: 0.75, modo: 'frente', ordem: 6 })); p = O('pao', -1.1, 0.0, { s: 0.85, modo: 'frente', ordem: 8 }); J.chao.add(p); r = gente(J, 'ruiva', -2.9, -0.45); r.userData.olha = 0.5; G = amigos(J, -0.35, 0.1); rafa.poe(-4.6, -0.6, 0.6); olha(J, 0, 13); toca('feliz'); });
  await J.narra('Quem me ajuda a comer?'); G.forEach((g, i) => { fx(AMIGOS[i][3]); pulinho(g, 0.4); g.userData.feliz = true; }); await J.narra('Eu! Eu! Eu!'); G.forEach((g) => { g.userData.feliz = false; }); await J.narra('Mas vocês não ajudaram!'); await J.narra('Desculpa, galinha! Agora a gente vai ajudar sempre!'); r.userData.feliz = true; coracoes(J, -2.9, 1.6, 8);
  J.narra('Então tem pão pra todo mundo! Toca nos amigos!'); const A = G.map((g) => J.alvo(g, () => { if (g.ja) return; g.ja = true; (async () => { const f = O('pao-fatia', -1.1, 0.5, { s: 0.75, py: 0.5, modo: 'frente', ordem: 30 }); J.chao.add(f); fx('pega'); await leva(f, g.position.x - 0.3, 0.6, 0.7, 1.2, 0.6); fx('nhac'); g.userData.feliz = true; pulinho(g, 0.25); coracoes(J, g.position.x, 1.6, 5); await espera(0.4); await murcha(f, 0.2); n++; })(); })); J.dica(() => { const g = G.find((k) => !k.ja); return g ? [g.position.x, g.position.y + 0.8] : null; }); await ate(() => n >= 3); A.forEach((a) => a.fora()); J.dica(null);
  feliz(G); rafa.humor = 'festa'; brilho(J, 0, 2, 8); await fimDeFesta(J, 'Quando todo mundo ajuda, fica mais gostoso!', 'Fim! Viva a galinha ruiva!');
}
