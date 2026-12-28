/* Lưu sẵn trang để mở được khi mất mạng. Hai dòng BAN và TEP do cong-cu/dong-goi.js tự ghi, đừng sửa tay.
   Có mạng: luôn lấy trang mới nhất. Mất mạng hoặc mạng quá chậm: dùng bản đã lưu, trọn bộ cùng một phiên bản. */
const BAN = 'cb16a4ff';
const TEP = ["./","manifest.webmanifest?v=d1af130c","img/app/180.png?v=6ad6abcd","style.css?v=30d9133b","noi-dung.js?v=2267996e","noi-dung-them.js?v=629e102a","luyen.js?v=87b9e9f7","bai-luyen/nghe.js?v=de1ee2fc","bai-luyen/doc.js?v=c7f0009f","bai-luyen/viet.js?v=4b2a836c","bai-luyen/noi.js?v=4ab6b04a","bai-luyen/nghe2.js?v=05a61dd2","bai-luyen/doc2.js?v=fae2a134","bai-luyen/doc3.js?v=97819331","bai-luyen/viet2.js?v=bdb47d18","bai-luyen/noi2.js?v=af1445c1","cap-paraphrase.js?v=e717e782","dong-hanh.js?v=54e1881e","kho-chuyen.js?v=65c71bf7","phong-de.js?v=eeb78092","on-tap.js?v=507381b0","cac-so.js?v=3e64195c","muc-tieu.js?v=be46db1f","ke-hoach.js?v=2934dd2c","phong-tap.js?v=d60e5b11","tap-nghe.js?v=1b0a178e","tap-doc.js?v=8e0f792c","san-loi.js?v=45c8c544","dan-y.js?v=b1121a6a","ghi-am.js?v=269c9516","cau-phong-van.js?v=44c1a909","phong-van.js?v=3a325ac3","ngay-thi.js?v=f7827842","sao-luu.js?v=5d274ce3","app.js?v=5a740255","img/app/192.png","img/app/512.png","img/ve/bai1.webp","img/ve/bai2.webp","img/ve/bai3.webp","img/ve/bai4.webp","img/ve/bai5.webp","img/ve/bando.webp","img/ve/baotang.webp","img/ve/cau.webp","img/ve/cuoi.webp","img/ve/duong.webp","img/ve/hdv.webp","img/ve/hoc.webp","img/ve/hop1.webp","img/ve/hop2.webp","img/ve/hop3.webp","img/ve/hop4.webp","img/ve/hop5.webp","img/ve/lac.webp","img/ve/laptop.webp","img/ve/moc.webp","img/ve/nghe.webp","img/ve/nghe2.webp","img/ve/nghi.webp","img/ve/nghi2.webp","img/ve/pho.webp","img/ve/quy.webp","img/ve/tour1.webp","img/ve/tour2.webp","img/ve/tour3.webp","img/ve/tour4.webp","img/ve/tour5.webp","img/ve/truocsau.webp","img/ve/viet.webp","img/ve/xong.webp"];
const KHO = 'ielts-tips-' + BAN, KHO_THEM = 'ielts-tips-them';
const CHU = 'https://fonts.googleapis.com/css2?family=Grandstander:wght@700;800&family=Mali:wght@500;700&display=swap';

async function luuChu() { // phông chữ: có thì đẹp, không có thì máy dùng phông sẵn
  const k = await caches.open(KHO_THEM); if (await k.match(CHU, { ignoreVary: true })) return;
  const r = await fetch(CHU); if (!r.ok) return;
  const ds = [...new Set([...(await r.clone().text()).matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]))];
  await Promise.all(ds.map(async u => { const f = await fetch(u); if (f.ok) await k.put(u, f); })); await k.put(CHU, r);
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const k = await caches.open(KHO); await k.addAll(TEP.map(u => new Request(u, { cache: 'no-cache' })));
  // Máy chủ có thể trả trang cũ trong lúc đang cập nhật. Lệch bản thì bỏ, lần sau thử lại
  if (!(await (await k.match('./')).text()).includes(`name="ban" content="${BAN}"`)) { await caches.delete(KHO); throw new Error('lệch bản'); }
  await luuChu().catch(() => {}); await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('ielts-tips-') && k !== KHO && k !== KHO_THEM) await caches.delete(k);
  await self.clients.claim();
  for (const c of await self.clients.matchAll()) c.postMessage({ ban: BAN });
})()));

async function trang(r) {
  const cu = await caches.match('./', { cacheName: KHO });
  try {
    const m = await (cu ? Promise.race([fetch(r, { cache: 'no-cache' }), new Promise((_, x) => setTimeout(x, 4000))]) : fetch(r));
    if (m.status < 500) return m;
  } catch {}
  return cu || fetch(r);
}
async function lay(r, them) {
  const c = await caches.match(r, { ignoreVary: true }); if (c) return c;
  const m = await fetch(r); if (m.ok && them) { const k = await caches.open(KHO_THEM); await k.put(r, m.clone()); }
  return m;
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), goc = new URL(self.registration.scope), nha = u.origin === goc.origin && u.pathname.startsWith(goc.pathname);
  if (r.method !== 'GET') return;
  if (r.mode === 'navigate') { if (nha && /\/(index\.html)?$/.test(u.pathname)) e.respondWith(trang(r)); return; }
  if (nha) e.respondWith(lay(r, u.pathname.includes('/img/goc/')));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(lay(r, true));
});
