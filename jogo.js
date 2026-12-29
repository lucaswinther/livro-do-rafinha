// O livro em movimento: tela, toques, câmera, dica da mãozinha e virada de página.
import * as THREE from 'three/webgpu';
import { openTinta, U } from './tinta.js';
import { openGente, makeRafinha, makePorco, makeLobo } from './gente.js';
import { openFolhas, peca, faixa, Camera, Camada, Pedacos, andaPapel, paraTudo, anima, ate } from './palco.js';
import { Ator } from './ator.js';
import { Sofia } from './sofia.js';
import { figura, andaFiguras, guardaFiguras } from './figura.js';
import { openElenco } from './turma.js';
import { fx, ligaSom, mudo, narra, calaBoca, toca, baixaVoz, semVoz, som } from './som.js';
import { livro } from './estante.js';

const $ = (s) => document.querySelector(s), acaso = (a, b) => a + Math.random() * (b - a);
const gaveta = { le: (k, d) => { try { return JSON.parse(localStorage.getItem('livro-' + k)) ?? d; } catch { return d; } }, poe: (k, v) => { try { localStorage.setItem('livro-' + k, JSON.stringify(v)); } catch { /* sem gaveta */ } } };
const cena = new THREE.Scene(), cam = new Camera(), J = { cena, cam, ped: new Pedacos(cena), t: 0, ritmo: 1, toques: 0 }; let render, alvos = [], enfeites = [], livres = [], vivos = [], camadas = [], ceu, dica, mao, aro, parado = 0, passe = [];

