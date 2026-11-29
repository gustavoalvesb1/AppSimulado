/* Service worker do Cronômetro de Simulado (PWA).
   - A página (index.html): busca na internet primeiro, para sempre pegar a versão nova;
     sem internet (ou se demorar mais de 4 s), abre a última versão guardada.
   - Ícones e manifest: guardados e atualizados em segundo plano.
   - Firebase (www.gstatic.com/firebasejs/<versão>/…): guardado na primeira vez; a versão vem no
     endereço, então o arquivo nunca muda.
   - Login, banco (Firestore) e fotos: nunca passam pelo cache (sempre direto na internet).
   Para forçar todos a baixarem de novo, mude VERSAO. */
'use strict';

const VERSAO = '2026-11-29.2';
const CACHE_APP = `simulado-app-${VERSAO}`;
const CACHE_LIBS = 'simulado-libs-v1';
const ARQUIVOS_APP = [
  './',
  './manifest.webmanifest',
  './icones/icone-192.png',
  './icones/icone-512.png',
  './icones/icone-maskable-512.png',
  './icones/apple-touch-icon.png',
  './icones/icone-32.png'
];
const ESPERA_REDE_MS = 4000;

self.addEventListener('install', evento => {
  evento.waitUntil(
    caches.open(CACHE_APP)
      .then(cache => cache.addAll(ARQUIVOS_APP))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', evento => {
  evento.waitUntil(
    caches.keys()
      .then(nomes => Promise.all(nomes
        .filter(n => n.startsWith('simulado-') && n !== CACHE_APP && n !== CACHE_LIBS)
        .map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

/** Página: internet primeiro (até 4 s); sem resposta, a cópia guardada */
async function paginaRedePrimeiro(pedido) {
  const cache = await caches.open(CACHE_APP);
  const daRede = fetch(pedido).then(resposta => {
    if (resposta.ok) cache.put('./', resposta.clone());
    return resposta;
  });
  const guardada = () => cache.match('./', { ignoreSearch: true });
  try {
    return await Promise.race([
      daRede,
      new Promise((_, falhar) => setTimeout(() => falhar(new Error('lento')), ESPERA_REDE_MS))
    ]);
  } catch (e) {
    return (await guardada()) || daRede; // nunca guardou: espera a rede mesmo
  }
}

/** Arquivos do app: responde com a cópia guardada e atualiza em segundo plano */
async function guardadoEAtualiza(pedido) {
  const cache = await caches.open(CACHE_APP);
  const guardado = await cache.match(pedido, { ignoreSearch: true });
  const daRede = fetch(pedido).then(resposta => {
    if (resposta.ok) cache.put(pedido, resposta.clone());
    return resposta;
  }).catch(() => guardado);
  return guardado || daRede;
}

/** Firebase com versão no endereço: guardado para sempre */
async function guardadoPrimeiro(pedido) {
  const cache = await caches.open(CACHE_LIBS);
  const guardado = await cache.match(pedido);
  if (guardado) return guardado;
  const resposta = await fetch(pedido);
  if (resposta.ok) cache.put(pedido, resposta.clone());
  return resposta;
}

self.addEventListener('fetch', evento => {
  const pedido = evento.request;
  if (pedido.method !== 'GET') return;
  const url = new URL(pedido.url);

  if (url.origin === self.location.origin) {
    if (pedido.mode === 'navigate') { evento.respondWith(paginaRedePrimeiro(pedido)); return; }
    if (ARQUIVOS_APP.some(a => url.pathname.endsWith(a.slice(1)) && a !== './')) {
      evento.respondWith(guardadoEAtualiza(pedido));
    }
    return;
  }
  if (url.origin === 'https://www.gstatic.com' && /^\/firebasejs\/\d+\.\d+\.\d+\//.test(url.pathname)) {
    evento.respondWith(guardadoPrimeiro(pedido));
  }
  // O resto (login, Firestore, fotos do Google) vai direto para a internet
});
