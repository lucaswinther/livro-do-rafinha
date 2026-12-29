// João e o Pé de Feijão. Hoje o João é o Rafinha, e o gigante só queria um amigo.
import * as THREE from 'three/webgpu';
import { peca, cor, anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { U } from './tinta.js';
import { campo, sala, clima, acaso } from './historia.js';

export async function joao(J) { await vaquinha(J); await planta(J); await sobe(J); await castelo(J); await gigante(J); await desce(J); await festa(J); }

/** Um toque faz a coisa toda: f(1) na hora e f(2)…f(n) sozinhos, um a cada `passo` segundos (n pode ser [n, passo]). Quem continuar tocando só acelera. */
export async function toques(J, alvo, n, dica, f, folga) { const [m, passo] = Array.isArray(n) ? n : [n, n > 1 ? Math.max(0.28, Math.min(0.6, 3 / n)) : 0.3]; let k = 0; const a = J.alvo(alvo, () => { if (k < m) f(++k); }, folga); J.dica(() => (k < m ? dica() : null), false, passo); await ate(() => k >= m); a.fora(); J.dica(null); }
export const coracoes = (J, x, y, n = 5) => { for (let i = 0; i < n; i++) J.ped.solta('coracao', x + acaso(-0.8, 0.8), y + acaso(0, 0.6), { vx: acaso(-0.8, 0.8), vy: acaso(1, 2.4), g: 0, vida: 1.3, s: acaso(0.6, 1) }); };
function vaca(J, x, vira = false) { const o = figura('vaca', x, 0, { vira }); J.chao.add(o); return o; }
const anda = (o, x, d) => { const a = o.position.x, y = o.position.y; return anima(d, (k, u) => { o.position.x = a + (x - a) * k; o.position.y = y + Math.abs(Math.sin(u * d * 7)) * 0.1 * (u < 1 ? 1 : 0); }); };

async function vaquinha(J) {
  let v; await J.pagina(() => { J.limpa(); U.tom.value.set('#ffffff'); J.chao = campo(J); v = vaca(J, 1.1); J.rafa.poe(-6.4, -0.1, 1); J.cam.quadro(0, 9.2, 5.9, 0); toca('feliz'); });
  const { rafa } = J, P = J.porcos[0]; rafa.vai(-1.9, 3).then(() => { rafa.olha = 0.8; }); await J.narra('Hoje o Rafinha é o João! E essa é a vaquinha dele.'); J.narra('Faz carinho na vaquinha!');
  await toques(J, v, 3, () => [v.position.x, 1.2], () => { fx('muu'); pulinho(v, 0.25); coracoes(J, v.position.x, 1.9); rafa.cue('pega'); }); await espera(0.7);
  P.poe(6.4, 0, -1); await P.vai(3.8, 2.4); P.olha = -0.8; P.papo(5); await J.narra('O porquinho troca a vaquinha por feijões mágicos!');
  let tem = 0; const l = [0, 1, 2].map((i) => { const o = peca('feijao', 2.2 + i * 1.1, 3.3 + (i % 2) * 0.5, { s: 1.35, py: 0.5, modo: 'frente', ordem: 20 }), y = o.position.y, f = { o }; J.chao.add(o); estala(o); fx('estrela'); J.vive((t) => { if (!f.foi) { o.position.y = y + Math.sin(t * 2.4 + i) * 0.14; o.rotation.z = Math.sin(t * 2 + i) * 0.25; } });
    f.a = J.alvo(o, () => { f.foi = true; f.a.fora(); fx('pega'); J.estrelas(o.position.x, o.position.y, 5); const a = o.position.x, b = o.position.y; anima(0.6, (k, u) => { o.position.set(a + (rafa.x + 0.4 - a) * k, b + (1.2 - b) * k + Math.sin(Math.PI * u) * 0.7, 0); }).then(() => { o.removeFromParent(); tem++; rafa.cue('pega'); fx('plim'); }); }, 1.5); return f; });
  J.narra('Pega os feijões!'); J.dica(() => { const f = l.find((k) => !k.foi); return f ? [f.o.position.x, f.o.position.y] : null; }); await ate(() => tem === 3); J.dica(null);
  fx('muu'); P.vai(8.6, 2); v.scale.x = -1; const some = anda(v, 7.6, 2.2); rafa.humor = 'tchau'; await J.narra('Tchau, vaquinha!'); await some; v.visible = false; P.some(); rafa.humor = '';
}

/** O pé de feijão inteiro, com as folhas em zigue-zague. */
const DEGRAU = 1.55, N = 9, folhaY = (i) => 1.35 + i * DEGRAU, folhaX = (i) => (i % 2 ? -1.4 : 1.4);
function pe(x, y) { const g = new THREE.Group(); g.position.set(x, y, 0); for (let i = 0; i < 6; i++) g.add(peca('caule', 0, i * 3.2, { ordem: 66 })); const f = Array.from({ length: N }, (_, i) => { const o = peca('folha', folhaX(i), folhaY(i), { py: 0.5, vira: i % 2 > 0, ordem: 68 }); g.add(o); return o; }); return { g, f }; }

async function planta(J) {
  const { rafa, cam } = J, X = [-0.6, 1.4, 3.4]; cam.quadro(0.6, 9.2, 5.9, 1); rafa.vai(-2.6, 2.4).then(() => { rafa.olha = 0.8; }); let n = 0;
  const M = X.map((x) => { const m = peca('monte', x, -0.25, { s: 1.15, ordem: 78 }); J.chao.add(m); estala(m); const k = { x, m }; k.a = J.alvo({ x, y: 0.3, lx: 0.95, ly: 1 }, () => { k.foi = true; k.a.fora(); rafa.cue('pega'); const o = peca('feijao', x, 2.6, { s: 1.2, py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(o); fx('cai'); anima(0.55, (q) => { o.position.y = 2.6 - 2.5 * q; o.rotation.z = q * 5; }, 'cai').then(() => { o.removeFromParent(); fx('puf'); treme(m, 0.12); n++; }); }); return k; });
  J.narra('Planta os feijões na terra!'); J.dica(() => { const k = M.find((q) => !q.foi); return k ? [k.x, 0.4] : null; }); await ate(() => n === 3); J.dica(null);
  const nu = peca('nuvem1', 1.4, 3.9, { s: 1.25, py: 0.5, modo: 'frente', ordem: 20 }), B = X.map((x) => { const b = peca('broto', x, 0.15, { ordem: 77 }); b.scale.setScalar(0.001); J.chao.add(b); return b; }); J.chao.add(nu); await estala(nu); J.narra('Toca na nuvem pra chover!'); let gr = 0;
  await toques(J, nu, 4, () => [1.4, 3.9], (k) => { fx('agua'); pulinho(nu, 0.2); for (let i = 0; i < 16; i++) espera(i * 0.03).then(() => J.ped.solta('gota', 1.4 + acaso(-2.6, 2.6), 3.2, { vy: 0, g: 9, vida: 1, chao: 0 })); const a = gr; gr = k / 4; anima(0.6, (q) => B.forEach((b) => b.scale.setScalar(0.001 + (a + (gr - a) * q) * 1.05))); }, 1.3); await espera(0.6); murcha(nu); fx('estrela');
  // de noite ele cresce
  toca('lobo'); const lua = peca('lua', 3.7, 3.5, { s: 0.9, py: 0.5, modo: 'frente', ordem: 3 }); J.chao.add(lua); estala(lua); clima('#8d96dc', 1.4); rafa.humor = 'cansado'; J.ped.solta('zzz', rafa.x + 0.7, 2.9, { vy: 0.35, g: 0, vida: 2.6 }); await J.narra('Boa noite, feijãozinho!'); await espera(0.7);
  const p = pe(1.4, 0); p.g.scale.setScalar(0.06); J.chao.add(p.g); M.forEach((k, i) => { if (i !== 1) murcha(B[i]); }); murcha(B[1]); fx('desaba'); cam.treme = 1; clima('#ffffff', 1.6); murcha(lua); toca('feliz'); rafa.humor = ''; rafa.cue('susto'); J.narra('Olha! Está crescendo! Toca, toca!'); let e = 0.06;
  await toques(J, { x: 1.4, y: 2.4, lx: 2.2, ly: 3 }, 5, () => [1.6, 1.2], (k) => { fx('boing'); cam.treme = 0.6; const a = e; e = 0.06 + 0.94 * (k / 5) ** 1.3; anima(0.45, (q) => p.g.scale.setScalar(a + (e - a) * q), 'sai'); for (let i = 0; i < 5; i++) J.ped.solta('fumaca', 1.4 + acaso(-1, 1), 0.3, { vx: acaso(-1.5, 1.5), vy: acaso(0.4, 1.4), g: 0, vida: 0.8, s: 0.6, cresce: 0.7 }); });
  fx('vitoria'); rafa.humor = 'festa'; await J.narra('Uau! Foi até o céu!'); rafa.humor = '';
}

const nuvensDaSubida = (J) => { for (const [x, y, s, n] of [[-3.6, 6.4, 1, 1], [3.7, 8.6, 0.9, 2], [-3.5, 11, 1.1, 2], [3.4, 13, 1, 1]]) { const c = peca('nuvem' + n, x, y, { s, py: 0.5, ordem: 12 }); J.chao.add(c); J.vive((t) => { c.position.x = x + Math.sin(t * 0.4 + y) * 0.4; }); J.enfeite(c, () => { fx('puf'); pulinho(c, 0.2); J.ped.solta('passarinho', c.position.x, y + 0.4, { vy: 1.4, vx: x < 0 ? 2.4 : -2.4, g: -0.4, vida: 2.4, s: 0.9 }); fx('piu'); }); } for (const x of [-7.4, -3.1, 1.2, 5.5]) { const b = peca('chao-nuvem', x + 0.8, 15.72, { ordem: 79 }); b.scale.y = -0.55; J.chao.add(b, peca('chao-nuvem', x + 0.8, 15.6, { ordem: 80 })); } };
const segueAlto = (J, folga) => J.vive((t, dt) => { J.cam.pe += (Math.max(-1.15, J.rafa.y - folga) - J.cam.pe) * -Math.expm1(-5 * dt); });

async function sobe(J) {
  let p; await J.pagina(() => { J.limpa(); U.tom.value.set('#ffffff'); J.chao = campo(J, -11, 11); p = pe(0, 0); J.chao.add(p.g); nuvensDaSubida(J); J.rafa.poe(-3.2, -0.1, 0.8); J.cam.quadro(0, 7.6, 6.2, 0); toca('corre'); });
  const { rafa } = J; let aqui = -1, meta = -1, ocupado = false, caiu = false; segueAlto(J, 1.9); await rafa.vai(-0.9, 3); J.narra('Pula nas folhas pra subir!');
  const chega = (i) => { rafa.semSombra = true; return rafa.pula(folhaX(i) * 0.92, folhaY(i) + 0.12, { h: 0.95, d: 0.55 }).then(() => { fx('pousa'); treme(p.f[i], 0.09); J.estrelas(rafa.x, rafa.y + 0.3, 3); }); };
  const salta = async () => { if (ocupado) return; ocupado = true; while (aqui < meta) { await chega(++aqui); if (aqui === 4 && !caiu) { caiu = true; meta = 3; fx('cai'); rafa.cue('susto'); J.narra('Opa! Escorregou! Sobe de novo!'); await espera(0.35); aqui = 3; await chega(3); } } rafa.olha = -Math.sign(rafa.x) * 0.6; ocupado = false; };
  const F = p.f.map((o, i) => J.alvo(o, () => { if (i > aqui) { meta = Math.max(meta, Math.min(i, aqui + 2)); salta(); } else { fx('folha'); treme(o, 0.09); } }, 1.1)), l = J.livre((x, y) => { if (y > rafa.y + 0.6 && !ocupado) { meta = Math.min(N - 1, aqui + 1); salta(); } });
  J.dica(() => (ocupado || aqui >= N - 1 ? null : [folhaX(aqui + 1), folhaY(aqui + 1) + 0.1]), false, 0.1); await ate(() => aqui === N - 1 && !ocupado); F.forEach((f) => f.fora()); l.fora(); J.dica(null); fx('pulo'); await rafa.pula(0.4, 16.7, { h: 1.2, d: 0.8 }); fx('puf'); rafa.humor = 'festa'; J.estrelas(0.4, 18, 10); await J.narra('Chegou nas nuvens!');
}

async function castelo(J) {
  let c; await J.pagina(() => { J.limpa(); J.ceu(true); U.tom.value.set('#ffffff'); const f = (J.chao = J.camada(1)), longe = J.camada(0.3); for (const [x, y, s, n] of [[-6, 3.6, 1.2, 1], [-1.5, 5, 0.9, 2], [6.5, 4.8, 1.1, 1], [2.4, 7.4, 1, 2]]) longe.add(peca('nuvem' + n, x, y, { s, py: 0.5, ordem: 6 })); c = peca('castelo', 2.7, -0.15, { ordem: 20 }); f.add(c, cor('#fbead0', { x0: -40, x1: 40, y0: -3, y1: 0.95, ordem: 1 }), cor('#dde7f8', { x0: -40, x1: 40, y0: -14, y1: -1.1, ordem: 29 })); for (let i = -4; i < 5; i++) { const o = peca('chao-nuvem', i * 4.3, -1.4, { ordem: 30 + (i & 1) }), q = peca('chao-nuvem', i * 4.3 + 2, -2.95, { modo: 'frente', ordem: 2 + (i & 1) }); f.add(o, q); J.enfeite(o, () => { fx('boing'); J.rafa.pula(J.rafa.x, 0, { h: 1.2, d: 0.7 }); }); } f.add(cor('#e6edfa', { x0: -40, x1: 40, y0: -18, y1: -2.8, ordem: 1, modo: 'frente' })); J.rafa.poe(-6, 0, 1); J.cam.quadro(1.1, 11, 7, 0); toca('feliz'); });
  const { rafa } = J, anda = rafa.vai(0.4, 2.6); await J.narra('Um castelo! Quem mora aí?'); await anda; rafa.olha = 0.8; J.narra('Bate na porta! Toc, toc, toc!');
  await toques(J, { x: 2.7, y: 1.2, lx: 1.9, ly: 1.9 }, 3, () => [2.7, 0.9], () => { fx('martelo'); treme(c, 0.012, 0.3); J.cam.treme = 0.4; rafa.cue('pega'); J.estrelas(2.7, 1.2, 4); }); await espera(0.5); fx('range'); await rafa.vai(2.7, 2.6); rafa.olha = 0; await anima(0.4, (k) => { rafa.y = 0.25 * k; rafa.tam = 1 - 0.35 * k; }); rafa.some(); fx('puf'); await espera(0.3);
}

/** O gigante, sentadão no fundo da sala. g = ele inteiro; cara: 'dorme', 'feliz' ou 'triste'. */
function gig(J, x, y, s = 1) { const g = figura('gigante', x, y, { s: s * 1.1, z: -2.2, sombra: false }); J.chao.add(g); return { g, h: g, get humor() { return g.userData.humor; }, cara(n) { g.userData.humor = n; } }; }
const galinha = (J, x, y, vira) => { const o = figura('galinha', x, y, { vira }); J.chao.add(o); return o; };

async function gigante(J) {
  let G, gal; const { rafa, cam } = J, FIM = 7.3; await J.pagina(() => { J.limpa(); J.ceu(false); const f = (J.chao = sala(J)); U.tom.value.set('#dcd4fa'); for (const [n, x, y, s] of [['janelona', -3.4, 2.2, 1.35], ['quadro2', 7.0, 3.6, 1.2], ['janelona', 10.4, 2.2, 1.35]]) f.add(peca(n, x, y, { s, ordem: 6 })); f.add(peca('cadeira', -0.6, 0, { s: 1.5, ordem: 20 }), peca('pufe', 9, -0.1, { s: 1.2, ordem: 58 })); G = gig(J, 3.2, 0); gal = galinha(J, 9, 0.8); rafa.poe(-5.4, -0.45, 1); cam.quadro(-0.8, 11, 7.2, 0); toca('lobo'); });
  let ve = false, fim = false, ronca = 0; J.vive((t, dt) => { ronca -= dt; if (G.humor === 'dorme' && ronca < 0) { ronca = 2.7; fx('ronco'); J.ped.solta('zzz', G.g.position.x + 1.6, 4.6, { vx: 0.25, vy: 0.4, g: 0, vida: 2.4, s: 1.1 }); } });
  await J.narra('Shhh! O gigante está dormindo!'); J.narra('Toca pra andar bem de mansinho!'); cam.segue = () => Math.max(-0.8, Math.min(rafa.x + 2.4, 5.8));
  const l = J.livre(() => { if (fim) return; if (ve) { if (rafa.alvo === null && !rafa.pulo) { rafa.cue('susto'); fx('ops'); J.narra('Shhh! Espera ele dormir!'); rafa.pula(Math.max(-5.4, rafa.x - 0.8), -0.45, { h: 0.3, d: 0.35, quieto: true }).then(() => { rafa.olha = 0.8; }); } return; } if (rafa.pulo) return; fx('passo'); rafa.vai(Math.min(FIM, rafa.x + 1.5), 2); });
  (async () => { for (;;) { await espera(acaso(3.2, 4.2)); if (fim) return; treme(G.h, 0.035, 0.7); fx('range'); await espera(0.6); if (fim) return; ve = true; rafa.para(); G.cara('feliz'); fx('boing'); await espera(1.6); if (fim) return; G.cara('dorme'); ve = false; } })();
  J.dica(() => (ve || rafa.alvo !== null ? null : [Math.min(FIM + 0.6, rafa.x + 1.5), 0.7]), false, 0.25); await ate(() => rafa.x > FIM - 0.1); fim = true; l.fora(); J.dica(null); G.cara('dorme'); rafa.para(); rafa.olha = 0.8; cam.quadro(6, 11, 7.2, 1); await J.narra('Uma galinha mágica!');
  const O = peca('ovo', 7.9, -0.3, { s: 1.2, ordem: 85 }); O.visible = false; J.chao.add(O); J.narra('Faz carinho na galinha!'); await toques(J, gal, 3, () => [9, 1.4], (k) => { fx('coco'); pulinho(gal, 0.35); coracoes(J, 9, 2); if (k === 3) { O.visible = true; estala(O); fx('estrela'); J.estrelas(7.9, 0.3, 12); } }, 1.5); await J.narra('Um ovo de ouro!');
  toca('feliz'); fx('desaba'); cam.treme = 1.2; clima('#ffffff', 0.8); G.cara('triste'); rafa.olha = -0.8; rafa.cue('susto'); cam.quadro(5.2, 11, 7.2, 0.8); await J.narra('Ih! O gigante acordou!'); fx('chora'); for (let i = 0; i < 8; i++) espera(i * 0.15).then(() => J.ped.solta('gota', 3.2 + (i % 2 ? 0.8 : -0.8), 4, { vx: i % 2 ? 1.5 : -1.5, vy: 1.4, vida: 1.2 })); await J.narra('Ele está triste. Ninguém brinca com ele!');
  J.narra('Faz cosquinha no gigante!'); await toques(J, { x: 3.2, y: 2.4, lx: 2.3, ly: 2.7 }, 7, () => [3.2, 1.6], (k) => { G.cara('feliz'); fx(k % 2 ? 'risadao' : 'risada'); treme(G.h, 0.05, 0.4); cam.treme = 0.5; coracoes(J, 3.2, 3.4, 3); J.estrelas(3.2 + acaso(-1, 1), 2, 3); }); await espera(0.4);
  fx('vitoria'); toca('festa'); rafa.humor = 'festa'; J.confete(5, 24); await J.narra('Ha, ha, ha! Agora ele é seu amigo!'); rafa.humor = ''; const a = O.position.x; fx('pega'); await anima(0.6, (k, u) => { O.position.set(a + (rafa.x - a) * k, -0.3 + 2.3 * k + Math.sin(Math.PI * u) * 0.6, 0); }); O.removeFromParent(); rafa.leva('ovo', 1.2); await J.narra('Ele te deu o ovo de ouro!');
}

async function desce(J) {
  const { rafa, cam } = J, topo = 15.2; let ovos; await J.pagina(() => { J.limpa(); U.tom.value.set('#ffffff'); J.chao = campo(J, -11, 11); J.chao.add(pe(0, 0).g); nuvensDaSubida(J); rafa.poe(0, topo, 0); rafa.semSombra = true; rafa.humor = 'festa'; cam.quadro(0, 7.6, 6.2, 0); cam.pe = topo - 2.6; toca('corre'); ovos = [13.2, 11.3, 9.4, 7.5, 5.6, 3.7].map((y, i) => { const o = peca('ovo', i % 2 ? 2.2 : -2.2, y, { s: 1.5, py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(o); J.vive((t) => { o.rotation.z = Math.sin(t * 3 + i) * 0.2; }); return { o, y }; }); });
  segueAlto(J, 2.6); for (const f of ovos) f.a = J.alvo(f.o, () => { f.foi = true; f.a.fora(); fx('estrela'); J.estrelas(f.o.position.x, f.y, 8); murcha(f.o); }, 1.6); J.narra('Escorrega! Pega os ovos de ouro!'); fx('cai'); let v = 0;
  J.vive((t, dt) => { if (rafa.y <= 0) return; v += (1.75 - v) * Math.min(1, dt * 2); rafa.y = Math.max(0, rafa.y - v * dt); rafa.x = Math.sin(rafa.y * 1.15) * 0.85; rafa.olha = Math.cos(rafa.y * 1.15) * 0.9; if (Math.random() < 0.12) J.ped.solta('vento', rafa.x, rafa.y + 2.6, { vy: 2, g: 0, vida: 0.5, s: 0.4, rot: 1.57 }); });
  J.dica(() => { const f = ovos.find((k) => !k.foi && k.y < rafa.y + 2.6 && k.y > cam.baixo + 0.5); return f ? [f.o.position.x, f.y] : null; }, true); await ate(() => rafa.y <= 0); J.dica(null); fx('pousa'); cam.treme = 0.6; rafa.semSombra = false; J.estrelas(rafa.x, 0.6, 10); await espera(0.7);
}

async function festa(J) {
  const { rafa, porcos: P, cam } = J; await J.pagina(() => { J.limpa(); U.tom.value.set('#ffffff'); J.chao = campo(J, -14, 14, false); const v = vaca(J, -3.4, true), G = gig(J, 3.3, 0.35, 0.82), g = galinha(J, 0.75, 0); G.cara('feliz'); rafa.poe(-1.1, -0.35, 0); rafa.leva('ovo', 1.2); P.forEach((p, i) => p.poe([-6, 5.7, 6.9][i], -0.2, i ? -0.5 : 0.5)); P.forEach((p) => { p.humor = 'festa'; }); cam.quadro(0.2, 12, 6.9, 0); toca('festa');
    J.alvo(v, () => { fx('muu'); pulinho(v, 0.3); coracoes(J, -3.9, 2); }); J.alvo(g, () => { fx('coco'); pulinho(g, 0.35); }); J.alvo({ x: 3.3, y: 2.3, lx: 1.9, ly: 2.2 }, () => { fx('risadao'); treme(G.h, 0.05, 0.5); coracoes(J, 3.3, 3); }); J.livre((x, y) => { J.confete(x, 10, y); fx('estrela'); }); });
  fx('vitoria'); J.confete(0, 30); await J.narra('A vaquinha voltou, e o gigante veio brincar!'); for (let i = 0; i < 5; i++) { J.confete(cam.x + acaso(-4, 4), 12); await espera(0.5); } await J.narra('Fim! Viva o João!');
}
