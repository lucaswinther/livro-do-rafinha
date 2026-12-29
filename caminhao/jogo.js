// Rafinha e o Caminhão da Reciclagem: um toque por brincadeira, e a física faz a festa.
import * as THREE from 'three/webgpu';
import { openTinta, U } from './tinta.js';
import { L, peca, cidade, Camera, Festa } from './mundo.js';
import { Fisica, PASSO } from './fisica.js';
import { abreTurminha, Motorista, Cachorra } from './turminha.js';
import { fx, ligaSom, mudo, narra, toca, baixaVoz, som, motor } from './som.js';

const $ = (s) => document.querySelector(s), acaso = (a, b) => a + Math.random() * (b - a), suave = (u) => u * u * (3 - 2 * u), limita = (v, a, b) => Math.min(b, Math.max(a, v));
const cena = new THREE.Scene(), cam = new Camera(), festa = new Festa(cena), P = {}; let render, F, rafa, cachorras, fundo, luz, alvo = null, parado = 0, comecou = false, frase = null, razao = 1;
/** Paradas da rua: três brincadeiras e a máquina de reciclar. */
const PARADA = [24, 50, 77], FABRICA = 108, PAD = FABRICA - 6.2, J = (window.jogo = { cena, cam, volta: 0, toques: 0, etapa: 'abrindo', erros: [] });

// ---- relógio do jogo: esperas e animações andam junto com a física
const vivos = new Set(); let agora = 0;
const anima = (d, f, curva = suave) => new Promise((ok) => vivos.add({ t: 0, d, f: (u) => f(curva(u), u), ok })), espera = (d) => anima(d, () => {}), ate = (cond, max = 1e9) => new Promise((ok) => vivos.add({ t: 0, d: max, cond, ok })), reto = (u) => u;
function relogio(dt) { agora += dt; for (const a of [...vivos]) { a.t += dt; const u = Math.min(1, a.t / a.d); if (a.cond ? a.cond(a.t) || u >= 1 : (a.f(u), u >= 1)) { vivos.delete(a); a.ok(); } } }
/** Narra e espera acabar. */
async function diz(t, { solta = false } = {}) { frase = t; const r = narra(t), l = $('#legenda'); l.textContent = t; l.classList.add('on'); const fim = ate((s) => (r.falando ? r.fim : s > r.minimo), r.maximo).then(() => { if (frase === t && !alvo) l.classList.remove('on'); }); if (!solta) await fim; }
/** Mostra a mãozinha e espera um toque só. */
function toque(onde, texto, raio = 1.8) { parado = 0; return new Promise((ok) => { alvo = { onde, texto, raio, ok }; }); }

// ---- o caminhão
const T = { x: 0, x0: 0, v: 0, vai: null, inclina: 0, braco: 0, preso: false, giro: -Math.PI, corre: 2.0, cabo: 0.1, volante: 0, quica: 0, quicaV: 0 }, EIXO = { x: -4.3, y: 0.95 }, BRACO = { x: -2.25, y: 2.4, z: 1.46 }, GUINDASTE = { x: -1.18, y: 4.72, z: -1.02 };
function dirige(x, { vmax = 7.5, acel = 4.2, para = true } = {}) { return new Promise((ok) => { T.vai = { x, vmax, acel, para, ok }; }); }
const buzina = () => { fx('fom'); T.quicaV = 2.4; for (const c of cachorras) c.viva(0.9); rafa.viva(0.8); };
/** Onde fica o ímã, pelo giro da lança e pela corrida do carrinho. */
const ondeIma = () => new THREE.Vector3(T.x + GUINDASTE.x + Math.cos(T.giro) * T.corre, GUINDASTE.y - 0.75 - T.cabo, GUINDASTE.z - Math.sin(T.giro) * T.corre);
/** Um lugar em cima da caçamba, para as coisas caírem dentro. */
const boca = () => { const a = acaso(-0.9, 0.9), b = acaso(-0.7, 0.7); return () => ({ x: T.x - 2.75 + a, y: 3.3, z: b, vx: T.v }); };
const dentroCacamba = (c) => { const p = c.p1; return p.x > T.x - 4.45 && p.x < T.x - 1.2 && Math.abs(p.z) < 1.4 && p.y > 0.95 && p.y < 4; };

