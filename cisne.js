// O Patinho Feio: o Rafinha é o amigo que fica do lado dele até virar cisne.
import * as THREE from 'three/webgpu';
import { peca, cor, anima, espera, ate, estala, treme, pulinho } from './palco.js';
import { figura, veste, bolaNeve, acabaBoneco } from './figura.js';
import { fx, toca } from './som.js';
import { U } from './tinta.js';
import { campo, clima, acaso } from './historia.js';
import { toques, coracoes } from './joao.js';

export async function patinhoFeio(J) { await ninho(J); await sons(J); await inverno(J); await primavera(J); await lago(J); await voo(J); await festa(J); }
const claro = () => U.tom.value.set('#ffffff');
/** Bicho do elenco: anda até b.vai e fica alegre quando mandam. */
function bicho(J, n, x, y, s = 1, ordem = 70, vira = false) { const o = figura(n, x, y, { s, vira }), b = { o, x, y, vai: x, alegre: false }; J.chao.add(o); J.vive((t, dt) => { const f = b.vai - o.position.x, anda = Math.abs(f) > 0.05; if (anda) o.position.x += Math.sign(f) * Math.min(Math.abs(f), dt * 2.9); if (!o.userData.pula) o.position.y = b.y + (anda || b.alegre ? Math.abs(Math.sin(t * 8 + x)) * 0.10 : 0); o.userData.feliz = b.alegre; }); return b; }
function agua(J, y, camadas = 6) { J.chao.add(cor('#6cc8ee', { x0: -60, x1: 90, y0: -30, y1: y - 1.6, modo: 'frente', ordem: 40 })); for (let k = 0; k < camadas; k++) { const g = new THREE.Group(); for (let i = -5; i < 9; i++) g.add(peca('onda', i * 5.96, y - k, { modo: 'frente', ordem: k ? 46 + k * 2 : 20 })); J.chao.add(g); J.vive((t) => { g.position.x = Math.sin(t * (0.5 + (k % 3) * 0.1) + k) * 0.5; g.position.y = Math.sin(t * 1.4 + k * 2) * 0.05; }); } }

