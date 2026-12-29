// Instala o livro no aparelho e troca para a versão nova sozinho, sem atrapalhar uma história aberta.
if ('serviceWorker' in navigator) {
  const reg = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }), tinha = !!navigator.serviceWorker.controller; let trocando = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (tinha && !trocando) { trocando = true; location.reload(); } });
  const naEstante = () => document.body.classList.contains('capa') || !document.getElementById('espera').hidden, cedo = performance.now();
  const troca = (ja) => { if (reg.waiting && naEstante() && (ja || performance.now() - cedo < 15000)) reg.waiting.postMessage('troca'); };
  troca(true); reg.addEventListener('updatefound', () => { const n = reg.installing; n?.addEventListener('statechange', () => { if (n.state === 'installed') troca(false); }); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { troca(true); reg.update().catch(() => {}); } });
  setInterval(() => reg.update().catch(() => {}), 36e5); navigator.storage?.persist?.();
}