function andaCaminhao(dt) {
  T.x0 = T.x; const d = T.vai;
  if (d) { const falta = d.x - T.x, freia = d.para ? Math.sqrt(Math.max(0, 2 * 4.6 * Math.abs(falta))) : 99, quer = Math.sign(falta) * Math.min(d.vmax, freia + 0.12), k = (Math.abs(quer) < Math.abs(T.v) ? 9 : d.acel) * dt; T.v += limita(quer - T.v, -k, k); T.x += T.v * dt; if (Math.abs(d.x - T.x) < 0.03 || Math.sign(d.x - T.x) !== Math.sign(falta)) { if (d.para) { T.v = 0; T.x = d.x; } T.vai = null; d.ok(); } }
  T.quicaV += (-160 * T.quica - 13 * T.quicaV) * dt; T.quica += T.quicaV * dt;
  F.poe(F.frente, T.x, 0, 0); F.poe(F.cacamba, T.x + EIXO.x, EIXO.y, 0, 0, T.inclina);
  const [x, y, z] = lixeira.lugar(); F.poe(F.lixo, x, y, z, -T.braco * (T.preso ? 1 : 0));
}
/** A lixeira espera na calçada; presa no braço, gira junto até virar em cima da caçamba. */
const lixeira = { x: PARADA[0] + BRACO.x, dy: 0.86 - BRACO.y, dz: 1.28, lugar() { if (!T.preso) return [this.x, 0.86, BRACO.z + this.dz]; const a = -T.braco, c = Math.cos(a), s = Math.sin(a); return [T.x + BRACO.x, BRACO.y + this.dy * c - this.dz * s, BRACO.z + this.dy * s + this.dz * c]; } };
function desenhaCaminhao(k, dt) {
  const x = T.x0 + (T.x - T.x0) * k, D = P.caminhao; D.position.x = x; P.corpo.position.y = T.quica * 0.10; P.corpo.rotation.z = limita(-T.quica * 0.05, -0.05, 0.05); P.rodas.forEach((r) => { r.rotation.z = -x / 0.62; }); P.cacamba.rotation.z = T.inclina; P.tampa.rotation.z = -T.inclina * 1.35; P.braco.rotation.x = -T.braco;
  P.lanca.rotation.y = T.giro; P.trole.position.x = T.corre; P.ima.position.set(T.corre, -0.75 - T.cabo, 0); P.cabo.position.set(T.corre, -0.1, 0); P.cabo.scale.y = T.cabo + 0.15; P.ima.rotation.y = -T.giro;
  T.volante = Math.sin(agora * 1.7) * 0.22 * Math.min(1, Math.abs(T.v) / 4); P.volante.rotation.x = T.volante; rafa.anda(dt, Math.abs(T.v), T.volante); for (const c of cachorras) c.anda(dt, Math.abs(T.v)); const [a, b, c] = lixeira.lugar(); P.lixeira.position.set(T.preso ? a - T.x + x : a, b, c); P.lixeira.rotation.x = T.preso ? -T.braco : 0;
  if (Math.abs(T.v) > 3 && Math.random() < dt * 9) festa.solta('bolinha', x - 4.4, 0.5, acaso(-0.8, 0.9), { vx: 0.5, vy: 0.8, g: -0.6, gira: 0, s: 0.35, cresce: 0.9, vida: 0.7 }); motor(Math.abs(T.v)); return x;
}
/** Coisas soltas pulam para dentro, uma por uma. */
async function recolhe(lista, passo = 0.16) { for (const c of lista) { if (dentroCacamba(c) || c.arco) continue; F.voa(c, boca(), 0.75, 1.6, (k) => { fx('plim'); k.dentro = true; }); fx('pulo'); await espera(passo); } if (lista.some((c) => c.arco)) await espera(0.85); }