// ---- o que a história usa
J.limpa = () => {
  paraTudo(); J.ped.limpa(); alvos = []; enfeites = []; livres = []; vivos = []; J.dica(null); J.ritmo = 1; J.lavaLigada = false; J.esfrega = false; J.arrasta = null; dedos.clear(); U.fogo.value = 0; cam.segue = null; cam.vai = null; cam.treme = 0; cam.pe = -1.15;
  guardaFiguras(); for (const c of camadas) c.removeFromParent(); camadas = []; J.lava?.m.removeFromParent(); J.lava?.m.material.dispose(); J.lava?.m.geometry.dispose(); J.lava = null; for (const a of J.todos) { a.semSombra = false; a.some(); }
  for (const b of ['#denovo', '#estante']) $(b).hidden = true; $('#titulo').hidden = true; $('#legenda').classList.remove('on');
};
J.camada = (f, h) => { const c = new Camada(f, h); camadas.push(c); cena.add(c); return c; };
J.ceu = (sim) => { ceu.visible = sim; };
J.vive = (f) => vivos.push(f); J.elenco = openElenco; J.figura = figura;
const sair = (l, o) => { o.fora = () => { const i = l().indexOf(o); if (i >= 0) l().splice(i, 1); }; l().push(o); return o; };
/** Coisa que faz a história andar. Aceita uma peça ou {x, y, lx, ly}. */
J.alvo = (o, f, folga = 1) => sair(() => alvos, { f, caixa: o.isObject3D ? () => { const [x, y] = J.lugar(o); return [x, y, o.userData.larg / 2 * folga, o.userData.alt / 2 * folga]; } : () => [o.x, o.y, o.lx, o.ly] });
/** Brincadeira escondida: não muda a história, só responde. */
J.enfeite = (o, f) => sair(() => enfeites, { f, caixa: o instanceof Ator ? () => (o.visivel ? [o.x, o.y + o.alto / 2, o.alto * 0.36, o.alto * 0.55] : null) : () => { if (!o.visible || !o.parent) return null; const [x, y, s] = J.lugar(o); return [x, y, o.userData.larg / 2 * s, o.userData.alt / 2 * s]; } });
J.livre = (f) => sair(() => livres, { f });
const v = new THREE.Vector3(), e3 = new THREE.Vector3();
/** Meio da peça no palco, já com a camada contada. */
J.lugar = (o) => { o.updateWorldMatrix(true, false); o.geometry.boundingBox ?? o.geometry.computeBoundingBox(); o.geometry.boundingBox.getCenter(v).applyMatrix4(o.matrixWorld); o.parent.getWorldScale(e3); return [v.x, v.y, e3.x]; };
J.dica = (f, ja = false) => { dica = f; parado = ja ? 9 : 1.2; if (!f && mao) mao.visible = aro.visible = false; };
J.narra = (texto) => { const l = $('#legenda'); l.textContent = texto; l.classList.add('on'); const r = narra(texto), eu = (J.vezFala = (J.vezFala ?? 0) + 1); return ate((t) => { return eu !== J.vezFala || (r.falando ? r.fim && t > 0.5 : t > r.minimo) || t > r.maximo; }).then(() => { if (eu === J.vezFala) setTimeout(() => { if (eu === J.vezFala) l.classList.remove('on'); }, 1600); }); };
J.estrelas = (x, y, n = 6) => { for (let i = 0; i < n; i++) { const a = (i / n) * 6.28 + acaso(-0.3, 0.3); J.ped.solta('estrela', x, y, { vx: Math.cos(a) * acaso(1.5, 3.6), vy: Math.sin(a) * acaso(1.5, 3.2) + 1.6, g: 6, gira: acaso(-5, 5), vida: 0.95, s: acaso(0.35, 0.7) }); } };
J.confete = (x, n = 14, y) => { for (let i = 0; i < n; i++) J.ped.solta('confete' + (1 + (i % 4)), x + acaso(-0.4, 0.4), y ?? cam.baixo + cam.h * 0.62, { vx: acaso(-4, 4), vy: acaso(1, 6), g: 5, gira: acaso(-9, 9), vida: acaso(1.5, 2.6), s: acaso(0.9, 1.4) }); };
/** Estrelinhas rodando em cima de quem ficou tonto. */
J.roda = (a, d) => { const l = [0, 1, 2].map(() => { const m = peca('estrela', 0, 0, { s: 0.42, py: 0.5, modo: 'frente', ordem: 50 }); cena.add(m); return m; }); return anima(d, (_, u) => l.forEach((m, i) => { const t = u * d * 5 + i * 2.1; m.position.set(a.x + Math.cos(t) * 0.75, a.y + a.alto + 0.12 + Math.sin(t) * 0.16, 0); m.visible = a.visivel; }), 'reto').then(() => l.forEach((m) => m.removeFromParent())); };
J.guarda = (l) => { if (l) gaveta.poe('figurinhas', l); return (J.figurinhas = l ?? J.figurinhas ?? gaveta.le('figurinhas', []).filter((i) => i >= 0 && i < 3)); };
/** Vira a página do livro e troca o cenário por trás dela. */
J.pagina = async (troca) => { const p = $('#pagina'); fx('pagina'); calaBoca(); $('#titulo').classList.add('vai'); p.className = 'fecha'; const eu = J.volta; await new Promise((r) => setTimeout(r, 560)); if (eu !== J.volta) return new Promise(() => {}); troca(); $('#titulo').classList.remove('vai'); desenha(0); await new Promise((r) => setTimeout(r, 90)); p.className = 'abre'; };
J.lida = (n) => { const l = gaveta.le('lidas', []); if (n && !l.includes(n)) { l.push(n); gaveta.poe('lidas', l); } return l; };
/** Fim da história: ler de novo ou escolher outro livro. */
const botao = (q) => { const b = $(q); b.hidden = false; return new Promise((ok) => { b.onclick = () => { ligaSom(); fx('estrela'); for (const k of ['#denovo', '#estante']) $(k).hidden = true; ok(q); }; }); };
J.fim = () => { $('#legenda').classList.remove('on'); return Promise.race([botao('#denovo'), botao('#estante')]); };

