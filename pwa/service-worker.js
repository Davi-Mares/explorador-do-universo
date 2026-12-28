// ---------------------------------------------------------------------------
// Explorador do Universo — service worker (PWA).
// Carregado pelo sw.js da raiz (veja o comentário lá). Guarda as páginas,
// estilos, scripts e imagens para o site funcionar offline e abrir mais
// rápido. Os caminhos "./" abaixo são relativos à raiz do site. Ao publicar
// mudanças, aumente VERSAO para que os visitantes recebam os arquivos novos
// (o cache antigo é apagado).
// ---------------------------------------------------------------------------

const VERSAO = "v21";
const CACHE = `explorador-do-universo-${VERSAO}`;

// Arquivos baixados já na instalação. As texturas dos outros planetas são
// guardadas na primeira vez que aparecem (veja o "fetch" abaixo).
const ARQUIVOS_ESSENCIAIS = [
  "./",
  "./index.html",
  "./explorador.html",
  "./diario.html",
  "./sobre.html",
  "./comparar.html",
  "./pwa/manifest.webmanifest",
  "./css/base.css",
  "./css/site.css",
  "./css/explorador.css",
  "./css/diario.css",
  "./css/comparar.css",
  "./js/site.js",
  "./js/inicio.js",
  "./js/inicio-terra.js",
  "./js/diario.js",
  "./js/diario-pdf.js",
  "./js/pdf.js",
  "./js/comparar.js",
  "./js/foto.js",
  "./js/vendor/three.module.min.js",
  "./js/explorador/astronomia.js",
  "./js/explorador/catalogo.js",
  "./js/explorador/cenas.js",
  "./js/explorador/main.js",
  "./js/explorador/progresso.js",
  "./js/explorador/astros3d.js",
  "./js/explorador/galaxias3d.js",
  "./js/explorador/vizinhas3d.js",
  "./js/explorador/cinturao3d.js",
  "./js/explorador/ceu3d.js",
  "./dados/estrelas.json",
  "./img/ceu/via-lactea-2048.webp",
  "./img/icones/apple-touch-icon.png",
  "./img/icones/favicon.svg",
  "./img/icones/icone-192.png",
  "./img/icones/icone-512.png",
  "./img/icones/icone-maskable-512.png",
  "./img/planetas/sol.webp",
  "./img/planetas/mercurio.webp",
  "./img/planetas/venus.webp",
  "./img/planetas/terra.webp",
  "./img/planetas/marte.webp",
  "./img/planetas/jupiter.webp",
  "./img/planetas/saturno.webp",
  "./img/planetas/urano.webp",
  "./img/planetas/netuno.webp",
  "./img/planetas/lua.webp",
  "./img/texturas/sol.webp",
  "./img/texturas/terra.webp",
  "./img/texturas/terra-noite.webp",
  "./img/texturas/terra-nuvens.webp",
  "./img/texturas/terra-oceano.webp",
  "./img/universo/andromeda.webp"
];

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ARQUIVOS_ESSENCIAIS))
      .then(() => self.skipWaiting())
  );
});

// Apaga caches de versões antigas.
self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((nome) => nome !== CACHE).map((nome) => caches.delete(nome))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evento) => {
  const { request } = evento;
  if (request.method !== "GET") return;

  // Só os arquivos do próprio site passam pelo cache; o resto vai direto para a rede.
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Imagens e o Three.js (versão fixa, em js/vendor) quase nunca mudam: saem direto do cache (rápido).
  if (request.destination === "image" || url.pathname.includes("/js/vendor/")) {
    evento.respondWith(
      caches.match(request).then((salva) => salva || buscarEGuardar(request))
    );
    return;
  }

  // Páginas, estilos e scripts: tenta a rede primeiro, para sempre pegar a
  // versão mais nova do site, e usa o cache quando estiver offline.
  evento.respondWith(
    buscarEGuardar(request).catch(() =>
      caches.match(request, { ignoreSearch: true }).then((salva) => {
        if (salva) return salva;
        if (request.mode === "navigate") return caches.match("./index.html");
        return Response.error();
      })
    )
  );
});

function buscarEGuardar(request) {
  return fetch(request).then((resposta) => {
    if (resposta.ok) {
      const copia = resposta.clone();
      caches.open(CACHE).then((cache) => cache.put(request, copia));
    }
    return resposta;
  });
}
