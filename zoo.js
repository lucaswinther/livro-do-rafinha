// O Rafinha vai ao zoológico: girafa, macaco escondido, leão dorminhoco, banho de elefanta e pinguins no escorregador.
import { anima, espera, treme, pulinho, estala, murcha } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas, flutua } from './fralda.js';
import { O, comodo, olha, gente, leva, gotas, fimDeFesta } from './comodo.js';

export async function zoo(J) { await portao(J); await girafa(J); await macaco(J); await leao(J); await elefanta(J); await pinguins(J); await tchau(J); }

async function portao(J) {
  let p; const { rafa } = J; await J.pagina(() => { comodo(J, 'zoo'); p = O('portao-zoo', 1.3, -0.45, { s: 1.05, ordem: 30 }); J.chao.add(p); rafa.poe(-3.4, -0.55, 0.7); rafa.humor = 'festa'; olha(J); toca('feliz'); });
  await J.narra('O Rafinha chegou no zoológico!'); rafa.humor = ''; J.narra('Quais bichos moram aqui? Toca no portão!'); await toques(J, { x: 1.3, y: 1.5, lx: 2.4, ly: 2.2 }, 1, () => [1.3, 1.6], () => { fx('estrela'); treme(p, 0.02, 0.6); J.estrelas(1.3, 3.2, 12); }); await rafa.vai(1.3, 3.2); rafa.humor = 'festa'; await espera(0.5);
}

async function girafa(J) {
  let g, F; const { rafa } = J, X = 2.2, BX = X + 0.72 * 0.95, BY = 3.30; await J.pagina(() => { comodo(J, 'zoo'); g = O('girafa-viva', X, -0.55, { s: 0.95, ordem: 34 }); J.chao.add(g); rafa.poe(-3.9, -0.55, 0.6); olha(J); toca('feliz'); J.vive((t) => { if (!g.userData.treme) g.rotation.z = Math.sin(t * 1.2) * 0.012; }); J.enfeite(g, () => { fx('risada'); treme(g, 0.03); }); });
  await J.narra('Uau! Que pescoço comprido tem a girafa!'); F = [[-2.0, 2.6], [-0.7, 1.7], [0.5, 2.8]].map(([x, y], i) => flutua(J, 'm-ramo', x, y, 0.85, 20 + i)); J.narra('Ela está com fome! Dá as folhinhas pra ela!');
  await todas(J, F, async (k) => { fx('pega'); await leva(k.o, BX - 0.1, BY, 0.7, 0.6, 0.55); fx('nhac'); treme(g, 0.02, 0.5); for (let i = 0; i < 5; i++) J.ped.solta('folha', BX, BY, { vx: acaso(-1.5, 1.5), vy: acaso(0, 2), vida: 0.9, s: 0.5 }); await murcha(k.o, 0.25); }, 1.1); coracoes(J, BX, BY + 0.6, 10); fx('vitoria'); rafa.humor = 'festa'; await J.narra('Nhac, nhac! A girafa adorou!');
}

