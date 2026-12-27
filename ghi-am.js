/* Nghe lại chính mình: giữ bản ghi âm trong máy (IndexedDB), đo độ dài và khoảng im lặng, hai tuần sau nói lại đúng đề cũ rồi nghe hai bản cạnh nhau.
   Bản ghi không rời khỏi máy, không nằm trong bản sao lưu. Trang không chấm band và không chấm phát âm.
   Mỗi bản: { i, d, k: 'p1' | 'p2' | 'p3', de: mã đề, q: đề, giay, lang: tổng giây im, lau: lần im lâu nhất, dau: im trước khi nói, so: số lần im, ghim, moc, nhai: mã bản mốc mà bản này nói lại, kieu, chu }. */
const GIU_BAN = 20, HAN_LAI = 14, KHOA_CHU = 'ielts-nhan-chu';

/* ───── Kho bản ghi. Âm thanh để riêng một ngăn, dạng ArrayBuffer vì Safari từng lỗi khi cất Blob ───── */
let khoGhi = null;
const moKho = () => khoGhi || (khoGhi = new Promise((r, x) => {
  const q = indexedDB.open('ielts-ghi-am', 1);
  q.onupgradeneeded = () => { q.result.createObjectStore('ban', { keyPath: 'i' }); q.result.createObjectStore('am'); };
  q.onsuccess = () => { q.result.onclose = q.result.onversionchange = () => { q.result.close(); khoGhi = null; }; r(q.result); }; q.onerror = () => x(q.error);
}).catch(e => { khoGhi = null; throw e; }));
/* f nhận các ngăn, trả về một yêu cầu (hoặc không). Xong khi cả giao dịch đã ghi hẳn */
const trongKho = async (f, kieu = 'readonly') => { const db = await moKho(); return new Promise((r, x) => { const t = db.transaction(['ban', 'am'], kieu), q = f(t.objectStore('ban'), t.objectStore('am')); t.oncomplete = () => r(q && q.result); t.onerror = t.onabort = () => x(t.error); }); };
const dsGhi = async () => { try { return (await trongKho(b => b.getAll())).sort((a, b) => b.i - a.i); } catch { return []; } };
const xoaGhi = i => trongKho((b, a) => { b.delete(i); a.delete(i); }, 'readwrite');
const amGhi = async x => new Blob([await trongKho((b, a) => a.get(x.i))], { type: x.kieu });
const suaGhi = x => trongKho(b => { b.put(x); }, 'readwrite');

/* ───── Đo tiếng: độ to từng khung 50 ms, khung nào nhỏ hơn hẳn giọng nói thì là im ───── */
const phanVi = (ds, p) => { const a = [...ds].sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(a.length * p))]; };
const doTo = (m, a = 0, b = m.length) => { let s = 0; for (let i = a; i < b; i++) s += m[i] * m[i]; return Math.max(-90, 10 * Math.log10(s / Math.max(1, b - a) + 1e-12)); };
/* Trả về { giay, lang, lau, dau, so }, hoặc chỉ { giay } khi không tách được giọng nói khỏi tiếng ồn. Chỉ tính các lần im từ nửa giây */
function doLang(m, hz) {
  const n = Math.round(hz / 20), v = []; for (let i = 0; i + n <= m.length; i += n) v.push(doTo(m, i, i + n));
  const giay = Math.round(m.length / hz), nen = v.length ? phanVi(v, .1) : 0, noi = v.length ? phanVi(v, .95) : 0; if (v.length < 20 || noi - nen < 12) return { giay };
  const nguong = nen + Math.max(8, .35 * (noi - nen)), co = v.map(x => x > nguong), that = co.map((x, i) => x && (co[i - 1] || co[i + 1])); // một khung lẻ là tiếng động, không phải giọng
  const dau = that.indexOf(true), cuoi = that.lastIndexOf(true); if (dau < 0) return { giay };
  let lang = 0, lau = 0, so = 0, k = 0; for (let i = dau; i <= cuoi + 1; i++) if (i <= cuoi && !that[i]) k++; else { if (k >= 10) { lang += k; so++; lau = Math.max(lau, k); } k = 0; }
  const g = x => Math.round(x / 2) / 10; return { giay, lang: g(lang), lau: g(lau), dau: g(dau), so };
}
async function doBan(blob) {
  const A = window.OfflineAudioContext || window.webkitOfflineAudioContext, b = await blob.arrayBuffer(); if (!A) return {};
  try { const am = await new A(1, 1, 44100).decodeAudioData(b.slice(0)); return doLang(am.getChannelData(0), am.sampleRate); } catch { return {}; }
}

