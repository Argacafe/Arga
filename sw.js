/* Service worker: اجازه‌ی نصب + باز شدن سایت بدون اینترنت.
   صفحه‌ی اصلی اول از اینترنت گرفته می‌شود (تا تغییرات جدید زود دیده شود) و اگر نبود از حافظه. */
const V = "arga-v286";
const SHELL = ["./", "manifest.webmanifest", "images/logo-96.png", "images/lock.webp", "images/paper.webp", "images/paper-orig.webp", "images/paper-strip.webp", "images/nf-home.webp", "images/nf-lobby.webp", "images/logo-192.png", "images/favicon.png", "fonts/Vazirmatn-VF.woff2", "fonts/MetalMania-digits.ttf", "fonts/Creepster.woff"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // مرورگرهای خیلی قدیمی که WebP را نمی‌شناسند: همان عکس را از نسخه‌ی JPG/PNG قدیمی بگیر.
  const acc = req.headers.get("accept") || "";
  if (/\.webp$/.test(url.pathname) && /image\//.test(acc) && !/image\/webp/.test(acc)) {
    const base = url.pathname.replace(/images\/(.+)\.webp$/, "images/legacy/$1");
    e.respondWith(fetch(base + ".jpg").then(r => r.ok ? r : fetch(base + ".png")).catch(() => fetch(req)));
    return;
  }
  const isPage = req.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith(".html");
  if (isPage) {
    // اول از اینترنت، ولی اگر بیش از ۲ ثانیه طول کشید همان نسخه‌ی ذخیره‌شده نشان داده می‌شود (اینترنت ضعیف سایت را معطل نکند).
    const net = fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(req, c)); } return r; });
    const cached = () => caches.match(req);
    e.respondWith(new Promise(res => {
      let done = false;
      const t = setTimeout(() => cached().then(r => { if (r && !done) { done = true; res(r) } }), 2000);
      net.then(r => { if (!done) { done = true; clearTimeout(t); res(r) } })
         .catch(() => { clearTimeout(t); if (!done) { done = true; cached().then(r => r || caches.match("./")).then(res) } });
    }));
  } else {
    e.respondWith(caches.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(req, c)); } return r; }).catch(() => hit);
      return hit || net;
    }));
  }
});
