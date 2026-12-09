/*
 * Service worker do app BARALÁ! (prévia publicada).
 * - Página (navegação): rede primeiro, com a última cópia guardada se estiver sem internet
 *   (o app abre mesmo offline, em vez da tela de erro do navegador).
 * - Imagens (assets/, splash/): usa a cópia guardada na hora e atualiza por trás.
 * - API, version.json e tudo de outro endereço: sempre direto na rede (nada de saldo velho).
 */
const VERSION = "mxffulyt";
const PAGES = `barala-pages-${VERSION}`;
const IMAGES = "barala-images-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) => cache.addAll(["./", "./index.html"]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("barala-pages-") && key !== PAGES)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function timeout(ms) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms));
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      Promise.race([fetch(request), timeout(6000)])
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(PAGES).then((cache) => cache.put("./index.html", copy));
          }
          return response;
        })
        .catch(() =>
          caches
            .open(PAGES)
            .then((cache) => cache.match("./index.html"))
            .then((cached) => cached || Response.error()),
        ),
    );
    return;
  }

  if (/\/(assets|splash)\//.test(url.pathname)) {
    event.respondWith(
      caches.open(IMAGES).then((cache) =>
        cache.match(request).then((cached) => {
          const network = fetch(request)
            .then((response) => {
              if (response && response.ok) cache.put(request, response.clone());
              return response;
            })
            .catch(() => cached);
          return cached || network;
        }),
      ),
    );
  }
});
