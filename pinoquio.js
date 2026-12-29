// Pinóquio: o boneco de madeira que ganha vida, aprende a falar a verdade, salva o vovô Gepeto e vira menino.
import { anima, espera, ate, estala, murcha, treme, pulinho, brota } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, poe, gotas, caes, vozes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, feliz, calmo, viagem } from './super.js';

import { clima } from './historia.js';

export async function pinoquio(J) { await tronco(J); await magia(J); await nariz(J); await baleia(J); await menino(J); }
const some = (J, x, y, n = 16) => { fumaca(J, x, y, n, 0.9); J.estrelas(x, y + 0.4, 16); };

async function tronco(J) {
  let g, t; const { rafa } = J, X = 0.6; await J.pagina(() => { comodo(J, 'oficina'); t = O('tronco-madeira', X, -0.65, { s: 1.15, ordem: 60 }); J.chao.add(t); g = gente(J, 'gepeto', 3.2, -0.4); g.userData.olha = -0.5; rafa.poe(-2.4, -0.6, 0.6); olha(J, 0.2, 11.6, 7.9); toca('feliz'); });
  await J.narra('Esse é o vovô Gepeto! Ele faz brinquedos.'); await J.narra('Vou fazer um menino de madeira!'); const m = poe(J, 'martelinho', X + 0.9, 2.2, { s: 0.85, py: 0.5, modo: 'frente', ordem: 30 }); J.narra('Toca na madeira pra ajudar!'); await toques(J, { x: X, y: 0.3, lx: 1.9, ly: 1.6 }, [4, 0.7], () => [X, 0], (n) => { anima(0.35, (k, u) => { m.rotation.z = Math.sin(Math.PI * u) * 1.0; m.position.y = 2.2 - Math.sin(Math.PI * u) * 1.1; }); espera(0.17).then(() => { fx('martelo'); treme(t, 0.06, 0.4); for (let i = 0; i < 7; i++) J.ped.solta('migalha', X + acaso(-0.8, 0.8), 0.2, { vx: acaso(-2, 2), vy: acaso(1, 4), vida: 0.8 }); if (n === 4) J.estrelas(X, 0.6, 10); }); });
  await espera(0.6); murcha(m); some(J, X, 0.2, 22); t.removeFromParent(); const p = figura('pinoquio', X, -0.6); p.userData.quieto = true; p.userData.olha = 0; J.chao.add(p); fx('boing'); estala(p); await espera(0.6); feliz(g); rafa.humor = 'festa'; fx('vitoria'); await J.narra('Que lindo! O nome dele é Pinóquio!');
}

async function magia(J) {
  let p, f; const { rafa } = J, X = 0.2; await J.pagina(() => { comodo(J, 'oficina', [], '#b9bdf0'); p = figura('pinoquio', X, -0.6, { humor: 'dorme' }); p.userData.olha = 0.1; J.chao.add(p); rafa.poe(-2.8, -0.6, 0.6); olha(J, 0.2, 11.4, 7.6); toca('ninar'); });
  await J.narra('De noite, apareceu uma fada!'); f = figura('fada', 3.0, 6, { sombra: false }); f.userData.olha = -0.5; J.chao.add(f); fx('estrela'); J.vive((t) => { f.position.y = (f.alto ?? 6) + Math.sin(t * 2) * 0.1; if (Math.random() < 0.15) brilho(J, f.position.x, f.position.y + 1.4, 1); }); await anima(1.6, (k) => { f.alto = 6 - 6.0 * k; }); const v = poe(J, 'varinha', 1.7, 1.9, { s: 0.85, modo: 'frente', ordem: 30 }); v.rotation.z = 0.3; J.narra('Toca na varinha mágica!'); await toques(J, { x: 1.5, y: 2.9, lx: 1.4, ly: 1.4 }, 1, () => [1.4, 3.0], () => fx('estrela')); await anima(0.7, (k, u) => { v.rotation.z = 0.3 + Math.sin(Math.PI * u * 2) * 0.6; }); for (let i = 0; i < 12; i++) { brilho(J, 1.4 + (X - 1.4) * i / 11, 3.0 - 2.0 * i / 11, 3); await espera(0.05); }
  fx('vitoria'); some(J, X, 0.8); clima('#ffffff', 1.0); p.userData.humor = ''; feliz(p); pulinho(p, 0.6); toca('feliz'); rafa.humor = 'festa'; await J.narra('Oi! Eu estou vivo!'); calmo(p); p.userData.olha = 0.7; await J.narra('Fale sempre a verdade, Pinóquio!'); fx('assobio'); await J.narra('Aí você vai virar um menino de verdade!');
}

