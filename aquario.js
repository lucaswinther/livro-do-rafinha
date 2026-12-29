// O Rafinha e a Sofia no aquário: peixes coloridos, polvo que muda de cor, submarino, tartaruguinha, pérola e baleia.
import { anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { O, comodo, olha, leva, bolhas, gotas, fimDeFesta } from './comodo.js';

export async function aquario(J) { await peixes(J); await polvo(J); await submarino(J); await tartaruga(J); await perola(J); await baleia(J); await tchau(J); }
/** Bicho que nada: vai e volta de x0 a x1, virando para o lado certo. */
function nada(J, n, x, y, { s = 1, v = 0.8, x0 = -5, x1 = 5, ordem = 30, modo = 'fundo' } = {}) {
  const o = O(n, x, y, { s, py: 0.5, ordem, modo }), k = { o, x, y, s, v, lado: Math.random() < 0.5 ? -1 : 1, f: acaso(0, 6), livre: true }; J.chao.add(o);
  J.vive((t, dt) => { if (!k.livre) return; k.x += k.lado * k.v * dt; if (k.x > x1) k.lado = -1; if (k.x < x0) k.lado = 1; o.position.set(k.x, k.y + Math.sin(t * 1.8 + k.f) * 0.14, 0); o.scale.x += (k.lado * k.s - o.scale.x) * Math.min(1, dt * 8); o.rotation.z = Math.sin(t * 6 + k.f) * 0.04; }); J.enfeite(o, () => { fx('bolha'); bolhas(J, k.x, o.position.y, 4, 0.3); }); return k;
}
const borbulha = (J, x0 = -6, x1 = 6) => { let e = 0; J.vive((_, dt) => { e -= dt; if (e < 0) { e = acaso(0.5, 1.2); J.ped.solta('sabao', J.cam.x + acaso(x0, x1), -0.6, { vy: acaso(0.8, 1.5), g: -0.3, vida: 3.2, s: acaso(0.15, 0.4) }); } }); };

async function peixes(J) {
  let P; const { rafa, sofia: so } = J; await J.pagina(() => { comodo(J, 'aquario'); P = [['peixe-laranja', -1.4, 2.0], ['peixe-azul', 1.0, 3.1], ['peixe-amarelo', 3.2, 1.8], ['peixe-rosa', -2.6, 3.4]].map(([n, x, y]) => nada(J, n, x, y, { s: 0.95, v: 0.55, x0: -4.2, x1: 4.2 })); rafa.poe(-3.4, -0.75, 0.5); so.poe(J.cena, -1.7, -0.85, 1.2); borbulha(J); olha(J); toca('ninar'); });
  so.alegra(3); await J.narra('O Rafinha e sua irmãzinha Sofia foram ao aquário!'); toca('feliz');
  for (const [i, f] of [[0, 'Toca no peixe laranja!'], [1, 'Agora toca no peixe azul!'], [2, 'E o peixe amarelo? Toca nele!']]) { J.narra(f); const k = P[i]; await toques(J, { get x() { return k.x; }, get y() { return k.o.position.y; }, lx: 1.0, ly: 0.8 }, 1, () => [k.x, k.o.position.y], () => fx('estrela')); J.estrelas(k.x, k.o.position.y, 10); bolhas(J, k.x, k.o.position.y, 6); k.livre = false; await anima(0.8, (_, u) => { k.o.rotation.z = u * Math.PI * 2 * k.lado; }, 'vai'); k.livre = true; so.alegra(1.2); rafa.cue('festa'); await espera(0.3); }
  rafa.humor = 'festa'; so.alegra(3); fx('vitoria'); await J.narra('Quantas cores tem o fundo do mar!');
}

async function polvo(J) {
  let C, q = 0; const { rafa, sofia: so } = J, X = 1.7, N = ['polvo-roxo', 'polvo-rosa', 'polvo-azul', 'polvo-verde']; await J.pagina(() => { comodo(J, 'aquario'); C = N.map((n, i) => { const o = O(n, X, 0.45, { s: 1.35, ordem: 40 }); o.visible = !i; J.chao.add(o); return o; }); J.vive((t) => { for (const o of C) { if (!o.userData.treme) o.rotation.z = Math.sin(t * 1.6) * 0.04; o.position.y = 0.45 + Math.sin(t * 1.3) * 0.12; } }); rafa.poe(-3.6, -0.75, 0.5); so.poe(J.cena, -2.0, -0.85, 1.2); borbulha(J); olha(J); toca('feliz'); });
  await J.narra('Olha o polvo! Ele tem oito braços!'); J.narra('Faz cócegas nele! Ele muda de cor!'); await toques(J, { x: X, y: 1.8, lx: 1.9, ly: 1.8 }, [4, 0.75], () => [X, 1.9], () => { fx('puf'); fx('risada'); C[q].visible = false; q = (q + 1) % 4; C[q].visible = true; treme(C[q], 0.12, 0.6); for (let i = 0; i < 7; i++) J.ped.solta('fumaca', X + acaso(-1, 1), acaso(1, 3), { vy: 0.6, g: 0, vida: 0.7, s: 0.5, cresce: 0.6 }); so.alegra(1.3); }); await espera(0.4); rafa.humor = 'ri'; so.alegra(3); fx('vitoria'); await J.narra('Rosa, azul, verde e roxo! Que polvo mágico!');
}

async function submarino(J) {
  const { rafa, cam } = J, FIM = 25, P = []; let x = 0, y = 0.4, vy = 0, v = 0, solto = false, a, b, n = 0; const R = []; await J.pagina(() => {
    comodo(J, 'mar'); a = O('submarino-tras', 0, 0, { s: 1.0, ordem: 70 }); b = O('submarino-frente', 0, 0, { s: 1.0, modo: 'frente', ordem: 10 }); J.chao.add(a, b); ['peixe-laranja', 'peixe-azul', 'peixe-amarelo', 'peixe-rosa', 'cavalo-marinho', 'peixe-laranja', 'agua-viva'].forEach((nm, i) => { const o = O(nm, 5.5 + i * 2.9, 1.7 + Math.sin(i * 1.7) * 1.1, { s: 0.62, py: 0.5, modo: 'frente', ordem: 20 + i }); J.chao.add(o); P.push({ o, y: o.position.y }); });
    rafa.poe(0.1, 1, 0.4); rafa.semSombra = true; borbulha(J); olha(J, 0.6, 11, 7.2); toca('corre'); cam.segue = () => x + 1.4;
    J.vive((t, dt) => { v += ((solto && x < FIM ? 2.6 : 0) - v) * Math.min(1, dt * 2); x += v * dt; if (solto) { vy -= 2.4 * dt; y = Math.min(2.2, Math.max(-0.4, y + vy * dt)); if (y <= -0.4 || y >= 2.2) vy = 0; } const h = y + Math.sin(t * 1.9) * 0.07; a.position.set(x, h, 0); b.position.set(x, h, 0); rafa.x = x + 0.1; rafa.y = h + 0.18; R.push([x, h]); if (R.length > 600) R.shift(); if (v > 0.5 && Math.random() < 0.12) J.ped.solta('sabao', x - 2.3, h + 0.6, { vx: -0.6, vy: 0.8, g: -0.3, vida: 1.2, s: acaso(0.15, 0.35) });
      P.forEach((k, i) => { if (k.i === undefined) { k.o.position.y = k.y + Math.sin(t * 2 + i) * 0.14; if (k.o.position.x < x + 2.0) { k.i = n++; fx('estrela'); J.estrelas(k.o.position.x, k.o.position.y, 7); } return; } const X = x - 2.5 - (k.i % 4) * 0.85, Y = h + 1.0 + (k.i > 3 ? 1.25 : 0) + Math.sin(t * 3 + k.i) * 0.16; k.o.position.x += (X - k.o.position.x) * Math.min(1, dt * 3.2); k.o.position.y += (Y - k.o.position.y) * Math.min(1, dt * 3.2); }); });
  });
  await J.narra('O Rafinha entrou no submarino amarelo!'); solto = true; J.narra('Toca pra subir e chamar os peixinhos!'); const l = J.livre(() => { vy = Math.min(2.4, vy + 1.9); fx('bolha'); }); J.dica(() => [x + 2.4, y + 1.2]); await ate(() => x >= FIM - 0.2, 40); l.fora(); J.dica(null); solto = false; fx('vitoria'); rafa.humor = 'festa'; await J.narra('Todos os peixinhos vieram atrás!');
}

/** Cena de fundo do mar: o Rafinha olha de dentro do submarino, parado no canto. */
function mergulho(J) { const { rafa } = J; comodo(J, 'mar'); const a = O('submarino-tras', -3.7, -0.35, { s: 0.92, ordem: 70 }), b = O('submarino-frente', -3.7, -0.35, { s: 0.92, modo: 'frente', ordem: 10 }); J.chao.add(a, b); rafa.poe(-3.6, 0, 0.5); rafa.tam = 0.92; rafa.semSombra = true; J.vive((t) => { const h = -0.35 + Math.sin(t * 1.7) * 0.07; a.position.y = b.position.y = h; rafa.y = h + 0.17; }); borbulha(J); olha(J, 0, 11.6); }

async function tartaruga(J) {
  let b, m; const { rafa } = J, C = [[-0.7, 0.6], [0.5, 2.1], [1.5, 0.5], [2.35, 1.95]]; let i = 0, vai = false; await J.pagina(() => { mergulho(J); m = O('tartaruga', 4.0, 2.4, { s: 1.15, py: 0.5, vira: true, ordem: 40 }); b = O('tartaruga', C[0][0], C[0][1], { s: 0.55, py: 0.5, ordem: 44 }); J.chao.add(m, b); J.vive((t) => { m.position.y = 2.4 + Math.sin(t * 1.5) * 0.1; m.rotation.z = Math.sin(t * 1.5) * 0.04; if (!vai) b.position.y = C[i][1] + Math.sin(t * 2.4) * 0.08; }); toca('ninar'); });
  await J.narra('A tartaruguinha se perdeu da mamãe!'); toca('feliz'); J.narra('Toca nela pra ela nadar!'); J.emenda = true; for (i = 0; i < 3;) { await toques(J, { x: C[i][0], y: C[i][1], lx: 1.0, ly: 0.9 }, 1, () => C[i], () => fx('bolha')); vai = true; const [x0, y0] = [b.position.x, b.position.y], [x1, y1] = C[i + 1]; await anima(0.9, (k, u) => { b.position.set(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, 0); b.rotation.z = Math.sin(u * 18) * 0.12; if (Math.random() < 0.3) bolhas(J, b.position.x, b.position.y, 1, 0.2); }); i++; vai = false; }
  J.emenda = false; coracoes(J, 3.1, 2.8, 14); fx('vitoria'); J.estrelas(3, 2.5, 12); rafa.humor = 'festa'; await J.narra('Ela achou a mamãe! Que abraço gostoso!');
}

async function perola(J) {
  let f, a, c; const { rafa } = J, X = 1.3; await J.pagina(() => { mergulho(J); J.chao.add(O('coral-vaso', 4.6, -0.3, { s: 1.0, ordem: 30 })); f = O('concha', X, -0.55, { s: 1.35, ordem: 44 }); a = O('concha-aberta', X, -0.55, { s: 1.35, ordem: 45 }); a.visible = false; c = O('caranguejo', 3.7, -0.75, { s: 0.85, ordem: 50 }); J.chao.add(f, a, c); J.vive((t) => { c.position.x = 3.7 + Math.sin(t * 1.4) * 0.35; c.rotation.z = Math.sin(t * 9) * 0.03; }); J.enfeite(c, () => { fx('risada'); pulinho(c, 0.3); }); toca('feliz'); });
  await J.narra('Uma concha fechadinha! O que tem dentro?'); J.narra('Toc, toc, toc! Bate na concha!'); await toques(J, { x: X, y: 0.1, lx: 1.7, ly: 1.2 }, 3, () => [X, 0.2], () => { fx('martelo'); treme(f, 0.07, 0.4); bolhas(J, X, 0, 4); }); await espera(0.4); f.visible = false; estala(a); fx('vitoria'); J.estrelas(X, 0.4, 18); pulinho(c, 0.5); rafa.humor = 'festa'; await J.narra('Uma pérola! Como ela brilha!');
}

async function baleia(J) {
  let b, g, e; const { rafa } = J, X = 1.5; await J.pagina(() => { mergulho(J); b = O('baleia', X, 0.0, { s: 1.15, ordem: 40 }); J.chao.add(b); J.vive((t) => { b.position.y = Math.sin(t * 1.1) * 0.10; b.rotation.z = Math.sin(t * 1.1 + 1) * 0.02; }); g = O('golfinho', -8, 3.4, { s: 0.9, py: 0.5, ordem: 36 }); J.chao.add(g); toca('feliz'); });
  await J.narra('Uau! Uma baleia gigante!'); J.narra('Toca na baleia pra ela esguichar!'); await toques(J, { x: X, y: 1.0, lx: 2.8, ly: 1.4 }, [3, 0.75], () => [X + 0.2, 1.2], (k) => { fx('splash'); e?.removeFromParent(); e = O('esguicho', X + 0.35, 1.75, { s: 0.8 + k * 0.22, ordem: 38 }); J.chao.add(e); const o = e; estala(o); gotas(J, X + 0.35, 3.4, 10, 0.6, 3); espera(1.1).then(() => murcha(o)); treme(b, 0.03, 0.5); });
  fx('assobio'); await anima(2.0, (_, u) => { g.position.set(-7 + u * 14, 1.6 + Math.sin(Math.PI * u) * 2.2, 0); g.rotation.z = Math.cos(Math.PI * u) * 0.5; if (Math.random() < 0.3) bolhas(J, g.position.x - 1, g.position.y, 1, 0.2); }, 'reto'); rafa.humor = 'festa'; await J.narra('E o golfinho veio brincar também!');
}

async function tchau(J) {
  const { rafa, sofia: so } = J; await J.pagina(() => { comodo(J, 'aquario'); const p = O('polvo-roxo', 3.7, 0.4, { s: 0.95, ordem: 30 }), t = O('tartaruga', -3.4, 3.2, { s: 0.85, py: 0.5, ordem: 28 }), a = O('agua-viva', 1.5, 2.9, { s: 0.8, py: 0.5, ordem: 27 }), c = O('cavalo-marinho', -1.1, 2.6, { s: 0.8, py: 0.5, ordem: 26 }); J.chao.add(p, t, a, c); [p, t, a, c].forEach((o, i) => { const y = o.position.y; J.vive((q) => { o.position.y = y + Math.sin(q * 1.5 + i * 1.7) * 0.13; }); J.enfeite(o, () => { fx('bolha'); bolhas(J, o.position.x, y + 0.5, 6); treme(o, 0.08); }); }); for (const [n, x, y] of [['peixe-laranja', -2, 1.6], ['peixe-azul', 2, 3.9], ['peixe-amarelo', 0, 3.7], ['peixe-rosa', 3, 2.5]]) nada(J, n, x, y, { s: 0.7, v: 0.7, x0: -4.6, x1: 4.6, ordem: 32 }); rafa.poe(-1.0, -0.75, 0.2); so.poe(J.cena, 1.0, -0.85, 1.25); borbulha(J); olha(J); toca('festa'); });
  rafa.humor = 'tchau'; so.alegra(4); await J.narra('Tchau, polvo! Tchau, peixinhos!'); rafa.humor = 'festa'; so.alegra(6); await fimDeFesta(J, 'O mar é a casa deles! Vamos cuidar bem!', 'Fim! Que passeio lindo!');
}
