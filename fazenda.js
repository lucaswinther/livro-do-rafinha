// O Rafinha vai à fazenda, com a Panqueca e a Paçoca: trator, pintinhos, leite, porquinha na lama, passeio de pônei e piquenique.
import { anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, bolhas, caes, fimDeFesta } from './comodo.js';

export async function fazenda(J) { await trator(J); await pintinhos(J); await leite(J); await lama(J); await ponei(J); await piquenique(J); }
const terreiro = (J) => { comodo(J, 'fazenda'); J.chao.add(O('celeiro', -4.0, 0.0, { s: 0.92, ordem: 20 })); };

async function trator(J) {
  let t, D, x = -4.2; const { rafa } = J; await J.pagina(() => { comodo(J, 'fazenda'); J.chao.add(O('celeiro', 3.6, 0.0, { s: 1.0, ordem: 20 })); t = O('trator', x, -0.95, { s: 1.05, ordem: 60 }); J.chao.add(t); rafa.poe(x - 0.5, 0.22, 0.8); rafa.semSombra = true; rafa.a.senta = true; D = caes(J, 1.2, -0.7, 1.9); D.forEach((d) => { d.userData.olha = -0.9; }); J.vive((q) => { t.position.x = x; t.position.y = -0.95 + Math.abs(Math.sin(q * 11)) * 0.025; rafa.x = x - 0.5; rafa.y = t.position.y + 1.17; }); olha(J, 0.1, 11.6); toca('feliz'); });
  await J.narra('O Rafinha vai passear na fazenda!'); J.narra('Toca no trator pra ele andar!'); await toques(J, { get x() { return x; }, y: 0.3, lx: 1.7, ly: 1.7 }, [3, 0.9], () => [x + 0.4, 0.2], (k) => { fx('ronco'); fx('buzina'); const a = x; anima(0.9, (q) => { x = a + 1.05 * q; if (Math.random() < 0.3) J.ped.solta('fumaca', x + 0.9, 1.0, { vy: 1.2, g: 0, vida: 0.8, s: 0.35, cresce: 0.6 }); }); }); await espera(1);
  D.forEach((d) => { d.userData.feliz = true; pulinho(d, 0.35); }); fx('au'); rafa.humor = 'festa'; await J.narra('A Panqueca e a Paçoca já estavam esperando!');
}

async function pintinhos(J) {
  let g, N; const { rafa } = J; await J.pagina(() => { terreiro(J); N = [-0.9, 1.3, 3.5].map((x, i) => { const n = O('ninho', x, -0.7, { s: 1.15, ordem: 50 }), o = O('ovinho', x, -0.37, { s: 1.35, ordem: 48 }); J.chao.add(o, n); return { o, x, y: 0.05 }; }); g = gente(J, 'galinha', 4.7, 0.05, { s: 0.95 }); g.userData.olha = -0.7; rafa.poe(-2.9, -0.55, 0.6); olha(J, 0.3); toca('feliz'); });
  fx('coco'); await J.narra('A galinha botou três ovos!'); J.narra('Toca nos ovinhos! O que será que tem dentro?');
  await todas(J, N, async (k, i) => { fx('crac'); await treme(k.o, 0.18, 0.7); fx('puf'); k.o.removeFromParent(); const b = figura('patinho-amarelo', k.x, -0.2, { s: 0.62, sombra: false, z: -0.1 }), c = O('casquinha', k.x, 0.65, { s: 0.85, modo: 'frente', ordem: 20 }); J.chao.add(b, c); estala(b); fx('piu'); J.estrelas(k.x, 0.3, 8); await espera(0.7); const y = c.position.y; anima(0.8, (q) => { c.position.set(k.x + 0.7 * q, y + 0.7 * Math.sin(Math.PI * q) - 1.3 * q, 0); c.rotation.z = -q * 2.6; }); b.userData.feliz = true; J.enfeite(b, () => { fx('piu'); pulinho(b, 0.3); }); }, 1.6);
  g.userData.feliz = true; fx('vitoria'); rafa.humor = 'festa'; await J.narra('Piu, piu! Três pintinhos amarelinhos!');
}

