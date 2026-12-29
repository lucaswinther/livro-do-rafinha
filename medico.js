// Rafinha vai ao médico: coração do ursinho, régua da girafa, vacina com o papai do lado e curativo colorido.
import { anima, espera, ate, estala, murcha, treme, pulinho } from './palco.js';
import { fx, toca, sininho } from './som.js';
import { toques, coracoes } from './joao.js';
import { flutua, todas } from './fralda.js';
import { O, comodo, olha, gente, anda, leva, poe, fimDeFesta } from './comodo.js';

export async function medico(J) { await chega(J); await coracao(J); await altura(J); await garganta(J); await vacina(J); await curativo(J); await balao(J); }
const sala = (J, itens = []) => comodo(J, 'consultorio', itens);

async function chega(J) {
  let p, m; const { rafa } = J; await J.pagina(() => { sala(J, [['quadro-dente', -3.4, 3.2, 0.9], ['armario', 4.6, -0.4, 1.0, 20]]); p = gente(J, 'papai', -7.6, -0.35); m = gente(J, 'medica', 2.4, -0.4); m.userData.olha = -0.5; rafa.poe(-6.4, -0.6, 1); olha(J); toca('feliz'); });
  anda(p, -2.9, 2.4); rafa.vai(-1.0, 2.4).then(() => { rafa.olha = 0.7; }); await J.narra('Hoje é dia de ir ao médico!'); await J.narra('O papai vai junto o tempo todo!'); J.narra('Essa é a doutora Lia! Dá oi pra ela!');
  await toques(J, m, 1, () => [2.4, 1.8], () => { fx('estrela'); m.userData.feliz = true; pulinho(m, 0.15); }); rafa.humor = 'tchau'; coracoes(J, 2.4, 3.2, 7); await J.narra('Oi, Rafinha! Que bom te ver!');
}

async function coracao(J) {
  let u, c, e, m; const { rafa } = J, UX = 0.1, RX = -2.2; await J.pagina(() => { sala(J, [['quadro-girafa', -3.9, 3.3, 0.9]]); J.chao.add(O('maca', UX + 0.3, -0.7, { s: 1.0, ordem: 40 })); u = O('ursinho', UX, 0.62, { s: 1.0, ordem: 44 }); J.chao.add(u); m = gente(J, 'medica', 3.6, -0.4); m.userData.olha = -0.6; e = O('esteto', 2.2, 2.6, { s: 0.9, py: 0.5, modo: 'frente', ordem: 20 }); J.chao.add(e); rafa.poe(RX, -0.6, 0.6); olha(J); toca('feliz'); });
  const ouve = async (x, y, z) => { await toques(J, { x: 2.2, y: 2.6, lx: 1.1, ly: 1.2 }, 1, () => [2.2, 2.6], () => fx('pega')); await leva(e, x + 0.55, y + 0.25, 0.7, 0.6, 0.6); c = poe(J, 'coracao', x, y, { s: z, py: 0.5, modo: 'frente', ordem: 22 }); J.vive((t) => { const b = Math.max(0, Math.sin(t * 5.5)) ** 3; if (c.parent && !c.userData.fim) c.scale.setScalar(z * (1 + b * 0.22)); }); J.narra('Escuta! Tum, tum, tum!'); await toques(J, { x, y, lx: 1.2, ly: 1.2 }, 3, () => [x, y], () => { fx('coracao'); coracoes(J, x, y + 0.3, 3); }); c.userData.fim = true; await murcha(c); await leva(e, 2.2, 2.6, 0.6, 0.5, 0.9); };
  await J.narra('O ursinho foi também!'); J.narra('Primeiro, o coração do ursinho!'); await ouve(UX, 1.1, 0.62); fx('estrela'); pulinho(u, 0.2); J.narra('Agora o do Rafinha!'); await ouve(RX, 0.42, 0.5); rafa.humor = 'festa'; m.userData.feliz = true; fx('vitoria'); await J.narra('Dois corações bem fortes!');
}

