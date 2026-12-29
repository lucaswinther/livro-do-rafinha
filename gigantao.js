// Rafinha Gigante: come o biscoito mágico, cresce, solta o avião, segura a ponte do trem, sopra o vulcãozinho e volta ao tamanho dele.
import { anima, espera, treme, pulinho, estala } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { O, comodo, olha, gente, leva, poe, caes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, rua, feliz, caras } from './super.js';

export async function gigantao(J) { J.rafa.tam = 1; await biscoito(J); await aviao(J); await trem(J); await vulcao(J); await festa(J); J.rafa.tam = 1; }
const BIG = 1.75;
/** Vila pequenininha aos pés do gigante. */
const vila = (J, X) => { for (const [x, s] of X) J.chao.add(O('casinha', x, -0.55, { s, ordem: 20 })); };
const grande = (J, x, y, o) => { J.rafa.poe(x, y, o); J.rafa.tam = BIG; };

async function biscoito(J) {
  const { rafa, cam } = J, X = -0.6; await J.pagina(() => { rua(J, []); vila(J, [[-4.4, 1.5], [3.9, 1.5]]); rafa.poe(X, -0.75, 0.2); olha(J); toca('feliz'); }); await J.narra('O Rafinha queria ser bem grandão!'); const b = poe(J, 'biscoitao', X + 1.9, 2.5, { s: 1.0, py: 0.5, modo: 'frente', ordem: 20 }); fx('estrela'); J.vive((t) => { if (!b.foi) { b.position.y = 2.5 + Math.sin(t * 2.2) * 0.12; b.rotation.z = Math.sin(t * 1.8) * 0.15; } });
  J.narra('Um biscoito mágico! Toca nele!'); await toques(J, { x: X + 1.9, y: 2.5, lx: 1.2, ly: 1.2 }, 1, () => [X + 1.9, 2.4], () => fx('pega')); b.foi = true; await leva(b, X, 1.05, 0.6, 0.5, 0.35); fx('nhac'); b.removeFromParent(); await espera(0.3); rafa.humor = 'festa'; const h = cam.h; for (let i = 1; i <= 3; i++) { const a = 1 + (i - 1) * (BIG - 1) / 3, c = (BIG - 1) / 3; fx('boing'); cam.treme = 0.3; await anima(0.4, (k) => { rafa.tam = a + c * k; }, 'mola'); await espera(0.12); } fx('vitoria'); J.estrelas(X, 2.5, 18); J.confete(X, 16); await J.narra('Uau! O Rafinha virou um gigante!');
}

async function aviao(J) {
  let n, a; const { rafa } = J, X = 1.9; await J.pagina(() => { comodo(J, 'rua'); vila(J, [[-4.6, 0.8], [-1.0, 0.7], [0.4, 0.85], [4.6, 0.75]]); a = O('aviaozinho', X, 2.4, { s: 0.95, ordem: 50 }); n = caras(J, ['nuvem-brava', 'nuvem-feliz'], X - 0.5, 1.2, { s: 0.95, ordem: 52 }); n.mostra('nuvem-feliz'); J.chao.add(a); grande(J, -2.7, -1.2, 0.6); olha(J, 0.1, 11.4, 7.8); toca('corre'); J.vive((t) => { if (!a.foi) a.rotation.z = Math.sin(t * 7) * 0.05; }); });
  fx('aviao'); await J.narra('O aviãozinho ficou preso na nuvem!'); J.narra('Puxa o avião! Toca, toca!'); rafa.a.pose = (r) => { r.arms[1].rotation.x = -1.9; }; await toques(J, { x: X, y: 3.2, lx: 1.9, ly: 1.3 }, [3, 0.6], () => [X, 3.2], (k) => { fx('range'); treme(a, 0.12, 0.35); const y = a.position.y; anima(0.35, (q) => { a.position.y = y + 0.25 * q; }); brilho(J, X, 3, 5); }); await espera(0.4); a.foi = true; rafa.a.pose = null; fx('puf'); fumaca(J, X, 2.6, 10); rafa.humor = 'festa';
  fx('aviao'); await anima(1.7, (k, u) => { const t = -Math.PI / 2 + u * Math.PI * 2; a.position.set(X + Math.cos(t) * 2.4 - 0.2 + u * 1.2, 3.2 + Math.sin(t) * 1.1 + 0.9, 0); a.rotation.z = Math.sin(u * Math.PI * 2) * 0.5; brilho(J, a.position.x - 1, a.position.y + 0.6, 1); }, 'reto'); anima(1.0, (k) => { a.position.x = X + 1.0 + 8 * k * k; a.position.y = 3.0 + 1.6 * k; }, 'reto'); fx('vitoria'); await J.narra('Tchau, aviãozinho! Boa viagem!');
}

