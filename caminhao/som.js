// Música, efeitos, vozes e narrador. Tudo feito na hora; as melodias são do próprio jogo.
import { VOZ } from './voz.js';
let ctx, saida, narrador, falando, bruto = null, musica, chiado, corda, prox = 0, passo = 0, tema = null;
export const som = { mudo: false, voz: null };
const hz = (n) => 440 * 2 ** ((n - 69) / 12), acaso = (a, b) => a + Math.random() * (b - a);
function nota(f, t, d, tipo = 'triangle', vol = 0.2, para = saida, ate, ataque = 0.012) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + d);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(0.0006, t + d); o.connect(g).connect(para); o.start(t); o.stop(t + d + 0.03);
}
function sopro(t, d, f0, vol, para = saida, f1 = f0, q = 0.8, ataque = 0.004) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = chiado; s.loop = true; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d);
  g.gain.setValueAtTime(0.0006, t); g.gain.linearRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(0.0006, t + d); s.connect(f).connect(g).connect(para); s.start(t, Math.random()); s.stop(t + d + 0.03);
}
/** Cordinha de cavaquinho: um beliscão que vai perdendo o brilho. */
function dedilha(n, t, vol = 0.3, d = 0.9, para = musica) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = corda; s.playbackRate.value = hz(n) / 220; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0006, t + d); s.connect(g).connect(para); s.start(t); s.stop(t + d + 0.02); }
const marimba = (n, t, vol = 0.2, para = musica) => { nota(hz(n), t, 0.42, 'sine', vol, para, 0, 0.004); nota(hz(n) * 3.98, t, 0.09, 'sine', vol * 0.35, para, 0, 0.002); };
const fagote = (n, t, d = 0.16, vol = 0.10) => { nota(hz(n), t, d, 'sawtooth', vol, musica); nota(hz(n - 12), t, d, 'triangle', vol * 1.6, musica); };
const zabumba = (t, v = 0.5) => nota(120, t, 0.16, 'sine', v, musica, 46, 0.004), triangulo = (t, aberto) => nota(5200, t, aberto ? 0.20 : 0.04, 'sine', aberto ? 0.030 : 0.018, musica, 0, 0.002);