async function altura(J) {
  let r; const { rafa } = J, GX = 0.4, Y0 = 0.6, Y1 = 1.98; await J.pagina(() => { sala(J, [['armario', 4.4, -0.4, 1.0, 20]]); const m = gente(J, 'medica', -3.2, -0.4); m.userData.olha = 0.6; J.chao.add(O('girafa', GX + 0.95, -0.7, { s: 1.12, ordem: 40 })); r = O('marcador', GX, Y0, { s: 1.0, modo: 'frente', ordem: 8 }); J.chao.add(r); rafa.poe(GX - 0.1, -0.6, 0.1); olha(J); toca('feliz'); });
  J.narra('Vamos ver quanto ele cresceu! Toca, toca!'); await toques(J, { x: GX, y: 1.2, lx: 1.8, ly: 2.2 }, 4, () => [GX + 0.3, 1.2], (k) => { fx('plim'); sininho(k + 2); const a = r.position.y, b = Y0 + (Y1 - Y0) * k / 4; anima(0.35, (q) => { r.position.y = a + (b - a) * q; }); }); await espera(0.4); fx('vitoria'); J.estrelas(GX, Y1 + 0.3, 14); await J.narra('Olha só! Cresceu um montão!');
}

async function garganta(J) {
  let l, luz; const { rafa } = J, X = -0.8; await J.pagina(() => { sala(J, [['quadro-dente', -3.8, 3.1, 0.9]]); const m = gente(J, 'medica', 2.9, -0.4); m.userData.olha = -0.6; l = O('lanterna', 1.6, 2.3, { s: 0.95, py: 0.5, modo: 'frente', ordem: 20 }); luz = O('brilho', X + 0.1, 1.0, { s: 1.1, py: 0.5, modo: 'frente', ordem: 9 }); luz.userData.some = 0; J.chao.add(l, luz); rafa.poe(X, -0.55, 0.35); olha(J, 0.1, 9, 6.2); J.cam.pe = -1.6; toca('feliz'); });
  J.narra('Agora abre a boca! Toca na luzinha!'); await toques(J, { x: 1.6, y: 2.3, lx: 1.2, ly: 1.2 }, 1, () => [1.6, 2.3], () => fx('estrela')); await leva(l, X + 0.95, 1.45, 0.6, 0.4); rafa.humor = 'ri'; anima(0.4, (q) => { luz.userData.some = q * 0.4; }); J.narra('Aaaaa! Muito bem!'); await espera(1.6); anima(0.4, (q) => { luz.userData.some = 0.4 * (1 - q); }); fx('vitoria'); J.estrelas(X, 1.4, 10); rafa.humor = 'tchau'; await J.narra('Tudo certinho aí dentro!');
}

/** Vacina sem mentira: dói um pouquinho, passa rápido e o papai fica junto. */
async function vacina(J) {
  let v, flor, m; const { rafa } = J, X = -0.7; await J.pagina(() => { sala(J, [['quadro-girafa', 0.4, 3.6, 0.8]]); const p = gente(J, 'papai', X - 1.9, -0.4); p.userData.olha = 0.6; m = gente(J, 'medica', 3.4, -0.4); m.userData.olha = -0.6; rafa.poe(X, -0.6, 0.2); flor = O('flor', 1.35, 1.3, { s: 1, py: 0.5, modo: 'frente', ordem: 20 }); v = O('vacina', 2.5, 1.7, { s: 0.7, py: 0.5, modo: 'frente', ordem: 21 }); J.chao.add(flor, v); flor.visible = v.visible = false; olha(J, 0.1, 10, 6.8); toca('ninar'); });
  await J.narra('Agora a vacina! Ela protege a gente!'); coracoes(J, X - 0.9, 1.4, 6); await J.narra('O papai segura a mãozinha dele.'); flor.visible = true; estala(flor); const R = ['Um!', 'Dois!', 'Três!']; J.narra('Respira bem fundo! Cheira a florzinha!');
  await toques(J, { x: 1.35, y: 1.3, lx: 1.4, ly: 1.4 }, [3, 1.2], () => [1.35, 1.3], (k) => { fx('sopro'); J.narra(R[k - 1]); const s = flor.scale.y; anima(0.8, (_, u) => flor.scale.setScalar(s * (1 + Math.sin(Math.PI * u) * 0.25)), 'reto').then(() => flor.scale.setScalar(1)); J.estrelas(1.35, 1.6, 4); }); await espera(0.7); await murcha(flor);
  v.visible = true; estala(v); J.narra('Uma picadinha… e já passou!'); await espera(0.7); await leva(v, X + 0.75, 0.95, 0.7, 0.2); fx('plim'); rafa.cue('susto'); await espera(0.35); await leva(v, 13, 2.4, 0.8, 0.3); await espera(0.5); coracoes(J, X, 2.4, 12); fx('estrela'); await J.narra('Doeu um pouquinho? O papai dá um abraço!'); rafa.humor = 'festa'; fx('vitoria'); J.estrelas(X, 1.8, 14); await J.narra('Que coragem, Rafinha!');
}

