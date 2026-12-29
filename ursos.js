// Cachinhos Dourados: grande, médio e pequeno. O Rafinha usa os cachinhos, pede desculpa e conserta a cadeira.
import * as THREE from 'three/webgpu';
import { peca, anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { U } from './tinta.js';
import { campo, sala, casa, clima, acaso } from './historia.js';
import { toques, coracoes } from './joao.js';

export async function cachinhos(J) { J.rafa.a.cachos(true); await passeio(J); await mingau(J); await cadeiras(J); await camas(J); await voltaram(J); await acorda(J); await conserta(J); await festa(J); }
const claro = () => U.tom.value.set('#ffffff'), NOMES = ['urso-papai', 'urso-mamae', 'urso-bebe'];
export const quarto = (J, quadros) => { J.limpa(); J.ceu(false); claro(); const f = (J.chao = sala(J)); for (const [n, x, y, s] of quadros) f.add(peca(n, x, y, { s, ordem: 6 })); return f; };
/** Os três ursos: andam até u.vai e batem palma quando estão alegres. */
function ursos(J, l, ordem = 66) { return l.map(([n, x, y, s = 1], i) => { const u = { o: figura(n, x, y, { s }), vai: x, y, alegre: false }; J.chao.add(u.o); J.vive((t, dt) => { const f = u.vai - u.o.position.x, anda = Math.abs(f) > 0.05; if (anda) u.o.position.x += Math.sign(f) * Math.min(Math.abs(f), dt * 3); if (!u.o.userData.pula) u.o.position.y = u.y + (anda || u.alegre ? Math.abs(Math.sin(t * 7 + i)) * 0.09 : 0); u.o.userData.feliz = u.alegre; }); return u; }); }
/** Pede uma das coisas da lista. Tocar em outra só balança e repete o pedido. */
export async function pede(J, L, k, fala) {
  let ok = false, vez = 0; J.narra(fala); const A = L.map((l, i) => l.foi ? null : J.alvo(l, () => { if (ok) return; if (i === k) { ok = true; return; } const eu = ++vez; fx('boing'); treme(l.o, 0.06, 0.5); J.narra('Essa não! Procura outra!').then(() => { if (!ok && eu === vez) J.narra(fala); }); }));
  J.dica(() => [L[k].x, L[k].y], false, Infinity); await ate(() => ok); A.forEach((a) => a?.fora()); J.dica(null); fx('plim'); J.estrelas(L[k].x, L[k].y, 7);
}

async function passeio(J) {
  let B; const { rafa, cam } = J; await J.pagina(() => { J.limpa(); claro(); J.chao = campo(J, -14, 16, false); casa(J, J.chao, 1, 2.4, { s: 1.05 }); B = ursos(J, [['urso-papai', -3.0, -0.2, 0.9], ['urso-mamae', -0.7, -0.3, 0.9], ['urso-bebe', 1.2, -0.4, 0.95]]); cam.quadro(0, 10.8, 6.8, 0); toca('feliz'); });
  await J.narra('Era uma vez três ursos: o papai, a mamãe e o bebê!'); B.forEach((u) => { u.vai = 13; }); await J.narra('O mingau estava quente, e eles foram passear.'); rafa.poe(-7, -0.2, 1); const chega = rafa.vai(-0.6, 3); await J.narra('Hoje o Rafinha é o Cachinhos Dourados!'); await chega; rafa.olha = 0.8; J.narra('Bate na porta! Toc, toc, toc!');
  await toques(J, { x: 2.4, y: 2, lx: 2.2, ly: 2.2 }, 3, () => [2.4, 1.5], () => { fx('martelo'); rafa.cue('pega'); cam.treme = 0.4; J.estrelas(2.4, 1.6, 4); }); fx('range'); await J.narra('Não tem ninguém! Ele entrou.'); await rafa.vai(2.4, 3);
}

async function mingau(J) {
  let L; const { rafa, cam } = J, Y = 0.72; await J.pagina(() => {
    const f = quarto(J, [['janelona', -2.6, 2.6, 0.9], ['quadro2', 0.9, 3.8, 0.8], ['quadro1', 4.2, 3.7, 0.85]]); f.add(peca('mesona', 1.5, -0.7, { s: 0.9, ordem: 40 })); L = [['g', -0.8], ['m', 2.0], ['p', 4.3]].map(([n, x], i) => { const o = peca('mingau-' + n, x, Y, { ordem: 50 + i }); f.add(o); return { o, x, y: Y + o.userData.alt / 2, lx: o.userData.larg / 2, ly: o.userData.alt / 2 + 0.25 }; });
    J.vive(() => { if (Math.random() < 0.05 && !L[0].foi) J.ped.solta('fumaca', L[0].x + acaso(-0.6, 0.6), Y + 1.5, { vy: 0.9, g: 0, vida: 1.2, s: 0.4, cresce: 0.5 }); }); rafa.poe(-6.5, -0.5, 1); cam.quadro(0.9, 11.6, 6.8, 0); toca('feliz');
  });
  const vem = async (l) => { const x = l.x, y = l.o.position.y; await anima(0.6, (k, u) => l.o.position.set(x + (-1.45 - x) * k, y + Math.sin(Math.PI * u) * 1.1 + (0.75 - y) * k, 0)); return () => anima(0.5, (k, u) => l.o.position.set(-1.45 + (x + 1.45) * k, 0.75 + (y - 0.75) * k + Math.sin(Math.PI * u) * 1.1, 0)); };
  rafa.vai(-3.2, 3).then(() => { rafa.olha = 0.8; }); await J.narra('Hum! Três tigelas de mingau!');
  await pede(J, L, 0, 'Toca na grande!'); let volta = await vem(L[0]); fx('quente'); rafa.cue('susto'); for (let i = 0; i < 8; i++) J.ped.solta('fumaca', -1.6 + acaso(-0.8, 0.8), 2, { vy: 1.4, g: 0, vida: 1, s: 0.6, cresce: 0.6 }); await J.narra('Ai, ai, quente!'); L[0].foi = true; await volta();
  await pede(J, L, 1, 'Agora toca na média!'); volta = await vem(L[1]); fx('vento'); rafa.cue('susto'); treme(L[1].o, 0.08, 0.8); for (let i = 0; i < 8; i++) J.ped.solta('gota', -1.6 + acaso(-0.7, 0.7), 1.8, { vx: acaso(-1.5, 1.5), vy: acaso(1, 3), vida: 0.9 }); await J.narra('Ui, ui, ui! Está gelado!'); L[1].foi = true; await volta();
  await pede(J, L, 2, 'Agora toca na pequena!'); await vem(L[2]); coracoes(J, -2.4, 2.4, 6); await J.narra('Que gostoso! Nem quente, nem gelado!'); J.narra('Come tudo! Nhac, nhac!');
  await toques(J, { x: -2, y: 1.3, lx: 2, ly: 1.6 }, 4, () => [-1.4, 1.3], (k) => { fx('nhac'); rafa.cue('pega'); treme(L[2].o, 0.1, 0.3); for (let i = 0; i < 6; i++) J.ped.solta('migalha', -1.45, 1.6, { vx: acaso(-2.5, 2.5), vy: acaso(1, 4), vida: 0.8 }); if (k === 4) { const v = peca('mingau-v', -1.45, 0.75, { ordem: 53 }); J.chao.add(v); L[2].o.visible = false; estala(v, 0.4); } }); fx('vitoria'); await J.narra('Acabou! Que barriga cheia!');
}

/** A cadeirinha do bebê é montada em pedaços: [desenho, x, y, ordem]. */
const PARTES = [['cad-perna', -0.48, 0, 0], ['cad-perna', 0.48, 0, 1], ['cad-encosto', 0, 1.02, 2], ['cad-assento', 0, 0.72, 3]];
async function cadeiras(J) {
  let L, P, m; const { rafa, cam } = J, Y = -0.4; await J.pagina(() => {
    const f = quarto(J, [['quadro1', -3.2, 3.6, 0.9], ['janelona', 0.6, 3.7, 0.8], ['quadro2', 3.6, 3.4, 0.9]]), g = peca('cadeira-g', -0.8, Y, { ordem: 40 }); m = peca('cadeira-m', 2.1, Y, { ordem: 41 }); const p = new THREE.Group(); p.position.set(4.5, Y, 0); P = PARTES.map(([n, x, y, o]) => { const q = peca(n, x, y, { ordem: 42 + o }); p.add(q); return q; }); f.add(g, m, p); L = [{ o: g, x: -0.8, y: 1.4, lx: 1.35, ly: 1.9 }, { o: m, x: 2.1, y: 1, lx: 1.05, ly: 1.5 }, { o: p, x: 4.5, y: 0.7, lx: 0.9, ly: 1.2 }]; rafa.poe(-6.5, -0.5, 1); cam.quadro(0.7, 11.8, 6.8, 0); toca('feliz');
  });
  rafa.vai(-3.0, 3).then(() => { rafa.olha = 0.8; }); await J.narra('Olha, três cadeiras!'); await pede(J, L, 0, 'Toca na grande!'); await rafa.pula(-0.8, Y + 1.7, { h: 1.2, d: 0.7 }); fx('martelo'); cam.treme = 0.8; treme(L[0].o, 0.02, 0.4); rafa.cue('susto'); await J.narra('Ai! Essa é muito dura!'); L[0].foi = true; await rafa.pula(0.7, -0.5, { h: 0.8 });
  await pede(J, L, 1, 'Agora toca na média!'); await rafa.pula(2.1, Y + 1.3, { h: 1.2, d: 0.7 }); fx('boing'); anima(1.3, (_, u) => { const k = Math.sin(Math.min(1, u * 3) * Math.PI / 2) * 0.35 + Math.sin(u * 18) * 0.08 * (1 - u); m.scale.y = 1 - k; rafa.y = Y + 1.3 * (1 - k); }, 'reto'); await J.narra('Ih! Essa é muito mole!'); L[1].foi = true; await rafa.pula(3.3, -0.5, { h: 0.9 }); anima(0.4, (k) => { m.scale.y = 0.65 + 0.35 * k; });
  await pede(J, L, 2, 'Agora toca na pequena!'); await rafa.pula(4.5, Y + 1.05, { h: 1.1, d: 0.6 }); coracoes(J, 4.5, 3.2, 6); await J.narra('Essa é boa! Pula, pula, pula!');
  await toques(J, { x: 4.5, y: 1.6, lx: 1.7, ly: 2.6 }, [3, 0.65], () => [4.5, 1.2], (k) => { fx('boing'); rafa.pula(4.5, Y + 1.05, { h: 0.7, d: 0.45 }); treme(L[2].o, 0.05 * k, 0.5); }); await ate(() => !rafa.pulo); fx('desaba'); cam.treme = 1.4; rafa.pula(4.5, -0.5, { h: 0.15, d: 0.3, quieto: true }); rafa.cue('susto'); for (let i = 0; i < 9; i++) J.ped.solta('fumaca', 4.5 + acaso(-1, 1), acaso(-0.2, 0.8), { vx: acaso(-1.5, 1.5), vy: acaso(0.4, 1.4), g: 0, vida: 0.9, s: 0.6, cresce: 0.7 });
  P.forEach((q, i) => { const x = q.position.x, y = q.position.y, a = [-1.25, 1.1, 0.85, -0.7][i], r = [1.4, -1.3, 0.5, -0.2][i]; anima(0.6, (k, u) => { q.position.set(x + (a - x) * k, y + (0.05 - y) * k + Math.sin(Math.PI * u) * 0.9, 0); q.rotation.z = r * k; }); }); await J.narra('Opa! A cadeirinha quebrou!');
}

/** Cama inteira: cabeceira atrás e coberta na frente; quem dorme fica no meio. */
const cama = (f, n, x, y, s, ordem) => { const k = { g: 1, m: 0.78, p: 0.56 }[n] * s, a = peca('cabeceira', x, y + 0.1 * k, { s: k, ordem }), c = peca('coberta-' + n, x, y, { s, ordem: ordem + 4 }), d = peca('coberta-' + n, x, y, { s, modo: 'frente', ordem: 2 }); d.visible = false; f.add(a, c, d); return { a, o: c, d, cobre(sim) { d.visible = sim; c.visible = !sim; }, x, y: y + 1.5 * k, lx: 2.2 * k, ly: 1.7 * k, topo: y + 1.75 * k }; };
async function camas(J) {
  let L; const { rafa, cam } = J; await J.pagina(() => { const f = quarto(J, [['quadro2', -2.4, 3.9, 0.8], ['janelona', 2.6, 3.1, 0.95]]); L = [cama(f, 'g', -2.4, -0.4, 0.86, 30), cama(f, 'm', 1.1, -0.4, 0.86, 40), cama(f, 'p', 3.85, -0.4, 0.86, 50)]; rafa.poe(-7, -0.6, 1); cam.quadro(0.3, 11.8, 7, 0); toca('feliz'); });
  rafa.vai(-4.2, 3); await J.narra('Que soninho! Vamos achar uma cama.'); await pede(J, L, 0, 'Toca na grande!'); await rafa.pula(-2.4, L[0].topo, { h: 1.3, d: 0.7 }); rafa.cue('susto'); treme(L[0].o, 0.02); await J.narra('Uau! Essa é muito alta!'); L[0].foi = true; await rafa.pula(-0.5, -0.6, { h: 0.8 });
  await pede(J, L, 1, 'Agora toca na média!'); await rafa.pula(1.1, L[1].topo, { h: 1.2, d: 0.7 }); fx('boing'); const c = L[1].o, s = c.scale.y, y0 = L[1].topo; anima(1.3, (_, u) => { const k = Math.sin(Math.min(1, u * 3) * Math.PI / 2) * 0.3 + Math.sin(u * 18) * 0.07 * (1 - u); c.scale.y = s * (1 - k); rafa.y = y0 - (y0 + 0.4) * k; }, 'reto'); await J.narra('Ih! Essa é muito fofa!'); L[1].foi = true; await rafa.pula(2.6, -0.6, { h: 0.9 }); anima(0.4, (k) => { c.scale.y = s * (0.7 + 0.3 * k); });
  await pede(J, L, 2, 'Agora toca na pequena!'); await rafa.pula(3.85, L[2].topo, { h: 1, d: 0.6 }); coracoes(J, 3.85, 3.2, 6); await J.narra('Essa é perfeita! Boa noite!'); fx('puf'); L[2].cobre(true); rafa.poe(3.85, -0.22, 0); rafa.tam = 0.62; rafa.semSombra = true; rafa.humor = 'dorme'; clima('#8c96d8', 1); toca('lobo'); fx('ronco');
  J.narra('Conta os carneirinhos!'); const CONTA = ['Um!', 'Dois!', 'Três!', 'Quatro!', 'Cinco!']; let n = 0, conta = Promise.resolve();
  const O = [-3.7, -1.8, 0.1, 2.0, 3.9].map((x, i) => { const o = figura('ovelha', x, 3.0 + (i % 2) * 0.45, { s: 0.88, py: 0.5, z: 0.6 }), k = { o, x, y: o.position.y }; J.chao.add(o); estala(o); J.vive((t) => { if (!k.foi) o.position.y = k.y + Math.sin(t * 2 + i) * 0.1; }); k.a = J.alvo(o, () => { k.foi = true; k.a.fora(); fx('pulo'); J.estrelas(x, k.y, 6); const j = n++; conta = conta.then(() => J.narra(CONTA[j])); anima(1.1, (_, u) => { o.position.set(x - u * 1.5, k.y + Math.sin(Math.PI * u) * 1.3, 0); o.rotation.z = Math.sin(u * 6) * 0.12; o.userData.some = 1 - Math.max(0, u - 0.6) / 0.4; }, 'reto').then(() => o.removeFromParent()); }, 1.05); return k; });
  J.dica(() => { const k = O.find((q) => !q.foi); return k ? [k.x, k.y] : null; }); await ate(() => n === 5); J.dica(null); await conta; fx('ronco'); J.chao.add(peca('zzz', 4.6, 1.9, { ordem: 58 })); await J.narra('Dormiu! Bem quietinho…');
}

async function voltaram(J) {
  let B, L; const { cam } = J, X = [-3.1, 0.2, 3.2], Y = 0.23, ONDE = [[1, 2, 0], [2, 0, 1], [1, 0, 2]][Math.floor(Math.random() * 3)]; await J.pagina(() => {
    const f = quarto(J, [['janelona', -1.5, 3.4, 0.8], ['quadro2', 1.8, 4.2, 0.8]]); B = ursos(J, [['urso-papai', X[0], 0.5], ['urso-mamae', X[1], 0.5], ['urso-bebe', X[2], 0.62]], 30); f.add(peca('mesona', 0, -0.95, { s: 1.08, modo: 'frente', ordem: 0 })); L = ['mingau-g', 'mingau-m', 'mingau-v'].map((n, i) => { const x = [-3.0, 0.1, 3.0][ONDE[i]], o = peca(n, x, Y, { s: 0.92, modo: 'frente', ordem: 1 + i }); f.add(o); return { o, x, y: Y + o.userData.alt * 0.46, lx: Math.max(0.95, o.userData.larg * 0.46), ly: o.userData.alt * 0.46 + 0.25 }; }); cam.quadro(0, 11.6, 7.2, 0); toca('feliz');
  });
  B.forEach((u) => { u.alegre = true; }); await J.narra('Os ursos voltaram! E estão com fome!'); B.forEach((u) => { u.alegre = false; }); const FALA = ['Cadê a tigela do papai? É a grande!', 'Cadê a tigela da mamãe? É a média!', 'Cadê a tigela do bebê? É a pequena!'];
  for (let i = 0; i < 3; i++) { await pede(J, L, i, FALA[i]); const { o, x } = L[i], y = o.position.y, a = X[i], b = [1.9, 1.6, 1.0][i]; L[i].foi = true; o.renderOrder += 20; await anima(0.7, (k, u) => o.position.set(x + (a - x) * k, y + (b - y) * k + Math.sin(Math.PI * u) * 0.9, 0)); if (i < 2) { fx('nhac'); pulinho(B[i].o, 0.25); coracoes(J, a, 3.6, 6); await espera(0.7); await murcha(o); } }
  B[2].o.visible = false; const t = figura('urso-triste', X[2], 0.62); J.chao.add(t); treme(t, 0.06); fx('chora'); await J.narra('Está vazia! Quem comeu o mingau do bebê?');
}

async function acorda(J) {
  let B, c, d, z; const { rafa, cam } = J; await J.pagina(() => { const f = quarto(J, [['janelona', -0.2, 3.5, 0.8]]); c = cama(f, 'p', 0.6, -0.5, 1.6, 40); c.cobre(true); z = peca('zzz', 1.9, 3, { ordem: 48 }); f.add(z); d = rafa.base; B = ursos(J, [['urso-papai', -7.5, -0.1], ['urso-mamae', -9, -0.3], ['urso-bebe', 7.5, -0.4]], 60); B[0].vai = -3.3; B[1].vai = -1.75; B[2].vai = 3.6; rafa.poe(0.6, 0.12, 0); rafa.tam = 0.98; rafa.semSombra = true; rafa.humor = 'dorme'; cam.quadro(0.2, 11.2, 6.9, 0); toca('lobo'); });
  await J.narra('Ih! Tem alguém na cama do bebê!'); J.narra('Acorda, acorda! Toca na cama!'); await toques(J, { x: 0.6, y: 1.2, lx: 2.3, ly: 2 }, 3, () => [0.6, 1.5], (k) => { fx('boing'); treme(d, 0.06, 0.4); treme(c.d, 0.03, 0.4); cam.treme = 0.4; J.estrelas(0.6, 2, k * 3); });
  z.visible = false; c.cobre(false); rafa.semSombra = false; toca('feliz'); rafa.poe(0.6, 0.9, 0); B.forEach((u) => pulinho(u.o, 0.4)); fx('risada'); await rafa.pula(1.5, -0.6, { h: 1.8, d: 0.9 }); rafa.cue('susto'); J.confete(1, 16); await J.narra('Surpresa! É o Cachinhos Dourados!'); rafa.olha = 0.7; await J.narra('Desculpa, bebê! Eu conserto a cadeirinha!'); B[2].alegre = true; coracoes(J, 3.4, 2.4, 6); await espera(0.5);
}

async function conserta(J) {
  let g, F, S, bebe; const { rafa, cam } = J, X = 0.5, Y = -0.35, K = 1.55; await J.pagina(() => {
    const f = quarto(J, [['quadro1', -2.6, 3.8, 0.9], ['janelona', 3, 3.4, 0.9]]); g = new THREE.Group(); g.position.set(X, Y, 0); g.scale.setScalar(K); F = PARTES.map(([n, x, y, o]) => { const q = peca(n, x, y, { ordem: 50 + o }); q.userData.some = 0.28; g.add(q); return q; }); f.add(g); S = [[-1.9, 0.95, 1.2], [2.7, 1.0, -1.1], [2.6, 3.2, 0.3], [-1.9, 3.2, -0.3]].map(([x, y, r], i) => { const o = peca(PARTES[i][0], x, y, { s: 1.35, py: 0.5, modo: 'frente', ordem: 20 + i }); o.rotation.z = r; f.add(o); return { o, x, y, r }; }); J.vive((t) => S.forEach((k, i) => { if (!k.foi) { k.o.position.y = k.y + Math.sin(t * 2 + i * 2) * 0.1; k.o.rotation.z = k.r + Math.sin(t * 1.7 + i) * 0.08; } })); rafa.poe(-3.7, -0.5, 0.7); bebe = ursos(J, [['urso-bebe', 4.3, -0.4]], 60)[0]; cam.quadro(0.4, 11.2, 6.8, 0); toca('feliz');
  });
  J.narra('Junta os pedaços da cadeirinha!'); let n = 0; S.forEach((k, i) => { k.a = J.alvo({ x: k.x, y: k.y, lx: 0.95, ly: 0.85 }, () => { k.foi = true; k.a.fora(); fx('pega'); rafa.cue('pega'); const q = F[i], x = X + PARTES[i][1] * K, y = Y + (PARTES[i][2] + q.userData.alt / 2) * K, a = k.o.position.y, r = k.o.rotation.z; anima(0.6, (u, v) => { k.o.position.set(k.x + (x - k.x) * u, a + (y - a) * u + Math.sin(Math.PI * v) * 0.6, 0); k.o.rotation.z = r * (1 - u); }).then(() => { k.o.removeFromParent(); q.userData.some = 1; estala(q, 0.4); fx('pousa'); J.estrelas(x, y, 6); n++; }); }); });
  J.dica(() => { const k = S.find((q) => !q.foi); return k ? [k.x, k.y] : null; }); await ate(() => n === 4); J.dica(null); const mar = peca('martelo', X + 1.7, 1.5, { s: 1.1, py: 0.1, modo: 'frente', ordem: 30 }); J.chao.add(mar); estala(mar, 0.4); J.narra('Agora martela! Toc, toc, toc!'); let bate = 0; J.vive((t, dt) => { bate = Math.max(0, bate - dt * 4); mar.rotation.z = Math.sin(bate * Math.PI) * 1.1 + Math.sin(t * 2) * 0.05; });
  await toques(J, { x: X + 0.4, y: 1.4, lx: 2.4, ly: 2.3 }, 5, () => [X, 1.4], (k) => { bate = 1; fx('martelo'); treme(g, 0.03, 0.3); cam.treme = 0.4; J.estrelas(X + acaso(-0.6, 0.6), acaso(0.6, 2.2), 4 + k); }); await murcha(mar); fx('vitoria'); J.confete(X, 24); bebe.y = -0.4; const o = bebe.o; bebe.vai = X; await espera(1.2); bebe.y = Y + 1.05 * K; bebe.alegre = true; fx('pulo'); rafa.humor = 'festa'; coracoes(J, X, 3.6, 9); pulinho(o, 0.5); await J.narra('Ficou nova! O bebê adorou!');
}

async function festa(J) {
  let B; const { rafa, cam } = J; await J.pagina(() => {
    J.limpa(); claro(); J.chao = campo(J, -14, 14); B = ursos(J, [['urso-papai', -3.4, -0.1, 0.95], ['urso-mamae', 3.4, -0.1, 0.95], ['urso-bebe', 1.4, -0.3]], 66); B.forEach((u, i) => { u.alegre = true; J.alvo(u.o, () => { fx('risada'); pulinho(u.o, 0.4); coracoes(J, u.o.position.x, 3); }, 0.9); }); rafa.poe(-1.0, -0.35, 0.2); rafa.humor = 'festa';
    for (const [n, x] of [['mingau-g', -2.7], ['mingau-m', 2.9], ['mingau-p', 0.5]]) { const o = peca(n, x, -1.05, { s: 0.72, modo: 'frente', ordem: 12 }); J.chao.add(o); J.alvo(o, () => { fx('nhac'); pulinho(o, 0.4); J.estrelas(x, 0.2, 6); }, 1.2); } J.livre((x, y) => { J.confete(x, 10, y); fx('estrela'); }); cam.quadro(0, 11, 6.9, 0); toca('festa');
  });
  fx('vitoria'); J.confete(0, 30); await J.narra('Mingau pra todo mundo! Agora eles são amigos!'); for (let i = 0; i < 4; i++) { J.confete(cam.x + acaso(-4, 4), 12); await espera(0.5); } await J.narra('Fim! Viva os três ursos!');
}