const _ = 0, TEMAS = {
  // Baião alegre
  feliz: { d: 0.150, ac: [[48, 64, 67, 72], [53, 65, 69, 72], [55, 62, 67, 71], [48, 64, 67, 72]], m: [76, _, 79, 76, _, 79, 81, _, 79, _, 76, _, 72, _, _, _, 77, _, 81, 77, _, 81, 84, _, 81, _, 77, _, 74, _, _, _, 79, _, 83, 79, _, 77, 74, _, 71, _, 74, _, 79, _, _, _, 76, 79, 84, _, 83, 81, 79, _, 76, _, 74, _, 72, _, _, _], baiao: 1 },
  // Pé ante pé do lobo
  lobo: { d: 0.205, ac: [[45, 57, 60, 64], [50, 57, 62, 65], [52, 56, 59, 64], [45, 57, 60, 64]], b: [45, _, 48, _, 52, _, 51, 52, 50, _, 53, _, 57, _, 56, 57, 52, _, 56, _, 59, _, 58, 59, 57, _, 52, _, 48, _, 45, _], m: [_, _, _, _, _, _, 76, 75, 76, _, _, _, _, _, 77, 76, 74, _, _, _, _, _, 71, 72, 69, _, _, _, _, _, _, _] },
  corre: { d: 0.112, ac: [[45, 57, 60, 64], [53, 57, 60, 65], [55, 59, 62, 67], [52, 56, 59, 64]], b: [45, _, 45, 52, 57, _, 52, _, 53, _, 53, 57, 60, _, 57, _, 55, _, 55, 59, 62, _, 59, _, 52, _, 52, 56, 59, _, 56, _], m: [81, _, 84, 81, 88, _, 84, _, 81, _, 84, 81, 89, _, 84, _, 83, _, 86, 83, 91, _, 86, _, 88, 87, 88, _, 83, _, 80, _], baiao: 1 },
  lava: { d: 0.142, ac: [[50, 62, 65, 69], [48, 60, 64, 67], [46, 58, 62, 65], [45, 57, 61, 64]], b: [50, _, _, 50, _, 50, 57, _, 48, _, _, 48, _, 48, 55, _, 46, _, _, 46, _, 46, 53, _, 45, _, _, 45, _, 45, 52, 49], m: [74, _, 77, _, 81, _, 80, 81, 79, _, 76, _, 72, _, _, _, 74, _, 77, _, 82, _, 81, 79, 81, _, 76, _, 73, _, _, _], baiao: 1 },
};
// Canção de ninar
TEMAS.ninar = { d: 0.27, ac: [[48, 60, 64, 67], [53, 60, 65, 69], [55, 59, 62, 67], [48, 60, 64, 67]], m: [76, 0, 0, 79, 0, 0, 76, 0, 72, 0, 0, 0, 0, 0, 0, 0, 77, 0, 0, 81, 0, 0, 77, 0, 72, 0, 0, 0, 0, 0, 0, 0, 74, 0, 0, 77, 0, 0, 74, 0, 71, 0, 0, 0, 0, 0, 0, 0, 72, 0, 0, 76, 0, 0, 74, 0, 72, 0, 0, 0, 0, 0, 0, 0] };
TEMAS.festa = { ...TEMAS.feliz, d: 0.128, palmas: 1 };
function compoe() {
  const T = TEMAS[tema]; if (!T) return;
  while (prox < ctx.currentTime + 0.28) {
    const t = prox, d = T.d, k = passo % 8, n = T.m[passo % T.m.length], tam = T.b ? 8 : 16, a = T.ac[Math.floor(passo / tam) % T.ac.length], b = T.b?.[passo % T.b.length];
    if (n) { marimba(n, t, 0.17); if (T.palmas) nota(hz(n + 12), t, 0.12, 'triangle', 0.035, musica); }
    if (T.b) { if (b) fagote(b, t, d * 0.9, tema === 'lobo' ? 0.11 : 0.06); } else if (k === 0 || k === 3) dedilha(a[0], t, 0.42, 0.8); 
    if (tema !== 'lobo') { if (k % 2) for (let i = 1; i < 4; i++) dedilha(a[i], t + i * 0.008, 0.13, 0.32); } else if (k === 2 || k === 6) for (let i = 1; i < 4; i++) dedilha(a[i], t + i * 0.012, 0.09, 0.22);
    if (T.baiao) { if (k === 0 || k === 3) zabumba(t, k ? 0.34 : 0.5); if (k === 4) sopro(t, 0.05, 1900, 0.10, musica); triangulo(t, k % 4 === 2); }
    if (T.palmas && k === 4) { sopro(t, 0.08, 1300, 0.32, musica); sopro(t + 0.012, 0.08, 1700, 0.22, musica); }
    prox += d * (T.baiao ? (passo % 2 ? 0.95 : 1.05) : 1); passo++;
  }
}
/** Troca a música; sem nome, silêncio. */
export function toca(nome = null) { if (tema === nome) return; tema = nome; passo = 0; if (ctx) prox = ctx.currentTime + 0.12; }

/** Precisa nascer de um toque na tela, regra dos navegadores. */
export function ligaSom() {
  if (ctx) return void ctx.resume();
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  const comp = ctx.createDynamicsCompressor(); saida = ctx.createGain(); saida.gain.value = som.mudo ? 0 : 0.85; saida.connect(comp).connect(ctx.destination); musica = ctx.createGain(); musica.gain.value = 0.40; musica.connect(saida);
  chiado = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const h = chiado.getChannelData(0); for (let i = 0; i < h.length; i++) h[i] = Math.random() * 2 - 1;
  const R = ctx.sampleRate, n = Math.round(R / 220), L = R * 1.4 | 0; corda = ctx.createBuffer(1, L, R); const c = corda.getChannelData(0); let p = 0; for (let i = 0; i < n; i++) { p = p * 0.45 + (Math.random() * 2 - 1) * 0.55; c[i] = p; } for (let i = n; i < L; i++) c[i] = (c[i - n] + c[i - n + 1]) * 0.4975;
  bruto?.then((b) => { const u = new Uint8Array(b, 0, 10); narrador = { b, i: 10 + (u[6] << 21 | u[7] << 14 | u[8] << 7 | u[9]) }; }).catch(() => { /* fica a voz do aparelho */ });
  prox = ctx.currentTime + 0.1; setInterval(() => ctx.state === 'running' && compoe(), 70); document.addEventListener('visibilitychange', () => (document.hidden ? ctx.suspend() : ctx.resume()));
}
export function mudo(m) { som.mudo = m; if (saida) saida.gain.setTargetAtTime(m ? 0 : 0.85, ctx.currentTime, 0.03); if (m) calaBoca(); }