async function nariz(J) {
  let p, g, b; const { rafa } = J, X = 0.3, cresce = async (z) => { const a = p.userData.nariz ?? 0.14; fx('boing'); await anima(0.8, (k) => { p.userData.nariz = a + (z - a) * k; }, 'mola'); }; await J.pagina(() => { comodo(J, 'oficina'); p = gente(J, 'pinoquio', X, -0.6, { s: 1.15 }); p.userData.olha = 0.9; g = gente(J, 'gepeto', -1.9, -0.4); g.userData.olha = 0.6; J.chao.add(O('mesa', 3.7, -1.2, { s: 0.5, modo: 'frente', ordem: 6 }), O('prato', 3.7, -0.42, { s: 0.6, modo: 'frente', ordem: 8 })); for (let i = 0; i < 3; i++) J.chao.add(O('confeito', 3.4 + i * 0.3, -0.36, { s: 0.14, modo: 'frente', ordem: 10 + i })); rafa.poe(-3.9, -0.6, 0.6); olha(J, 0, 11.8, 7.9); toca('feliz'); });
  fx('ops'); await J.narra('Ué! Cadê o bolo do vovô?'); await J.narra('Não fui eu!'); await cresce(0.75); await J.narra('Ih! O nariz dele cresceu!'); await J.narra('Foi… foi o passarinho!'); await cresce(1.5); fx('risada'); await J.narra('Cresceu mais ainda!'); p.userData.humor = 'triste';
  J.narra('Toca no Pinóquio pra ele falar a verdade!'); await toques(J, { x: X + 0.4, y: 0.8, lx: 1.7, ly: 1.7 }, 1, () => [X, 0.9], () => fx('plim')); await J.narra('Fui eu! Desculpa, vovô!'); fx('sopro'); const a = p.userData.nariz; await anima(0.9, (k) => { p.userData.nariz = a + (0.14 - a) * k; }); fx('estrela'); J.estrelas(X + 0.4, 1.4, 14); p.userData.humor = ''; feliz(p, g); coracoes(J, -0.8, 2.8, 12); rafa.humor = 'festa'; await J.narra('O nariz voltou! Falar a verdade é bom!');
}