// ---- toques: a coisa mais perto do dedo ganha, com folga de dedo pequeno
function escolhe(l, x, y, folga) { let m = null, melhor = 1; for (const a of l) { const c = a.caixa(); if (!c) continue; const d = Math.max(Math.abs(x - c[0]) / (c[2] + folga), Math.abs(y - c[1]) / (c[3] + folga)); if (d < melhor) { melhor = d; m = a; } } return m; }
/** Na estante o dedo também arrasta: só vira toque se sair quase no mesmo lugar. */
const dedos = new Map(); $('#cena').addEventListener('pointerdown', (e) => { e.preventDefault(); ligaSom(); if (!J.arrasta) return tocou(e); parado = 0; mao.visible = aro.visible = false; dedos.set(e.pointerId, { x0: e.clientX, x: e.clientX, v: 0, t: e.timeStamp, andou: false }); });
addEventListener('pointermove', (e) => { const d = dedos.get(e.pointerId); if (!d || !J.arrasta) return; if (!d.andou && Math.abs(e.clientX - d.x0) < 16) return; const dx = (e.clientX - (d.andou ? d.x : d.x0)) / innerWidth * cam.h * cam.forma, dt = Math.max(8, e.timeStamp - d.t) / 1000; d.andou = true; d.v = d.v * 0.5 + dx / dt * 0.5; d.x = e.clientX; d.t = e.timeStamp; parado = 0; J.arrasta.move(dx); });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => { const d = dedos.get(e.pointerId); if (!d) return; dedos.delete(e.pointerId); if (!J.arrasta) return; if (d.andou) J.arrasta.solta(e.timeStamp - d.t > 90 ? 0 : d.v); else if (n === 'pointerup') { ligaSom(); tocou(e); } });
function tocou(e) {
  J.toques++; const [x, y] = cam.mundo(e.clientX / innerWidth, e.clientY / innerHeight), folga = cam.h * 0.045, a = escolhe(alvos, x, y, folga); parado = 0; mao.visible = aro.visible = false;
  passe.push({ o: J.ped.pega('toque', x, y, 0.4, 'frente', 90), t: 0 }); if (a) { a.f(x, y); return; } const b = escolhe(enfeites, x, y, folga * 0.4); if (b) b.f(x, y); else fx('plim'); for (const l of [...livres]) l.f(x, y);
}
/** Dedo arrastando também vale, quando a brincadeira é de esfregar. */
let esfregou = 0; $('#cena').addEventListener('pointermove', (e) => { if (!J.esfrega || !e.buttons || e.timeStamp - esfregou < 110) return; esfregou = e.timeStamp; const [x, y] = cam.mundo(e.clientX / innerWidth, e.clientY / innerHeight), a = escolhe(alvos, x, y, cam.h * 0.03); if (a) { parado = 0; a.f(x, y); } });
addEventListener('pointerup', ligaSom); // no celular o som só é liberado quando o dedo sai
for (const n of ['contextmenu', 'gesturestart', 'dblclick', 'selectstart']) document.addEventListener(n, (e) => e.preventDefault(), { passive: false });
addEventListener('keydown', (e) => { if (J.naEstante && /^Arrow(Left|Right)$/.test(e.key)) J.passa(e.key === 'ArrowLeft' ? -1 : 1); if ((e.key === ' ' || e.key === 'Enter') && e.target === document.body) { const d = dica?.(), [u, w] = d ? cam.tela(...d) : [0.5, 0.5]; for (const n of ['pointerdown', 'pointerup']) $('#cena').dispatchEvent(new PointerEvent(n, { clientX: u * innerWidth, clientY: w * innerHeight, bubbles: true, cancelable: true })); } });