// ---- as três brincadeiras
const MIUDO = ['garrafa0', 'lata0', 'bolapapel', 'pote', 'garrafa1', 'lata1', 'caixinha', 'bolapapel', 'lata2', 'pote', 'garrafa0'];
const BRINCA = {
  lixeira: {
    monta(x) { T.preso = false; T.braco = 0; lixeira.x = x + BRACO.x; F.poe(F.lixo, lixeira.x, 0.86, BRACO.z + lixeira.dz, 0, 0, true); F.rolha.setEnabled(false); P.lixeira.visible = true; MIUDO.forEach((n, i) => F.nasce(cena, n, lixeira.x + (i % 3 - 1) * 0.34, 0.6 + Math.floor(i / 3) * 0.5, BRACO.z + lixeira.dz + ((i * 7) % 3 - 1) * 0.2, 'lixeira')); },
    async joga(x) {
      cam.vai(-1.6, 11, 2.0); await dirige(x); rafa.olha = -0.9; diz('Olha, uma lixeira cheinha! Toca nela!', { solta: true }); await toque(() => P.lixeira.position.clone().add(new THREE.Vector3(0, 0.3, 0.6)), 'Olha, uma lixeira cheinha! Toca nela!'); J.etapa = 'lixeira-sobe';
      diz('Subiu, subiu, subiu... e virou!', { solta: true }); fx('hidra'); F.rolha.setEnabled(true); T.preso = true; P.braco.visible = true; for (const c of cachorras) c.viva(1.4); cam.vai(-1.6, 11.5, 2.6); await anima(1.5, (k) => { T.braco = k * 1.75; }); F.rolha.setEnabled(false); fx('hidra'); await anima(0.75, (k) => { T.braco = 1.75 + k * 0.95; });
      for (let i = 0; i < 3; i++) { fx('toc'); await anima(0.16, (_, u) => { T.braco = 2.7 + Math.sin(u * Math.PI) * 0.13; }); } await espera(0.5); fx('hidra'); await anima(1.2, (k) => { T.braco = 2.7 * (1 - k); }); T.preso = false; const l = F.coisas.filter((c) => c.grupo === 'lixeira'); await recolhe(l, 0.12);
    },
  },
  caixas: {
    monta(x) { let i = 0; const X = x + 7.4; for (const [n, y] of [[[[-0.42, -0.62], [0.42, -0.45], [0, 0.42]], 0], [[[-0.36, 0], [0.44, 0.05]], 1], [[[0, 0]], 2]]) for (const [a, z] of n) { F.nasce(cena, 'caixa', X + a, 0.40 + y * 0.80, z - 0.1, 'caixas'); i++; } },
    async joga(x) {
      cam.vai(2.3, 15, 2.2); await dirige(x); rafa.olha = 0; for (const c of cachorras) c.viva(0.5); fx('au'); const X = x + 7.4; diz('Eita! Um montão de caixas no meio da rua! Toca nas caixas!', { solta: true }); await toque(() => new THREE.Vector3(X, 1.9, 0.6), 'Eita! Um montão de caixas no meio da rua! Toca nas caixas!', 2.2); J.etapa = 'caixas-bate';
      fx('fom'); let bateu = false; ate(() => T.x + 3.9 > X - 0.8, 6).then(() => { if (bateu) return; bateu = true; fx('bate'); cam.treme = 1; T.quicaV = 3; festa.fumaca(X, 0.8, 0, 7, 0.9); rafa.viva(1.8); for (const c of cachorras) c.viva(2); diz('Bum! Voou caixa para todo lado!', { solta: true }); for (const c of F.coisas) if (c.grupo === 'caixas') c.b.applyImpulse({ x: acaso(1, 4.5) * c.b.mass(), y: acaso(5, 9.5) * c.b.mass(), z: acaso(-1.8, 2.2) * c.b.mass() }, true); });
      await dirige(x + 6.8, { vmax: 9, acel: 9 }); cam.vai(1.2, 14.5, 2.4); await espera(1.7); diz('Agora, todo mundo pulando para dentro do caminhão!', { solta: true }); await recolhe(F.coisas.filter((c) => c.grupo === 'caixas'), 0.24); await espera(0.6);
    },
  },
  ima: {
    monta(x) { [[0, 0], [0.42, 0.1], [-0.42, 0.05], [0.2, 0.42], [-0.22, 0.42], [0.2, -0.36], [-0.24, -0.36], [0, 0.05, 1], [0.3, 0.2, 1], [-0.25, 0.15, 1]].forEach(([a, z, y = 0], i) => F.nasce(cena, 'lata' + (i % 3), x - 2.3 + a, 0.27 + y * 0.52, 3.1 + z, 'latas')); },
    async joga(x) {
      const latas = F.coisas.filter((c) => c.grupo === 'latas'), G = -1.838; cam.vai(-1.4, 14.2, 2.1); await dirige(x); rafa.olha = -0.9; diz('Quantas latinhas! Toca no ímã!', { solta: true }); fx('hidra'); await Promise.all([anima(1.5, (k) => { T.giro = -Math.PI + (G + Math.PI) * k; T.corre = 2.0 + 2.27 * k; }), espera(1.5)]);
      await toque(() => ondeIma().add(new THREE.Vector3(0, 0.1, 0.2)), 'Quantas latinhas! Toca no ímã!'); J.etapa = 'ima-desce'; fx('hidra'); await anima(1.0, (k) => { T.cabo = 0.1 + k * 1.95; }); fx('zum');
      const vaga = latas.map((_, i) => { const a = i * 2.4, r = 0.16 + Math.sqrt(i) * 0.17; return new THREE.Vector3(Math.cos(a) * r, -0.72 - (i % 3) * 0.16, Math.sin(a) * r); }); let puxa = true, conta = 0;
      latas.forEach((c, i) => { c.puxa = agora + i * 0.10; c.b.setGravityScale(0, true); }); J.puxa = () => { if (!puxa) return; const o = ondeIma(), v = new THREE.Vector3(); latas.forEach((c, i) => { if (agora < c.puxa) return; v.copy(o).add(vaga[i]).sub(c.p1).multiplyScalar(11); if (v.length() > 9) v.setLength(9); c.b.setLinvel(v, true); if (!c.colou && v.length() < 3.5) { c.colou = true; conta++; fx('lata'); T.quicaV = 0.5; } }); };
      for (const c of cachorras) c.viva(1.6); await ate(() => conta >= latas.length, 3); diz('O ímã puxou todas as latinhas! Ficou tudo grudado!', { solta: true }); await espera(0.6); fx('hidra'); await anima(1.1, (k) => { T.cabo = 2.05 - k * 1.95; }); await anima(1.3, (k) => { T.giro = G + (-2.54 - G) * k; T.corre = 4.27 - 2.47 * k; }); await espera(0.35);
      puxa = false; J.puxa = null; fx('estrela'); for (const c of latas) { c.b.setGravityScale(1, true); c.b.setLinvel({ x: 0, y: -1, z: 0 }, true); c.colou = false; } rafa.viva(1.4); await espera(1.1); anima(1.0, (k) => { T.giro = -2.54 + (-Math.PI + 2.54) * k; T.corre = 1.8 + 0.2 * k; }); await recolhe(latas, 0.12);
    },
  },
};

