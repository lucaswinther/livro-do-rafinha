// O leão e o ratinho: o leão deixa o ratinho ir embora, e um dia o pequenininho salva o grandão.
import { anima, espera, ate, estala, murcha, treme, pulinho, brota } from './palco.js';
import { figura } from './figura.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, poe, gotas, caes, vozes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, feliz, calmo, viagem } from './super.js';

export async function leaorato(J) { await soneca(J); await rede(J); await amigos(J); }

async function soneca(J) {
  let L, R; const { rafa } = J, X = 1.6; await J.pagina(() => { comodo(J, 'floresta'); L = gente(J, 'leao', X, -0.5, { s: 1.15, humor: 'dorme' }); L.userData.olha = -0.5; R = gente(J, 'rato', -1.0, -0.6); R.userData.olha = 0.7; rafa.poe(-3.6, -0.6, 0.6); olha(J, 0, 11.8); toca('ninar'); J.vive(() => { if (L.userData.humor === 'dorme' && Math.random() < 0.02) { J.ped.solta('zzz', X - 0.4, 2.8, { vx: 0.3, vy: 0.8, g: 0, vida: 1.6 }); } }); });
  fx('ronco'); await J.narra('O leão estava dormindo na floresta.'); J.narra('Chegou um ratinho sapeca! Toca nele!'); await vozes(J, [R], ['io']); const y = R.position.y; R.userData.olha = 0; await anima(0.8, (k, u) => { R.position.x = -1.0 + (X + 0.5) * k; R.position.y = y + 3.05 * k + Math.sin(Math.PI * u) * 0.8; }); fx('boing'); for (let i = 0; i < 3; i++) { fx('pulo'); await pulinho(R, 0.4); } await J.narra('Ele pulou bem na cabeça do leão!');
  fx('rugido'); L.userData.humor = ''; J.cam.treme = 0.5; const y1 = R.position.y; anima(0.6, (k, u) => { R.position.x = X - 0.5 - 2.4 * k; R.position.y = y1 - 3.05 * k + Math.sin(Math.PI * u) * 1.0; }).then(() => { R.userData.olha = 0.7; }); await J.narra('Quem me acordou?'); R.userData.humor = 'triste'; await J.narra('Desculpa, seu leão! Um dia eu ajudo você!'); L.userData.feliz = true; fx('risadao'); await J.narra('Você? Tão pequenininho?'); await J.narra('Tudo bem, ratinho! Pode ir brincar!'); R.userData.humor = ''; feliz(R); coracoes(J, -1.2, 1.2, 8); rafa.humor = 'festa'; await espera(0.9);
}

async function rede(J) {
  let L, R, n; const { rafa } = J, X = 1.7; await J.pagina(() => { comodo(J, 'floresta'); L = figura('leao', X, 0.1, { s: 1.0, humor: 'triste', sombra: false }); L.userData.olha = -0.3; n = O('rede-corda', X, -0.35, { s: 1.15, modo: 'frente', ordem: 8 }); J.chao.add(L, n); J.vive((t) => { if (!n.foi) { const g = Math.sin(t * 1.6) * 0.03; n.rotation.z = g; L.rotation.z = g; } }); R = gente(J, 'rato', -7.5, -0.6); R.userData.olha = 0.8; rafa.poe(-3.9, -0.6, 0.6); olha(J, 0, 12.2, 8); toca('ninar'); });
  fx('rugido'); await J.narra('Socorro! O leão ficou preso numa rede!'); await anda(R, -1.4, 5); J.narra('O ratinho veio ajudar! Toca nele!'); await toques(J, { x: -1.4, y: 0.1, lx: 1.2, ly: 1.3 }, 1, () => [-1.4, 0.1], () => { fx('io'); pulinho(R, 0.3); }); await espera(0.4); await anda(R, X - 2.3, 4); J.narra('Rói a corda, ratinho! Toca na rede!');
  await toques(J, { x: X, y: 1.2, lx: 2.2, ly: 1.9 }, [4, 0.6], () => [X, 1.3], () => { fx('nhac'); pulinho(R, 0.15, 0.3); for (let i = 0; i < 6; i++) J.ped.solta('migalha', X - 1.1 + acaso(-0.3, 0.3), 0.6, { vx: acaso(-1.5, 1.5), vy: acaso(1, 3), vida: 0.7 }); }); n.foi = true; fx('crac'); await espera(0.3); anima(0.5, (k) => { n.scale.set(1.15 + 0.4 * k, 1.15 * (1 - k * 0.97), 1); }).then(() => n.removeFromParent()); L.rotation.z = 0; await anima(0.4, (k) => { L.position.y = 0.1 - 0.6 * k; }, 'cai'); fx('pousa'); J.cam.treme = 0.4; L.userData.humor = ''; feliz(L, R); J.estrelas(X, 1.8, 18); toca('feliz'); fx('vitoria'); rafa.humor = 'festa'; await J.narra('Conseguiu! O leão está livre!');
}

async function amigos(J) {
  let L, R, G; const { rafa } = J, X = 0.9; await J.pagina(() => { comodo(J, 'floresta'); L = gente(J, 'leao', X, -0.5, { s: 1.15 }); L.userData.olha = -0.2; R = gente(J, 'rato', -1.6, -0.6); R.userData.olha = 0.6; G = [gente(J, 'passarinho', 3.9, 2.6, { s: 1.3 }), gente(J, 'elefante', 5.0, -0.35, { s: 0.85, z: -0.8 })]; G[1].userData.olha = -0.6; rafa.poe(-3.7, -0.6, 0.6); olha(J, 0.2, 12.6); toca('feliz'); });
  await J.narra('Obrigado, ratinho! Você é meu herói!'); coracoes(J, -0.4, 2, 12); J.narra('Toca no leão pra dar carona pro ratinho!'); await toques(J, { x: X, y: 1.0, lx: 1.7, ly: 1.6 }, 1, () => [X, 1.0], () => fx('pulo')); R.userData.olha = 0; await anima(0.8, (k, u) => { R.position.x = -1.6 + (X - 0.1 + 1.6) * k; R.position.y = -0.6 + 3.05 * k + Math.sin(Math.PI * u) * 0.8; }); fx('boing'); feliz(L, R, G); const y = [L.position.y, R.position.y]; for (let i = 0; i < 3; i++) { fx('passo'); await anima(0.4, (_, u) => { L.position.y = y[0] + Math.sin(Math.PI * u) * 0.35; R.position.y = y[1] + Math.sin(Math.PI * u) * 0.5; }); } fx('risada'); rafa.humor = 'festa'; await J.narra('Os dois viraram melhores amigos!'); await fimDeFesta(J, 'Amigo pequeno também ajuda muito!', 'Fim! Viva o leão e o ratinho!');
}
