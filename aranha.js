// Super Aranhinha: ajudar o Dudu, o menino-aranha, ganhar a roupa, pegar balões com a teia, subir no prédio, balançar pela cidade, limpar a gosma e fazer as pazes com o Super Lagartixa.
import * as THREE from 'three/webgpu';
import { anima, espera, estala, murcha, treme, pulinho, cor } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { abreAranha } from './fantasia.js';
import { O, comodo, olha, gente, anda, leva, poe, caes, fimDeFesta } from './comodo.js';

export async function aranha(J) { const a = J.rafa.a; await abreAranha(a); a.aranha(false); await amigo(J); await baloes(J); await sobe(J); await balanca(J); await gosmas(J); await segura(J); await festa(J); }

const rua = (J, itens = [['arvore', -4.5, 0.15, 0.95, 18]]) => comodo(J, 'rua', itens), v = new THREE.Vector3();
const brilho = (J, x, y, n = 3) => { for (let i = 0; i < n; i++) J.ped.solta('estrela', x + acaso(-0.4, 0.4), y + acaso(-0.4, 0.4), { vx: acaso(-0.9, 0.9), vy: acaso(-0.6, 0.8), g: 0.6, vida: 0.8, s: acaso(0.2, 0.4) }); };
/** Um fio de teia que estica de um ponto ao outro. */
function fio(J, ordem = 15) { const o = O('fio', 0, 0, { px: 0, py: 0.5, modo: 'frente', ordem }), L = o.userData.larg; J.chao.add(o); o.visible = false; o.liga = (x, y, X, Y) => { const d = Math.hypot(X - x, Y - y); o.visible = d > 0.05; o.position.set(x, y, 0); o.rotation.z = Math.atan2(Y - y, X - x); o.scale.set(Math.max(0.01, d / L), 1, 1); }; return o; }
/** Onde está a mão dele no palco (1 = a da direita da tela, quando ele olha para a frente). */
const mao = (J, i = 1) => { J.rafa.a.arms[i].userData.end.getWorldPosition(v); return [v.x, v.y]; };
/** A mão que um boneco do elenco estica (a mesma de `pendura` e `joga`). */
const maoDe = (g, i = 1) => { g.boneco.a.arms[i].userData.end.getWorldPosition(v); return [v.x, v.y]; };
/** Estica o braço e joga a teia até (x, y); devolve o fio preso lá. */
async function jogaTeia(J, onde, d = 0.28) {
  const { rafa } = J, f = fio(J); rafa.a.pose = (a) => { a.arms[1].rotation.x = -1.75; }; fx('assobio'); await anima(d, (k) => { const [x, y] = mao(J), [X, Y] = onde(); f.liga(x, y, x + (X - x) * k, y + (Y - y) * k); }); const [X, Y] = onde(); fx('plim'); const t = O('teia', X, Y, { s: 0.45, py: 0.5, modo: 'frente', ordem: 24 }); J.chao.add(t); estala(t, 0.25);
  return { segue: () => { const [x, y] = mao(J), [A, B] = onde(); f.liga(x, y, A, B); t.position.set(A, B, 0); }, solta: () => { f.removeFromParent(); murcha(t, 0.2); rafa.a.pose = null; } };
}
const mexe = (J) => J.vive((t) => { const m = J.rafa.a.mochila; if (m) m.rotation.z = Math.sin(t * 3) * 0.05; });