async function macaco(J) {
  let m, em = 1; const { rafa } = J, L = [-1.1, 1.2, 3.5], Y0 = -0.9, Y1 = 0.35; await J.pagina(() => { comodo(J, 'zoo'); m = O('macaco', L[1], Y0, { s: 1.0, ordem: 40 }); J.chao.add(m); L.forEach((x, i) => J.chao.add(O('arbusto', x, -0.75, { s: 1.35, ordem: 50 + i }))); rafa.poe(-3.6, -0.6, 0.6); olha(J, 0.3); toca('corre'); });
  const sobe = (y, d) => { const a = m.position.y; return anima(d, (k) => { m.position.y = a + (y - a) * k; }); };
  await J.narra('Cadê o macaco? Ele se escondeu!'); J.narra('Toca nele quando ele aparecer!'); J.emenda = true; for (const [i, onde] of [1, 2, 0].entries()) { em = onde; m.position.x = L[em]; fx('ops'); await sobe(Y1, 0.45); await toques(J, { x: L[em], y: 1.1, lx: 1.3, ly: 1.7 }, [1, 0.8], () => [L[em], 1.5], () => fx('macaco')); J.estrelas(L[em], 2, 7); rafa.cue('festa'); await pulinho(m, 0.6); if (i < 2) { await sobe(Y0, 0.3); await espera(0.35); } }
  J.emenda = false; const b = O('banana', -2.6, 0.9, { s: 0.9, py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(b); estala(b); await leva(b, L[em], 1.9, 0.8, 1.0, 0.8); fx('nhac'); await murcha(b); coracoes(J, L[em], 2.4, 8); J.vive((t) => { m.rotation.z = Math.sin(t * 7) * 0.09; }); fx('macaco'); rafa.humor = 'ri'; await J.narra('Achou! Ele ganhou uma banana!');
}

async function leao(J) {
  let l; const { rafa } = J, X = 1.7; await J.pagina(() => { comodo(J, 'zoo'); l = gente(J, 'leao', X, -0.4, { s: 1.15, humor: 'dorme' }); rafa.poe(-2.9, -0.55, 0.6); olha(J); toca('ninar'); }); l.userData.olha = -0.4;
  fx('ronco'); await J.narra('Shhh! O leão está dormindo.'); J.narra('Toca bem de levinho pra ele acordar!'); await toques(J, { x: X, y: 1, lx: 1.8, ly: 1.7 }, 3, () => [X - 0.2, 1.2], (k) => { fx(k < 3 ? 'plim' : 'inspira'); treme(l, 0.02, 0.4); coracoes(J, X, 2.2, 2); }); l.userData.humor = ''; await espera(0.6); l.userData.feliz = true; fx('rugido'); J.cam.treme = 0.6; rafa.cue('susto'); toca('feliz'); await J.narra('Uáááá! Que bocejo grande!');
  J.narra('Vamos rugir igual ao leão? Toca no Rafinha!'); await toques(J, { x: -2.9, y: 0.6, lx: 1.2, ly: 1.7 }, [2, 0.9], () => [-2.9, 0.8], () => { fx('rugido'); rafa.cue('festa'); J.estrelas(-2.9, 1.9, 7); }); rafa.humor = 'ri'; await J.narra('Grrr! O Rafinha é um leãozinho!');
}

async function elefanta(J) {
  let e; const { rafa } = J, X = 1.9, TX = 0.7, TY = 2.0; await J.pagina(() => { comodo(J, 'zoo'); e = gente(J, 'elefante', X, -0.45, { s: 1.0 }); e.userData.olha = -0.75; rafa.poe(-2.6, -0.6, 0.6); olha(J); toca('feliz'); });
  fx('tromba'); await J.narra('A elefanta tem uma tromba bem grande!'); J.narra('Toca nela pra jogar água!'); await toques(J, { x: X, y: 1.1, lx: 2.0, ly: 1.9 }, 4, () => [TX + 0.3, 1.5], (k) => { fx('splash'); e.userData.feliz = true; for (let i = 0; i < 16; i++) J.ped.solta('gota', TX, TY, { vx: acaso(-6.2, -3.2), vy: acaso(2.2, 5), g: 9, vida: 1.1, s: acaso(0.7, 1.2) }); espera(0.55).then(() => { gotas(J, -2.6, 1.8, 8); rafa.cue(k % 2 ? 'susto' : 'festa'); }); }); await espera(0.7); rafa.humor = 'ri'; fx('risada'); await J.narra('Ha, ha, ha! O Rafinha ficou molhadinho!');
}

async function pinguins(J) {
  let P; const { rafa } = J, C = [[-1.35, 2.2], [-0.5, 1.7], [0.35, 0.85], [1.5, 0.35], [2.5, 0.25], [3.5, -0.3]]; await J.pagina(() => { comodo(J, 'zoo'); J.chao.add(O('laguinho', 3.6, -0.7, { s: 0.92, ordem: 38 }), O('escorrega-gelo', 0.2, -0.55, { s: 1.05, ordem: 40 })); P = [0, 1, 2].map((i) => { const x = -3.05 + i * 0.86, o = O('pinguim', x, -0.7, { s: 0.80, ordem: 60 + i }); J.chao.add(o); J.vive((t) => { if (!o.foi) o.rotation.z = Math.sin(t * 4 + i) * 0.05; }); return { o, x, y: -0.05 }; }); rafa.poe(-4.5, -0.5, 0.6); olha(J, 0.1, 11.4); toca('corre'); });
  await J.narra('Os pinguins adoram escorregar!'); J.narra('Toca em cada pinguim!'); let n = 0; const S = [2.75, 3.6, 4.45];
  await todas(J, P, async (k) => { const i = n++, o = k.o; o.foi = true; fx('pulo'); await leva(o, C[0][0], C[0][1], 0.55, 0.9); fx('cai'); o.renderOrder = -1000 + 70 + i; await anima(1.0, (q) => { const u = q * (C.length - 1), a = Math.min(C.length - 2, Math.floor(u)), f = u - a, [x0, y0] = C[a], [x1, y1] = C[a + 1]; o.position.set(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, 0); o.rotation.z = -1.1 * Math.min(1, q * 4); }, 'cai'); fx('splash'); gotas(J, 3.5, 0.2, 12); o.rotation.z = 0; o.scale.setScalar(0.62); o.position.set(S[i], -0.7, 0); J.vive((t) => { o.position.y = -0.67 + Math.sin(t * 3 + i) * 0.05; }); }, 1.15);
  fx('vitoria'); rafa.humor = 'festa'; await J.narra('Tchibum! Todo mundo na água!');
}

async function tchau(J) {
  const { rafa } = J; let G; await J.pagina(() => { comodo(J, 'zoo'); const g = O('girafa-viva', -4.3, -0.3, { s: 0.88, ordem: 30 }), m = O('macaco', -1.75, -0.65, { s: 0.88, ordem: 36 }), p = O('pinguim', 1.55, -0.85, { s: 0.85, ordem: 40 }); J.chao.add(g, m, p); J.vive((t) => { m.rotation.z = Math.sin(t * 5) * 0.06; p.rotation.z = Math.sin(t * 4 + 1) * 0.06; g.rotation.z = Math.sin(t * 1.4) * 0.012; }); for (const [o, s] of [[g, 'risada'], [m, 'macaco'], [p, 'piu']]) J.enfeite(o, () => { fx(s); pulinho(o, 0.3); }); G = [gente(J, 'elefante', 4.5, -0.2, { s: 0.85 }), gente(J, 'leao', 2.9, -0.8, { s: 0.72 })]; G[0].userData.olha = -0.4; G[1].userData.olha = -0.3; rafa.poe(-0.1, -0.65, 0); olha(J, 0.1, 11.8); toca('festa'); });
  rafa.humor = 'tchau'; for (const g of G) g.userData.feliz = true; await J.narra('Hora de ir embora! Dá tchau pros bichinhos!'); rafa.humor = 'festa'; await fimDeFesta(J, 'Cada bicho é especial do seu jeitinho!', 'Fim! Tchau, bichinhos!');
}
