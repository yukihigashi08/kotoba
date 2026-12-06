/* ことばの森の 冒険 ― サービスワーカーの 後かたづけ(2026-12-06)
   端末内AI(PHASE 10〜11)は 入れない ことに なった(DECISIONS D25)。
   前に 入った サービスワーカーを 止めて、その ときの 保存データ(ページの 保存・端末内AI の モデル)を 消す。 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  try { const ks = await caches.keys(); await Promise.all(ks.filter(k => k === 'kotoba-v1' || k.startsWith('webllm')).map(k => caches.delete(k))); } catch (x) { }
  try { await self.registration.unregister(); } catch (x) { }
})()));
