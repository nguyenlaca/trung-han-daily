/* Cho phép dùng web khi không có mạng. Mỗi lần sửa nội dung, tăng số VERSION để máy người học tải bản mới. */
const VERSION = 'thd-v13';
const CORE = ['./', 'index.html', 'css/style.css?v=13', 'css/extra.css?v=13', 'css/dark.css?v=13', 'js/data-zh.js?v=13', 'js/data-ko.js?v=13', 'js/data-hv.js?v=13', 'js/app.js?v=13', 'js/firebase-config.js?v=13', 'js/sync.js?v=13', 'js/vendor/firebase.js?v=1',
  'js/vendor/hanzi-writer.min.js', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Mạng trước (để luôn có bản mới), mất mạng thì dùng bản đã lưu
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.url.includes('version.json')) return; // luôn hỏi mạng, không lưu
  e.respondWith(fetch(req).then(res => {
    if (res.ok && (new URL(req.url).origin === location.origin || /fonts\.(googleapis|gstatic)\.com/.test(req.url))) {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy));
    }
    return res;
  }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
});
