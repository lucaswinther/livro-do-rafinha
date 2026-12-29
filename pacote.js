// Peças vindas do Blender: abre os números compactados e insiste quando a internet pisca.
const unzip = (n) => (n >>> 1) ^ -(n & 1);
/** Desfaz a compactação: diferenças entre vizinhos, com os bytes separados em faixas. */
export const unpack = (src, len, n, bytes) => { const d = new Uint32Array(len), v = new Int32Array(len); for (let b = 0; b < bytes; b++) for (let k = 0; k < n; k++) for (let i = k; i < len; i += n) d[i] |= src.a[src.i++] << (8 * b); for (let i = 0; i < len; i++) v[i] = unzip(d[i]) + (i >= n ? v[i - n] : 0); return v; };
export const gunzip = async (texto) => ({ a: new Uint8Array(await new Response(new Blob([Uint8Array.from(atob(texto), (c) => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), i: 0 });
/** Internet que pisca: tenta buscar de novo uma vez antes de desistir. */
export const insiste = (busca) => busca(0).catch(() => new Promise((r) => setTimeout(r, 900)).then(() => busca(1))).catch((e) => { throw Object.assign(new Error('Arquivo que não chegou: ' + e.message), { rede: true }); });