async function ninho(J) {
  let mae, O; const { rafa, cam } = J, falas = ['Um patinho!', 'Mais um!', 'Outro patinho!']; await J.pagina(() => {
    J.limpa(); claro(); J.chao = campo(J, -14, 14); mae = bicho(J, 'pata', -3.9, -0.2, 0.95, 60); O = [-1.75, -0.5, 0.75].map((x) => ({ x, s: 1.0, n: 'ovo-branco' })).concat({ x: 2.35, s: 1.0, n: 'ovo-grande' }).map((k, i) => { const o = peca(k.n, k.x, 0.1, { s: k.s, ordem: 64 + i }); J.chao.add(o); return { ...k, o }; }); J.chao.add(peca('ninho', 0.35, -0.75, { modo: 'meio', z: 0.7 })); cam.quadro(-0.4, 10.8, 6.4, 0); toca('feliz');
  });
  J.vive(() => { for (const k of O) if (!k.foi && Math.random() < 0.006) treme(k.o, 0.07, 0.5); }); await J.narra('A mamãe pata está esperando os ovinhos.'); J.narra('Toca nos ovos pra abrir!');
  const abre = (k, i) => { k.foi = true; fx('crac'); const g = k.n === 'ovo-grande', s = g ? 1.35 : 0.9, y = g ? 1.9 : 1.4; k.o.visible = false; for (const [n, vx] of [['casca-cima', -2.4], ['casca-baixo', 2.4]]) J.ped.solta(n, k.x, y - 0.4, { vx, vy: 5, gira: vx * 1.6, vida: 1.2, s }); J.estrelas(k.x, y, 9); const p = bicho(J, g ? 'patinho-cinza' : 'patinho-amarelo', k.x, g ? 0.25 : 0.3, g ? 0.95 : 0.85, 68 + i); estala(p.o, 0.6); return p; };
  const F = []; let n = 0; O.slice(0, 3).forEach((k, i) => { let t = 0; k.a = J.alvo({ x: k.x, y: 0.95, lx: 0.62, ly: 0.95 }, () => { treme(k.o, 0.14, 0.4); fx(++t < 2 ? 'coco' : 'plim'); if (t < 2) { J.estrelas(k.x, 1.5, 3); return; } k.a.fora(); F.push(abre(k, i)); espera(0.2).then(() => fx('piu')); J.narra(falas[n++]); }); });
  J.dica(() => { const k = O.slice(0, 3).find((q) => !q.foi); return k ? [k.x, 0.95] : null; }); await ate(() => n === 3); J.dica(null); mae.alegre = true; await espera(1.2); mae.alegre = false; const G = O[3]; J.narra('Falta o ovo grande! Toca, toca, toca!'); await toques(J, { x: G.x, y: 1.1, lx: 1.1, ly: 1.3 }, 4, () => [G.x, 1.1], (q) => { fx('coco'); treme(G.o, 0.1 + q * 0.04, 0.4); J.estrelas(G.x, 1.6, q * 2); }); const p = abre(G, 3); fx('vitoria'); await J.narra('Ué! Esse patinho é diferente!');
  fx('risada'); F.forEach((q) => pulinho(q.o, 0.2)); p.o.visible = false; const t = bicho(J, 'patinho-triste', G.x, 0.25, 0.95, 72); fx('chora'); await J.narra('Os outros riram dele, e ele ficou triste.'); rafa.poe(7.5, -0.45, -1); const chega = rafa.vai(3.65, 3.2); toca('feliz'); await J.narra('Mas o Rafinha quis ser amigo dele!'); await chega; rafa.olha = -0.8; rafa.cue('pega'); t.o.visible = false; p.o.visible = true; p.alegre = true; pulinho(p.o, 0.4); coracoes(J, 3.1, 2.6, 9); fx('estrela'); await espera(1.1);
}

/** Quem faz esse som? A fala imita e o bicho repete. */
async function sons(J) {
  let L, pt; const { rafa, cam, porcos: P } = J; await J.pagina(() => {
    J.limpa(); claro(); J.chao = campo(J, -14, 14, false); const v = bicho(J, 'vaca', -1.75, 0.1, 1, 60), g = bicho(J, 'galinha', 0.55, 0, 1.05, 62), m = bicho(J, 'pata', 4.1, -0.1, 0.85, 64); P[0].poe(2.25, -0.1, -0.2); rafa.poe(-6.6, -0.3, 1); pt = bicho(J, 'patinho-cinza', -7.6, -0.5, 0.62, 78); cam.quadro(0, 11.8, 6.2, 0); toca('feliz');
    L = [{ o: v.o, x: -1.75, y: 1.15, lx: 1.4, ly: 1.2, som: 'muu', fala: 'Quem faz muuu?' }, { o: g.o, x: 0.55, y: 0.75, lx: 0.8, ly: 1, som: 'coco', fala: 'Quem faz có, có, có?' }, { p: P[0], x: 2.25, y: 0.85, lx: 0.8, ly: 1.1, som: 'oinc', fala: 'Quem faz oinc, oinc?' }, { o: m.o, x: 4.1, y: 1.2, lx: 1.05, ly: 1.4, som: 'qua', fala: 'Quem faz quá, quá?' }];
  });
  rafa.vai(-4.3, 3); pt.vai = -3.45; await J.narra('Vamos achar mais amigos!'); rafa.olha = 0.8; const ordem = [0, 1, 2].sort(() => Math.random() - 0.5).concat(3);
  for (const k of ordem) {
    const q = L[k]; let ok = false, vez = 0; const pergunta = () => { const eu = ++vez; J.narra(q.fala).then(() => { if (!ok && eu === vez) fx(q.som); }); }; pergunta();
    const A = L.map((l, i) => J.alvo(l, () => { if (ok) return; if (i === k) { ok = true; return; } const eu = ++vez; if (l.o) treme(l.o, 0.08, 0.5); fx(l.som); J.narra('Esse não! Escuta de novo!').then(() => { if (!ok && eu === vez) pergunta(); }); }));
    J.dica(() => [q.x, q.y], false, Infinity); await ate(() => ok); A.forEach((a) => a.fora()); J.dica(null); fx(q.som); if (q.o) pulinho(q.o, 0.4); else { q.p.humor = 'festa'; } coracoes(J, q.x, 2.4, 7); J.estrelas(q.x, 1.8, 6); pulinho(pt.o, 0.3); await espera(1.1); if (q.p) q.p.humor = '';
  }
  fx('vitoria'); pt.alegre = true; rafa.humor = 'festa'; P[0].humor = 'festa'; await J.narra('Quantos amigos! O patinho ficou feliz!');
}