async function trem(J) {
  let t, p; const { rafa } = J, Y = -0.35; await J.pagina(() => {
    comodo(J, 'rua'); J.chao.add(O('rio', 0.95, -2.05, { s: 0.85, ordem: 12 })); for (const x of [-7.6, -3.7, 5.6, 9.5]) J.chao.add(O('ponte', x, Y - 0.62, { s: 0.92, modo: 'frente', ordem: 2 })); p = O('ponte', 0.95, 3.75, { s: 1.24, modo: 'frente', ordem: 3 }); J.chao.add(p); t = O('trem', -10.5, Y - 0.05, { s: 0.82, modo: 'frente', ordem: 4 }); J.chao.add(t); grande(J, 0.95, -0.7, 0); rafa.semSombra = true; rafa.a.pose = (a) => { a.arms.forEach((m) => { m.rotation.x = -2.8; }); }; olha(J, 0.6, 11.4, 7.8); toca('corre'); J.vive((s) => { if (!p.foi) p.rotation.z = Math.sin(s * 2) * 0.05; }); });
  fx('buzina'); anima(1.2, (k) => { t.position.x = -10.5 + 6.2 * k; }); await J.narra('Piuí! O trem quer passar, mas a ponte caiu!'); J.narra('Coloca a ponte! Toca nela!'); await toques(J, { x: 0.95, y: 4.1, lx: 2.6, ly: 1.1 }, 1, () => [0.95, 4.1], () => fx('pega')); p.foi = true; p.rotation.z = 0; rafa.a.pose = null; await leva(p, 0.95, Y - 0.72, 0.8, 0.3); fx('pousa'); J.cam.treme = 0.4; J.estrelas(0.95, 0, 12); rafa.humor = 'ri'; await espera(0.3);
  fx('buzina'); const x0 = t.position.x; let n = 0; await anima(2.4, (k, u) => { t.position.x = x0 + 14.5 * u; t.position.y = Y - 0.05 + Math.abs(Math.sin(u * 40)) * 0.03; if (u > n * 0.12) { n++; J.ped.solta('fumaca', t.position.x + 1.3, 1.1, { vy: 1.2, vx: -0.6, g: 0, vida: 1, s: 0.5, cresce: 0.7 }); fx('passo'); } }, 'reto'); rafa.humor = 'festa'; fx('vitoria'); J.confete(1, 16); await J.narra('Passou! Muito forte, Rafinha!');
}

async function vulcao(J) {
  let v, bravo = 1; const { rafa } = J, X = 2.3; await J.pagina(() => { comodo(J, 'rua'); vila(J, [[-5.0, 0.7], [-0.4, 0.75], [4.9, 0.7]]); v = caras(J, ['vulcao-bravo', 'vulcao-feliz'], X, -0.75, { s: 1.15, ordem: 40 }); grande(J, -2.6, -1.2, 0.7); olha(J, 0.1, 11.4, 7.8); toca('lobo'); J.vive((t) => { v.gira = Math.sin(t * 18) * 0.012 * bravo; if (Math.random() < 0.25 * bravo) { J.ped.solta('fumaca', X + acaso(-0.4, 0.4), 1.8, { vy: 1.8, vx: acaso(-0.5, 0.5), g: 0, vida: 1.2, s: 0.55, cresce: 0.8 }); J.ped.solta('m-faisca', X, 1.8, { vy: acaso(2, 4), vx: acaso(-1.5, 1.5), vida: 0.8, s: 0.5 }); } }); });
  fx('zabumba'); J.cam.treme = 0.6; await J.narra('O vulcãozinho está muito quente!'); J.narra('Sopra, Rafinha! Toca no vulcão!'); await toques(J, { x: X, y: 0.7, lx: 2.0, ly: 1.9 }, [4, 0.8], () => [X, 0.8], (k) => { fx('sopro'); rafa.cue('pega'); bravo = 1 - k / 4; for (let i = 0; i < 9; i++) espera(i * 0.04).then(() => J.ped.solta('fumaca', rafa.x + 1.1, 1.6 + acaso(-0.2, 0.2), { vx: acaso(4, 6), vy: acaso(-0.2, 0.3), g: 0, vida: 0.7, s: 0.45, cresce: 0.6 })); }); await espera(0.6);
  v.mostra('vulcao-feliz'); fx('estrela'); for (let i = 0; i < 14; i++) J.ped.solta('coracao', X + acaso(-0.3, 0.3), 1.9, { vx: acaso(-2, 2), vy: acaso(2.5, 5), vida: 1.6, s: acaso(0.6, 1) }); J.confete(X, 18); toca('feliz'); rafa.humor = 'festa'; await J.narra('Ah, que fresquinho! Agora ele solta corações!');
}

async function festa(J) {
  let D; const { rafa, sofia: so } = J, X = -0.2; await J.pagina(() => { rua(J, []); vila(J, [[-4.6, 0.75], [4.7, 0.75]]); so.poe(J.cena, -2.9, -0.95, 1.25); D = caes(J, 2.2, -1.0, 1.6); D.forEach((d) => { d.userData.olha = -0.7; }); grande(J, X, -0.7, 0); olha(J); J.cam.pe = -1.95; toca('feliz'); }); await J.narra('Mas gigante não cabe no abraço da Sofia!'); J.narra('Toca no Rafinha pra ele voltar ao normal!');
  await toques(J, { x: X, y: 1.4, lx: 1.9, ly: 2.4 }, 1, () => [X, 1.6], () => fx('plim')); fumaca(J, X, 1, 16, 1.3); fx('puf'); await anima(0.8, (k) => { rafa.tam = BIG + (1 - BIG) * k; }, 'mola'); await rafa.vai(-1.6, 3); rafa.olha = -0.6; so.alegra(12); feliz(D); fx('risada'); coracoes(J, -2.1, 1.8, 16); rafa.humor = 'ri'; await espera(0.8); rafa.humor = 'festa'; await fimDeFesta(J, 'Pequeno ou grandão, o importante é ajudar!', 'Fim! Viva o Rafinha Gigante!');
}