// ---- a máquina come o lixo e devolve um brinquedo
const NOVO = [['foguete', 'O lixo virou um foguete!'], ['carrinho', 'O lixo virou um carrinho novinho!'], ['robozinho', 'O lixo virou um robô!']]; let come = false, comidos = 0, treme = 0;
function esteira(dt) {
  P.listras.forEach((l, i) => { l.position.z = 1.9 - ((i * 1.02 + (come ? (J.rola = (J.rola ?? 0) + dt * 2.6 / P.listras.length) : (J.rola ?? 0))) % 6.1); }); if (!come) return; const X = P.fabrica.position.x;
  for (const c of [...F.coisas]) { if (c.arco) continue; const p = c.p1; if (p.z < -4.5 && Math.abs(p.x - X) < 2.4) { F.some(c); comidos++; treme = 1; if (comidos % 2) fx('nhac'); continue; } if (p.y < 1.5 && Math.abs(p.x - X) < 2.1 && p.z < 2.4) { const v = c.b.linvel(); c.b.setLinvel({ x: v.x * 0.9 + (X - p.x) * 0.25, y: v.y, z: -3.1 }, true); } }
}
async function fabrica() {
  cam.vai(-2.6, 15, 2.6); await dirige(FABRICA); rafa.olha = -0.9; J.etapa = 'fabrica'; diz('Chegamos na máquina de reciclar! Toca no caminhão!', { solta: true }); await toque(() => new THREE.Vector3(T.x - 2.6, 2.2, 1.5), 'Chegamos na máquina de reciclar! Toca no caminhão!', 2.6); J.etapa = 'despeja';
  cam.vai(-4.2, 15, 2.9); fx('hidra'); await anima(0.9, (k) => { T.giro = -Math.PI + (Math.PI - 0.25) * k; }); come = true; comidos = 0; J.levou = F.coisas.length; F.porta.setEnabled(false); F.fecha(false, true); diz('Olha só! Escorregou tudinho!', { solta: true }); for (const c of cachorras) c.viva(1.5); fx('hidra'); await anima(2.4, (k) => { T.inclina = k * 0.98; });
  await ate(() => !F.coisas.length, 4.5); for (const c of [...F.coisas]) if (!c.arco) F.voa(c, () => ({ x: PAD, y: 1.0, z: -4.9 }), 0.7, 1.5, (k) => { F.some(k); comidos++; treme = 1; fx('nhac'); }); await ate(() => !F.coisas.length, 2.5); for (const c of [...F.coisas]) F.some(c); fx('hidra'); anima(1.3, (k) => { T.inclina = 0.98 * (1 - k); }).then(() => { dirige(FABRICA + 1.6, { vmax: 3 }); F.porta.setEnabled(true); anima(0.9, (k) => { T.giro = -0.25 + (0.25 - Math.PI) * k; }); });
  J.etapa = 'maquina'; cam.vai(-5.0, 13.5, 3.0); diz('A máquina está trabalhando! Treme, treme, treme!', { solta: true }); fx('fabrica'); P.maquina.userData.liga = true; await anima(3.0, (_, u) => { treme = 1; if (Math.random() < 0.10) festa.fumaca(PAD - 1.45, 6.1, -5.9, 1, 0.6); }); P.maquina.userData.liga = false; come = false;
  const [nome, texto] = NOVO[J.volta % 3], b = P.novos[nome], X = PAD; b.visible = true; b.position.set(X - 0.4, 5.4, -5.6); fx('pulo'); festa.fumaca(X - 1.45, 6.1, -5.9, 6, 0.8); await anima(1.0, (_, u) => { b.position.set(X, 5.4 + (0.13 - 5.4) * u + 4 * u * (1 - u) * 1.9, -5.6 + (0.4 + 5.6) * u); b.scale.setScalar(0.25 + u * 0.95); b.rotation.y = u * 6.283 + 0.35; }, reto);
  cam.vai(-3.0, 15.2, 2.9); fx('pousa'); cam.treme = 0.5; fx('vitoria'); toca('festa'); festa.confete(X, 4, 1, 42); festa.estrelas(X, 1.5, 1.4, 10); rafa.viva(4); for (const c of cachorras) c.viva(5); J.etapa = 'brinquedo'; let gira = true; J.dança = () => { if (gira) { b.position.y = 0.13 + Math.abs(Math.sin(agora * 5)) * 0.28; b.rotation.y = 0.35 + Math.sin(agora * 2.5) * 0.45; } };
  await anima(0.4, (_, u) => { b.scale.set(1.2 + Math.sin(u * 9) * 0.2 * (1 - u), 1.2 - Math.sin(u * 9) * 0.25 * (1 - u), 1.2); }); await diz(texto); await diz('Viva! Reciclar é transformar uma coisa velha em uma coisa nova!'); await espera(0.4); gira = false; J.dança = null; b.position.y = 0.13;
}
/** Passa da ponta da rua: a cidade é igual, então tudo volta uma volta inteira sem ninguém notar. */
function voltaRua() { T.x -= L; T.x0 -= L; if (T.vai) T.vai.x -= L; F.desloca(-L); P.fabrica.position.x -= L; for (const b of Object.values(P.novos)) b.position.x -= L; for (const p of festa.l) p.m.position.x -= L; for (const b of [F.frente, F.cacamba]) { const p = b.translation(); b.setTranslation({ x: p.x - L, y: p.y, z: p.z }, true); } J.foi = true; }
async function volta() {
  const ordem = J.volta ? ['lixeira', 'caixas', 'ima'].sort(() => Math.random() - 0.5) : ['lixeira', 'caixas', 'ima']; J.ordem = ordem; ordem.forEach((n, i) => BRINCA[n].monta(PARADA[i]));
  for (let i = 0; i < 3; i++) {
    F.fecha(true); J.etapa = 'anda'; rafa.olha = 0; cam.vai(1.4, 13, 2.1); const n = ordem[i], b = BRINCA[n]; ate(() => T.x > PARADA[i] - 7, 30).then(() => { if (n !== 'caixas') F.fecha(false); });
    await b.joga(PARADA[i]); await recolhe(F.coisas.filter((c) => c.pego || c.grupo === { lixeira: 'lixeira', caixas: 'caixas', ima: 'latas' }[n]), 0.1); for (const c of F.coisas) if (dentroCacamba(c)) c.pego = true; J.etapa = 'fim-' + n; F.fecha(true); rafa.viva(1.2); festa.estrelas(T.x - 2.8, 3.4, 0.8, 7); fx('estrela'); if (!i) { for (const o of Object.values(P.novos)) o.visible = false; P.fabrica.position.x = PAD; } if (i === 1) diz('Muito bem, Rafinha!', { solta: true });
  }
  F.fecha(true); rafa.olha = 0; await fabrica(); J.volta++;
}
async function partida() {
  await toque(() => new THREE.Vector3(T.x + 1.2, 2.2, 1.3), null, 4); J.etapa = 'saida'; toca('feliz'); $('#titulo').classList.add('vai'); buzina(); cam.vai(0, 12, 2.0); await diz('Hoje o Rafinha é o motorista do caminhão da reciclagem!'); diz('Lá vai o Rafinha! A Paçoca e a Panqueca vão juntas!', { solta: true });
  for (;;) { await volta(); cam.vai(-2.4, 14.6, 2.5); toca('feliz'); diz('Vamos buscar mais? Toca no caminhão!', { solta: true }); await toque(() => new THREE.Vector3(T.x + 0.5, 2.2, 1.3), 'Vamos buscar mais? Toca no caminhão!', 3.4); buzina(); voltaRua(); }
}