/** Neve por cima do campo; o grupo desce para derreter. */
function nevado(J, x0 = -5, x1 = 6) { const g = new THREE.Group(); g.add(cor('#f4f9ff', { x0: -60, x1: 60, y0: -14, y1: -0.05, ordem: 33 }), cor('#f4f9ff', { x0: -60, x1: 60, y0: -20, y1: -1.4, modo: 'frente', ordem: 14 })); for (let i = x0; i < x1; i++) g.add(peca('neve', i * 5.96, -0.35, { ordem: 32 }), peca('neve', i * 5.96 + 2, -1.7, { modo: 'frente', ordem: 13 })); J.chao.add(g); return g; }
const ROUPA = [['gorro', 0.38, 'O gorro!'], ['cachecol', -0.09, 'O cachecol!'], ['botinhas', -0.4, 'As botinhas!']];
async function inverno(J) {
  let pt, boneco; const { rafa, cam } = J, X = -0.9, Y = -0.35, S = 1.05, H = 2.2; await J.pagina(() => {
    J.limpa(); U.tom.value.set('#d3def8'); J.chao = campo(J, -14, 14); J.sol.visible = false; nevado(J); pt = new THREE.Group(); pt.position.set(X, Y, 0); pt.scale.setScalar(S); pt.add(figura('patinho-triste')); J.chao.add(pt); J.vive((t) => { if (!pt.userData.quente) pt.position.x = X + Math.sin(t * 38) * 0.025; if (Math.random() < 0.16) J.ped.solta('floco', cam.x + acaso(-6, 6), 6.5, { vx: acaso(-0.6, 0.2), vy: -1.2, g: 0, gira: acaso(-1, 1), vida: 5, s: acaso(0.35, 0.8), ordem: 16 }); }); rafa.poe(-3.4, -0.3, 0.7); cam.quadro(0.2, 10.6, 6.5, 0); toca('lobo');
  });
  fx('vento'); await J.narra('Chegou o inverno! Que frio!'); J.narra('Veste o patinho!'); let n = 0, conta = Promise.resolve();
  const R = ROUPA.map(([nome, d, fala], i) => { const x = [-2.2, 0.5, 3.0][i], y = [4.0, 4.3, 3.7][i], s = 1.25, o = peca(nome, x, y - d * H * s, { s, py: 0.5, modo: 'frente', ordem: 20 + i }), k = { x, y }; J.chao.add(o); estala(o); J.vive((t) => { if (!k.foi) o.position.y = y - d * H * s + Math.sin(t * 2 + i * 2) * 0.1; }); k.a = J.alvo({ x, y, lx: 1.15, ly: 0.8 }, () => { k.foi = true; k.a.fora(); fx('pega'); rafa.cue('pega'); const a = o.position.y; conta = conta.then(() => J.narra(fala)); anima(0.6, (q, u) => { o.position.set(x + (X - x) * q, a + (Y + H * S / 2 - a) * q + Math.sin(Math.PI * u) * 0.5, 0); o.scale.setScalar(s + (S - s) * q); }).then(() => { o.removeFromParent(); veste(pt.children[0], nome); pulinho(pt, 0.2); fx('puf'); J.estrelas(X, Y + (d + 0.5) * H * S, 6); n++; }); }); return k; });
  J.dica(() => { const k = R.find((q) => !q.foi); return k ? [k.x, k.y] : null; }); await ate(() => n === 3); J.dica(null); await conta; pt.children[0].userData.humor = 'feliz'; pt.userData.quente = true; toca('feliz'); coracoes(J, X, 2.4, 8); fx('estrela'); await J.narra('Agora ele está quentinho!');
  J.narra('Vamos fazer um boneco de neve! Toca, toca, toca!'); const BX = 2.7, BY = -0.45, B = [[0.92, 0.96], [2.08, 0.72], [3.0, 0.54]].map(([y, r]) => { const o = bolaNeve(r, BX, BY + y); o.visible = false; J.chao.add(o); return o; }); await toques(J, { x: BX, y: 1.6, lx: 1.9, ly: 2.2 }, 3, () => [BX, 1.4], (k) => { const o = B[k - 1], y = o.position.y; o.visible = true; fx('pousa'); cam.treme = 0.4; anima(0.4, (q) => { o.position.y = y + 3 * (1 - q); }, 'cai'); J.estrelas(BX, y, 6); for (let i = 0; i < 6; i++) J.ped.solta('floco', BX + acaso(-0.8, 0.8), y, { vx: acaso(-2, 2), vy: acaso(1, 3), vida: 0.8, s: 0.7 }); });
  await espera(0.6); boneco = acabaBoneco(3.0); boneco.position.set(BX, BY, -0.3); J.chao.add(boneco); pulinho(boneco, 0.3); J.estrelas(BX, 3, 10); fx('vitoria'); rafa.humor = 'festa'; await J.narra('Que boneco lindo!');
}

