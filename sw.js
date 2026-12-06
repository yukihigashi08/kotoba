/* ことばの森の 冒険 ― オフライン用の サービスワーカー(PHASE 10)
   同じ サイトの ファイル: ネット優先(つながらない ときは 保存した もの)。
   端末内AI の 部品(web-llm、jsDelivr): 保存した ものを 優先。
   モデル本体(Hugging Face)と モデルの 部品(GitHub)は web-llm が 自分で 保存する。 */
const CACHE = 'kotoba-v1';
const PRE = ['./', './index.html', './public/ai-lab.html', 'https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/lib/index.js'];
/* 入れた ときに ページと 部品を 先に 保存(1回目に 開いた ページも 機内モードで 開ける ように) */
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => Promise.all(PRE.map(u => c.add(new Request(u, u.startsWith('http') ? { mode: 'cors' } : { cache: 'reload' })).catch(() => { }))))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname === 'cdn.jsdelivr.net' && u.pathname.startsWith('/npm/@mlc-ai/web-llm@')) {
    e.respondWith(caches.open(CACHE).then(c => c.match(r).then(m => m || fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }))));
    return;
  }
  if (u.origin !== self.location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok && res.type === 'basic') { const cl = res.clone(); caches.open(CACHE).then(c => c.put(r, cl)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || Response.error())));
});