async function curativo(J) {
  let q = null; const { rafa } = J, X = -2.4; await J.pagina(() => { sala(J, []); rafa.poe(X, -0.55, 0.5); olha(J, 0.1, 10, 6.8); toca('feliz'); }); const V = ['curativo-estrela', 'curativo-dino', 'curativo-coracao'].map((n, i) => { const x = -0.2 + i * 1.6, o = poe(J, n, x, 1.7, { s: 1.1, py: 0.5, modo: 'frente', ordem: 20 }); J.vive((t) => { if (q?.o !== o) o.rotation.z = Math.sin(t * 2 + i) * 0.08; }); return { o, x, y: 1.7 }; });
  J.narra('Escolhe um curativo bem bonito!'); const A = V.map((k) => J.alvo({ x: k.x, y: k.y, lx: 0.8, ly: 1.1 }, () => { q ??= k; })); J.dica(() => { const k = V[Math.floor(J.t / 2) % 3]; return [k.x, k.y]; }); await ate(() => q); A.forEach((a) => a.fora()); J.dica(null); fx('pega'); rafa.cue('pega'); await leva(q.o, X + 0.40, 0.72, 0.7, 1.0, 0.42); fx('estrela'); J.estrelas(X + 0.4, 0.9, 10); V.forEach((k) => { if (k !== q) murcha(k.o); }); await espera(0.4); coracoes(J, X, 2.4, 7); await J.narra('Que curativo legal!');
}

async function balao(J) {
  let m, p; const { rafa, sofia: so } = J; await J.pagina(() => { sala(J, [['quadro-girafa', -0.2, 3.4, 0.9]]); m = gente(J, 'medica', 3.7, -0.4); p = gente(J, 'papai', -3.9, -0.4); rafa.poe(-1.6, -0.6, 0.3); so.poe(J.cena, 1.0, -0.7, 1.25); olha(J); toca('festa'); });
  J.narra('A doutora deu balões! Toca pra pegar!'); const B = [['balao-azul', -0.6, 3.4, -0.95], ['balao-rosa', 2.2, 3.4, 1.75]].map(([n, x, y, fx_]) => { const o = O(n, x, y, { s: 1, py: 0.5, modo: 'frente', ordem: 20 }), k = { o, x, y, vai: fx_ }; J.chao.add(o); estala(o); J.vive((t) => { if (!k.foi || k.fim) o.position.y = (k.fim ? 2.0 : y) + Math.sin(t * 1.7 + x) * 0.12; }); return k; });
  await todas(J, B, async (k) => { fx('pega'); await leva(k.o, k.vai, 2.0, 0.8, 0.3, 0.85); k.fim = true; fx('estrela'); J.estrelas(k.vai, 2.4, 8); }, 1.3); m.userData.feliz = p.userData.feliz = true; so.alegra(6); rafa.humor = 'festa'; await fimDeFesta(J, 'Um pro Rafinha e um pra sua irmãzinha Sofia!', 'Fim! Viva a coragem do Rafinha!');
}