async function primavera(J) {
  let g, pt; const { rafa, cam } = J, X = 0.2; await J.pagina(() => { J.limpa(); U.tom.value.set('#dfe8fa'); J.chao = campo(J, -14, 14); g = nevado(J); pt = bicho(J, 'patinho-cinza', X, -0.3, 0.95, 72); rafa.poe(-1.9, -0.3, 0.5); cam.quadro(0.2, 11, 6.3, 0); toca('feliz'); });
  await J.narra('A primavera chegou!'); J.narra('Faz as flores nascerem!'); let n = 0; const S0 = pt.o.scale.y, F = [-3.9, -3.0, 1.95, 3.05, 4.15].map((x, i) => { const y = -0.55 + (i % 2) * 0.35, o = peca('broto', x, y, { s: 1.1, ordem: 74 - (i % 2) * 6 }), k = { x }; J.chao.add(o); J.vive((t) => { if (!o.userData.treme) o.rotation.z = Math.sin(t * 2 + i) * 0.06; });
    k.a = J.alvo({ x, y: 0.35, lx: 0.55, ly: 1.1 }, () => { k.foi = true; k.a.fora(); fx('plim'); o.visible = false; const f = peca('flor', x, y, { s: 1.35, ordem: 74 - (i % 2) * 6 }); J.chao.add(f); estala(f, 0.7); J.vive((t) => { f.rotation.z = Math.sin(t * 1.8 + i) * 0.07; }); J.estrelas(x, 1.4, 6); n++; const a = g.position.y, b = -n * 0.62, m = n; anima(0.8, (q) => { g.position.y = a + (b - a) * q; }); const de = pt.o.scale.y, para = S0 * (1 + m * 0.11); espera(0.2).then(() => anima(0.5, (q) => pt.o.scale.setScalar(de + (para - de) * q), 'sai')); J.ped.solta('borboleta', x, 1.6, { vy: 1.6, vx: acaso(-1, 1), g: -0.3, vida: 2.4 }); }); return k; });
  J.dica(() => { const k = F.find((q) => !q.foi); return k ? [k.x, 0.3] : null; }); await ate(() => n === 5); J.dica(null); clima('#ffffff', 0.8); fx('vitoria'); await espera(0.8); g.visible = false; pt.alegre = true; rafa.humor = 'festa'; await J.narra('Tudo floriu! E o patinho cresceu!');
}

