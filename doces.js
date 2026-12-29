// João e Maria. A bruxa não é má: ficou triste porque comeram a casa dela, e tudo acaba em bolo.
import * as THREE from 'three/webgpu';
import { peca, anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { U } from './tinta.js';
import { campo, sala, clima, acaso } from './historia.js';
import { toques, coracoes } from './joao.js';

export async function joaoMaria(J) { await migalhas(J); await noite(J); await casaDoce(J); await cozinha(J); await velinhas(J); }
const claro = () => U.tom.value.set('#ffffff');
/** A Maria é de papel: anda dando pulinhos e balança quando está parada. */
function maria(J, x, y = -0.1) { const o = figura('maria', x, y, { s: 0.86, z: 0 }), m = { o, vai: x, alegre: false }; J.chao.add(o); J.vive((t, dt) => { const f = m.vai - o.position.x, anda = Math.abs(f) > 0.05; if (anda) o.position.x += Math.sign(f) * Math.min(Math.abs(f), dt * 2.8); if (!o.userData.pula) o.position.y = y + (anda || m.alegre ? Math.abs(Math.sin(t * 8)) * 0.10 : 0); o.userData.feliz = m.alegre; }); J.enfeite(o, () => { fx('risada'); pulinho(o, 0.3); }); return m; }

async function migalhas(J) {
  let M; const { rafa, cam } = J, PASSO = 2.3, N = 5; await J.pagina(() => { J.limpa(); claro(); J.chao = campo(J, -14, 24); rafa.poe(-3.2, -0.1, 0.5); M = maria(J, -4.7); cam.quadro(-1.2, 9.4, 6, 0); toca('feliz'); });
  await J.narra('Hoje o Rafinha é o João! E essa é a Maria.'); await J.narra('Eles foram passear na floresta.'); cam.segue = () => rafa.x + 1.6; J.narra('Toca pra jogar as migalhas de pão!'); let n = 0, indo = false; const pao = [];
  const l = J.livre(async () => { if (indo || n >= N) return; indo = true; const k = ++n; rafa.cue('pega'); fx('plim'); const g = new THREE.Group(); g.position.set(rafa.x + 0.2, -0.45, 0); for (const [a, b] of [[-0.25, 0], [0.1, 0.12], [0.3, -0.08]]) g.add(peca('migalha', a, b, { s: 1.1, py: 0.5, ordem: 78 })); J.chao.add(g); pao.push(g); J.estrelas(g.position.x, 0.2, 4); M.vai = rafa.x + PASSO - 1.5; await rafa.vai(rafa.x + PASSO, 3.4); if (k === N) rafa.olha = -0.8; indo = false; });
  J.dica(() => (indo ? null : [rafa.x + 1.3, 0.4]), false, 0.2); await ate(() => n === N && !indo); l.fora(); J.dica(null); cam.segue = () => rafa.x - 2; await espera(0.6); J.narra('Ih! Os passarinhos comeram tudo!');
  await Promise.all(pao.slice().reverse().map(async (g, i) => { await espera(i * 0.35); const b = figura('passarinho', g.position.x + 5, 5, { s: 1.25, py: 0.5, z: 0.3, vira: true }), x = b.position.x; J.chao.add(b); fx('piu'); await anima(0.8, (k) => { b.position.set(x - 5 * k, 5 - 5.1 * k, 0); }); g.removeFromParent(); fx('puf'); await anima(0.9, (k) => { b.position.set(x - 5 - 6 * k, -0.1 + 6 * k, 0); }); b.removeFromParent(); }));
  rafa.cue('susto'); await espera(0.4);
}

/** Cada vaga-lume aceso clareia um pouco a floresta. */
async function noite(J) {
  let M, F; const { rafa, cam } = J, ESCURO = new THREE.Color('#4a5396'), CLARO = new THREE.Color('#c9cdf2'), N = 6; await J.pagina(() => {
    J.limpa(); U.tom.value.copy(ESCURO); J.chao = campo(J, -14, 16); J.sol.visible = false; const lua = peca('lua', -3.6, 4.6, { s: 0.8, py: 0.5, ordem: 27 }); J.chao.add(lua); rafa.poe(-0.7, -0.1, 0); M = maria(J, 0.9); cam.quadro(0, 9.4, 6.2, 0); toca('lobo');
    F = [[-3.4, 2.2], [-1.9, 3.7], [0.1, 3.2], [2.2, 3.9], [3.5, 2.3], [2.5, 0.8]].map(([x, y], i) => { const g = new THREE.Group(), luz = peca('clarao', 0, 0, { s: 0.1, py: 0.5, modo: 'frente', ordem: 8 }), o = peca('vagalume', 0, 0, { s: 0.95, py: 0.5, modo: 'frente', ordem: 9 }); g.add(luz, o); J.chao.add(g); const f = { g, luz, o, x, y }; J.vive((t) => { f.g.position.set(x + Math.sin(t * 0.9 + i * 2) * 0.28, y + Math.sin(t * 1.6 + i) * 0.2, 0); if (f.foi) luz.userData.some = 0.8 + Math.sin(t * 4 + i) * 0.2; }); return f; });
  });
  rafa.cue('susto'); await J.narra('Ficou escuro!'); J.narra('Acende os vagalumes!'); let n = 0;
  for (const f of F) f.a = J.alvo({ get x() { return f.g.position.x; }, get y() { return f.g.position.y; }, lx: 0.7, ly: 0.7 }, () => { f.foi = true; f.a.fora(); f.o.userData.luz = 0.5; fx('estrela'); J.estrelas(f.g.position.x, f.g.position.y, 5); anima(0.6, (k) => f.luz.scale.setScalar(0.1 + 1.0 * k), 'sai'); const de = U.tom.value.clone(), para = ESCURO.clone().lerp(CLARO, ++n / N); anima(0.5, (k) => U.tom.value.copy(de).lerp(para, k)); });
  J.dica(() => { const f = F.find((k) => !k.foi); return f ? [f.g.position.x, f.g.position.y] : null; }); await ate(() => n === N); J.dica(null); toca('feliz'); fx('vitoria'); rafa.humor = 'festa'; M.alegre = true; await J.narra('Que lindo! Os vagalumes mostram o caminho!'); rafa.humor = ''; F.forEach((f, i) => { const p = f.g; J.vive((t, dt) => { p.position.x += (f.dx = (f.dx ?? 0) + dt * 2.4); p.position.y += 0.4 + i * 0.05; }); }); M.vai = 9; await rafa.vai(6.6, 3.2);
}

const DOCES = [['vermelho', -1.5, 4.3], ['amarelo', -0.52, 5.0], ['azul', 0.55, 4.95], ['verde', 1.5, 4.3], ['azul', -1.98, 2.35], ['verde', -1.98, 1.35], ['vermelho', 1.98, 2.35], ['amarelo', 1.98, 1.35]], CORES = ['vermelho', 'amarelo', 'azul', 'verde'];
async function casaDoce(J) {
  let M, casa, D; const { rafa, cam } = J, X = 1.7, Y = 0.3, S = 0.86; await J.pagina(() => {
    J.limpa(); claro(); J.chao = campo(J, -14, 14, false); casa = new THREE.Group(); casa.position.set(X, Y, 0); casa.scale.setScalar(S); casa.add(peca('casa-doce', 0, 0, { ordem: 60 })); J.chao.add(casa); D = DOCES.map(([c, x, y], i) => { const o = peca('doce-' + c, x, y, { s: 0.82, py: 0.5, ordem: 62 + i }); casa.add(o); return { o, c, x: X + x * S, y: Y + y * S }; }); rafa.poe(-6.4, -0.3, 1); M = maria(J, -7.6, -0.3); cam.quadro(0.5, 10.6, 7.4, 0); toca('feliz');
  });
  M.vai = -4.0; rafa.vai(-2.7, 3.2).then(() => { rafa.olha = 0.8; }); await J.narra('Uau! Uma casa de doces!'); J.narra('Come os docinhos! Nhac, nhac!'); let n = 0;
  for (const d of D) d.a = J.alvo({ x: d.x, y: d.y, lx: 0.55, ly: 0.5 }, () => { d.foi = true; d.a.fora(); fx('nhac'); rafa.cue('pega'); treme(casa, 0.01, 0.3); for (let i = 0; i < 6; i++) J.ped.solta('migalha', d.x, d.y, { vx: acaso(-3, 3), vy: acaso(1, 4), gira: acaso(-6, 6), vida: 0.9 }); d.o.userData.some = 0; pulinho(M.o, 0.25); n++; });
  J.dica(() => { const d = D.find((k) => !k.foi); return d ? [d.x, d.y] : null; }); await ate(() => n === D.length); J.dica(null); await espera(0.5);
  toca('lobo'); fx('range'); cam.treme = 0.8; const b = figura('bruxa-triste', X, 0.1, { s: 0.8 }), bf = figura('bruxa', X, 0.1, { s: 0.8, humor: 'feliz' }); bf.visible = false; J.chao.add(b, bf); estala(b, 0.6); for (let i = 0; i < 6; i++) J.ped.solta('fumaca', X + acaso(-1, 1), acaso(0.6, 2), { vy: 1, g: 0, vida: 0.8, s: 0.8, cresce: 0.7 }); rafa.cue('susto'); await J.narra('Ei! Quem comeu a minha casa?'); fx('chora'); await J.narra('A bruxa ficou triste. Vamos consertar!');
  toca('feliz'); anima(0.8, (k) => { b.position.x = X + 3.5 * k; }); await espera(0.8); D.forEach((d) => { d.o.userData.some = 0.32; });
  const T = CORES.map((c, i) => { const x = -1.1 + i * 1.65, o = peca('doce-' + c, x, 0.42, { py: 0.5, s: 1.05, modo: 'frente', ordem: 20 + i }); J.chao.add(o); estala(o); return { c, x, o }; }), ORDEM = CORES.slice().sort(() => Math.random() - 0.5); let quer = 0, voa = false; J.vive((t) => { for (const [i, k] of T.entries()) if (!k.o.userData.treme) k.o.rotation.z = Math.sin(t * 2 + i) * 0.07; });
  const pede = () => J.narra({ vermelho: 'Cadê o doce vermelho?', amarelo: 'Cadê o doce amarelo?', azul: 'Cadê o doce azul?', verde: 'Cadê o doce verde?' }[ORDEM[quer]]);
  for (const k of T) k.a = J.alvo({ x: k.x, y: 0.42, lx: 0.75, ly: 0.75 }, async () => {
    if (voa || quer >= 4) return; if (k.c !== ORDEM[quer]) { fx('boing'); treme(k.o, 0.25, 0.5); J.narra('Esse não! Procura outra cor!').then(() => { if (!voa && quer < 4) pede(); }); return; }
    voa = true; k.a.fora(); fx('pega'); k.o.visible = false; await Promise.all(D.filter((d) => d.c === k.c).map(async (d) => { const v = peca('doce-' + k.c, k.x, 0.42, { py: 0.5, s: 0.9, modo: 'frente', ordem: 30 }); J.chao.add(v); await anima(0.7, (q, u) => { v.position.set(k.x + (d.x - k.x) * q, 0.42 + (d.y - 0.42) * q + Math.sin(Math.PI * u) * 0.8, 0); v.rotation.z = q * 6.28; }); v.removeFromParent(); d.o.userData.some = 1; estala(d.o, 0.4); J.estrelas(d.x, d.y, 6); })); fx('estrela'); quer++; if (quer < 4) { voa = false; pede(); }
  });
  J.dica(() => { if (voa || quer >= 4) return null; const k = T.find((q) => q.c === ORDEM[quer]); return [k.x, 0.42]; }, false, Infinity); pede(); await ate(() => quer === 4); J.dica(null); bf.position.x = b.position.x; b.visible = false; bf.visible = true; pulinho(bf, 0.4); coracoes(J, bf.position.x - 0.4, 3, 8); fx('vitoria'); J.confete(1, 24); rafa.humor = 'festa'; M.alegre = true; await J.narra('A casa ficou linda! A bruxa adorou!');
}

async function cozinha(J) {
  let M, tig, col, bru; const { rafa, cam } = J; await J.pagina(() => {
    J.limpa(); J.ceu(false); claro(); const f = (J.chao = sala(J)); for (const [n, x, y, s] of [['janelona', -2.7, 2.6, 0.95], ['quadro2', 0.4, 3.9, 0.8], ['janelona', 3.2, 2.6, 0.95]]) f.add(peca(n, x, y, { s, ordem: 6 })); bru = figura('bruxa', 3.7, -0.2, { s: 0.84 }); col = peca('colher', 0, 1.2, { s: 0.95, py: 0.1, ordem: 58 }); col.visible = false; tig = peca('tigelona', 0, -0.35, { s: 0.98, ordem: 60 }); f.add(bru, col, tig); rafa.poe(-2.9, -0.35, 0.7); M = maria(J, -4.3, -0.35); cam.quadro(-0.1, 10.4, 7, 0); toca('feliz');
  });
  await J.narra('Vamos fazer um bolo bem grande!'); J.narra('Põe tudo na tigela!'); let n = 0;
  const I = [['ovo', -1.9, 1.6], ['leite', 0, 1.05], ['farinha', 1.9, 1.05]].map(([q, x, s], i) => { const y = 3.7 + (i === 1 ? 0.35 : 0), o = peca(q, x, y, { s, py: 0.5, modo: 'frente', ordem: 20 }), f = { o }; J.chao.add(o); estala(o); J.vive((t) => { if (!f.foi) { o.position.y = y + Math.sin(t * 2.2 + i * 2) * 0.12; o.rotation.z = Math.sin(t * 1.8 + i) * 0.12; } }); f.a = J.alvo(o, () => { f.foi = true; f.a.fora(); fx('cai'); rafa.cue('pega'); const a = o.position.y; anima(0.6, (k) => { o.position.set(x * (1 - k), a + (1.5 - a) * k, 0); o.scale.setScalar(s * (1 - k * 0.55)); o.rotation.z = k * 3; }, 'cai').then(() => { o.removeFromParent(); fx('puf'); treme(tig, 0.05); for (let j = 0; j < 6; j++) J.ped.solta('fumaca', acaso(-1, 1), 1.8, { vy: 1.2, g: 0, vida: 0.7, s: 0.6, cresce: 0.5 }); n++; }); }, 1.3); return f; });
  J.dica(() => { const f = I.find((k) => !k.foi); return f ? [f.o.position.x, f.o.position.y] : null; }); await ate(() => n === 3); J.dica(null);
  col.visible = true; estala(col, 0.4); J.narra('Mexe, mexe, mexe!'); J.esfrega = true; let forca = 0, gira = 0; J.vive((t, dt) => { forca = Math.max(0.12, forca - dt * 1.3); gira += dt * 9 * forca; col.position.x = Math.cos(gira) * 1.25; col.rotation.z = -Math.cos(gira) * 0.22; });
  await toques(J, { x: 0, y: 1.6, lx: 2.4, ly: 2.2 }, 14, () => [Math.cos(gira) * 1.2, 1.7], (k) => { forca = 1; fx(k % 2 ? 'bolha' : 'passo'); treme(tig, 0.025, 0.25); J.ped.solta(k % 3 ? 'bolha' : 'estrela', acaso(-1.3, 1.3), 1.9, { vy: 1.6, g: 0.5, vida: 0.9, s: 0.6 }); }); J.esfrega = false; fx('vitoria'); murcha(col); await murcha(tig, 0.35); fx('puf'); for (let i = 0; i < 10; i++) J.ped.solta('fumaca', acaso(-1.6, 1.6), acaso(0, 2), { vx: acaso(-1, 1), vy: 1, g: 0, vida: 1, s: 0.9, cresce: 0.8 });
  J.narra('Toca pra empilhar o bolo!'); let k = 0, cai = false; const B = [1, 2, 3].map((i) => { const o = peca('andar' + i, 0, i === 1 ? 3.7 : 4.3, { s: 0.95, ordem: 60 + i }); o.visible = false; J.chao.add(o); return o; }); B[0].visible = true; estala(B[0]); J.vive((t) => { if (!cai && k < 3) B[k].position.x = Math.sin(t * 1.5) * 0.9; });
  const l = J.livre(async () => { if (cai || k >= 3) return; cai = true; fx('cai'); const o = B[k], a = o.position.x, y = o.position.y, fim = -0.35 + k * 1.13; await anima(0.45, (q) => { o.position.set(a * (1 - q), y + (fim - y) * q, 0); }, 'cai'); fx('pousa'); cam.treme = 0.6; J.estrelas(0, fim + 1, 8); k++; await espera(0.35); if (k < 3) { B[k].visible = true; await estala(B[k], 0.35); } cai = false; });
  J.dica(() => (cai ? null : [0, 2.4]), false, 0.4); await ate(() => k === 3); l.fora(); J.dica(null); fx('vitoria'); rafa.humor = 'festa'; M.alegre = true; J.confete(0, 24); await J.narra('Que bolo gigante!');
}

async function velinhas(J) {
  let M, bru, V, bolo; const { rafa, porcos: P, cam } = J; await J.pagina(() => {
    J.limpa(); U.tom.value.set('#b9bdea'); J.chao = campo(J, -14, 14); bru = figura('bruxa', 3.9, -0.2, { s: 0.84, humor: 'feliz' }); bolo = new THREE.Group(); bolo.position.set(0.4, -0.4, 0); bolo.add(...[1, 2, 3].map((i) => peca('andar' + i, 0, (i - 1) * 1.13, { s: 0.95, ordem: 80 + i }))); J.chao.add(bru, bolo);
    V = [[-1.75, 1.05], [-1.22, 2.2], [0, 3.3], [1.22, 2.2], [1.75, 1.05]].map(([x, y], i) => { const v = peca('vela', x, y, { ordem: 79 }), luz = peca('clarao', x, y + 1.45, { s: 0.55, py: 0.5, modo: 'frente', ordem: 6 }), c = peca('chama', x, y + 1.08, { modo: 'frente', ordem: 7 }); bolo.add(v, luz, c); J.vive((t) => { c.scale.y = 1 + Math.sin(t * 12 + i) * 0.1; c.rotation.z = Math.sin(t * 7 + i * 2) * 0.08; luz.userData.some = 0.75 + Math.sin(t * 6 + i) * 0.2; }); return { c, luz, x: 0.4 + x, y: y - 0.4 + 1.35 }; });
    rafa.poe(-3.0, -0.3, 0.6); M = maria(J, -4.5, -0.3); P.forEach((p, i) => p.poe([-6, 5.9, 7][i], -0.2, i ? -0.5 : 0.5)); cam.quadro(0.2, 11, 7.4, 0); toca('feliz');
  });
  await J.narra('Vamos soprar as velinhas e contar!'); const CONTA = ['Um!', 'Dois!', 'Três!', 'Quatro!', 'Cinco!']; let n = 0, conta = Promise.resolve();
  for (const v of V) v.a = J.alvo({ x: v.x, y: v.y - 0.3, lx: 0.45, ly: 0.85 }, () => { v.foi = true; v.a.fora(); fx('sopro'); v.c.visible = v.luz.visible = false; for (let i = 0; i < 5; i++) J.ped.solta('fumaca', v.x, v.y, { vx: acaso(-0.3, 0.5), vy: acaso(0.8, 1.8), g: 0, vida: 0.9, s: 0.35, cresce: 0.4 }); J.estrelas(v.x, v.y, 5); const i = n++; conta = conta.then(() => J.narra(CONTA[i])); });
  J.dica(() => { const v = V.find((k) => !k.foi); return v ? [v.x, v.y] : null; }); await ate(() => n === 5); J.dica(null); await conta; await espera(0.3); toca('festa'); fx('vitoria'); clima('#ffffff', 0.8); [rafa, ...P].forEach((p) => { p.humor = 'festa'; }); M.alegre = true; J.confete(0.4, 40);
  J.alvo(bru, () => { fx('risada'); pulinho(bru, 0.4); coracoes(J, 3.6, 3); }); J.alvo({ x: 0.4, y: 1.4, lx: 2, ly: 2 }, () => { fx('nhac'); treme(bolo, 0.03, 0.4); for (let i = 0; i < 8; i++) J.ped.solta('migalha', 0.4 + acaso(-1, 1), 2, { vx: acaso(-3, 3), vy: acaso(2, 5), vida: 1 }); }); J.livre((x, y) => { J.confete(x, 10, y); fx('estrela'); });
  await J.narra('Bolo pra todo mundo! E a bruxa ganhou amigos!'); for (let i = 0; i < 4; i++) { J.confete(cam.x + acaso(-4, 4), 12); await espera(0.5); } await J.narra('Fim! Viva João e Maria!');
}