/* ───── Lưu và dọn. Bản mốc: cứ hai tuần giữ một bản Part 2 đủ dài để sau này nói lại ───── */
const banLai = (ds, m) => ds.find(x => x.nhai === m.i), mocCho = ds => ds.find(x => x.moc && !banLai(ds, x));
const denHen = ds => { const m = mocCho(ds); return m && cachNgay(m.d, ngay()) >= HAN_LAI ? m : null; };
/* Những bản sẽ bị bỏ để chỉ còn GIU_BAN bản không ghim. Bản ghim, bản mốc và bản nói lại không tính vào số này */
const banThua = ds => ds.filter(x => !x.ghim && !x.moc && !x.nhai).sort((a, b) => b.i - a.i).slice(GIU_BAN).map(x => x.i);
async function luuGhi({ k, de, q, giay, chu = '' }, blob) {
  if (!blob || !blob.size) return null;
  const do_ = await doBan(blob), ds = await dsGhi(), hen = denHen(ds), am = await blob.arrayBuffer();
  const x = { i: Math.max(Date.now(), ds.length ? ds[0].i + 1 : 0), d: ngay(), k, de, q, kieu: blob.type || 'audio/mp4', ...do_, giay: do_.giay || giay || 0, ...(chu ? { chu } : {}) };
  if (hen && hen.k === k && hen.de === de && x.giay >= 20) x.nhai = hen.i; else if (k === 'p2' && x.giay >= 60 && !mocCho(ds)) x.moc = true;
  try { await trongKho((b, a) => { b.put(x); a.put(am, x.i); banThua([x, ...ds]).forEach(i => { b.delete(i); a.delete(i); }); }, 'readwrite'); } catch { return null; }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  return x;
}

/* ───── Tùy chọn: chuyển lời nói thành chữ. Tắt sẵn, vì trình duyệt có thể gửi giọng nói lên máy chủ của hãng.
   Safari tắt tiếng bản ghi khi vừa ghi vừa nhận giọng, nên không bật ở đó ───── */