async function lago(J) {
  let pt, c; const { rafa, cam } = J, X = 1.3; await J.pagina(() => { J.limpa(); claro(); J.chao = campo(J, -14, 14); agua(J, -1.0); pt = figura('patinho-cinza', X, -0.75, { s: 1.45, sombra: false }); J.chao.add(pt); J.vive((t) => { if (!pt.userData.pula) pt.position.y = -0.55 + Math.sin(t * 1.9) * 0.07; }); rafa.poe(-2.9, 0.25, 0.8); cam.quadro(0.2, 10.4, 6.6, 0); toca('feliz'); });
  // A água da frente cobre os pés dele: a primeira onda passa por cima.
  const capa = new THREE.Group(); for (let i = -4; i < 6; i++) capa.add(peca('onda', i * 5.96 + 3, -1.35, { modo: 'frente', ordem: 45 })); J.chao.add(capa); J.vive((t) => { capa.position.x = Math.sin(t * 0.6) * 0.5; });
  await J.narra('O patinho foi nadar no lago.'); J.narra('Toca nele! Tem uma surpresa!'); await toques(J, { x: X, y: 0.8, lx: 1.7, ly: 2 }, 5, () => [X, 0.7], (k) => { fx(k % 2 ? 'folha' : 'puf'); treme(pt, 0.07 + k * 0.02, 0.4); for (let i = 0; i < 4 + k; i++) J.ped.solta('pena', X + acaso(-0.9, 0.9), acaso(0.2, 1.8), { vx: acaso(-2.6, 2.6), vy: acaso(1.5, 4), g: 3.5, gira: acaso(-3, 3), vida: 1.5 }); J.estrelas(X, 1.6, k * 2); });
  await espera(0.3); fx('vitoria'); cam.treme = 0.6; for (let i = 0; i < 12; i++) J.ped.solta('fumaca', X + acaso(-1.4, 1.4), acaso(-0.4, 2.4), { vx: acaso(-1, 1), vy: acaso(0, 1.2), g: 0, vida: 1, s: 0.9, cresce: 0.9 }); pt.visible = false; c = figura('cisne', X, -1.1); J.chao.add(c); estala(c, 0.7); J.vive((t) => { c.position.y = -1.1 + Math.sin(t * 1.9) * 0.07; c.userData.feliz = (t % 5) < 1.6; }); J.confete(X, 26); rafa.cue('susto'); rafa.humor = 'festa'; await J.narra('Uau! Ele virou um cisne!'); coracoes(J, X, 2.6, 10); await J.narra('Ele nunca foi feio! Ele era um cisne!');
}