// ---- toques
const v3 = new THREE.Vector3(), naTela = (p) => { v3.copy(p).project(cam.c); return [(v3.x * 0.5 + 0.5) * innerWidth, (0.5 - v3.y * 0.5) * innerHeight]; }, raioTela = (p, r) => { const [a, b] = naTela(p), [c, d] = naTela(p.clone().add(new THREE.Vector3(0, r, 0))); return Math.hypot(a - c, b - d); };
function pressiona(e) {
  if (e.target.closest?.('button')) return; ligaSom(); J.toques++; if (!comecou) { comecou = true; } const x = e.clientX, y = e.clientY;
  if (alvo) { const p = alvo.onde(), [a, b] = naTela(p); if (Math.hypot(a - x, b - y) < Math.max(80, raioTela(p, alvo.raio))) { const k = alvo; alvo = null; $('#mao').hidden = true; $('#legenda').classList.remove('on'); fx('pega'); festa.estrelas(p.x, p.y, p.z + 0.5, 6); k.ok(); return; } }
  // Fora da brincadeira também acontece alguma coisa: coisa pula, caminhão buzina, chão solta estrelinha.
  let perto = null, m = 70; for (const c of F.coisas) { if (c.arco || c.colou) continue; const [a, b] = naTela(c.p1), d = Math.hypot(a - x, b - y); if (d < m) { m = d; perto = c; } } if (perto && perto.b.isDynamic()) { const k = perto.b.mass(); perto.b.applyImpulse({ x: acaso(-0.6, 0.6) * k, y: 4.6 * k, z: 0 }, true); perto.b.applyTorqueImpulse({ x: 0.1 * k, y: 0.05 * k, z: 0.1 * k }, true); fx('boing'); return; }
  const [a, b] = naTela(new THREE.Vector3(T.x, 1.9, 0)); if (Math.abs(a - x) < raioTela(new THREE.Vector3(T.x, 0, 0), 4.4) && Math.abs(b - y) < raioTela(new THREE.Vector3(T.x, 0, 0), 2)) return buzina();
  v3.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2, 0.5).unproject(cam.c).sub(cam.c.position).normalize(); const d = (1.5 - cam.c.position.z) / v3.z, p = cam.c.position.clone().addScaledVector(v3, d); festa.estrelas(p.x, Math.max(0.3, p.y), p.z, 4); fx('plim');
}
function dica(dt) { const m = $('#mao'); if (!alvo) { m.hidden = true; return; } parado += dt; const [x, y] = naTela(alvo.onde()); m.hidden = false; m.style.transform = `translate(${limita(x, 30, innerWidth - 60).toFixed(1)}px,${limita(y, 40, innerHeight - 90).toFixed(1)}px)`; if (parado > 9 && alvo.texto) { parado = 0; diz(alvo.texto, { solta: true }); } }