async function amigo(J) {
  let g, f; const { rafa } = J, X = 1.3, Y = { v: 2.5 }; await J.pagina(() => { rafa.a.aranha(false); rua(J, [['arvore', 3.6, 0.05, 1.3, 18]]); f = fio(J, 19); g = gente(J, 'dudu', X, Y.v, { sombra: false }); g.userData.pendura = true; g.userData.olha = -0.35; J.vive((t) => { if (g.solto) return; const s = Math.sin(t * 1.8) * 0.16; g.position.x = X + s; g.position.y = Y.v + Math.sin(t * 2.6) * 0.05; g.rotation.z = s * 0.4; const m = maoDe(g); f.liga(m[0], m[1], X, 10); }); rafa.poe(-6, -0.55, 0.8); olha(J); toca('feliz'); });
  rafa.vai(-1.9, 2.8).then(() => { rafa.olha = 0.7; }); await J.narra('Olha! É o Dudu, o menino-aranha!'); fx('ops'); await J.narra('Ele ficou preso lá no alto!'); J.narra('Ajuda o Dudu a descer! Toca nele!');
  await toques(J, { get x() { return g.position.x; }, get y() { return g.position.y + 1.3; }, lx: 1.2, ly: 1.7 }, [3, 0.7], () => [g.position.x, g.position.y + 1.4], (k) => { fx('boing'); const a = Y.v, b = 2.5 - k * 1.0; anima(0.55, (q) => { Y.v = a + (b - a) * q; }); }); await espera(0.6); g.solto = true; f.visible = false; g.userData.pendura = false; g.rotation.z = 0; g.position.set(X, -0.5, g.position.z); fx('pousa'); g.userData.feliz = true; coracoes(J, X, 2.2, 9); await J.narra('Obrigado, Rafinha! Você é muito gentil!'); g.userData.feliz = false;
  const b = poe(J, 'teia-bola', -0.3, 2.6, { s: 1.15, py: 0.5, modo: 'frente', ordem: 30 }); fx('estrela'); J.vive((t) => { b.rotation.z = Math.sin(t * 2) * 0.2; b.position.y = 2.6 + Math.sin(t * 2.4) * 0.12; }); J.narra('O Dudu deu um presente mágico! Toca nele!'); await toques(J, { x: -0.3, y: 2.6, lx: 1.2, ly: 1.2 }, 1, () => [-0.3, 2.5], () => fx('pega'));
  await leva(b, -1.9, 1.2, 0.7, 0.8, 0.8); b.removeFromParent(); fx('puf'); for (let i = 0; i < 12; i++) J.ped.solta('fumaca', -1.9 + acaso(-0.8, 0.8), acaso(0, 2.4), { vx: acaso(-0.8, 0.8), vy: acaso(0.2, 1.4), g: 0, vida: 0.9, s: 0.8, cresce: 0.8 }); rafa.a.aranha(true); mexe(J); fx('vitoria'); J.estrelas(-1.9, 1.4, 16); J.confete(-1.9, 16); rafa.olha = 0.2; rafa.humor = 'festa'; g.userData.feliz = true; await J.narra('Uau! Ele virou o Super Aranhinha!'); rafa.humor = ''; await J.narra('Agora ele joga teia e sobe na parede!');
}

async function baloes(J) {
  const { rafa, sofia: so } = J, B = []; await J.pagina(() => { rua(J); rafa.poe(-1.3, -0.55, 0.7); so.poe(J.cena, -3.3, -0.65, 1.25); mexe(J); olha(J); toca('corre'); });
  so.humor = 'triste'; fx('ops'); await J.narra('Os balões da Sofia voaram!'); for (const [n, x, y] of [['balao-vermelho', 0.9, 2.5], ['balao-amarelo', 2.5, 3.2], ['balao-azul', 4.0, 2.2]]) { const o = poe(J, n, x, y, { s: 0.95, py: 0.5, ordem: 60 }), k = { o, x, y }; J.vive((t) => { if (!k.pego) { o.position.y = y + Math.sin(t * 1.9 + x) * 0.14; o.rotation.z = Math.sin(t * 1.5 + x) * 0.07; } }); B.push(k); }
  let vez = Promise.resolve(), n = 0; J.narra('Joga a teia pra pegar os balões!'); await todas(J, B, (k) => (vez = vez.then(async () => { const topo = () => [k.o.position.x, k.o.position.y + 0.2], t = await jogaTeia(J, topo), i = n++, X = -4.3 + i * 0.95, Y0 = k.o.position.y, X0 = k.o.position.x; k.pego = true; const Y = 2.3 + (i % 2) * 0.35; fx('range'); await anima(0.65, (q, u) => { k.o.position.set(X0 + (X - X0) * q, Y0 + (Y - Y0) * q + Math.sin(Math.PI * u) * 0.4, 0); t.segue(); }); t.solta(); fx('pousa'); J.estrelas(X, Y, 7); so.humor = ''; so.alegra(2); })), 1.2);
  so.alegra(5); coracoes(J, -3.3, 1.8, 10); fx('risada'); fx('vitoria'); rafa.olha = -0.6; rafa.humor = 'festa'; await J.narra('A Sofia adorou! Muito bem, Super Aranhinha!');
}

