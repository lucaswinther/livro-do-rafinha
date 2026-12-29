// Escovar os dentes: subir no banquinho, pôr a pasta, espantar os bichinhos da sujeira e sorrir.
import { anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { O, comodo, olha, leva, gotas, bolhas, poe, fimDeFesta } from './comodo.js';

export async function dentes(J) { await banquinho(J); await pasta(J); await bocona(J); await bochecha(J); await irma(J); }
const PX = 1.2;
function pia(J) { comodo(J, 'banheiro', [['janela-b', -3.8, 3.0, 0.9], ['toalha', 4.7, 1.3, 0.95]]); J.chao.add(O('espelho', PX, 2.75, { s: 1.05, ordem: 38 }), O('gabinete', PX, -0.6, { s: 1.05, ordem: 40 })); }

async function banquinho(J) {
  let b, e; const { rafa } = J, BX = -0.95; await J.pagina(() => { pia(J); b = O('banquinho', BX, -0.8, { s: 1.05, ordem: 42 }); e = O('escova', PX + 0.75, 1.62, { s: 0.5, py: 0.5, modo: 'frente', ordem: 5 }); e.rotation.z = 0.5; J.chao.add(b, O('copo', PX + 0.8, 1.02, { s: 0.75, ordem: 46 }), e); rafa.poe(-3.4, -0.55, 0.8); olha(J); toca('feliz'); });
  await J.narra('O Rafinha comeu tudo! Agora é hora de escovar os dentes!'); J.narra('Sobe no banquinho! Toca nele!'); await toques(J, { x: BX, y: 0.1, lx: 1.2, ly: 1.2 }, 1, () => [BX, 0], () => fx('plim')); await rafa.vai(BX - 1.2, 3); await rafa.pula(BX, 0.0, { h: 0.8, d: 0.5 }); rafa.olha = 0.8; treme(b, 0.04, 0.3); J.estrelas(BX, 0.4, 7);
  J.narra('Agora pega a escova!'); await toques(J, { x: PX + 0.75, y: 1.6, lx: 1.1, ly: 1.1 }, 1, () => [PX + 0.75, 1.7], () => fx('pega')); rafa.cue('pega'); await leva(e, BX + 0.55, 1.25, 0.7, 0.9, 0.6); fx('estrela'); J.estrelas(BX + 0.5, 1.3, 8); await espera(0.4);
}

async function pasta(J) {
  let e, t, g; await J.pagina(() => { comodo(J, 'banheiro'); e = O('escova-lado', 0.9, 0.35, { s: 1.35, ordem: 40 }); t = O('pasta', -1.9, 2.9, { s: 1.2, py: 0.5, modo: 'frente', ordem: 12 }); g = O('pasta-gota', -0.96, 1.12, { s: 0.01, ordem: 42 }); J.chao.add(O('bancada', 0, -2.2, { s: 1.5, ordem: 38 }), e, g, t); t.rotation.z = 0.25; g.visible = false; olha(J, 0, 8, 5.6); J.cam.pe = -1.3; toca('feliz'); });
  J.narra('Aperta a pasta! Só um pouquinho!'); await toques(J, { x: -1.7, y: 2.8, lx: 1.4, ly: 1.5 }, 3, () => [-1.9, 2.8], (k) => { fx('bolha'); g.visible = true; const a = g.scale.x, y = t.scale.y; anima(0.35, (q) => g.scale.setScalar(a + (k * 0.45 - a) * q)); anima(0.35, (_, u) => { t.scale.y = y * (1 - Math.sin(Math.PI * u) * 0.12); }, 'reto'); }); await espera(0.4); leva(t, -6.5, 3.4, 0.8, 0.4); fx('vitoria'); J.estrelas(-0.96, 1.5, 12); await J.narra('Pronto! Escova com pasta!');
}

/** A boca bem grande: cada dente sujo tem um bichinho, que vai embora quando o dente brilha. */
const DX = [-1.72, -0.58, 0.58, 1.72], CIMA = 2.62, BAIXO = 0.82;
async function bocona(J) {
  let esc, D; await J.pagina(() => { comodo(J, 'banheiro', [], '#ffeef0'); const f = J.chao; f.add(O('boca-fundo', 0, 1.72, { s: 1.2, py: 0.5, ordem: 40 }), O('lingua', 0, 0.42, { s: 1.25, ordem: 41 })); const mk = (x, i, cima) => { const y = cima ? CIMA : BAIXO, o = O('dente', x, y, { s: 1.04, py: 0.5, ordem: 44 }); if (!cima) o.scale.y *= -1; f.add(o); const suja = O('sujeira', x, y - (cima ? 0.08 : -0.08), { s: 0.95, py: 0.5, ordem: 46 }); f.add(suja); return { x, y, o, suja, cima, i }; }; D = [...DX.map((x, i) => mk(x, i, true)), ...DX.map((x, i) => mk(x, i, false))];
    f.add(O('boca-labio', 0, 1.72, { s: 1.2, py: 0.5, ordem: 50 })); const B = ['bicho-verde', 'bicho-roxo', 'bicho-laranja', 'bicho-verde']; [[0, 0], [3, 1], [5, 2], [6, 3]].forEach(([d, n]) => { const k = D[d], b = O(B[n], k.x, k.y + (k.cima ? -0.42 : 0.42), { s: 0.8, py: 0.5, ordem: 55 }); f.add(b); k.bicho = b; J.vive((t) => { if (!b.userData.foi) { b.rotation.z = Math.sin(t * 3 + n) * 0.14; b.position.y = k.y + (k.cima ? -0.42 : 0.42) + Math.abs(Math.sin(t * 2.6 + n)) * 0.1; } }); J.enfeite(b, () => { fx('risada'); }); });
    esc = O('escova-lado', 5, 1.7, { s: 0.95, modo: 'frente', ordem: 20, px: 0.17, py: 0.6 }); f.add(esc); olha(J, 0, 7.6, 5.9); J.cam.pe = -1.25; toca('lava'); });
  await J.narra('Ih! Tem bichinhos da sujeira nos dentes!'); let k = null, passa = 0; J.vive((t, dt) => { passa = Math.max(0, passa - dt); const X = k ? k.x : 4.2, Y = k ? k.y + (k.cima ? -0.1 : 0.25) : 0.4; esc.position.x += (X + (passa ? Math.sin(t * 22) * 0.28 : 0.15) - esc.position.x) * Math.min(1, dt * 14); esc.position.y += (Y - esc.position.y) * Math.min(1, dt * 12); });
  const escova = async (l) => { J.emenda = true; for (const d of l) { k = d; J.esfrega = true; await toques(J, { x: d.x, y: d.y, lx: 1.2, ly: 1.2 }, [3, 0.4], () => [d.x, d.y], (n) => { passa = 0.45; fx('bolha'); bolhas(J, d.x, d.y, 3, 0.4); const a = d.suja.userData.some, b = 1 - n / 3; anima(0.25, (q) => { d.suja.userData.some = a + (b - a) * q; }); }); d.suja.visible = false; fx('estrela'); J.estrelas(d.x, d.y, 7); if (d.bicho) { const b = d.bicho; b.userData.foi = true; fx('boing'); leva(b, d.x < 0 ? -7 : 7, 4.4, 1.0, 1.6).then(() => b.removeFromParent()); } } J.esfrega = J.emenda = false; };
  J.narra('Escova os dentes de cima!'); await escova(D.slice(0, 4)); await J.narra('Tchau, bichinhos! Vão embora!'); J.narra('Agora os de baixo!'); await escova(D.slice(4).reverse()); k = { x: 0.1, y: 0.95, cima: false }; J.narra('E a língua também!'); J.esfrega = true; await toques(J, { x: 0, y: 0.9, lx: 2, ly: 1.2 }, 4, () => [0, 0.95], () => { passa = 0.45; fx('bolha'); bolhas(J, 0, 1.0, 4, 0.8); }); J.esfrega = false; k = null; fx('vitoria'); D.forEach((d, i) => espera(i * 0.1).then(() => { pulinho(d.o, 0.08, 0.3); J.estrelas(d.x, d.y, 4); })); await J.narra('Uau! Brilhando!');
}

async function bochecha(J) {
  let c; const { rafa } = J, BX = -0.95; await J.pagina(() => { pia(J); J.chao.add(O('banquinho', BX, -0.8, { s: 1.05, ordem: 42 })); c = O('copo', PX + 0.3, 1.02, { s: 0.95, modo: 'frente', ordem: 5 }); J.chao.add(c); rafa.poe(BX, 0, 0.8); olha(J); toca('feliz'); });
  J.narra('Agora a água! Toca no copinho!'); await toques(J, { x: PX + 0.3, y: 1.5, lx: 1.1, ly: 1.1 }, 1, () => [PX + 0.3, 1.5], () => fx('pega')); rafa.cue('pega'); await leva(c, BX + 0.5, 1.2, 0.6, 0.7); J.narra('Bochecha! Glu, glu, glu!'); await toques(J, { x: BX, y: 1.7, lx: 1.5, ly: 1.5 }, 4, () => [BX + 0.1, 1.8], () => { fx('bolha'); anima(0.4, (_, u) => { rafa.x = BX + Math.sin(u * 14) * 0.05; }, 'reto'); bolhas(J, BX + 0.2, 1.7, 4, 0.3); }); await leva(c, PX + 0.3, 1.02, 0.5, 0.6);
  J.narra('Agora cospe na pia!'); await toques(J, { x: PX, y: 1.1, lx: 1.7, ly: 1.1 }, 1, () => [PX - 0.2, 1.1], () => fx('splash')); rafa.cue('pega'); for (let i = 0; i < 14; i++) J.ped.solta('gota', BX + 0.45, 1.65, { vx: acaso(1.6, 3.4), vy: acaso(0.5, 2), vida: 0.7, s: 0.8 }); await espera(0.6); rafa.humor = 'tchau'; J.estrelas(BX, 1.9, 14); fx('vitoria'); await J.narra('Que sorriso lindo, Rafinha!');
}

async function irma(J) {
  let e; const { rafa, sofia: so } = J, SX = 1.2; await J.pagina(() => { comodo(J, 'banheiro', [['janela-b', -3.4, 3.0, 0.95], ['espelho', 3.9, 2.7, 0.9]]); J.chao.add(O('tapetinho', 0.4, -1.15, { s: 1.5, ordem: 30 })); rafa.poe(-1.5, -0.55, 0.7); so.poe(J.cena, SX, -0.7, 1.45); e = O('escovinha', SX + 1.5, 1.6, { s: 0.9, py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(e); olha(J, 0.1, 9, 6.2); J.cam.pe = -1.6; toca('festa'); });
  let passa = 0; J.vive((t, dt) => { passa = Math.max(0, passa - dt); e.position.set(SX + (passa ? 0.55 + Math.sin(t * 20) * 0.12 : 1.35), (passa ? 0.62 : 1.5) + Math.sin(t * 2) * 0.05, 0); }); await J.narra('A Sofia só tem dois dentinhos!'); J.narra('Escova os dela também!'); J.esfrega = true; await toques(J, { x: SX, y: 0.7, lx: 1.7, ly: 1.4 }, 4, () => [SX + 0.6, 0.8], () => { passa = 0.6; fx('bolha'); so.alegra(1.4); bolhas(J, SX, 0.7, 4, 0.4); }); J.esfrega = false; await espera(0.6); e.visible = false; so.alegra(5); coracoes(J, SX, 1.8, 8); rafa.humor = 'festa'; await fimDeFesta(J, 'Dois sorrisos limpinhos!', 'Fim! Viva os dentes limpinhos!');
}