async function baleia(J) {
  let w, p, g, b; const { rafa } = J; await J.pagina(() => { comodo(J, 'mar-alto'); w = O('baleia', 2.7, -1.5, { s: 1.35, ordem: 40 }); b = O('balsa', -2.6, -1.35, { s: 1.05, modo: 'frente', ordem: 4 }); J.chao.add(w, b); p = figura('pinoquio', -1.7, -0.95, { sombra: false, s: 0.85 }); p.userData.olha = 0.9; J.chao.add(p); rafa.poe(-3.4, -0.95, 0.7); rafa.semSombra = true; olha(J, 0, 12.4); toca('corre'); J.vive((t) => { const y = Math.sin(t * 1.7) * 0.08; b.position.y = -1.35 + y; p.position.y = rafa.y = -0.9 + y; if (!w.foi) w.position.y = -1.5 + Math.sin(t * 1.2) * 0.12; }); });
  await J.narra('O vovô Gepeto foi pescar e sumiu!'); fx('bolha'); await J.narra('Ele está na barriga da baleia!'); rafa.semSombra = false;
  let v; await J.pagina(() => { comodo(J, 'barriga'); g = gente(J, 'gepeto', 2.5, -0.45); g.userData.olha = -0.6; p = gente(J, 'pinoquio', 0.2, -0.6); p.userData.olha = 0.7; rafa.poe(-2.4, -0.6, 0.6); olha(J, 0, 11.4, 7.6); toca('feliz'); v = 0; }); feliz(g); coracoes(J, 1.4, 2.6, 8); await J.narra('Vovô! A gente achou você!'); calmo(g); J.narra('Faz cosquinha na barriga da baleia! Toca, toca!'); await toques(J, { x: 0, y: 1.5, lx: 6, ly: 4 }, [4, 0.7], () => [0, 3.0], () => { fx('risada'); J.cam.treme = 0.4; coracoes(J, acaso(-3, 3), 3, 4); for (const q of [p, g]) pulinho(q, 0.4); rafa.pula(rafa.x, rafa.y, { h: 0.6, quieto: true }); }); await espera(0.7); fx('risadao'); J.cam.treme = 0.8; await J.narra('Atchim!');
  await J.pagina(() => { comodo(J, 'mar-alto'); w = O('baleia', 2.9, -1.5, { s: 1.35, ordem: 40 }); b = O('balsa', -2.2, -1.35, { s: 1.35, modo: 'frente', ordem: 4 }); J.chao.add(w, b); g = figura('gepeto', 2.4, 1, { sombra: false, s: 0.8 }); p = figura('pinoquio', 2.4, 1, { sombra: false, s: 0.85 }); J.chao.add(g, p); rafa.poe(2.4, 1, 0.4); rafa.semSombra = true; olha(J, 0, 12.4); toca('corre'); }); fx('splash'); gotas(J, 2.2, 1.5, 30, 0.6, 4); await Promise.all([[(x, y) => { g.position.x = x; g.position.y = y; }, -0.9], [(x, y) => { p.position.x = x; p.position.y = y; }, -2.2], [(x, y) => { rafa.x = x; rafa.y = y; }, -3.4]].map(([f, x1], i) => anima(1.1 + i * 0.15, (k, u) => f(2.4 + (x1 - 2.4) * u, 1 + (-0.85 - 1) * u + Math.sin(Math.PI * u) * 2.8), 'reto'))); fx('pousa'); feliz(g, p); pulinho(w, 0.3); rafa.humor = 'festa'; fx('vitoria'); J.confete(-2, 20); await J.narra('Ela espirrou e todo mundo saiu!'); rafa.semSombra = false;
}

async function menino(J) {
  let p, g, f; const { rafa } = J, X = 0.6; await J.pagina(() => { comodo(J, 'oficina'); p = figura('pinoquio', X, -0.6); p.userData.olha = 0.1; J.chao.add(p); g = gente(J, 'gepeto', -1.6, -0.4); g.userData.olha = 0.5; f = figura('fada', 3.1, -0.1, { sombra: false }); f.userData.olha = -0.5; J.chao.add(f); J.vive((t) => { f.position.y = 0 + Math.sin(t * 2) * 0.1; if (Math.random() < 0.15) brilho(J, 3.1, 1.6, 1); }); rafa.poe(-3.7, -0.6, 0.6); olha(J, 0, 11.8, 7.9); toca('ninar'); });
  await J.narra('Você foi corajoso e falou a verdade!'); const v = poe(J, 'varinha', 1.9, 2.0, { s: 0.85, modo: 'frente', ordem: 30 }); v.rotation.z = 0.3; J.narra('Toca na varinha mágica!'); await toques(J, { x: 1.7, y: 3.0, lx: 1.4, ly: 1.4 }, 1, () => [1.6, 3.1], () => fx('estrela')); await anima(0.7, (k, u) => { v.rotation.z = 0.3 + Math.sin(Math.PI * u * 2) * 0.6; }); some(J, X, 0.8, 26); p.solta(); p.removeFromParent(); p = gente(J, 'menino', X, -0.6); p.userData.olha = 0; estala(p); murcha(v); fx('vitoria'); toca('festa'); J.confete(X, 26); feliz(p, g, f); rafa.humor = 'festa'; await J.narra('Virei um menino de verdade!'); coracoes(J, -0.4, 2.8, 14); await fimDeFesta(J, 'E o vovô Gepeto ganhou um netinho!', 'Fim! Viva o Pinóquio!');
}