const PX = 1.4, TOPO = 9.35;
async function sobe(J) {
  let g; const { rafa, cam } = J; await J.pagina(() => { comodo(J, 'cidade'); J.chao.add(cor('#d09ace', { x0: -30, x1: 30, y0: 14.8, y1: 40, ordem: 1 })); for (let i = 0; i < 3; i++) J.chao.add(O('predio', PX, -2.65 + i * 2.99, { s: 1.0, ordem: 30 + i })); J.chao.add(O('predio-topo', PX, 6.3, { ordem: 34 })); g = O('gatinho', PX + 1.2, TOPO + 0.02, { s: 0.85, ordem: 36 }); J.chao.add(g); rafa.poe(PX - 0.1, 0, 0.2); rafa.semSombra = true; mexe(J); olha(J, PX - 0.3, 10, 7.0); cam.pe = TOPO - 2.7; toca('corre'); });
  fx('ops'); treme(g, 0.05, 1); await J.narra('Miau! Um gatinho ficou preso lá em cima!'); const pe = cam.pe, y0 = -0.9; await anima(1.3, (k) => { cam.pe = pe + (y0 - pe) * k; });
  let anda = 0, passo = 0; rafa.olha = Math.PI / 0.62; rafa.a.pose = (a) => { const s = Math.sin(passo); a.arms.forEach((b, i) => { b.rotation.x = -2.6 + (i ? s : -s) * 0.45; }); a.legs.forEach((b, i) => { b.rotation.x = anda * (i ? -s : s) * 0.5; }); }; J.vive((t, dt) => { if (anda) passo += dt * 13; cam.pe += (Math.min(TOPO - 2.4, rafa.y - 1.6) - cam.pe) * Math.min(1, dt * 3); });
  J.narra('Sobe na parede! Toca no Super Aranhinha!'); await toques(J, { get x() { return PX; }, get y() { return rafa.y + 1.6; }, lx: 2.4, ly: 2.4 }, [5, 0.85], () => [PX, rafa.y + 2.0], (k) => { const a = rafa.y, b = (TOPO - 1.6) * k / 5; anda = 1; anima(0.75, (q) => { rafa.y = a + (b - a) * q; }).then(() => { anda = 0; }); for (let i = 0; i < 3; i++) espera(i * 0.22).then(() => { fx('passo'); J.ped.solta('fumaca', PX + acaso(-0.5, 0.5), rafa.y + 0.2, { vy: -0.6, g: 0, vida: 0.5, s: 0.3 }); }); });
  await espera(0.8); anda = 0; rafa.a.pose = null; rafa.olha = 0.7; await rafa.pula(PX - 0.6, TOPO, { h: 1.1, d: 0.6 }); fx('pousa'); J.estrelas(PX - 0.6, TOPO + 1.4, 9); rafa.olha = 0.8;
  J.narra('Faz carinho no gatinho!'); await toques(J, { x: PX + 1.2, y: TOPO + 0.8, lx: 1.2, ly: 1.2 }, [3, 0.6], () => [PX + 1.2, TOPO + 0.9], () => { fx('risada'); pulinho(g, 0.2); coracoes(J, PX + 1.2, TOPO + 1.8, 5); }); rafa.humor = 'festa'; fx('vitoria'); J.confete(PX, 16, TOPO + 3); await J.narra('O gatinho está salvo!');
}

