// O Saci: um redemoinho leva os brinquedos, o Rafinha procura nas moitas e descobre um amigo sapeca de uma perna só.
import { anima, espera, ate, estala, murcha, treme, pulinho, brota } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, poe, gotas, caes, vozes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, feliz, calmo, viagem } from './super.js';


export async function saci(J) { await vento(J); await moitas(J); await peneira(J); await pula(J); }
const gira = (J, w) => J.vive((t) => { if (!w.parent) return; w.scale.x = w.scale.y * (1 + Math.sin(t * 14) * 0.10); w.rotation.z = Math.sin(t * 5) * 0.07; if (Math.random() < 0.25) J.ped.solta('folha', w.position.x + acaso(-1, 1), w.position.y + acaso(0.5, 3), { vx: acaso(-2, 2), vy: acaso(0.5, 2), g: 0.5, vida: 0.9, s: 0.3 }); });

async function vento(J) {
  let K, w; const { rafa } = J; await J.pagina(() => { comodo(J, 'floresta'); K = [['bola-circo', 0.0, 0.6], ['carrinho', 1.9, 0.7], ['ursinho', 3.8, 0.75]].map(([n, x, s], i) => { const o = O(n, x, -0.8, { s, ordem: 60 + i }); J.chao.add(o); J.enfeite(o, () => { fx('plim'); treme(o, 0.08); }); return o; }); rafa.poe(-2.2, -0.6, 0.6); olha(J, 0.2, 11.8); toca('feliz'); });
  await J.narra('O Rafinha estava brincando na floresta.'); fx('vento'); w = O('redemoinho', 8, -0.7, { s: 1.0, ordem: 70 }); J.chao.add(w); gira(J, w); toca('corre'); anima(1.2, (k) => { w.position.x = 8 - 3.2 * k; }); await J.narra('Olha! Um redemoinho!'); const L = [...K].reverse(); await anima(2.2, (k, u) => { w.position.x = 4.8 - 5.0 * k; L.forEach((o, i) => { if (!o.vai && w.position.x < o.position.x + 0.2) { o.vai = 1; fx('puf'); const a = o.scale.y; J.vive((t) => { o.position.x = w.position.x + Math.sin(t * 7 + i * 2) * 0.8; o.position.y = 0.2 + i * 0.75; o.rotation.z += 0.1; o.scale.setScalar(a * 0.7); }); } }); }, 'reto'); fx('vento'); await anima(1.0, (k) => { w.position.x = -0.2 + 10 * k; }); rafa.olha = 1; fx('ops'); await J.narra('Ele levou todos os brinquedos!'); fx('risada'); await J.narra('Quem será que está rindo?');
}

async function moitas(J) {
  let M, S, B = []; const { rafa } = J; await J.pagina(() => { comodo(J, 'floresta'); M = [-0.9, 1.5, 3.9].map((x, i) => { const o = O('moita', x, -1.0, { s: 1.15, ordem: 60 + i }); J.chao.add(o); return { o, x, y: 0 }; }); rafa.poe(-3.4, -0.6, 0.6); olha(J, 0.2, 11.8); toca('feliz'); J.vive((t) => M.forEach((m, i) => { if (!m.foi && !m.o.userData.treme) m.o.rotation.z = Math.max(0, Math.sin(t * 2.4 + i * 2)) * Math.sin(t * 24) * 0.02; })); });
  await J.narra('Tem alguém escondido nas moitas!'); J.narra('Vamos procurar! Toca nas moitas!'); let n = 0, vez = Promise.resolve(); const sobe = async (f, x, d = 0.6) => { f.position.x = x; J.chao.add(f); await anima(d, (k) => { f.position.y = -1.0 + 1.1 * k; }, 'mola'); };
  await todas(J, M, (m) => (vez = vez.then(async () => { const i = n++; treme(m.o, 0.08, 0.5); fx('folha'); for (let q = 0; q < 6; q++) J.ped.solta('folha', m.x, 0.2, { vx: acaso(-2, 2), vy: acaso(1, 3), vida: 1, s: 0.32 }); if (i < 2) { const f = figura(['gato', 'caramelo'][i], m.x, -1.0, { sombra: false, z: -0.9 }); f.userData.olha = 0; B.push(f); await sobe(f, m.x); feliz(f); fx(['miau', 'au'][i]); await J.narra(['É um gatinho!', 'É a Paçoca!'][i]); } else { S = figura('saci', m.x, -1.0, { sombra: false, z: -0.9 }); S.userData.olha = 0; await sobe(S, m.x, 0.7); feliz(S); fx('risadao'); J.confete(m.x, 16); } })), 1.05);
  rafa.humor = 'festa'; await J.narra('Achamos! É o Saci!'); const x = S.position.x; anima(0.8, (k, u) => { S.position.x = x + (-1.9 - x) * k; S.position.y = 0.1 - 0.7 * k + Math.sin(Math.PI * u) * 1.8; S.position.z = 0.3; }, 'reto'); fx('pulo'); await espera(0.9); fx('pousa'); S.userData.olha = 0.2; await J.narra('Ele tem gorro vermelho e pula numa perna só!');
}

