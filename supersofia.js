// Super Sofia: a chupeta mágica, o superchoro que abre caminho, a supergargalhada, a superforça e o superpum.
import { anima, espera, ate, pulinho, estala, murcha, treme } from './palco.js';
import { fx, toca } from './som.js';
import { acaso } from './historia.js';
import { toques, coracoes } from './joao.js';
import { vesteSofia } from './fantasia.js';
import { O, comodo, olha, gente, anda, leva, poe, caes, fimDeFesta } from './comodo.js';
import { brilho, fumaca, rua, feliz, calmo, caras } from './super.js';

export async function supersofia(J) { const c = await vesteSofia(J.sofia);  c.visible = false; await chupeta(J); c.visible = true; await choro(J); await riso(J); await forca(J); await pum(J); await festa(J); c.visible = false; }
const T = 1.55;

async function chupeta(J) {
  const { rafa, sofia: so } = J, X = 0.9; let c; await J.pagina(() => { comodo(J, 'brincar', [['janela-b', -3.2, 3.0, 1]]); so.poe(J.cena, X, -0.7, T); rafa.poe(-2.3, -0.55, 0.6); olha(J); toca('feliz'); }); await J.narra('A Sofia é a irmãzinha do Rafinha!'); c = poe(J, 'chupeta', X, 3.2, { s: 1.0, py: 0.5, modo: 'frente', ordem: 20 }); fx('estrela'); J.vive((t) => { if (!c.foi) { c.position.y = 3.2 + Math.sin(t * 2.2) * 0.1; c.rotation.z = Math.sin(t * 2) * 0.14; } });
  J.narra('Uma chupeta mágica! Toca nela!'); await toques(J, { x: X, y: 3.2, lx: 1.2, ly: 1.2 }, 1, () => [X, 3.1], () => fx('pega')); c.foi = true; await leva(c, X, 1.0, 0.6, 0.3, 0.3); c.removeFromParent(); fumaca(J, X, 0.6, 16); fx('puf'); so.capa.visible = true; so.alegra(4); J.estrelas(X, 1.6, 16); J.confete(X, 18); fx('vitoria'); rafa.humor = 'festa'; await J.narra('Ela virou a Super Sofia!');
}

async function choro(J) {
  let B = []; const { rafa, sofia: so } = J, X = 2.2; await J.pagina(() => { rua(J); const C = ['bloco-vermelho', 'bloco-amarelo', 'bloco-azul']; for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) { const o = O(C[(r + i) % 3], X + (i - 1) * 0.86, -0.95 + r * 0.84, { s: 0.86, ordem: 50 + r }); J.chao.add(o); B.push(o); } so.poe(J.cena, -0.9, -0.75, T); rafa.poe(-3.3, -0.55, 0.7); olha(J); toca('corre'); }); await J.narra('Um muro fechou a rua! E agora?'); J.narra('Superchoro! Toca na Sofia!');
  await toques(J, { x: -0.9, y: 0.3, lx: 1.5, ly: 1.5 }, [3, 0.9], () => [-0.9, 0.5], (k) => { so.humor = 'chora'; fx('chora'); J.cam.treme = 0.3 * k; B.forEach((o) => treme(o, 0.05 * k, 0.6)); rafa.cue('susto'); for (let i = 0; i < 6; i++) J.ped.solta('gota', -0.9 + acaso(-0.6, 0.6), 1, { vx: acaso(-2, 3), vy: acaso(1, 3), vida: 0.8, s: 0.7 }); }); await espera(0.5); fx('desaba'); await Promise.all(B.map((o, i) => { const x = o.position.x, y = o.position.y, vx = acaso(2, 6), vy = acaso(3, 7); return anima(0.9, (k, u) => { o.position.set(x + vx * u, y + vy * u - 8 * u * u, 0); o.rotation.z = -u * vx; }, 'reto'); })); B.forEach((o) => { o.visible = false; }); so.humor = ''; so.alegra(3); fumaca(J, X, 0, 14, 1.2); rafa.humor = 'festa'; fx('vitoria'); await J.narra('Buááá! O muro caiu! Que superchoro!');
}

async function riso(J) {
  let p; const { rafa, sofia: so } = J, X = 2.0; await J.pagina(() => { rua(J, [['tenda', 4.6, 0.1, 0.8, 14]]); p = gente(J, 'palhaco', X, -0.45, { humor: 'triste' }); p.userData.olha = -0.3; so.poe(J.cena, -0.7, -0.75, T); rafa.poe(-3.2, -0.55, 0.7); olha(J); toca('ninar'); }); await J.narra('O palhaço Pipoca perdeu a risada!'); J.narra('Supergargalhada! Toca na Sofia!');
  await toques(J, { x: -0.7, y: 0.3, lx: 1.5, ly: 1.5 }, [3, 0.9], () => [-0.7, 0.5], (k) => { fx('risada'); so.alegra(1.4); for (let i = 0; i < 6; i++) espera(i * 0.06).then(() => J.ped.solta('coracao', 0.1, 0.9, { vx: acaso(2, 4), vy: acaso(0, 1.6), g: 0, vida: 0.8, s: 0.7 })); pulinho(p, 0.1 * k, 0.4); }); await espera(0.5); p.userData.humor = ''; feliz(p); fx('risadao'); toca('festa'); J.confete(X, 24); rafa.humor = 'ri'; await J.narra('Ha, ha, ha! Agora todo mundo está rindo!');
}