async function balanca(J) {
  const { rafa, cam } = J, D = 7, N = 4, Y = 1.1, AY = Y + 6.6, S = [], AT = 1.65; let f, f2, du, g, aqui = 0, voa = false; await J.pagina(() => {
    comodo(J, 'cidade'); for (let i = 0; i <= N; i++) J.chao.add(O('predio-topo', i * D, Y - 3.15, { s: 0.98, ordem: 30 })); f = fio(J); f2 = fio(J, 14); du = gente(J, 'dudu', -0.4 - AT, Y, { sombra: false, z: -0.9 }); du.userData.olha = 0.9; rafa.poe(-0.4, Y, 0.9); rafa.semSombra = true; mexe(J); g = O('gatinho', N * D + 1.2, Y, { s: 0.75, ordem: 36 }); J.chao.add(g);
    for (let i = 0; i < N; i++) for (const q of [-0.55, 0, 0.55]) { const x = (i + 0.5) * D + q * 3.4, o = O('estrela-topo', x, Y + 0.9 + Math.abs(q) * 1.1, { s: 0.55, py: 0.5, ordem: 50 }); J.chao.add(o); S.push({ o, x }); } J.vive((t) => S.forEach((k, i) => { if (k.foi) return; k.o.rotation.z = Math.sin(t * 2 + i) * 0.2; if (Math.abs(rafa.x - k.x) < 0.7) { k.foi = true; fx('estrela'); J.estrelas(k.x, k.o.position.y, 6); murcha(k.o, 0.15); } }));
    olha(J, 2.2, 11, 7.6); cam.pe = -0.9; cam.segue = () => Math.min(rafa.x + 2.0, N * D + 0.2); toca('corre');
  });
  await J.narra('Agora os dois vão balançar pela cidade!'); J.narra('Joga a teia e balança!');
  J.emenda = true; for (; aqui < N; aqui++) {
    await toques(J, { get x() { return cam.x; }, y: Y + 1.4, lx: 9, ly: 7 }, 1, () => [rafa.x + 1.5, Y + 2.2], () => fx('assobio')); const x0 = aqui * D + (aqui ? 0.9 : 0.6), x1 = (aqui + 1) * D - 0.9, AX = (x0 + x1) / 2, H = 2.35; if (Math.abs(rafa.x - x0) > 0.05) { const a = du.position.x; anima(Math.abs(rafa.x - x0) / 4.5, (k) => { du.position.x = a + (x0 - AT - a) * k; }, 'reto'); await rafa.vai(x0, 4.5); } rafa.olha = 0.55; du.userData.pendura = true; du.userData.olha = 0.3; voa = true;
    rafa.a.pose = (a) => { a.arms.forEach((m, i) => { m.rotation.set(-3.0, 0, (i ? 1 : -1) * 0.42); m.scale.set(1, 2.0, 1); }); if (rafa.voando) a.legs.forEach((b, i) => { b.rotation.x = -0.7 + i * 0.35; }); }; await espera(0.12); await anima(0.22, (k) => { const [x, y] = mao(J), [p, q] = maoDe(du); f.liga(x, y, x + (AX - x) * k, y + (AY - y) * k); f2.liga(p, q, p + (AX - AT - p) * k, q + (AY - q) * k); });
    const L = Math.hypot(AX - x0, AY - Y - H), t0 = Math.asin((x0 - AX) / L); rafa.voando = true; fx('vento'); await anima(1.25, (k, u) => { const t = t0 * Math.cos(Math.PI * u); rafa.x = AX + Math.sin(t) * L; rafa.y = AY - Math.cos(t) * L - H; const [x, y] = mao(J); f.liga(x, y, AX, AY); du.position.x = rafa.x - AT; du.position.y = rafa.y + Math.sin(Math.PI * u) * 0.5; const [p, q] = maoDe(du); f2.liga(p, q, AX - AT, AY); }, 'reto'); rafa.voando = false; f.visible = f2.visible = false; for (const m of rafa.a.arms) m.scale.set(1, 1, 1); du.userData.pendura = false; { const a = du.position.x, b = (aqui + 1) * D + (aqui === N - 1 ? -0.4 : 0.2) - AT, c = du.position.y; anima(0.35, (k, u) => { du.position.x = a + (b - a) * k; du.position.y = c + (Y - c) * k + Math.sin(Math.PI * u) * 0.5; }); } rafa.a.pose = null; await rafa.pula((aqui + 1) * D + (aqui === N - 1 ? -0.4 : 0.2), Y, { h: 0.5, d: 0.35, quieto: true }); fx('pousa'); cam.treme = 0.3; rafa.olha = 0.9;
  }
  J.emenda = false; fx('vitoria'); rafa.humor = 'festa'; du.userData.feliz = true; pulinho(g, 0.4); J.confete(N * D, 18); await J.narra('Uhu! Que balanço gostoso!'); }