// ---- quadro a quadro
let razao = Math.min(devicePixelRatio || 1, 2), antes = 0, tremor = 0, lentos = 0, contados = 0;
function ajusta() { const w = innerWidth, h = innerHeight; cam.forma = w / h; render.setPixelRatio(razao); render.setSize(w, h); U.papel.value = 1 / (190 * razao); document.body.classList.toggle('em-pe', h > w * 1.1); }
function vive(dt) {
  const d = dt * J.ritmo; J.t += d; andaPapel(d); for (const f of [...vivos]) f(J.t, d); for (const a of J.todos) a.anda(d); J.ped.anda(d); andaFiguras(d, cam); if (J.lava) { J.lava.anda(d); J.lava.m.visible = J.lavaLigada; } cam.anda(dt); for (const c of camadas) c.ajeita(cam);
  // Quem está fora da tela continua andando, mas não é desenhado: os personagens são a parte mais pesada.
  const meia = (cam.h * cam.forma) / 2; for (const a of J.todos) a.a.g.visible = Math.abs(a.x - cam.x) < meia + a.alto * 0.75;
  if (ceu.visible) { const l = cam.h * cam.forma * 1.02, topo = cam.cy + cam.h / 2 + 0.2, y0 = Math.max(0.9, cam.baixo - 0.3); ceu.position.set(cam.x - l / 2, y0, 0); ceu.scale.set(l, topo - y0, 1); }
  tremor += dt; if (tremor > 0.14) { tremor = 0; U.quadro.value += 1; }
  passe = passe.filter((p) => { p.t += dt * 2.6; const k = 0.4 + p.t * 0.9; p.o.scale.set(k, k, 1); p.o.userData.some = 1 - p.t; if (p.t >= 1) J.ped.devolve(p.o, 'frente'); return p.t < 1; });
  parado += dt; const p = dica && parado > 2 ? dica() : null; mao.visible = aro.visible = !!p; if (p) { const b = Math.abs(Math.sin(J.t2 = (J.t2 ?? 0) + dt * 4)), s = Math.min(1.5, Math.max(1, cam.h / 6.5)); mao.position.set(p[0] + 0.12 * s, p[1] - (0.98 + 0.28 * b) * s, 0); mao.scale.set(0.92 * s, 0.92 * s, 1); aro.position.set(p[0], p[1], 0); const k = (0.55 + (1 - b) * 0.45) * s; aro.scale.set(k, k, 1); aro.userData.some = 0.35 + b * 0.65; }
}
function desenha(dt) { for (let i = J.pressa ?? 1; i > 0; i--) vive(dt); render.render(cena, cam.c); }
function quadro(agora) {
  const dt = Math.min(0.05, (agora - antes) / 1000 || 0.016); antes = agora; if (document.hidden) return; desenha(dt);
  // Aparelho mais simples: desenha com menos pontos, sem mudar o jogo.
  if (++contados > 60) { if (dt > 0.026) lentos++; if (contados % 90 === 0) { if (lentos > 40 && razao > 1) { razao = Math.max(1, razao - 0.35); ajusta(); } lentos = 0; } }
}
const erro = (x) => { console.error(x); $('#espera').hidden = false; $('#espera').classList.add('ruim'); $('#aviso').textContent = x.rede ? 'A internet falhou no meio do caminho.' : 'Este aparelho não conseguiu abrir o livro.'; $('#tentar').hidden = false; };
function comeca() { J.volta = (J.volta ?? 0) + 1; $('#pagina').className = ''; toca(null); calaBoca(); livro(J).catch(erro); }