// ---- quadro a quadro
let antes = 0, sobra = 0, tremor = 0, lento = 0, medida = 0; J.fps = 60;
let bateuEm = 0; const batida = (c, f) => { if (agora - bateuEm < 0.05) return; bateuEm = agora; fx(c.nome.startsWith('lata') ? 'lata' : 'toc'); };
function passo() { relogio(PASSO); andaCaminhao(PASSO); J.puxa?.(); esteira(PASSO); F.passo(comecou ? batida : null); J.dança?.(); for (const c of [...F.coisas]) if (c.p1.y < -3) c.b.setTranslation({ x: c.p1.x, y: 1, z: 0 }, true); }
function quadro(ms) {
  const dt = Math.min(0.1, (ms - antes) / 1000 || 0.016); antes = ms; const n = J.rapido ?? 1; sobra += dt * n; let k = 0; const max = 4 * n; while (sobra >= PASSO && k++ < max) { passo(); sobra -= PASSO; } if (sobra > PASSO) sobra = 0; desenha(dt, sobra / PASSO);
  medida += dt; lento++; if (medida > 2) { J.fps = lento / medida; if (J.fps < 40 && razao > 0.8 && comecou && !document.hidden) { razao = Math.max(0.8, razao - 0.2); ajusta(); } medida = lento = 0; }
}
function desenha(dt, k) {
  const x = desenhaCaminhao(k, dt); F.desenha(k); festa.anda(dt); cam.anda(dt, x); fundo(cam.c.position.x - cam.dir.x * 20, agora); luz.position.set(x + cam.dx - 5, 15, 9); luz.target.position.set(x + cam.dx, 0, 0);
  tremor += dt; if (tremor > 0.14) { tremor = 0; U.quadro.value++; } treme = Math.max(0, treme - dt * 3); const m = P.maquina, t = agora; m.scale.set(1 + Math.sin(t * 34) * 0.018 * treme, 1 + Math.sin(t * 27) * 0.03 * treme + Math.sin(t * 2) * 0.004, 1); m.rotation.z = Math.sin(t * 31) * 0.012 * treme; P.rodinhas.forEach((g, i) => { g.rotation.z += dt * (i ? -1 : 1) * (0.4 + treme * 6); });
  dica(dt); render.render(cena, cam.c);
}
function ajusta() { const w = innerWidth, h = innerHeight; cam.forma = w / h; render.setPixelRatio(razao); render.setSize(w, h); U.papel.value = 1 / (190 * razao); }