async function gosmas(J) {
  let m, du, f2; const { rafa } = J, G = []; await J.pagina(() => { rua(J, []); m = gente(J, 'lagartixa', 7.5, -0.55); m.userData.olha = -0.7; f2 = fio(J, 14); du = gente(J, 'dudu', -4.6, -0.35, { z: -0.9 }); du.userData.olha = 0.8; rafa.poe(-3.0, -0.55, 0.7); mexe(J); olha(J); toca('lobo'); });
  await J.narra('Ih! Quem está sujando a rua?'); fx('risadao'); await anda(m, 3.7); m.userData.feliz = true; await J.narra('É o Super Lagartixa! Ele joga gosma em tudo!'); m.userData.feliz = false; m.userData.joga = 1;
  for (const [n, x, y] of [['gosma-verde', -1.35, -0.75], ['gosma-rosa', 0.35, -0.3], ['gosma-azul', 1.75, -0.8]]) { const o = O(n, 3.4, 1.0, { s: 0.85, ordem: 60 }); J.chao.add(o); fx('boing'); await leva(o, x, y, 0.45, 1.4); fx('splash'); treme(o, 0.08, 0.4); G.push({ o, x, y: y + 0.4 }); } m.userData.joga = 0;
  let vez = Promise.resolve(); toca('corre'); J.narra('Joga a teia pra limpar a gosma!'); await todas(J, G, (k) => (vez = vez.then(async () => { du.userData.joga = 1; const t = await jogaTeia(J, () => [k.x, k.y]); { const [p, q] = maoDe(du); f2.liga(p, q, k.x - 0.2, k.y + 0.15); } await espera(0.15); treme(k.o, 0.1, 0.3); fx('bolha'); await anima(0.3, (q) => { k.o.scale.setScalar(0.85 * (1 - q * 0.6)); t.segue(); }); t.solta(); f2.visible = false; du.userData.joga = 0; await murcha(k.o, 0.15); fx('estrela'); J.estrelas(k.x, k.y, 10); })), 1.3);
  fx('vitoria'); rafa.humor = 'festa'; du.userData.feliz = true; await J.narra('Que rua limpinha!');
}