const FX = {
  au: (t) => [0, 0.24].forEach((d) => { nota(430, t + d, 0.05, 'sawtooth', 0.13, saida, 620); nota(600, t + d + 0.04, 0.10, 'sawtooth', 0.13, saida, 260); sopro(t + d, 0.09, 1200, 0.22); }),
  fareja: (t) => { for (let i = 0; i < 4; i++) sopro(t + i * 0.13, 0.08, 2600, 0.28, saida, 3600); },
  plim: (t) => marimba(84 + [0, 2, 4, 7, 9][Math.floor(acaso(0, 5))], t, 0.16, saida),
  nada: (t) => nota(520, t, 0.08, 'sine', 0.10, saida, 700),
  estrela: (t) => [0, 4, 7, 12].forEach((n, i) => marimba(79 + n, t + i * 0.055, 0.2, saida)),
  pega: (t) => { nota(330, t, 0.12, 'triangle', 0.25, saida, 660); marimba(84, t + 0.08, 0.2, saida); },
  martelo: (t) => { for (const d of [0, 0.13]) { nota(900, t + d, 0.05, 'square', 0.08, saida, 500); sopro(t + d, 0.06, 2600, 0.5); nota(180, t + d, 0.09, 'sine', 0.4, saida, 90); } },
  puf: (t) => { sopro(t, 0.28, 900, 0.5, saida, 260); nota(170, t, 0.2, 'sine', 0.3, saida, 60); },
  inspira: (t) => sopro(t, 0.85, 500, 0.35, saida, 2600, 1.6, 0.7),
  vento: (t) => { sopro(t, 2.1, 700, 0.95, saida, 380, 0.7, 0.25); sopro(t, 2.0, 2100, 0.30, saida, 1100, 2.5, 0.3); },
  range: (t) => { for (let i = 0; i < 5; i++) nota(acaso(240, 330), t + i * 0.09, 0.08, 'sawtooth', 0.05, saida, acaso(180, 420)); },
  desaba: (t) => { for (let i = 0; i < 11; i++) { sopro(t + i * 0.075 + acaso(0, 0.04), 0.13, acaso(500, 2200), 0.55); nota(acaso(90, 240), t + i * 0.08, 0.12, 'triangle', 0.25, saida, 60); } nota(80, t, 0.7, 'sine', 0.6, saida, 36); },
  boing: (t) => { nota(190, t, 0.13, 'sine', 0.36, saida, 520); nota(520, t + 0.13, 0.26, 'sine', 0.24, saida, 260); },
  pulo: (t) => nota(280, t, 0.22, 'triangle', 0.22, saida, 760),
  pousa: (t) => { nota(170, t, 0.10, 'sine', 0.4, saida, 80); sopro(t, 0.05, 800, 0.2); },
  pum: (t) => { for (let i = 0; i < 9; i++) nota(118 - i * 5, t + i * 0.034, 0.036, 'sawtooth', 0.20); },
  splash: (t) => { sopro(t, 0.6, 1600, 0.8, saida, 500); for (let i = 0; i < 9; i++) nota(acaso(300, 900), t + 0.1 + i * 0.05, 0.09, 'sine', 0.13, saida, acaso(700, 1500)); nota(140, t, 0.3, 'sine', 0.5, saida, 50); },
  bolha: (t) => nota(acaso(170, 260), t, 0.13, 'sine', 0.13, saida, acaso(420, 640)),
  quente: (t) => { sopro(t, 0.5, 5200, 0.30, saida, 3600); nota(620, t, 0.16, 'triangle', 0.25, saida, 980); nota(980, t + 0.16, 0.22, 'triangle', 0.22, saida, 700); },
  agua: (t) => { sopro(t, 3.0, 1500, 0.55, saida, 2600, 0.6, 0.2); for (let i = 0; i < 26; i++) nota(acaso(400, 1300), t + i * 0.11, 0.08, 'sine', 0.07, saida, acaso(900, 1900)); },
  vapor: (t) => sopro(t, 1.7, 6000, 0.32, saida, 3200, 0.7, 0.1),
  risada: (t) => [0, 1, 2, 3, 4].forEach((i) => nota(560 - i * 34, t + i * 0.11, 0.09, 'triangle', 0.18, saida, 700 - i * 34)),
  risadao: (t) => [0, 1, 2, 3].forEach((i) => nota(210 - i * 14, t + i * 0.17, 0.14, 'sawtooth', 0.12, saida, 160 - i * 10)),
  uivo: (t) => { nota(230, t, 0.5, 'triangle', 0.30, saida, 460, 0.1); nota(460, t + 0.45, 1.0, 'triangle', 0.28, saida, 300, 0.08); },
  tonto: (t) => { for (let i = 0; i < 6; i++) nota(700 + (i % 2) * 180, t + i * 0.12, 0.12, 'sine', 0.10, saida, 760 + (i % 2) * 120); },
  ops: (t) => { nota(520, t, 0.2, 'triangle', 0.22, saida, 330); nota(390, t + 0.18, 0.32, 'triangle', 0.22, saida, 230); },
  cai: (t) => nota(1100, t, 0.9, 'sine', 0.18, saida, 180, 0.02),
  pagina: (t) => { sopro(t, 0.42, 1500, 0.35, saida, 4200, 0.7, 0.12); sopro(t + 0.3, 0.12, 700, 0.35); },
  folha: (t) => { sopro(t, 0.2, 4200, 0.2); sopro(t + 0.12, 0.2, 3300, 0.16); },
  piu: (t) => [0, 0.13, 0.22].forEach((d) => nota(2300, t + d, 0.09, 'sine', 0.10, saida, 3100)),
  passo: (t) => sopro(t, 0.045, 650, 0.10),
  muu: (t) => { nota(150, t, 0.9, 'sawtooth', 0.16, saida, 118, 0.12); nota(300, t, 0.8, 'triangle', 0.14, saida, 236, 0.12); },
  coco: (t) => [0, 0.13, 0.26, 0.42].forEach((d, i) => nota(i === 3 ? 720 : 520, t + d, i === 3 ? 0.3 : 0.09, 'sawtooth', 0.09, saida, i === 3 ? 460 : 620)),
  ronco: (t) => { sopro(t, 1.0, 180, 0.7, saida, 320, 2, 0.4); for (let i = 0; i < 12; i++) nota(74 + i, t + i * 0.07, 0.06, 'sawtooth', 0.10); sopro(t + 1.15, 0.8, 1500, 0.10, saida, 700, 2, 0.1); },
  chora: (t) => [0, 0.42].forEach((d) => nota(330, t + d, 0.38, 'triangle', 0.26, saida, 210, 0.05)),
  qua: (t) => [0, 0.2].forEach((d) => nota(560, t + d, 0.15, 'sawtooth', 0.09, saida, 330)),
  rugido: (t) => { nota(120, t, 0.95, 'sawtooth', 0.20, saida, 62, 0.10); nota(180, t + 0.05, 0.8, 'sawtooth', 0.10, saida, 88, 0.12); sopro(t, 0.95, 520, 0.42, saida, 200, 1.5, 0.12); },
  tromba: (t) => { nota(300, t, 0.22, 'sawtooth', 0.12, saida, 620, 0.04); nota(620, t + 0.2, 0.55, 'sawtooth', 0.12, saida, 470, 0.05); nota(930, t + 0.2, 0.5, 'triangle', 0.08, saida, 700, 0.05); },
  macaco: (t) => [0, 0.17, 0.34, 0.56].forEach((d, i) => nota(i % 2 ? 760 : 420, t + d, 0.13, 'triangle', 0.22, saida, i % 2 ? 980 : 620)),
  relincho: (t) => { for (let i = 0; i < 8; i++) nota(880 - i * 62, t + i * 0.085, 0.09, 'sawtooth', 0.10, saida, 760 - i * 62); sopro(t + 0.7, 0.25, 700, 0.2); },
  assobio: (t) => { nota(1500, t, 0.18, 'sine', 0.14, saida, 2500); nota(2500, t + 0.2, 0.28, 'sine', 0.12, saida, 1700); for (let i = 0; i < 5; i++) nota(2100, t + 0.55 + i * 0.05, 0.03, 'sine', 0.10, saida, 2500); },
  oinc: (t) => [0, 0.22].forEach((d) => { nota(170, t + d, 0.15, 'sawtooth', 0.12, saida, 260); sopro(t + d, 0.13, 900, 0.22, saida, 1500); }),
  crac: (t) => { for (const d of [0, 0.05, 0.11]) sopro(t + d, 0.05, 3600 - d * 12000, 0.4, saida, 1600); },
  nhac: (t) => { for (const d of [0, 0.12]) { sopro(t + d, 0.07, 2400, 0.5, saida, 900); nota(320, t + d, 0.06, 'square', 0.07, saida, 180); } },
  coracao: (t) => { for (const d of [0, 0.19]) nota(d ? 74 : 92, t + d, 0.17, 'sine', 0.75, saida, 44, 0.004); },
  zabumba: (t) => { nota(150, t, 0.24, 'sine', 0.7, saida, 58, 0.004); sopro(t, 0.05, 1200, 0.2); },
  pandeiro: (t) => { sopro(t, 0.16, 7000, 0.35, saida, 5200, 1.6); sopro(t + 0.09, 0.12, 6400, 0.2); nota(260, t, 0.08, 'triangle', 0.25, saida, 150); },
  chocalho: (t) => { for (const d of [0, 0.1, 0.2]) sopro(t + d, 0.07, 5200, 0.4, saida, 4200, 1.8); },
  buzina: (t) => { for (const d of [0, 0.16]) { nota(440, t + d, 0.12, 'square', 0.07); nota(554, t + d, 0.12, 'square', 0.06); } },
  aviao: (t) => nota(190, t, 0.9, 'sawtooth', 0.09, saida, 330, 0.15),
  sopro: (t) => sopro(t, 0.45, 1500, 0.6, saida, 600, 0.8, 0.06),
  barriga: (t) => { for (let i = 0; i < 7; i++) nota(acaso(90, 150), t + i * 0.1, 0.13, 'sine', 0.34, saida, acaso(150, 260)); },
  xixi: (t) => { sopro(t, 2.0, 3200, 0.14, saida, 2600, 1.4, 0.2); for (let i = 0; i < 20; i++) nota(acaso(900, 1500), t + i * 0.09, 0.05, 'sine', 0.06, saida, acaso(1500, 2300)); },
  descarga: (t) => { sopro(t, 2.2, 900, 0.7, saida, 2200, 0.8, 0.15); sopro(t + 1.3, 1.1, 1500, 0.4, saida, 300, 1.2, 0.2); for (let i = 0; i < 16; i++) nota(acaso(260, 700), t + i * 0.11, 0.1, 'sine', 0.1, saida, acaso(160, 360)); },
  vitoria: (t) => [72, 76, 79, 84, 79, 84, 88].forEach((n, i) => { marimba(n, t + i * 0.12, 0.26, saida); dedilha(n - 12, t + i * 0.12, 0.3, 0.6, saida); }),
};
export function fx(n) { if (ctx?.state === 'running' && !som.mudo) FX[n](ctx.currentTime); }
/** Notinhas da canção de ninar, uma por toque. */
const NINAR = [76, 79, 76, 72, 74, 76, 74, 72, 67, 72];
export function sininho(i) { if (ctx?.state === 'running' && !som.mudo) { const n = NINAR[i % NINAR.length]; marimba(n, ctx.currentTime, 0.34, saida); marimba(n + 12, ctx.currentTime + 0.05, 0.12, saida); } }
/** Conversinha: cada bicho tem a sua voz de faz de conta, sem palavras. */
export function conversa(tom = 300, silabas = 5, jeito = 1) {
  if (ctx?.state !== 'running' || som.mudo) return; let t = ctx.currentTime + 0.02;
  for (let i = 0; i < silabas; i++) {
    const d = acaso(0.08, 0.15), f = tom * acaso(0.86, 1.2) * (i === silabas - 1 ? 1.18 : 1), o = ctx.createOscillator(), g = ctx.createGain(), a = ctx.createBiquadFilter(), b = ctx.createBiquadFilter(), m = ctx.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * acaso(0.85, 1.25), t + d);
    a.type = b.type = 'bandpass'; a.Q.value = 5; b.Q.value = 8; a.frequency.setValueAtTime(acaso(350, 850) * jeito, t); a.frequency.linearRampToValueAtTime(acaso(400, 900) * jeito, t + d); b.frequency.setValueAtTime(acaso(1000, 2300) * jeito, t);
    m.gain.value = 0.5; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.42, t + 0.02); g.gain.setValueAtTime(0.42, t + d * 0.7); g.gain.linearRampToValueAtTime(0, t + d); o.connect(a).connect(g); o.connect(b).connect(m).connect(g); g.connect(saida); o.start(t); o.stop(t + d + 0.02); t += d + acaso(0.01, 0.05);
  }
}

