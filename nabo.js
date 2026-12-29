// O nabo gigante: o Rafinha planta, o nabo cresce demais e a família toda puxa, até o pintinho ajudar.
import { anima, espera, ate, estala, murcha, treme, pulinho, brota } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, poe, gotas, caes, vozes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, feliz, calmo, viagem } from './super.js';

export async function nabo(J) { await planta(J); await puxa(J); await sopa(J); J.rafa.a.pose = null; }
const agarra = (a) => a.arms.forEach((m, i) => { m.rotation.set(-1.45, 0, (i ? 1 : -1) * -0.05); m.userData.bend(-0.1, 0); });

async function planta(J) {
  let m, b; const { rafa } = J, X = 1.2; rafa.a.pose = null; await J.pagina(() => { comodo(J, 'fazenda', [['arvore', -4.8, 0.1, 0.95, 18]]); m = O('montinho', X, -0.85, { s: 0.8, ordem: 60 }); J.chao.add(m); rafa.poe(-1.9, -0.55, 0.6); olha(J, 0, 11.5); toca('feliz'); });
  await J.narra('Hoje o Rafinha vai plantar um nabo!'); const s = poe(J, 'semente', X, 2.9, { s: 0.9, py: 0.5, modo: 'frente', ordem: 30 }); fx('estrela'); J.vive((t) => { if (!s.foi) s.position.y = 2.9 + Math.sin(t * 2) * 0.1; }); J.narra('Toca na sementinha pra plantar!'); await toques(J, { x: X, y: 2.9, lx: 1.2, ly: 1.2 }, 1, () => [X, 2.9], () => fx('pega')); s.foi = true; await leva(s, X, -0.4, 0.7, 0.8, 0.45); fx('pousa'); await murcha(s, 0.2); treme(m, 0.05);
  const w = poe(J, 'regador', X + 1.2, 2.9, { s: 1.05, py: 0.5, modo: 'frente', ordem: 40 }); J.narra('Agora um pouco de água! Toca no regador!'); await toques(J, { x: X + 1.2, y: 2.9, lx: 1.6, ly: 1.3 }, 1, () => [X + 1.2, 2.8], () => fx('pega')); await anima(0.4, (k) => { w.rotation.z = 0.5 * k; }); fx('agua'); await anima(1.5, () => { if (Math.random() < 0.6) gotas(J, X, 1.9, 1, 0.2, 0.4); }); murcha(w);
  b = O('nabinho', X, -0.45, { s: 0.9, ordem: 58 }); J.chao.add(b); fx('boing'); await brota(b); await J.narra('Olha! Nasceu uma folhinha!'); J.narra('Toca nela pra crescer!'); await toques(J, { x: X, y: 0.3, lx: 1.6, ly: 1.4 }, [4, 0.7], () => [X, 0.4], (n) => { fx('boing'); const a = b.scale.x, z = 0.9 + n * 0.45; anima(0.5, (k) => { b.scale.setScalar(a + (z - a) * k); }, 'mola'); treme(m, 0.04, 0.4); J.estrelas(X, 1 + n * 0.3, 6); }); await espera(0.7);
  rafa.humor = 'festa'; fx('vitoria'); J.cam.treme = 0.3; await J.narra('Nossa! O nabo ficou gigante!');
}