async function segura(J) {
  let m, r, du; const { rafa } = J, X = 1.7; await J.pagina(() => { rua(J, []); J.chao.add(O('predio-topo', 5.2, -0.4, { s: 1.0, ordem: 26 })); m = gente(J, 'lagartixa', 4.0, 2.68, { sombra: false }); m.userData.olha = -0.4; r = O('teia-rede', X, -0.75, { s: 0.25, ordem: 45 }); r.visible = false; J.chao.add(r); du = gente(J, 'dudu', -4.4, -0.35, { z: -0.9 }); du.userData.olha = 0.8; rafa.poe(-2.8, -0.55, 0.7); mexe(J); olha(J, 0.4, 11.4, 8); toca('lobo'); });
  J.vive((t) => { if (!m.caiu) m.rotation.z = Math.sin(t * 9) * 0.10; }); fx('tonto'); await J.narra('Ih! O Super Lagartixa escorregou na própria gosma!'); J.narra('Faz uma teia pra segurar ele!');
  r.visible = true; du.userData.joga = 1; await toques(J, { x: X, y: 0, lx: 2.8, ly: 1.6 }, [4, 0.5], () => [X, 0.1], (k) => { fx(k % 2 ? 'assobio' : 'plim'); rafa.cue('pega'); const a = r.scale.y, b = 0.2 + k * 0.2; anima(0.35, (q) => r.scale.setScalar(a + (b - a) * q)); brilho(J, X, -0.2, 7); }); await espera(0.4); du.userData.joga = 0;
  fx('cai'); m.caiu = true; const Z = m.position.z; await anima(0.75, (k, u) => { m.position.set(4.0 + (X - 4.0) * u, 2.68 * (1 - u * u) + Math.sin(Math.PI * u) * 0.7, Z); m.rotation.z = Math.sin(Math.PI * u) * 0.5; }, 'reto'); fx('boing'); J.cam.treme = 0.5; await anima(1.2, (k, u) => { m.position.y = Math.abs(Math.sin(u * Math.PI * 3)) * 1.2 * (1 - u); r.scale.y = 1 - Math.abs(Math.cos(u * Math.PI * 3)) * 0.35 * (1 - u); }, 'reto'); m.rotation.z = 0; m.position.y = 0; r.scale.setScalar(1); fx('estrela'); J.estrelas(X, 1.4, 12); await J.narra('Ufa! A teia segurou!');
  toca('ninar'); fx('chora'); m.userData.humor = 'triste'; m.userData.olha = 0; await J.narra('Ele estava triste. Ninguém brincava com ele!'); J.narra('Dá um abraço no Super Lagartixa!'); await toques(J, { x: X, y: 1.4, lx: 1.4, ly: 1.8 }, 1, () => [X, 1.5], () => fx('plim')); await rafa.vai(X - 1.4, 2.8); rafa.olha = 0.8; anda(du, -1.0); m.userData.humor = 'feliz'; m.userData.olha = -0.4; pulinho(m, 0.3); coracoes(J, X - 0.5, 2.8, 16); fx('risada'); toca('feliz'); rafa.humor = 'ri'; await J.narra('Ele pediu desculpa e quis ser amigo!');
}

async function festa(J) {
  let D, P; const { rafa, sofia: so } = J, X = 0.1, Y = -0.25; await J.pagina(() => {
    rua(J, [['arvore', 4.8, 0.15, 0.95, 18]]); J.chao.add(O('teia-rede', X, -0.95, { s: 1.12, ordem: 44 })); P = [gente(J, 'lagartixa', X - 1.5, Y, { s: 0.92, sombra: false, z: -0.9 }), gente(J, 'dudu', X + 1.45, Y, { sombra: false, z: -0.8 })]; P.forEach((o, i) => { o.userData.olha = i ? -0.3 : 0.3; }); J.chao.add(O('gatinho', -2.75, -1.35, { s: 0.7, ordem: 62 }));
    D = caes(J, 3.15, -0.95, 1.5); D.forEach((d) => { d.userData.olha = -0.8; }); so.poe(J.cena, -4.0, -0.75, 1.25); rafa.poe(X, Y, 0); rafa.semSombra = true; mexe(J); olha(J); J.cam.pe = -1.95; toca('festa');
  });
  await J.narra('A teia virou um pula-pula!'); J.narra('Toca pra todo mundo pular!'); await toques(J, { x: X, y: 0.8, lx: 3.4, ly: 2.4 }, [4, 0.85], () => [X, 0.9], (k) => { fx('boing'); rafa.pula(X, Y, { h: 0.9 + k * 0.2, d: 0.68, quieto: true }); P.forEach((o, i) => espera(0.08 + i * 0.1).then(() => pulinho(o, 0.9 + k * 0.2, 0.62))); so.alegra(1.2); P.forEach((o) => { o.userData.feliz = true; }); D.forEach((d) => { d.userData.feliz = true; pulinho(d, 0.35); }); J.confete(X + acaso(-3, 3), 8); if (k % 2) fx('au'); });
  await espera(0.7); rafa.humor = 'festa'; so.alegra(9); await fimDeFesta(J, 'Herói de verdade é gentil com todo mundo!', 'Fim! Viva o Super Aranhinha!');
}
