// Rapunzel: a trança comprida, a torre bem alta e as lanternas no céu.
import { cena, um, puf, quem, danca, anima, espera, estala, murcha, treme, pulinho, brota, figura, fx, toca, acaso, toques, coracoes, todas, O, anda, leva, poe, fimDeFesta, brilho, feliz, calmo } from './encanto.js';

export async function rapunzel(J) { await torre(J); await desce(J); await lanternas(J); await mamae(J); }
const S = 0.74, PE = -1.6, JAN = 6.03 * S + PE, monta = (J, x) => { const t = O('torre', x, PE, { s: S, ordem: 20 }), f = O('torre-frente', x, PE, { s: S, modo: 'meio', ordem: 5, z: 0.1 }); J.chao.add(t, f); const r = figura('rapunzel', x, JAN - 0.34, { s: 0.38, sombra: false, z: 0.05 }); r.userData.olha = -0.3; J.chao.add(r); return r; };

async function torre(J) {
  let r, t; const { rafa } = J, X = 2.0; await cena(J, 'floresta', () => { r = monta(J, X); rafa.poe(-2.4, -0.6, 0.6); });
  await J.narra('Essa é a Rapunzel! Ela mora na torre.'); await J.narra('A torre não tem escada nem porta!'); feliz(r); await J.narra('Mas ela tem uma trança bem comprida!'); J.narra('Toca na Rapunzel pra ela jogar a trança!'); await um(J, X, 3.3, 'plim', 1.5, 1.4);
  t = O('tranca', X - 0.05, JAN + 0.05, { s: 0.72, py: 1, modo: 'frente', ordem: 5 }); J.chao.add(t); fx('vento'); await brota(t, 0.9); J.estrelas(X, 1, 12); await J.narra('Olha que trança grande!'); await rafa.vai(X - 0.95, 3); rafa.semSombra = true; J.narra('Sobe, Rafinha! Toca na trança!'); await um(J, X, 1.2, 'pulo', 1.5, 2.2); for (let i = 1; i <= 4; i++) { fx('pulo'); const a = rafa.y; await anima(0.35, (k) => { rafa.y = a + 0.75 * k; }); J.estrelas(X - 0.9, rafa.y + 0.4, 4); } rafa.humor = 'festa'; fx('vitoria'); await J.narra('Oi, Rapunzel! Quer passear?'); rafa.semSombra = false;
}
async function desce(J) {
  let r, p; const { rafa } = J, X = 0.4; await cena(J, 'floresta', () => { J.chao.add(O('torre', 3.9, PE, { s: S, ordem: 20 })); r = figura('rapunzel', 3.4, 4.5, { s: 0.95 }); r.userData.olha = -0.3; J.chao.add(r); p = quem(J, 'principe', -1.9, 0.6, -0.5, { roupa: '#7ed08a' }); rafa.poe(-4.0, -0.6, 0.6); });
  fx('assobio'); await anima(1.2, (k, u) => { r.position.x = 3.4 + (X - 3.4) * k; r.position.y = 4.5 - 5.1 * k + Math.sin(Math.PI * u) * 1.0; }, 'reto'); fx('pousa'); pulinho(r, 0.3); feliz(r); J.estrelas(X, 0, 14); await J.narra('Ela desceu! Que gostoso pisar na grama!'); await J.narra('Hoje é dia das lanternas no céu!'); rafa.humor = 'festa'; feliz(p); await J.narra('Vamos ver juntos!');
}
async function lanternas(J) {
  let r, p, L; const { rafa } = J; await cena(J, 'ceu-noite', () => { r = quem(J, 'rapunzel', 2.9, -0.4, -0.5); p = quem(J, 'principe', 4.8, -0.5, -0.4, { roupa: '#7ed08a' }); rafa.poe(-4.6, -0.6, 0.6); L = [-3.1, -1.7, -0.3, 1.1].map((x, i) => { const y = i % 2 ? 0.9 : 0.3, o = O('lanterna-ceu', x, y, { s: 0.72, py: 0.5, modo: 'frente', ordem: 20 + i }); J.chao.add(o); estala(o); return { o, x, y }; }); }, { larg: 12.8, som: 'ninar' });
  J.narra('Toca nas lanternas pra elas voarem!'); await todas(J, L, async (k, i) => { fx('estrela'); J.estrelas(k.x, k.y, 8); anima(5, (q, u) => { k.o.position.set(k.x + Math.sin(u * 7 + i) * 0.35, k.y + u * (2.6 + i * 0.45), 0); k.o.scale.setScalar(0.72 - 0.22 * u); }, 'reto'); await espera(0.45); }, 1.3);
  for (let i = 0; i < 14; i++) { const o = O('lanterna-ceu', acaso(-6, 6), -2.5, { s: acaso(0.25, 0.5), py: 0.5, ordem: 10 + i }); J.chao.add(o); const x = o.position.x, h = acaso(4, 8.5); anima(acaso(4, 7), (q, u) => { o.position.y = -2.5 + h * u; o.position.x = x + Math.sin(u * 6 + i) * 0.3; }, 'reto'); } feliz(r, p); rafa.humor = 'festa'; await J.narra('Uaaau! O céu ficou cheio de luz!');
}
async function mamae(J) {
  let r, m, p; const { rafa } = J; await cena(J, 'salao', () => { m = quem(J, 'rainhamae', 2.9, -0.6); r = quem(J, 'rapunzel', -0.9, 0.7); p = quem(J, 'principe', 4.9, -0.5, -0.4, { roupa: '#7ed08a', s: 0.95 }); rafa.poe(-3.7, -0.6, 0.6); }, { larg: 12.2 });
  await J.narra('A luz levou a Rapunzel até a mamãe!'); J.narra('Toca nelas pra dar um abraço!'); await um(J, 1.0, 1.5, 'plim', 2.6, 2.3); feliz(r, m); await Promise.all([anda(r, 0.3, 3), anda(m, 1.8, 3)]); coracoes(J, 1, 3, 22); fx('vitoria'); toca('festa'); feliz(p); rafa.humor = 'festa'; await J.narra('Que abraço gostoso!'); await fimDeFesta(J, 'Agora ela passeia todo dia!', 'Fim! Viva a Rapunzel!');
}