// ---- narrador: usa a voz em português do aparelho, quando ele tem uma
const fala = window.speechSynthesis; let vez = 0;
const escolhe = () => { const v = fala?.getVoices?.() ?? [], pt = v.filter((x) => /^pt([-_]|$)/i.test(x.lang)); som.voz = pt.find((x) => /br/i.test(x.lang) && /google|luciana|francisca|natural|maria/i.test(x.name)) ?? pt.find((x) => /br/i.test(x.lang)) ?? pt[0] ?? null; };
try { escolhe(); fala?.addEventListener?.('voiceschanged', escolhe); } catch { /* sem narrador */ }
/** Baixa a narração gravada; ela só é aberta depois do primeiro toque. */
export const baixaVoz = () => { bruto = fetch('voz.mp3').then((r) => { if (!r.ok) throw new Error('voz'); return r.arrayBuffer(); }); bruto.catch(() => {}); };
/** Abre só a frase da vez: o mp3 tem quadros iguais (192 bytes, 24 ms), então dá para cortar no lugar certo. Medido em oficina-livro/fatia.mjs. */
const frase = async (t0, d) => { const Q = 0.024, k = Math.max(0, Math.floor(t0 / Q) - 6), a = await ctx.decodeAudioData(narrador.b.slice(narrador.i + k * 192, narrador.i + (Math.ceil((t0 + d) / Q) + 8) * 192)); return [a, t0 - k * Q + (k ? 1681 / 24000 : 0)]; };
export const semVoz = new Set();
export const calaBoca = () => { vez++; try { falando?.stop(); } catch { /* já parou */ } falando = null; try { fala?.cancel(); } catch { /* sem narrador */ } if (musica) musica.gain.setTargetAtTime(0.40, ctx.currentTime, 0.2); };
/** Narra e devolve um objeto que avisa quando acabou. Sem voz, conta o tempo de um adulto ler a legenda. */
export function narra(texto) {
  calaBoca(); const eu = vez, r = { fim: false, minimo: 0.9 + texto.length * 0.052, maximo: 3 + texto.length * 0.12 };
  if (!VOZ[texto]) semVoz.add(texto);
  if (narrador && VOZ[texto] && ctx.state === 'running' && !som.mudo) {
    const [t0, d] = VOZ[texto], s = ctx.createBufferSource(), g = ctx.createGain(); s.playbackRate.value = som.ritmo ?? 1; g.gain.value = 1.25; s.connect(g).connect(saida); r.falando = true; r.maximo = Math.max(r.maximo, d + 1); s.onended = () => { r.fim = true; if (eu === vez) musica.gain.setTargetAtTime(0.40, ctx.currentTime, 0.3); }; frase(t0, d).then(([a, t]) => { if (eu !== vez) return; s.buffer = a; s.start(ctx.currentTime + 0.04, t, d); falando = s; }).catch(() => { r.fim = true; }); musica.gain.setTargetAtTime(0.15, ctx.currentTime, 0.12); som.gravadas = (som.gravadas ?? 0) + 1;
  } else if (som.voz && !som.mudo) try {
    const u = new SpeechSynthesisUtterance(texto); u.voice = som.voz; u.lang = som.voz.lang; u.rate = 0.98; u.pitch = 1.18; r.falando = true; u.onend = u.onerror = () => { r.fim = true; if (eu === vez && musica) musica.gain.setTargetAtTime(0.40, ctx.currentTime, 0.3); }; r.u = u; fala.speak(u); if (musica) musica.gain.setTargetAtTime(0.17, ctx.currentTime, 0.12);
  } catch { r.falando = false; }
  return r;
}