async function abre() {
  const barra = (() => { let n = 0; return (p) => p.then((v) => { $('#barra i').style.width = (++n / 4) * 100 + '%'; return v; }); })();
  baixaVoz(); render = new THREE.WebGPURenderer({ canvas: $('#cena'), antialias: true, forceWebGL: new URLSearchParams(location.search).has('gl') }); render.toneMapping = THREE.NoToneMapping; render.shadowMap.enabled = true; await barra(render.init());
  [, , F] = await Promise.all([barra(openTinta()), barra(abreTurminha()), barra(Fisica.abre())]); J.F = F; J.T = T; U.traco.value = 0.026; U.luz.value.set(-0.40, 0.66, 0.64).normalize(); razao = Math.min(devicePixelRatio || 1, 1.75);
  luz = new THREE.DirectionalLight('#ffffff', 1); luz.castShadow = true; Object.assign(luz.shadow.camera, { left: -13, right: 13, top: 10, bottom: -8, near: 1, far: 40 }); luz.shadow.mapSize.set(1024, 1024); luz.shadow.radius = 3; luz.shadow.bias = -0.002; cena.add(luz, luz.target);
  fundo = cidade(cena, [[PAD - 5.4, PAD + 5.2]]);
  // caminhão
  const D = (P.caminhao = new THREE.Group()), poe = (nome, pai, x, y, z, o) => { const m = (P[nome] = peca(nome, o)); m.position.set(x, y, z); pai.add(m); return m; }; P.corpo = new THREE.Group(); D.add(P.corpo); poe('corpo', P.corpo, 0, 0, 0); P.corpo = P.corpo.parent === P.corpo ? P.corpo : D.children[0];
  P.rodas = []; for (const x of [2.42, -2.75]) for (const s of [1, -1]) { const r = peca('roda'); r.position.set(x, 0.62, s * 1.20); if (s < 0) r.rotation.y = Math.PI; const g = new THREE.Group(); const m = r; m.rotation.order = 'YXZ'; g.add(m); D.add(g); P.rodas.push(s < 0 ? { rotation: { set z(v) { m.rotation.z = -v; } } } : m); }
  const vol = new THREE.Group(); vol.position.set(2.08, 2.02, 0); vol.rotation.z = 0.35; P.corpo.add(vol); poe('volante', vol, 0, 0, 0, { fino: true }); poe('cacamba', D, EIXO.x, EIXO.y, 0); poe('tampa', P.cacamba, 0, 1.84, 0); const br = poe('braco', P.cacamba, BRACO.x - EIXO.x, BRACO.y - EIXO.y, BRACO.z); br.visible = true;
  poe('lanca', D, GUINDASTE.x, GUINDASTE.y, GUINDASTE.z); P.trole = peca('carrinho-ima', { fino: true }); P.lanca.add(P.trole); poe('ima', P.lanca, 2, -0.85, 0); P.cabo = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 8).translate(0, -0.5, 0), new THREE.MeshBasicMaterial({ color: '#4a4258' })); P.lanca.add(P.cabo);
  rafa = new Motorista(); rafa.g.position.set(1.46, 0.80, 0); rafa.g.rotation.y = Math.PI / 2 - 0.42; P.corpo.add(rafa.g); cachorras = [new Cachorra('caramelo'), new Cachorra('tigrada')]; [[0.30, 0.52, 0.72], [-0.58, -0.30, 0.62]].forEach(([x, z, r], i) => { cachorras[i].g.position.set(x, 1.75, z); cachorras[i].g.rotation.y = r; P.corpo.add(cachorras[i].g); }); cena.add(D); poe('lixeira', cena, 0, 0, 0);
  // máquina e esteira
  const Q = (P.fabrica = new THREE.Group()); Q.position.x = PAD; poe('maquina', Q, 0, 0, -4.3); poe('esteira', Q, 0, 0, -1.1); P.rodinhas = [1, -1].map((s) => { const g = peca('engrenagem'); g.position.set(s * 1.95, 1.25, 0.12); P.maquina.add(g); return g; }); P.listras = Array.from({ length: 6 }, () => { const l = peca('listra', { sombra: false, traco: false }); l.position.y = 0.115; Q.add(l); return l; }); cena.add(Q);
  P.novos = Object.fromEntries(NOVO.map(([n]) => { const b = peca(n); b.visible = false; cena.add(b); return [n, b]; }));
  addEventListener('resize', ajusta); ajusta(); addEventListener('pointerdown', pressiona); $('#som').addEventListener('click', () => { ligaSom(); mudo(!som.mudo); $('#som').classList.toggle('mudo', som.mudo); $('#som').setAttribute('aria-pressed', som.mudo); });
  for (const e of ['contextmenu', 'gesturestart']) addEventListener(e, (x) => x.preventDefault()); cam.vai(0.2, 12.5, 2.4); Object.assign(cam, { dx: 0.2, larg: 12.5, y: 2.4 }); T.x = T.x0 = 0; F.poe(F.frente, 0, 0, 0, 0, 0, true); F.poe(F.cacamba, EIXO.x, EIXO.y, 0, 0, 0, true); J.P = P; J.etapa = 'capa'; J.rafa = rafa; J.alvo = () => alvo && naTela(alvo.onde());
  partida().catch(falha); desenha(0.016, 1); $('#espera').hidden = true; render.setAnimationLoop(quadro);
}
function falha(e) { console.error(e); J.erros.push(String(e?.stack ?? e)); $('#espera').hidden = false; $('#aviso').textContent = 'O caminhão não abriu. Confira a internet e tente de novo.'; $('#tentar').hidden = false; $('#barra').hidden = true; }
$('#tentar').addEventListener('click', () => location.reload()); abre().catch(falha);
