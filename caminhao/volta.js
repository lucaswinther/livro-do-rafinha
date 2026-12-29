// Casinha do jogo do caminhão: segurar um pouquinho volta para a estante, como no livro.
const c = document.querySelector('#casa'), l = document.querySelector('#legenda'), vai = () => { location.href = '../'; }; let conta = 0;
const solta = () => { clearTimeout(conta); c.classList.remove('segura'); };
c.onpointerdown = () => { c.classList.add('segura'); conta = setTimeout(vai, 750); };
for (const n of ['pointerup', 'pointerleave', 'pointercancel']) c.addEventListener(n, () => { if (!c.classList.contains('segura')) return; solta(); const antes = l.classList.contains('on') ? l.textContent : ''; l.textContent = 'Segure a casinha para voltar aos livros'; l.classList.add('on'); setTimeout(() => { if (!/^Segure a/.test(l.textContent)) return; l.textContent = antes; if (!antes) l.classList.remove('on'); }, 2200); });
c.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); vai(); } };
addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