/** Voo: cada toque bate a asa; as estrelas chegam perto sozinhas para ninguém ficar sem. */
async function voo(J) {
  const { rafa, cam } = J, FIM = 34; let c, x = -2, y = 1.6, vy = 0, bate = 0, solto = false; const E = []; await J.pagina(() => {
    J.limpa(); claro(); J.chao = campo(J, -16, 52); c = figura('cisne', 0, 0, { s: 0.92, z: 0, humor: 'voa' }); J.chao.add(c); for (let i = 0; i < 9; i++) { const o = peca('estrela', 4 + i * 3.2, 2.6 + Math.sin(i * 1.3) * 1.3, { s: 1.25, py: 0.5, ordem: 90 }); J.chao.add(o); E.push({ o, y0: o.position.y }); }
    for (let i = 0; i < 6; i++) J.chao.add(peca('nuvem' + (1 + i % 2), 3 + i * 6.3, 4.6 + (i % 3) * 0.7, { s: 0.9, py: 0.5, ordem: 40 })); rafa.poe(-2.4, 2.6, 0.9); rafa.a.senta = true; rafa.semSombra = true; cam.quadro(0.6, 10.8, 8.2, 0); toca('festa');
    J.vive((t, dt) => {
      if (solto) { x = Math.min(FIM, x + dt * 2.9); vy = Math.max(-1.5, vy - dt * 3.2); y += vy * dt; if (y < 0.7) { y = 0.7; vy = Math.max(0, vy); } if (y > 2.4) { y = 2.4; vy = Math.min(0, vy); } } bate = Math.max(0, bate - dt * 2.2); c.position.set(x, y + Math.sin(t * 2.4) * 0.08, 0); c.rotation.z = vy * 0.05; c.userData.bate = bate; rafa.x = x - 0.55; rafa.y = c.position.y + 1.05;
      for (const [i, e] of E.entries()) if (!e.foi) { const dx = e.o.position.x - x; e.o.rotation.z = Math.sin(t * 2 + i) * 0.2; if (dx < 3.4) e.o.position.y += (y + 1.9 - e.o.position.y) * Math.min(1, dt * 2.6); if (dx < 1.2) { e.foi = true; e.o.visible = false; fx('estrela'); J.estrelas(e.o.position.x, e.o.position.y, 8); rafa.cue('pega'); } }
    }); cam.segue = () => x + 2.2;
  });
  await J.narra('Sobe, Rafinha! Vamos voar!'); solto = true; J.narra('Toca pra bater as asas!'); const l = J.livre(() => { vy = Math.min(3, vy + 2.4); bate = 1; fx('pulo'); for (let i = 0; i < 2; i++) J.ped.solta('pena', x - 0.8, y + 0.8, { vx: -2, vy: acaso(-0.5, 1), g: 2, gira: 2, vida: 1.1, s: 0.8 }); }); J.dica(() => [x + 2.4, y + 0.6]); await ate(() => x >= FIM); l.fora(); J.dica(null); fx('vitoria'); await J.narra('Que voo lindo!'); rafa.semSombra = false;
}

async function festa(J) {
  const { rafa, cam, porcos: P } = J; let c; await J.pagina(() => {
    J.limpa(); claro(); J.chao = campo(J, -14, 14); agua(J, -1.45); c = figura('cisne', 0.6, -1.35, { s: 0.95 }); J.chao.add(c); J.vive((t) => { c.position.set(0.6 + Math.sin(t * 0.7) * 0.25, -1.35 + Math.sin(t * 1.9) * 0.07, -0.4); c.userData.feliz = (t % 4) < 2; }); J.alvo({ x: 0.6, y: 0.4, lx: 2, ly: 1.8 }, () => { fx('qua'); coracoes(J, 0.9, 2.2); });
    for (const [n, x, y, s, som] of [['pata', -4.1, 0.15, 0.85, 'qua'], ['galinha', 4.6, 0.2, 1, 'coco'], ['patinho-amarelo', -5.6, 0, 0.8, 'piu']]) { const b = bicho(J, n, x, y, s, 60); b.alegre = true; J.alvo(b.o, () => { fx(som); pulinho(b.o, 0.35); coracoes(J, x, 2); }, 0.95); } for (const [i, x] of [-1.4, 0].entries()) { const d = figura('patinho-amarelo', -2.6 + x, -1.75, { s: 0.75, z: 0.5, sombra: false }); J.chao.add(d); J.vive((t) => { d.position.y = -1.7 + Math.sin(t * 2.4 + i * 2) * 0.08; }); }
    rafa.poe(-2.4, 0.2, 0.4); rafa.humor = 'festa'; P[0].poe(3.3, 0.2, -0.3); P[0].humor = 'festa'; J.livre((x, y) => { J.confete(x, 10, y); fx('estrela'); }); cam.quadro(0.1, 11, 6.7, 0); toca('festa');
  });
  fx('vitoria'); J.confete(0, 30); await J.narra('Cada um é bonito do seu jeito!'); for (let i = 0; i < 4; i++) { J.confete(cam.x + acaso(-4, 4), 12); await espera(0.5); } await J.narra('Fim! Viva o patinho!');
}
