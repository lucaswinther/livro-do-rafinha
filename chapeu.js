// Chapeuzinho Vermelho. Hoje quem usa o capuz é o Rafinha, a vovó só estava escondida e o lobo precisava escovar os dentes.
import * as THREE from 'three/webgpu';
import { peca, cor, anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { figura, touca, dente } from './figura.js';
import { fx, toca } from './som.js';
import { U } from './tinta.js';
import { campo, sala, casa, acaso } from './historia.js';
import { toques, coracoes } from './joao.js';

export async function chapeuzinho(J) { J.rafa.a.capuz(true); await cesta(J); await moitas(J); await rio(J); await vovozinha(J); await dentes(J); await piquenique(J); }
const claro = () => U.tom.value.set('#ffffff');

async function cesta(J) {
  let c; await J.pagina(() => { J.limpa(); claro(); J.chao = campo(J, -13, 13, false); casa(J, J.chao, 1, 4.6, { s: 0.85 }); c = peca('cesta', 1.0, -0.35, { s: 1.25, ordem: 80 }); J.chao.add(c); J.rafa.poe(-1.5, -0.1, 0.5); J.cam.quadro(0.3, 9.6, 6.1, 0); toca('feliz'); });
  const { rafa } = J; rafa.cue('pega'); await J.narra('Hoje o Rafinha é o Chapeuzinho Vermelho!'); await J.narra('Ele vai levar um lanche para a vovó.'); J.narra('Põe tudo na cestinha!'); let n = 0;
  const l = [['maca', -2.8, 2.9, 1.9], ['bolo', -0.4, 3.7, 1], ['flor', 2.0, 3.6, 0.95], ['bolo', 3.5, 2.7, 1]].map(([q, x, y, s], i) => { const o = peca(q, x, y, { s, py: 0.5, modo: 'frente', ordem: 20 }), f = { o }; J.chao.add(o); estala(o); J.vive((t) => { if (!f.foi) { o.position.y = y + Math.sin(t * 2.2 + i * 2) * 0.13; o.rotation.z = Math.sin(t * 1.8 + i) * 0.14; } });
    f.a = J.alvo(o, () => { f.foi = true; f.a.fora(); fx('pega'); J.estrelas(o.position.x, o.position.y, 5); const a = o.position.x, b = o.position.y; anima(0.6, (k, u) => { o.position.set(a + (1 - a) * k, b + (0.9 - b) * k + Math.sin(Math.PI * u) * 1.1, 0); }).then(() => { o.removeFromParent(); n++; fx('puf'); treme(c, 0.12); rafa.cue('pega'); }); }, 1.5); return f; });
  J.dica(() => { const f = l.find((k) => !k.foi); return f ? [f.o.position.x, f.o.position.y] : null; }); await ate(() => n === l.length); J.dica(null); fx('vitoria'); await espera(0.4); await rafa.vai(0.3, 2.6); c.removeFromParent(); rafa.leva('cesta', 0.85); fx('estrela'); await J.narra('Vamos pela floresta!');
}

/** Esconde-esconde: o lobo muda de moita três vezes e só as orelhas aparecem. */
async function moitas(J) {
  const { rafa, lobo, cam } = J, X = [-1.2, 1.6, 4.4]; let M, onde = 1, vez = 0, achou = false; await J.pagina(() => { J.limpa(); claro(); J.chao = campo(J, -14, 18); M = X.map((x, i) => { const m = peca('moita', x, -0.5, { s: 1.12, modo: 'frente', ordem: 3 + i, vira: i === 1 }); J.chao.add(m); return m; }); rafa.poe(-6.4, 0, 1); rafa.leva('cesta', 0.85); lobo.poe(X[1], -0.5, -0.4); lobo.semSombra = true; cam.quadro(0.5, 11, 6.3, 0); toca('lobo'); });
  await rafa.vai(-3.4, 2.8); rafa.olha = 0.8; await J.narra('Tem alguém escondido!'); J.narra('Cadê o lobo? Procura nas moitas!');
  J.vive((t) => { if (!achou && Math.random() < 0.012) treme(M[onde], 0.05, 0.5); }); const alt = M[0].userData.alt;
  const A = M.map((m, i) => J.alvo({ x: X[i], y: 0.5, lx: 1.45, ly: 1.7 }, async () => {
    if (achou) return; fx('folha'); treme(m, 0.09); if (i !== onde) { J.ped.solta(i ? 'passarinho' : 'borboleta', X[i], alt, { vy: 2, vx: 1.4, g: -0.4, vida: 2.4 }); fx('piu'); J.narra('Aqui não! É só um passarinho!'); return; }
    achou = true; fx('boing'); J.estrelas(X[i], 2.4, 10); lobo.cue('susto'); await lobo.pula(X[i], -0.5, { h: 1.6, d: 0.7 }); await J.narra(['Achou!', 'Achou de novo!', 'Achou o lobo!'][vez]); if (++vez < 3) { const novo = [1, 2, 0][vez]; lobo.pula(X[novo], -0.5, { h: 2.2, d: 0.9 }); await espera(1.1); fx('folha'); treme(M[novo], 0.08); onde = novo; achou = false; }
  }));
  J.dica(() => (achou ? null : [X[onde] + 0.2, 0.6]), false, Infinity); await ate(() => vez === 3); A.forEach((a) => a.fora()); J.dica(null); fx('risadao'); lobo.vai(11, 4.6); await J.narra('O lobo correu para a casa da vovó!'); lobo.some(); rafa.humor = 'carrega'; await rafa.vai(1, 3);
}

/** O rio: cada toque é uma remada; a família de patos pede passagem no meio. */
async function rio(J) {
  const { rafa, cam } = J, FIM = 17; let B, P; const agua = (y, f, ord, s = 1) => { const g = new THREE.Group(); for (let i = -4; i < 9; i++) g.add(peca('onda', i * 5.96 * s, y, { s, modo: 'frente', ordem: ord })); J.chao.add(g); J.vive((t) => { g.position.x = Math.sin(t * f) * 0.5; g.position.y = Math.sin(t * 1.4 + ord) * 0.05; }); };
  await J.pagina(() => {
    J.limpa(); claro(); J.chao = campo(J, -14, 34); J.chao.add(cor('#6cc8ee', { x0: -60, x1: 80, y0: -30, y1: -2.4, modo: 'frente', ordem: 40 })); agua(-0.75, 0.5, 20); agua(-1.65, 0.7, 48); agua(-2.7, 0.6, 50); agua(-3.7, 0.8, 52); agua(-4.7, 0.55, 54); agua(-5.7, 0.7, 56); agua(-6.7, 0.6, 58);
    B = peca('barco', 0, -0.75, { s: 1.05, modo: 'frente', ordem: 45 }); J.chao.add(B); P = [0, 1, 2].map((i) => { const o = figura('pato', 9.1 + i * 1.6, -0.35, { s: [1.25, 1.05, 0.95][i], sombra: false }); J.chao.add(o); return { o, x: 9.1 + i * 1.6 }; }); rafa.poe(-0.1, -0.05, 0.9); rafa.leva('cesta', 0.7); rafa.semSombra = true; cam.quadro(1.6, 9.4, 6.2, 0); toca('feliz');
  });
  let v = 0, x = 0, livre = false; J.vive((t, dt) => { const pare = !livre && x > 6.2; v += ((pare ? 0 : 0.35) - v) * Math.min(1, dt * (pare ? 6 : 1.1)); x = Math.min(FIM, x + v * dt); B.position.set(x, -0.75 + Math.sin(t * 2) * 0.07, 0); B.rotation.z = Math.sin(t * 1.7) * 0.035; rafa.x = x - 0.1; rafa.y = -0.05 + Math.sin(t * 2) * 0.07; for (const [i, p] of P.entries()) if (!p.foi) { p.o.position.y = -0.35 + Math.sin(t * 2.6 + i) * 0.07; } });
  cam.segue = () => Math.min(x + 1.9, FIM + 0.4); J.narra('Um rio! Toca na água pra remar!');
  const rema = J.livre(() => { if (!livre && x > 6.2) return; v = Math.min(3.4, v + 1.5); fx('splash'); rafa.cue('pega'); for (let i = 0; i < 9; i++) J.ped.solta('gota', x - 1.6 + acaso(-0.3, 0.3), 0, { vx: acaso(-3, -0.5), vy: acaso(1.5, 4), vida: 0.8, ordem: 60 }); });
  J.dica(() => [x + 2.4, 0.3], false, 0.7); await ate(() => x > 6.2); J.narra('Quá, quá! Toca nos patinhos pra eles passarem!'); let n = 0;
  for (const p of P) p.a = J.alvo(p.o, () => { p.foi = true; p.a.fora(); fx('coco'); J.estrelas(p.x, 0.6, 5); const a = p.o.position.x; p.o.userData.olha = 1.2; p.o.userData.feliz = true; anima(1.5, (k, u) => { p.o.position.set(a + 9 * k, -0.35 + Math.abs(Math.sin(u * 9)) * 0.4, 0); }).then(() => { p.o.visible = false; }); espera(0.6).then(() => n++); }, 1.35);
  J.dica(() => { const p = P.find((q) => !q.foi); return p ? [p.o.position.x, 0] : null; }); await ate(() => n === 3); livre = true; J.narra('Obrigado, patinhos! Rema, rema!'); J.dica(() => [x + 2.4, 0.3], false, 0.7); await ate(() => x > FIM - 0.3); rema.fora(); J.dica(null); fx('estrela'); await J.narra('Chegou do outro lado!');
}

async function vovozinha(J) {
  const { rafa, lobo, cam } = J, X = 2.7, Y = 0.25, CAB = 1.75, AX = 8.3; let h, coberta, arm, aberto, v; await J.pagina(() => {
    J.limpa(); J.ceu(false); claro(); const f = (J.chao = sala(J)); for (const [n, x, y, s] of [['janelona', -2.9, 2.2, 1], ['quadro1', 5.9, 3.4, 0.9], ['quadro2', 11.4, 3.2, 1]]) f.add(peca(n, x, y, { s, ordem: 6 })); f.add(peca('cama-tras', X, 0, { ordem: 20 }), coberta = peca('cama', X, -0.25, { modo: 'frente', ordem: 1 })); lobo.poe(X, Y, 0); lobo.semSombra = true; lobo.fantasia = touca(lobo.a.ossos); lobo.a.head.add(lobo.fantasia); lobo.a.head.scale.setScalar(CAB); h = lobo.base; arm = peca('armario', AX, -0.1, { ordem: 30 }); aberto = peca('armario-aberto', AX, -0.1, { ordem: 30 }); aberto.visible = false; v = figura('vovo', AX, 0.15); v.visible = false; f.add(arm, aberto, v); rafa.poe(-5.2, -0.45, 1); rafa.leva('cesta', 0.8); cam.quadro(1.2, 10, 6.5, 0); toca('lobo');
  });
  rafa.vai(-0.7, 2.8).then(() => { rafa.olha = 0.8; }); await J.narra('Oi, vovó! Que vovó diferente…'); cam.quadro(X - 0.9, 8.4, 5.9, 1);
  const onde = [[0.40, 1.86, 'Que olhos grandes! Toca nos olhos!', 'plim'], [0.72, 2.75, 'Que orelhas grandes! Toca nas orelhas!', 'boing'], [0, 1.62, 'Que nariz grande! Toca no nariz!', 'quente'], [0, 1.28, 'Que boca grande! Toca na boca!', 'risadao']];
  for (const [dx, dy, fala, som] of onde) { let foi = false; const y = Y + dy, a = (dx ? [-1, 1] : [0]).map((l) => J.alvo({ x: X + l * dx, y, lx: dx ? 0.62 : 0.8, ly: 0.5 }, (px, py) => { if (foi) return; foi = true; fx(som); treme(h, 0.05, 0.7); lobo.cue('susto'); J.estrelas(px, py, 8); })); J.narra(fala); J.dica(() => [X + dx, y]); await ate(() => foi); a.forEach((k) => k.fora()); J.dica(null); await espera(0.75); }
  fx('cai'); const fan = lobo.fantasia, de = fan.position.y; await anima(0.5, (k) => { fan.position.y = de + k * 1.6; fan.rotation.z = k * 1.2; fan.scale.setScalar(1 - k * 0.7 || 0.01); lobo.a.head.scale.setScalar(CAB + (1 - CAB) * k); }); fan.visible = false; fx('puf'); for (let i = 0; i < 8; i++) J.ped.solta('fumaca', X + acaso(-1, 1), 2.4 + acaso(-0.6, 0.6), { vx: acaso(-1, 1), vy: acaso(0, 1.4), g: 0, vida: 0.9, s: 0.8, cresce: 0.8 }); lobo.cue('susto'); rafa.cue('susto'); cam.treme = 1; await J.narra('Não é a vovó! É o lobo!'); coberta.removeFromParent(); J.chao.add(peca('cama', X, -0.25, { ordem: 24 })); await lobo.pula(X + 2.6, -0.4, { h: 1.9, d: 0.9 }); lobo.semSombra = false; lobo.olha = -0.6;
  toca('feliz'); lobo.humor = 'cansado'; cam.quadro(6.2, 10.4, 6.6, 1.4); rafa.vai(3.6, 3).then(() => { rafa.olha = 0.9; }); await J.narra('E cadê a vovó?'); J.narra('Toca no armário!');
  await toques(J, arm, 3, () => [AX, 1.8], (k) => { fx('martelo'); treme(arm, 0.035, 0.4); cam.treme = 0.4; if (k === 3) { arm.visible = false; aberto.visible = v.visible = true; estala(v, 0.6); fx('vitoria'); J.estrelas(AX, 2.4, 14); } }); lobo.humor = ''; coracoes(J, AX, 3.2, 8); await J.narra('Achou a vovó! Ela estava brincando de esconder!');
  lobo.humor = 'tonto'; fx('chora'); await J.narra('Ai, ai, ai! O lobo está com dor de dente!'); lobo.humor = '';
}

async function dentes(J) {
  const { cam } = J; let D, esc, boca; const Y0 = -0.3; await J.pagina(() => {
    J.limpa(); J.ceu(false); claro(); J.chao = sala(J); boca = figura('bocao', 0, Y0, { z: -2.4, sombra: false }); boca.userData.quieto = true; J.chao.add(boca);
    D = [[-1.5, 2.72, 1], [-0.5, 2.92, 1], [0.5, 2.92, 1], [1.5, 2.72, 1], [-1.05, 1.02, -1], [0, 0.92, -1], [1.05, 1.02, -1]].map(([x, y, l]) => { const g = new THREE.Group(), limpo = dente(l), sujo = peca('sujo', 0, 0, { s: 0.8, py: 0.5, modo: 'meio', z: 0.25 }); g.add(limpo, sujo); g.position.set(x, y + Y0, 0); J.chao.add(g); return { g, limpo, sujo, x, y: y + Y0, n: 0 }; });
    esc = peca('escova', 2.6, -0.4, { s: 1.05, px: 0.2, py: 0.7, modo: 'frente', ordem: 30 }); J.chao.add(esc); cam.quadro(0, 8, 7.1, 0); toca('festa');
  });
  await J.narra('Comeu muito doce e não escovou!'); J.narra('Escova os dentes do lobo!'); J.esfrega = true; let limpos = 0, ex = 2.6, ey = -0.4, bate = 0;
  J.vive((t, dt) => { bate = Math.max(0, bate - dt); esc.position.x += (ex + Math.sin(t * 34) * 0.22 * Math.min(1, bate * 4) - esc.position.x) * Math.min(1, dt * 16); esc.position.y += (ey - esc.position.y) * Math.min(1, dt * 16); });
  for (const d of D) d.a = J.alvo({ x: d.x, y: d.y, lx: 0.5, ly: 0.6 }, () => { d.n++; bate = 0.5; ex = d.x; ey = d.y; fx('bolha'); treme(d.g, 0.08, 0.3); for (let i = 0; i < 5; i++) J.ped.solta('fumaca', d.x + acaso(-0.4, 0.4), d.y + acaso(-0.4, 0.4), { vx: acaso(-0.8, 0.8), vy: acaso(0, 1), g: 0, vida: 0.7, s: 0.32, cresce: 0.3, ordem: 24 }); d.sujo.userData.some = Math.max(0, 1 - d.n / 3); if (d.n >= 3) { d.a.fora(); d.sujo.visible = false; limpos++; fx('estrela'); J.estrelas(d.x, d.y, 6); } });
  J.dica(() => { const d = D.find((k) => k.n < 3); return d ? [d.x, d.y] : null; }, false, 0.35); await ate(() => limpos === D.length); J.dica(null); J.esfrega = false; ex = 2.9; ey = -0.5; fx('vitoria'); J.confete(0, 26); D.forEach((d, i) => espera(i * 0.12).then(() => { J.estrelas(d.x, d.y, 4); pulinho(d.g, 0.12); })); await J.narra('Que sorriso limpinho! Não dói mais!');
}

async function piquenique(J) {
  const { rafa, lobo, porcos: P, cam } = J; await J.pagina(() => {
    J.limpa(); claro(); J.chao = campo(J, -14, 14); const v = figura('vovo', -2.7, -0.1, { humor: 'feliz' }); J.chao.add(v); rafa.poe(-0.6, -0.35, 0.2); lobo.poe(3.1, -0.2, -0.4); P.forEach((p, i) => p.poe([-5.6, 5.2, 6.5][i], -0.2, i ? -0.5 : 0.5)); [rafa, lobo, ...P].forEach((p) => { p.humor = 'festa'; });
    const coisas = [['cesta', -4.2, 0.95], ['bolo', 0.9, 0.95], ['maca', 1.75, 1.5]].map(([n, x, s]) => { const o = peca(n, x, -0.6, { s, ordem: 85 }); J.chao.add(o); return o; }); coisas.forEach((o) => J.alvo(o, () => { fx('pega'); pulinho(o, 0.4); coracoes(J, o.position.x, 1); }, 1.2)); J.alvo(v, () => { fx('risada'); pulinho(v, 0.3); coracoes(J, -2.7, 3); }); J.livre((x, y) => { J.confete(x, 10, y); fx('estrela'); }); cam.quadro(0, 11.4, 6.6, 0); toca('festa');
  });
  fx('vitoria'); J.confete(0, 30); await J.narra('O lobo pediu desculpa, e todos fizeram um piquenique!'); for (let i = 0; i < 4; i++) { J.confete(cam.x + acaso(-4, 4), 12); await espera(0.5); } await J.narra('Fim! Viva o Chapeuzinho!');
}