async function peneira(J) {
  let w, S, p, K; const { rafa } = J, X = 1.8; await J.pagina(() => { comodo(J, 'floresta'); w = O('redemoinho', X, -0.8, { s: 1.0, ordem: 70 }); J.chao.add(w); gira(J, w); K = ['bola-circo', 'carrinho', 'ursinho'].map((n, i) => { const o = O(n, X, 0, { s: [0.42, 0.5, 0.5][i], py: 0.5, modo: 'frente', ordem: 10 + i }); J.chao.add(o); J.vive((t) => { if (!o.foi) { o.position.set(X + Math.sin(t * 4 + i * 2.1) * 1.0, 0.5 + i * 0.85, 0); o.rotation.z = Math.sin(t * 5 + i) * 0.5; } }); return o; }); rafa.poe(-3.2, -0.6, 0.6); olha(J, 0, 11.6, 7.6); toca('corre'); });
  await J.narra('O Saci entrou no redemoinho!'); p = poe(J, 'peneira', -1.2, 3.0, { s: 0.85, py: 0.5, modo: 'frente', ordem: 40 }); fx('estrela'); J.vive((t) => { if (!p.foi) p.position.y = 3 + Math.sin(t * 2) * 0.1; }); J.narra('A peneira segura o vento! Toca na peneira!'); await toques(J, { x: -1.2, y: 3.0, lx: 1.4, ly: 1.4 }, 1, () => [-1.2, 3], () => fx('pega')); p.foi = true; await leva(p, X, 2.2, 0.7, 1.4, 1.2); fx('sopro'); await anima(0.6, (k) => { w.scale.setScalar(1 - 0.95 * k); p.position.y = 2.2 - 1.4 * k; }); w.removeFromParent(); murcha(p, 0.3); some_(J, X); S = gente(J, 'saci', X, -0.6); S.userData.olha = -0.5; estala(S); fx('puf');
  K.forEach((o, i) => { o.foi = true; o.rotation.z = 0; leva(o, -1.6 + i * 1.0, -0.35, 0.7, 1.4, [0.5, 0.6, 0.6][i]); }); await espera(0.8); fx('pousa'); feliz(S); await J.narra('Ha, ha, ha! Vocês me pegaram!'); calmo(S); await J.narra('Eu só queria brincar com alguém!'); coracoes(J, 0, 2.4, 10); rafa.humor = 'festa'; await J.narra('Então vem brincar com a gente!');
}
const some_ = (J, x) => { fumaca(J, x, 0.6, 18, 0.9); J.estrelas(x, 1.2, 14); };

async function pula(J) {
  let S, C; const { rafa } = J; await J.pagina(() => { comodo(J, 'floresta'); S = gente(J, 'saci', 1.3, -0.6); S.userData.olha = -0.2; C = caes(J, 3.0, -0.6, 1.7); C.forEach((c) => { c.userData.olha = -0.6; }); J.chao.add(O('bola-circo', -3.8, -1.0, { s: 0.6, ordem: 60 })); rafa.poe(-1.5, -0.6, 0.3); olha(J, 0.2, 12); toca('festa'); });
  J.narra('Vamos pular numa perna só! Toca no Saci!'); await toques(J, { x: 0, y: 0.8, lx: 2.8, ly: 1.7 }, [6, 0.6], () => [1.3, 0.8], (n) => { fx(n % 2 ? 'boing' : 'pulo'); pulinho(S, 0.8); rafa.a.pose = (a) => { a.legs[0].rotation.x = -0.75; a.legs[0].userData.bend(1.3, 0); }; rafa.pula(rafa.x, rafa.y, { h: 0.7, d: 0.45, quieto: true }); if (n > 3) C.forEach((c) => pulinho(c, 0.3)); J.confete(0, 5); }); await espera(0.8); rafa.a.pose = null; feliz(S, C); rafa.humor = 'festa'; await J.narra('Que divertido! De novo!'); await fimDeFesta(J, 'O Saci é sapeca, mas é muito legal!', 'Fim! Viva o Saci!');
}