async function abreLivro() {
  baixaVoz();
  render = new THREE.WebGPURenderer({ canvas: $('#cena'), antialias: true, forceWebGL: new URLSearchParams(location.search).has('gl') }); render.toneMapping = THREE.NoToneMapping; await render.init(); cena.background = new THREE.Color('#bfe9f2'); let n = 0; const barra = (p) => p.then((x) => { n++; $('#barra i').style.width = (n / 22) * 100 + '%'; return x; });
  await Promise.all([barra(openTinta()), barra(openGente()), ...['ceu', 'serra', 'colinas', 'campo', 'mato', 'mata', 'obra', 'sinais', 'feijao', 'chapeu', 'doce', 'ursos', 'cisne', 'dia', 'noite', 'quarto', 'parede-espaco', 'capas', 'm-livros'].map((f) => barra(openFolhas(f)))]); const resto = openFolhas('parede', 'casa', 'pagina');
  const at = (a, o) => { const x = new Ator(a, o); cena.add(x.base, x.sombra); return x; }; J.rafa = at(makeRafinha(), { alto: 2.42, voz: [330, 1.1] }); J.rafa.pisa = true; J.porcos = [0, 1, 2].map((i) => at(makePorco(i), { alto: [1.62, 1.70, 1.78][i], voz: [[520, 1.35], [450, 1.2], [390, 1.1]][i], pe: 0.75 })); J.lobo = at(makeLobo(), { alto: 2.72, voz: [140, 0.75], pe: 1.1 }); J.sofia = new Sofia(); J.ped.vivos.passarinho = () => { const o = figura('passarinho', 0, 0, { py: 0.5, z: 0 }); o.userData.fica = true; return o; }; J.todos = [J.rafa, ...J.porcos, J.lobo, J.sofia];
  ceu = faixa('ceu', { x0: 0, x1: 1, y: 0, h: 1, passo: 1, ordem: 0 }); cena.add(ceu); mao = peca('mao', 0, 0, { modo: 'frente', ordem: 95, px: 0.42 }); aro = peca('toque', 0, 0, { modo: 'frente', ordem: 94, py: 0.5 }); mao.visible = aro.visible = false; cena.add(aro, mao);
  addEventListener('resize', ajusta); ajusta(); await barra(resto); window.claude?.hot?.snapshot?.(() => ({ figurinhas: J.guarda() })); const h = window.claude?.hot?.data?.figurinhas; if (Array.isArray(h) && h.length > J.guarda().length) J.guarda(h.filter((i) => [0, 1, 2].includes(i)));
  comeca(); desenha(0.016); $('#espera').hidden = true; render.setAnimationLoop(quadro);
  // Voltar para a estante pede dedo parado em cima: esbarrão de criança não apaga a história.
  const c = $('#casa'); let conta = 0; const solta = () => { clearTimeout(conta); c.classList.remove('segura'); }; c.onpointerdown = () => { ligaSom(); c.classList.add('segura'); conta = setTimeout(() => { solta(); fx('pagina'); comeca(); }, 750); }; for (const n of ['pointerup', 'pointerleave', 'pointercancel']) c.addEventListener(n, () => { if (c.classList.contains('segura')) { solta(); const l = $('#legenda'); l.textContent = 'Segure a casinha para voltar aos livros'; l.classList.add('on'); const eu = (J.vezAviso = (J.vezAviso ?? 0) + 1); setTimeout(() => { if (eu === J.vezAviso && /^Segure/.test(l.textContent)) l.classList.remove('on'); }, 2200); } }); c.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); comeca(); } };
  for (const [q, n] of [['#antes', -1], ['#depois', 1]]) $(q).onclick = () => { ligaSom(); parado = 0; J.passa?.(n); };
  const s = $('#som'), poe = (m) => { mudo(m); s.classList.toggle('mudo', m); s.setAttribute('aria-pressed', String(m)); gaveta.poe('mudo', m); }; poe(gaveta.le('mudo', false)); s.onclick = () => { ligaSom(); poe(!s.classList.contains('mudo')); };
  window.livro = J; J.som = som; J.voz = () => ({ gravadas: som.gravadas ?? 0, faltam: [...semVoz] }); J.maozinha = () => (dica ? dica() : null); J.motor = () => (render.backend.isWebGPUBackend ? 'WebGPU' : 'WebGL 2'); J.razao = () => razao; J.info = () => render.info.render;
}
$('#tentar').onclick = () => location.reload();
abreLivro().catch(erro);