// ---- sons do caminhão da reciclagem
let ronca;
/** Ronco do motor: sobe com a velocidade; null desliga. */
export function motor(v) {
  if (ctx?.state !== 'running') return;
  if (!ronca) { const f = ctx.createBiquadFilter(), g = ctx.createGain(), a = ctx.createOscillator(), b = ctx.createOscillator(), t = ctx.createOscillator(), k = ctx.createGain(); f.type = 'lowpass'; f.frequency.value = 260; g.gain.value = 0; a.type = 'sawtooth'; b.type = 'triangle'; t.frequency.value = 13; k.gain.value = 5; t.connect(k); k.connect(a.frequency); a.connect(f); b.connect(f); f.connect(g).connect(saida); for (const o of [a, b, t]) o.start(); ronca = { f, g, a, b, t }; }
  const n = ctx.currentTime, r = ronca; r.a.frequency.setTargetAtTime(44 + v * 7, n, 0.08); r.b.frequency.setTargetAtTime(66 + v * 10, n, 0.08); r.f.frequency.setTargetAtTime(240 + v * 45, n, 0.1); r.t.frequency.setTargetAtTime(11 + v * 1.5, n, 0.1); r.g.gain.setTargetAtTime(v === null || som.mudo ? 0 : 0.10 + v * 0.012, n, 0.12);
}
Object.assign(FX, {
  fom: (t) => { for (const [d, l] of [[0, 0.13], [0.2, 0.34]]) for (const f of [311, 392]) nota(f, t + d, l, 'sawtooth', 0.09, saida, f * 0.98, 0.02); },
  re: (t) => { for (let i = 0; i < 3; i++) nota(1050, t + i * 0.42, 0.2, 'square', 0.035, saida, 1050); },
  toc: (t) => { nota(acaso(170, 260), t, 0.08, 'triangle', 0.22, saida, 90, 0.003); sopro(t, 0.04, acaso(900, 1700), 0.16); },
  lata: (t) => { const f = acaso(1500, 2300); nota(f, t, 0.12, 'square', 0.035, saida, f * 0.96, 0.002); nota(f * 1.52, t, 0.16, 'sine', 0.07, saida, f * 1.5, 0.002); },
  hidra: (t) => { nota(150, t, 0.95, 'sawtooth', 0.05, saida, 290, 0.08); sopro(t, 0.95, 900, 0.10, saida, 1900, 1.5, 0.1); },
  zum: (t) => { for (let i = 0; i < 9; i++) nota(96, t + i * 0.1, 0.09, 'square', 0.05, saida, 128, 0.02); nota(380, t, 0.9, 'sine', 0.09, saida, 760, 0.1); },
  bate: (t) => { nota(110, t, 0.4, 'sine', 0.7, saida, 40, 0.003); for (let i = 0; i < 6; i++) { sopro(t + i * 0.055, 0.10, acaso(500, 1700), 0.5); nota(acaso(120, 260), t + i * 0.06, 0.1, 'triangle', 0.22, saida, 70); } },
  fabrica: (t) => { for (let i = 0; i < 8; i++) { nota(i % 2 ? 130 : 98, t + i * 0.3, 0.14, 'square', 0.07, saida, 70); sopro(t + i * 0.3 + 0.15, 0.09, 2400, 0.18); nota(660 + i * 60, t + i * 0.3, 0.09, 'triangle', 0.08, saida, 900 + i * 60); } },
});