async function forca(J) {
  let e; const { rafa, sofia: so } = J, X = 1.5; await J.pagina(() => { rua(J); J.chao.add(O('poca-lama', X, -1.05, { s: 1.5, ordem: 30 })); e = gente(J, 'elefante', X, -0.9, { humor: 'triste', s: 0.95 }); e.userData.olha = -0.6; so.poe(J.cena, -1.9, -0.75, T); rafa.poe(-4.2, -0.5, 0.7); olha(J, 0.1, 11.4, 7.6); toca('lobo'); }); fx('tromba'); await J.narra('O elefante ficou preso na lama!'); J.narra('Superforça! Toca no elefante!'); so.x = -1.9; await anima(0.7, (k) => { so.x = -1.9 + 1.6 * k; }); 
  await toques(J, { x: X, y: 0.7, lx: 2.0, ly: 2.0 }, [3, 0.7], () => [X, 0.8], (k) => { fx('range'); treme(e, 0.08, 0.4); so.alegra(0.8); for (let i = 0; i < 6; i++) J.ped.solta('gota', X + acaso(-1.2, 1.2), -0.8, { vx: acaso(-2, 2), vy: acaso(1, 3), vida: 0.7, s: 0.6 }); }); await espera(0.4); e.userData.humor = ''; e.userData.olha = -0.3; feliz(e); so.x = X; so.alegra(6); fx('vitoria'); const y = so.y; await anima(0.8, (k) => { e.position.y = -0.9 + 2.15 * k; so.y = y - 0.3 * k; }, 'mola'); J.estrelas(X, 3.6, 16); rafa.humor = 'festa'; await J.narra('Uau! Ela levantou o elefante!'); await anima(0.6, (k) => { e.position.x = X + 2.6 * k; e.position.y = 1.25 - 1.9 * k + Math.sin(Math.PI * k) * 0.6; }); fx('pousa'); J.cam.treme = 0.6; coracoes(J, X + 1, 2.4, 8);
}

async function pum(J) {
  let n; const { rafa, sofia: so } = J, X = 2.0; await J.pagina(() => { rua(J, [['arvore', -4.6, 0.15, 0.95, 18]]); n = caras(J, ['nuvem-brava', 'nuvem-feliz'], X, 2.0, { s: 1.0, ordem: 60 }); so.poe(J.cena, -0.6, -0.75, T); rafa.poe(-3.0, -0.55, 0.7); olha(J); toca('lobo'); J.vive((t) => { if (!n.foi) n.x = X + Math.sin(t * 1.4) * 0.2; }); }); fx('zabumba'); await J.narra('Uma nuvem escura tapou o sol!'); J.narra('Superpum! Toca na Sofia!');
  await toques(J, { x: -0.6, y: 0.3, lx: 1.5, ly: 1.5 }, 1, () => [-0.6, 0.5], () => fx('barriga')); await espera(0.5); fx('pum'); J.cam.treme = 0.9; const y = so.y; fumaca(J, -0.6, -0.4, 22, 0.8); anima(0.8, (k, u) => { so.y = y + Math.sin(Math.PI * u) * 1.3; }, 'reto'); for (let i = 0; i < 14; i++) espera(i * 0.03).then(() => J.ped.solta('fumaca', 0, 0.4, { vx: acaso(2, 4), vy: acaso(2, 4), g: 0, vida: 0.9, s: 0.6, cresce: 0.8 })); await espera(0.5); n.foi = true; n.mostra('nuvem-feliz'); fx('risada'); await anima(1.0, (k) => { n.x = X + 7.5 * k; n.y = 2 + 1.5 * k; n.gira = -k; }); so.alegra(4); rafa.humor = 'ri'; toca('feliz'); J.confete(0, 14); fx('risadao'); await J.narra('Prrrum! O pum levou a nuvem embora!');
}

async function festa(J) {
  let G, D; const { rafa, sofia: so } = J, X = 0.4; await J.pagina(() => { rua(J, []); G = [['papai', -3.6, 0.4], ['mamae', 3.7, -0.4]].map(([n, x, o]) => { const g = gente(J, n, x, -0.35); g.userData.olha = o; return g; }); D = caes(J, -2.6, -1.2, 5.0); D[0].userData.olha = 0.8; D[1].userData.olha = -0.8; so.poe(J.cena, X, -0.75, T); rafa.poe(-1.5, -0.55, 0.5); olha(J); J.cam.pe = -1.95; toca('ninar'); }); J.narra('Dá um beijinho na Super Sofia! Toca nela!');
  await toques(J, { x: X, y: 0.3, lx: 1.5, ly: 1.5 }, 1, () => [X, 0.5], () => fx('plim')); await rafa.vai(X - 1.25, 2.4); rafa.olha = 0.8; rafa.humor = 'ri'; coracoes(J, X, 1.8, 18); so.alegra(12); fx('risada'); feliz(G, D); toca('festa'); await espera(0.7); rafa.humor = 'festa'; await fimDeFesta(J, 'Bebê também tem superpoder: o amor!', 'Fim! Viva a Super Sofia!');
}