async function leite(J) {
  let v, b; const { rafa } = J, X = 1.6; await J.pagina(() => { terreiro(J); v = gente(J, 'vaca', X, -0.35, { s: 1.15, vira: true }); b = O('balde', X - 0.15, -0.95, { s: 0.85, modo: 'frente', ordem: 8 }); J.chao.add(b); rafa.poe(-2.0, -0.6, 0.6); olha(J); toca('feliz'); });
  fx('muu'); await J.narra('Bom dia, dona vaca!'); J.narra('De onde vem o leite? Toca na vaquinha!'); await toques(J, { x: X, y: 0.8, lx: 1.9, ly: 1.6 }, 4, () => [X, 0.8], (k) => { fx(k % 2 ? 'agua' : 'muu'); for (let i = 0; i < 7; i++) J.ped.solta('sabao', X - 0.15 + acaso(-0.2, 0.2), 0.2, { vy: -1.4, g: 3, vida: 0.4, s: 0.18 }); pulinho(b, 0.12, 0.3); v.userData.feliz = true; espera(0.6).then(() => { v.userData.feliz = false; }); }); await espera(0.4); v.userData.feliz = true; fx('vitoria'); J.estrelas(X - 0.15, -0.3, 12); rafa.humor = 'festa'; await J.narra('O balde ficou cheinho de leite! Obrigado, vaquinha!');
}

async function lama(J) {
  let p, m; const { rafa } = J, X = 1.5; await J.pagina(() => { terreiro(J); J.chao.add(O('poca-lama', X, -0.8, { s: 1.2, ordem: 40 })); p = gente(J, 'leitoa', 4.3, -0.5, { s: 1.15 }); p.userData.olha = -0.8; rafa.poe(-2.3, -0.55, 0.6); olha(J); toca('corre'); });
  fx('oinc'); await J.narra('A porquinha adora brincar na lama!'); J.narra('Toca na lama pra ela pular!'); await toques(J, { x: X, y: -0.3, lx: 1.7, ly: 0.9 }, 1, () => [X, -0.35], () => fx('pulo')); await anima(0.8, (k, u) => { p.position.x = 4.3 + (X - 4.3) * k; p.position.y = -0.5 - 0.1 * k + Math.sin(Math.PI * u) * 1.6; }); fx('splash'); p.userData.feliz = true; J.cam.treme = 0.4;
  m = [[-0.35, 0.5, 0.8], [0.3, 0.75, 0.9], [0.02, 1.2, 0.6]].map(([x, y, s], i) => { const o = O('lama-corpo', X + x, p.position.y + y, { s, py: 0.5, modo: 'frente', ordem: 8 + i }); J.chao.add(o); estala(o); return o; }); for (let i = 0; i < 10; i++) J.ped.solta('gota', X, -0.3, { vx: acaso(-3, 3), vy: acaso(2, 5), vida: 0.8, s: 0.7 }); rafa.humor = 'ri'; await J.narra('Xiii! Ela ficou toda suja!'); rafa.humor = '';
  J.narra('Vamos dar um banho nela? Esfrega, esfrega!'); await toques(J, { x: X, y: 0.1, lx: 1.7, ly: 1.4 }, 6, () => [X, 0.4], (k) => { fx('bolha'); bolhas(J, X, 0.4, 8); if (k % 2 === 0) murcha(m[k / 2 - 1]); }); fx('estrela'); J.estrelas(X, 0.8, 14); fx('oinc'); rafa.humor = 'festa'; await J.narra('Que porquinha cheirosa!');
}