async function puxa(J) {
  let b, m, G = []; const { rafa } = J, X = 4.0, F = { v: 0 }; await J.pagina(() => { comodo(J, 'fazenda'); b = O('nabinho', X, -0.5, { s: 2.3, ordem: 58 }); m = O('montinho', X, -0.95, { s: 1.0, ordem: 60 }); J.chao.add(b, m); rafa.poe(2.5, -0.6, 1.5); rafa.a.pose = agarra; olha(J, 0, 13); toca('corre'); J.vive(() => { rafa.x = 2.5 - F.v * 0.22; G.forEach((g) => { if (g.no) { g.position.x = g.no - F.v * 0.22; g.userData.forca = F.v; } }); b.rotation.z = F.v * 0.16; }); });
  const forca = async () => { for (let i = 0; i < 3; i++) { fx(i < 2 ? 'barriga' : 'inspira'); await anima(0.35, (k) => { F.v = k; }); treme(m, 0.03, 0.3); await anima(0.3, (k) => { F.v = 1 - k * 0.8; }); } F.v = 0; };
  J.narra('Vamos tirar o nabo da terra! Toca nele!'); await toques(J, { x: X, y: 1.2, lx: 1.6, ly: 1.9 }, 1, () => [X, 1.3], () => fx('pega')); await forca(); fx('ops'); await J.narra('Ih… o nabo nem se mexeu!');
  const vem = async (nomes, xs, fala, som) => { const L = nomes.map((n, i) => { const g = figura(n, -9 - i * 1.5, -0.5 - i * 0.05, { z: -0.4 + i * 0.1 }); J.chao.add(g); g.userData.olha = 1.35; return g; }); await Promise.all(L.map((g, i) => anda(g, xs[i], 6))); J.narra(fala); await toques(J, { x: (xs[0] + xs.at(-1)) / 2, y: 0.7, lx: 1.0 + (xs.length - 1) * 0.9, ly: 1.8 }, 1, () => [xs[0], 0.7], () => { fx(som); }); L.forEach((g, i) => { g.no = xs[i]; g.userData.puxa = true; G.push(g); }); await espera(0.3); };
  await vem(['papai'], [0.9], 'O papai veio ajudar! Toca no papai!', 'pulo'); await forca(); await J.narra('Puxa, puxa! Ainda não saiu!'); await vem(['mamae'], [-0.8], 'A mamãe também! Toca na mamãe!', 'pulo'); await forca(); await vem(['caramelo', 'tigrada'], [-2.5, -4.0], 'A Paçoca e a Panqueca! Toca nelas!', 'au'); await forca(); await J.narra('Que nabo teimoso!');
  await vem(['patinho-amarelo'], [-5.15], 'O patinho pequenininho quer ajudar! Toca nele!', 'qua'); await J.narra('Todo mundo junto! Um, dois, três!'); await forca();
  fx('risadao'); J.cam.treme = 0.6; b.removeFromParent(); const n = O('nabo', X, -1.2, { s: 0.8, ordem: 57 }); J.chao.add(n); fumaca(J, X, 0, 14, 1.2); fx('boing'); rafa.a.pose = null; G.forEach((g, i) => { g.no = 0; g.userData.puxa = false; pulinho(g, 0.5 + i * 0.05); }); await anima(1.0, (k, u) => { n.position.y = -1.2 + 0.3 * k + Math.sin(Math.PI * u) * 2.6; n.rotation.z = -Math.PI * 2 * k; }); n.rotation.z = 0; fx('pousa'); J.cam.treme = 0.5; J.estrelas(X, 2, 18); feliz(G); rafa.olha = 0.3; rafa.humor = 'festa'; fx('vitoria'); await J.narra('Saiu! O nabo gigante saiu!');
}

async function sopa(J) {
  let G, s; const { rafa, sofia: so } = J; rafa.a.pose = null; await J.pagina(() => { comodo(J, 'fazenda', [['arvore', -5.0, 0.2, 0.9, 18]]); J.chao.add(O('mesa', 0.6, -1.35, { s: 0.75, modo: 'frente', ordem: 6 })); s = O('sopeira', 0.6, -0.12, { s: 0.6, modo: 'frente', ordem: 8 }); J.chao.add(s); G = [gente(J, 'papai', -1.2, -0.4), gente(J, 'mamae', 2.6, -0.4), ...caes(J, -5.0, -0.75, 1.4)]; const p = gente(J, 'patinho-amarelo', 4.9, -0.5); p.userData.olha = -0.6; G.push(p); rafa.poe(0.6, -0.35, 0); so.poe(J.cena, 3.9, -1.2, 1.15); olha(J, 0, 13); toca('feliz'); J.vive(() => { if (Math.random() < 0.08) J.ped.solta('fumaca', 0.6 + acaso(-0.5, 0.5), 0.7, { vy: 1, g: 0, vida: 1.1, s: 0.4, cresce: 0.5 }); }); });
  J.narra('O nabo virou uma sopa quentinha! Toca na sopa!'); await toques(J, { x: 0.6, y: 0.4, lx: 1.6, ly: 1.1 }, [3, 0.7], () => [0.6, 0.4], (n) => { fx('nhac'); treme(s, 0.05, 0.4); coracoes(J, [-1.2, 2.6, 0.6][n - 1], 2.4, 6); }); so.alegra(9); feliz(G); rafa.humor = 'festa'; await J.narra('Hum! Que sopa gostosa!'); await fimDeFesta(J, 'Até quem é pequenininho ajuda muito!', 'Fim! Viva o nabo gigante!');
}
