// Offline copy. Stale-while-revalidate: opens instantly from the cache and
// refreshes it in the background, so the next open is current.
// Bump CACHE (and BUILD in index.html) on every change.
const CACHE = 'greek-final-v16';
const SHELL = [
  './', './index.html', './sample-final.html', './manifest.webmanifest',
  './early.js', './recent.js', './midterm.js', './bank.js', './hooks.js', './mem.js', './sound.js', './book.js', './exams/final-1.js', './exams/final-2.js', './exams/final-3.js', './exams/final-4.js', './exams/final-5.js', './exams/final-6.js', './exams/final-7.js', './exams/final-8.js', './exams/final-9.js', './exams/final-10.js',
  './icons/icon.svg', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png',
  './print/Practice_Final_Exam.pdf', './print/Practice_Final_Answer_Key.pdf',
  './print/Practice_Final_2_Exam.pdf', './print/Practice_Final_2_Answer_Key.pdf',
  './print/Practice_Final_3_Exam.pdf', './print/Practice_Final_3_Answer_Key.pdf',
  './print/Practice_Final_4_Exam.pdf', './print/Practice_Final_4_Answer_Key.pdf',
  './print/Practice_Final_5_Exam.pdf', './print/Practice_Final_5_Answer_Key.pdf',
  './print/Practice_Final_6_Exam.pdf', './print/Practice_Final_6_Answer_Key.pdf',
  './print/Practice_Final_7_Exam.pdf', './print/Practice_Final_7_Answer_Key.pdf',
  './print/Practice_Final_8_Exam.pdf', './print/Practice_Final_8_Answer_Key.pdf',
  './print/Practice_Final_9_Exam.pdf', './print/Practice_Final_9_Answer_Key.pdf',
  './print/Practice_Final_10_Exam.pdf', './print/Practice_Final_10_Answer_Key.pdf',
];
self.addEventListener('install', (e) => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })));
  await self.skipWaiting();
})()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n !== CACHE) await caches.delete(n);
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(r, { ignoreSearch: true });
    const fresh = fetch(r).then((res) => { if (res && res.ok) c.put(r, res.clone()); return res; }).catch(() => null);
    if (hit) { e.waitUntil(fresh); return hit; }
    return (await fresh) || (r.mode === 'navigate' ? c.match('./index.html') : Response.error());
  })());
});