async function ponei(J) {
  const { rafa, cam } = J, FIM = 26, C = [], F = [6, 11.5, 17, 22.5]; let x = 0, y = 0, vy = 0, v = 0, solto = false, p; await J.pagina(() => {
    comodo(J, 'fazenda'); p = figura('ponei', 0, -0.6, { s: 1.05 }); p.userData.olha = 1.2; J.chao.add(p); for (const f of F) J.chao.add(O('feno', f, -1.0, { s: 0.85, ordem: 60 })); for (let i = 0; i < 9; i++) { const o = O('cenourona', 3.4 + i * 2.6, 1.6 + (F.some((f) => Math.abs(f - 3.4 - i * 2.6) < 1.4) ? 1.5 : 0), { s: 0.8, py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(o); C.push({ o, x: o.position.x, y: o.position.y }); }
    rafa.poe(0, 0.8, 1.0); rafa.semSombra = true; rafa.a.senta = true; olha(J, 2, 10.6, 7.2); toca('corre'); cam.segue = () => x + 2;
    J.vive((t, dt) => { v += ((solto && x < FIM ? 3.1 : 0) - v) * Math.min(1, dt * 2.4); x += v * dt; const perto = F.some((f) => f - x > 0.4 && f - x < 1.35); if (perto && y <= 0 && solto) { vy = 7.2; fx('pulo'); } vy -= 13 * dt; y = Math.max(0, y + vy * dt); if (y <= 0) { if (vy < -4) fx('pousa'); vy = Math.max(0, vy); } const g = y > 0 ? 0 : Math.abs(Math.sin(t * 9)) * 0.09 * Math.min(1, v); p.position.set(x, -0.6 + y + g, -0.4); p.rotation.z = Math.max(-0.2, Math.min(0.2, vy * 0.03)) * (y > 0 ? 1 : 0); rafa.x = x - 0.12; rafa.y = -0.6 + y + g + 1.30;
      C.forEach((k, i) => { if (k.foi) return; k.o.position.y = k.y + Math.sin(t * 2.6 + i) * 0.1; if (k.x < x + 1.0) { k.foi = true; fx('estrela'); J.estrelas(k.x, k.o.position.y, 6); murcha(k.o, 0.2); } }); });
  });
  fx('relincho'); await J.narra('Agora um passeio de pônei!'); solto = true; J.narra('Toca pra ele pular e pegar as cenouras!'); const l = J.livre(() => { if (y < 0.05) { vy = 7.2; fx('pulo'); } }); J.dica(() => [x + 2, 1.0]); await ate(() => x >= FIM - 0.2, 30); l.fora(); J.dica(null); solto = false; fx('relincho'); rafa.humor = 'festa'; await J.narra('Pocotó, pocotó! Que passeio gostoso!');
}

async function piquenique(J) {
  let G, D; const { rafa } = J; await J.pagina(() => { comodo(J, 'fazenda'); J.chao.add(O('celeiro', 0.2, 0.15, { s: 0.92, ordem: 20 }), O('piquenique', 0, -1.25, { s: 0.95, modo: 'frente', ordem: 6 })); G = [gente(J, 'vaca', -3.9, -0.1, { s: 0.92, vira: true }), gente(J, 'ponei', 3.9, -0.1, { s: 0.92 }), gente(J, 'leitoa', 2.2, -0.55, { s: 0.85 }), gente(J, 'galinha', -1.7, -0.3, { s: 0.75 })]; G[1].userData.olha = -0.8; G[2].userData.olha = -0.6; G[3].userData.olha = 0.6; rafa.poe(0.1, -0.5, 0); D = caes(J, -3.0, -1.35, 6.0); D[1].userData.olha = -0.9; olha(J, 0, 11.8); toca('festa'); });
  await J.narra('Hora do piquenique com todos os amigos!'); J.narra('Toca nos bichinhos pra ouvir a voz deles!'); let n = 0; const S = ['muu', 'relincho', 'oinc', 'coco'], A = G.map((g, i) => J.alvo(g, () => { fx(S[i]); pulinho(g, 0.3); g.userData.feliz = true; if (!g.ja) { g.ja = true; n++; } })); J.dica(() => { const g = G.find((k) => !k.ja); return g ? [g.position.x, g.position.y + 0.9] : null; }); await ate(() => n >= 4); A.forEach((a) => a.fora()); J.dica(null); G.forEach((g, i) => J.enfeite(g, () => { fx(S[i]); pulinho(g, 0.3); }));
  await espera(0.5); D.forEach((d) => { d.userData.feliz = true; }); rafa.humor = 'festa'; await fimDeFesta(J, 'A fazenda é cheia de amigos!', 'Fim! Tchau, fazenda!');
}