const MayNhan = () => window.SpeechRecognition || window.webkitSpeechRecognition;
const nhanDuoc = () => !!MayNhan() && /Chrome|Chromium|Edg\//.test(navigator.userAgent) && !/iPhone|iPad|iPod|CriOS|EdgiOS|Android/.test(navigator.userAgent);
const nhanChu = {
  may: null, chu: '', bat: () => nhanDuoc() && docO(KHOA_CHU) === '1',
  mo() { this.thoi(); this.chu = ''; if (!this.bat()) return; try { const m = this.may = this.goc = new (MayNhan())(); m.lang = 'en-US'; m.continuous = true; m.interimResults = false; m.onresult = e => { if (this.goc === m) for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) this.chu += ' ' + e.results[i][0].transcript; }; m.onend = () => { if (this.may === m) try { m.start(); } catch {} }; m.onerror = e => { if (/not-allowed|network|service|language/.test(e.error)) this.may = null; }; m.start(); } catch { this.may = null; } },
  thoi() { const m = this.may; this.may = null; if (m) try { m.stop(); } catch {} },
};
const DEM = ['um', 'uh', 'er', 'erm', 'hmm', 'you know', 'i mean', 'actually', 'basically', 'kind of', 'sort of'];
function demChu(chu, giay) {
  const t = ' ' + chu.toLowerCase().replace(/[^a-z' ]/g, ' ').replace(/\s+/g, ' ').trim() + ' ', tu = t.trim() ? t.trim().split(' ').length : 0;
  return { tu, phut: giay ? Math.round(tu / giay * 60) : 0, dem: DEM.map(d => [d, t.split(` ${d} `).length - 1]).filter(x => x[1]).sort((a, b) => b[1] - a[1]) };
}

/* ───── Trang ───── */
const TEN_PHAN = { p1: 'Part 1', p2: 'Part 2', p3: 'Part 3' };
const linkLai = x => x.k === 'p2' ? '#/nhat-ky/chuyen/de-' + x.de : '#/tap/phong-van/lai-' + x.de;
const chuSo = n => String(n).replace('.', ',');
const chuDo = x => x.lang === undefined ? `Dài ${phutGiay(x.giay)}. Không tách được giọng nói khỏi tiếng ồn nên không đo được khoảng im.` : `Dài ${phutGiay(x.giay)}, im lặng ${Math.round(x.lang / Math.max(1, x.giay) * 100)}%, lần im lâu nhất ${chuSo(x.lau)} giây.`;
const chuDem = x => { if (!x.chu) return ''; const c = demChu(x.chu, x.giay); return ` Khoảng ${c.phut} từ mỗi phút${c.dem.length ? `, từ đệm: ${c.dem.slice(0, 3).map(([d, n]) => `${d} ${n} lần`).join(', ')}` : ''}.`; };
const urlGhi = new Set(); // giải phóng khi rời trang
addEventListener('hashchange', () => { urlGhi.forEach(u => URL.revokeObjectURL(u)); urlGhi.clear(); });
const moTieng = async x => { const u = URL.createObjectURL(await amGhi(x)); urlGhi.add(u); return u; };
async function taiGhi(x) {
  const duoi = /mp4|aac/.test(x.kieu) ? 'm4a' : /ogg/.test(x.kieu) ? 'ogg' : 'webm', f = new File([await amGhi(x)], `noi-${x.k}-${x.d}.${duoi}`, { type: x.kieu.split(';')[0] });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
/* Hai bản cùng đề: bản cũ nhất và bản mới nhất */
const capGhi = ds => { const m = new Map(); ds.forEach(x => m.set(x.k + x.de, [...(m.get(x.k + x.de) || []), x])); return [...m.values()].filter(v => v.length > 1).map(v => [v[v.length - 1], v[0]]).sort((a, b) => b[1].i - a[1].i); };
const dongSo = (ten, a, b, dv = '') => `<tr><th scope="row">${ten}</th><td>${a}${dv}</td><td>${b}${dv}</td></tr>`;
const bangCap = (a, b) => { const co = a.lang !== undefined && b.lang !== undefined, pt = x => Math.round(x.lang / Math.max(1, x.giay) * 100), ca = a.chu && demChu(a.chu, a.giay), cb = b.chu && demChu(b.chu, b.giay); return `<table class="diem hai-ban"><thead><tr><th></th><th scope="col">${ngayDep(a.d)}</th><th scope="col">${ngayDep(b.d)}</th></tr></thead><tbody>${dongSo('Độ dài', phutGiay(a.giay), phutGiay(b.giay))}${co ? dongSo('Phần im lặng', pt(a), pt(b), '%') + dongSo('Lần im lâu nhất', chuSo(a.lau), chuSo(b.lau), ' giây') : ''}${ca && cb ? dongSo('Tốc độ', ca.phut, cb.phut, ' từ/phút') : ''}</tbody></table>`; };

async function trangGhi() {
  const khung = ruot => { main.innerHTML = `<div class="bl nk tap"><p class="ve"><a href="#/tap">← Phòng tập</a></p><header class="tua-luyen"><h1><span class="son la">Nghe lại chính mình</span></h1><p>Bản ghi được giữ ngay trong máy này. Hai tuần sau nói lại đúng đề cũ, rồi nghe hai bản cạnh nhau.</p></header>${ruot}</div>`; };
  khung('<p role="status">Đang mở các bản ghi…</p>'); const cho = main.firstChild, ds = await dsGhi(); if (!cho.isConnected) return;
  const hen = denHen(ds), m = mocCho(ds), cap = capGhi(ds), nhan = nhanDuoc(), bat = nhanChu.bat();
  khung(`${hen ? `<section class="on-muoi"><div><h2>Đến lúc nói lại đề cũ</h2><p lang="en">${sach(hen.q)}</p><p>Bản trước ghi ngày ${ngayDep(hen.d)}. Đừng nghe lại nó trước khi nói.</p></div><p class="nut-nhom"><a class="nut nut-lien-ket" href="${linkLai(hen)}">Nói lại đề này</a></p></section>` : m ? `<p class="rut">Từ ngày ${ngayDep(ngay(HAN_LAI, m.d))}, nói lại đề “<span lang="en">${sach(m.q)}</span>” để so với bản ngày ${ngayDep(m.d)}.</p>` : ''}
  ${!ds.length ? `<p class="rut">Chưa có bản ghi nào. Nói thử một đề Part 2, trang sẽ tự giữ lại bản ghi.</p><p class="nut-nhom"><a class="nut nut-lien-ket" href="#/nhat-ky/chuyen">Mở kho chuyện Part 2</a><a class="nut trang nut-lien-ket" href="#/tap/phong-van">Phỏng vấn thử</a></p>` : ''}
  ${cap.length ? `<h2><span class="son vang">Hai bản cùng một đề</span></h2><p>Nghe bản cũ trước. Tìm một chỗ bản mới hơn, và một chỗ vẫn vấp y như cũ.</p>${cap.slice(0, 5).map(([a, b], i) => `<section class="the kem cap-ghi" data-cap="${i}"><h3 lang="en">${TEN_PHAN[b.k]}: ${sach(b.q)}</h3><div class="hai-tieng"><p><b>${ngayDep(a.d)}, bản cũ</b><button type="button" class="nut trang" data-nghe="${a.i}">Nghe bản cũ</button></p><p><b>${ngayDep(b.d)}, bản mới</b><button type="button" class="nut trang" data-nghe="${b.i}">Nghe bản mới</button></p></div>${bangCap(a, b)}</section>`).join('')}<p class="ghi-chu">Số nhỏ hơn không tự nhiên là tốt hơn. Dừng để người nghe kịp hiểu là bình thường. Dừng giữa cụm từ vì tìm chữ mới là chỗ cần luyện.</p>` : ''}
  ${ds.length ? `<h2><span class="son xanh">Các bản ghi</span></h2><ul class="cac-ghi">${ds.map(x => `<li data-i="${x.i}"><h3 lang="en">${sach(x.q)}</h3><p>${TEN_PHAN[x.k]}, ${ngayDep(x.d)}. ${chuDo(x)}${chuDem(x)}${x.moc ? ' <b>Bản mốc.</b>' : ''}</p><p class="nut-nhom"><button type="button" class="nut trang" data-nghe="${x.i}">Nghe</button><button type="button" class="nut trang" data-ghim aria-pressed="${!!x.ghim}">${x.ghim ? '📌 Đã ghim' : 'Ghim'}</button><button type="button" class="nut trang" data-tai>Tải về</button><a class="nut trang nut-lien-ket" href="${linkLai(x)}">Nói lại</a><button type="button" class="bo" data-xoa aria-label="Xóa bản ghi ngày ${ngayDep(x.d)}">✕</button></p></li>`).join('')}</ul>` : ''}
  <details class="the kem"${bat ? ' open' : ''}><summary>Đếm tốc độ nói và từ đệm (${bat ? 'đang bật' : 'đang tắt'})</summary>${nhan ? `<p>Trình duyệt chuyển lời bạn nói thành chữ, rồi trang đếm số từ mỗi phút và các từ như <span lang="en">you know, actually</span>.</p><p><b>Trước khi bật:</b> trình duyệt có thể gửi giọng nói của bạn lên máy chủ của hãng làm trình duyệt để nhận chữ. Bản ghi và phần đo im lặng thì không bao giờ rời máy.</p><p class="nut-nhom"><button type="button" class="nut trang" id="bat-chu">${bat ? 'Tắt' : 'Tôi hiểu, bật lên'}</button></p><p class="ghi-chu">Máy thường bỏ qua um, uh nên số từ đệm thật sẽ cao hơn. Máy nghe ra đúng chữ cũng không có nghĩa là phát âm tốt.</p>` : '<p>Trình duyệt này không vừa ghi âm vừa chuyển lời thành chữ được. Dùng Chrome hoặc Edge trên máy tính nếu bạn cần phần này. Các phần khác vẫn dùng bình thường.</p>'}</details>
  <p class="ghi-chu">Trang tự giữ ${GIU_BAN} bản gần nhất, cùng các bản đã ghim và bản mốc. Bản ghi không nằm trong <a href="#/nhat-ky/so-lieu">bản sao lưu</a>, nên bản nào quý thì tải về. Trên iPhone và máy Mac, Safari có thể xóa dữ liệu nếu lâu không ghé, cài trang thành app thì tránh được. Trang chỉ đo độ dài và khoảng im, còn chấm điểm nói thì để ielmate làm.</p>`);
  const tim = i => ds.find(x => x.i === +i);
  document.querySelectorAll('[data-nghe]').forEach(b => b.onclick = async () => { const x = tim(b.dataset.nghe); b.disabled = true; try { const u = await moTieng(x), a = document.createElement('audio'); a.controls = true; a.src = u; b.replaceWith(a); a.play().catch(() => {}); } catch { b.textContent = 'Không mở được bản này'; } });
  document.querySelectorAll('.cac-ghi>li').forEach(li => { const x = tim(li.dataset.i);
    $('[data-ghim]', li).onclick = async e => { x.ghim = !x.ghim; await suaGhi(x); e.target.setAttribute('aria-pressed', x.ghim); e.target.textContent = x.ghim ? '📌 Đã ghim' : 'Ghim'; };
    $('[data-tai]', li).onclick = () => taiGhi(x);
    $('[data-xoa]', li).onclick = async e => { const b = e.target; if (!b.dataset.chac) { b.dataset.chac = 1; b.textContent = 'Xóa?'; return; } await xoaGhi(x.i); trangGhi(); };
  });
  if (nhan) $('#bat-chu').onclick = () => { ghiO(KHOA_CHU, bat ? '' : '1'); trangGhi(); };
}
/* Lời nhắc ở mục Hôm nay, điền sau vì phải hỏi kho */
async function veNhacGhi() { const o = $('#nhac-ghi'); if (!o) return; const h = denHen(await dsGhi()); if (h && o.isConnected) o.innerHTML = `<p class="dai-phong">Đã ${cachNgay(h.d, ngay())} ngày từ bản ghi “<span lang="en">${sach(h.q)}</span>”. <a href="#/tap/ban-ghi">Nói lại để so</a></p>`; }
