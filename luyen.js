/* Khung bài luyện: nghe, đọc, viết, nói. Nội dung bài nằm trong thư mục bai-luyen/.
   Mỗi bài gắn với một tờ note (bai). Mục `ap` là hướng dẫn áp dụng, xếp đúng thứ tự các bước của note đó. */
const LUYEN = [];
const KHOA_LUYEN = 'ielts-luyen';
let daLam = {};
try { daLam = JSON.parse(localStorage.getItem(KHOA_LUYEN)) || {}; } catch {}
const luuLuyen = () => { try { localStorage.setItem(KHOA_LUYEN, JSON.stringify(daLam)); } catch {} };

/* B(2, 'câu văn') tô câu văn trong bài mẫu theo màu của bước 2 */
const B = (n, x) => `<span class="cua ${['tim', 'hong', 'vang', 'xanh', 'la'][(n - 1) % 5]}">${x}<sup>${n}</sup></span>`;
const dep = s => String(s).replace(/'/g, '’');
const phutGiay = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const MUC = { ngan: 'bài ngắn', kho: 'khó hơn' };
const nhanLoai = { nghe: '🎧 Nghe', doc: '📖 Đọc', viet: '✏️ Viết', noi: '🎙️ Nói' };

/* ───── Hình vẽ: biểu đồ, bản đồ, sơ đồ ───── */
const MAU_VE = ['#5b3fc4', '#d9486e', '#1f8a4c', '#b07400'];
const bangSo = (cot, ds, dv) => `<details class="so-lieu"><summary>Xem số liệu dạng bảng</summary><table class="diem"><thead><tr><th scope="col">${dv}</th>${cot.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${ds.map(([t, v]) => `<tr><td>${t}</td>${v.map(n => `<td>${n}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`;
const chuGiai = ds => `<ul class="chu-giai">${ds.map(([t], i) => `<li><i style="background:${MAU_VE[i]}"></i>${t}</li>`).join('')}</ul>`;
function truc(max, buoc, dv) {
  let s = '';
  for (let v = 0; v <= max; v += buoc) { const y = 260 - v / max * 220; s += `<line x1="46" x2="590" y1="${y}" y2="${y}" stroke="#d9d5e6"/><text x="38" y="${y + 5}" text-anchor="end">${v}${dv}</text>`; }
  return s;
}
function veDuong(t, cot, ds, max, buoc, dv = '') {
  const X = i => 80 + i * (480 / (cot.length - 1)), Y = v => 260 - v / max * 220;
  return `<figure class="bieu-do"><figcaption lang="en">${t}</figcaption>${chuGiai(ds)}<svg viewBox="-22 0 622 295" role="img" aria-label="${t}">${truc(max, buoc, dv)}${cot.map((c, i) => `<text x="${X(i)}" y="284" text-anchor="middle">${c}</text>`).join('')}${ds.map(([, v], k) => `<polyline points="${v.map((n, i) => `${X(i)},${Y(n)}`).join(' ')}" fill="none" stroke="${MAU_VE[k]}" stroke-width="4" stroke-linejoin="round"/>${v.map((n, i) => `<circle cx="${X(i)}" cy="${Y(n)}" r="6" fill="#fff" stroke="${MAU_VE[k]}" stroke-width="3"/>`).join('')}`).join('')}</svg>${bangSo(cot, ds, dv === '%' ? '%' : 'Số liệu')}</figure>`;
}
function veCot(t, cot, ds, max, buoc, dv = '') {
  const o = 544 / cot.length, w = Math.min(44, (o - 30) / ds.length);
  return `<figure class="bieu-do"><figcaption lang="en">${t}</figcaption>${chuGiai(ds)}<svg viewBox="-22 0 622 295" role="img" aria-label="${t}">${truc(max, buoc, dv)}${cot.map((c, i) => { const g = 46 + o * i + (o - w * ds.length) / 2; return `<text x="${46 + o * (i + .5)}" y="284" text-anchor="middle">${c}</text>${ds.map(([, v], k) => { const h = v[i] / max * 220; return `<rect x="${g + k * w + 2}" y="${260 - h}" width="${w - 4}" height="${h}" rx="5" fill="${MAU_VE[k]}"/><text x="${g + k * w + w / 2}" y="${254 - h}" text-anchor="middle" font-weight="700">${v[i]}</text>`; }).join('')}`; }).join('')}</svg>${bangSo(cot, ds, 'Số liệu')}</figure>`;
}
/* Bản đồ: ds = [x, y, rộng, cao, màu, chữ]; duong = [x1, y1, x2, y2] */
const veBanDo = (t, ds, duong = [], them = '', cao = 420) => `<figure class="ban-do">${t ? `<figcaption>${t}</figcaption>` : ''}<svg viewBox="0 0 600 ${cao}" role="img" aria-label="Bản đồ ${t}"><rect width="600" height="${cao}" rx="18" fill="#f3fbec"/>${duong.map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#e6d9bd" stroke-width="30" stroke-linecap="round"/>`).join('')}${them}${ds.map(([x, y, w, h, m, c]) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="9" fill="${m}" stroke="#1c1930" stroke-width="2"/>${String(c).split('\n').map((l, i, a) => `<text x="${x}" y="${y + 6 + (i - (a.length - 1) / 2) * 18}" text-anchor="middle" font-weight="700"${l.length === 1 ? ' class="chu-cai"' : ''}>${l}</text>`).join('')}`).join('')}</svg></figure>`;
/* Đáp án là tên đoạn (Paragraph B…) thì không thêm chữ A, B, C để khỏi rối */
const laDoan = c => /^Paragraph /.test(c.o[0]);
const veQuyTrinh = (t, ds, vong) => `<figure class="quy-trinh"><figcaption lang="en">${t}</figcaption><ol>${ds.map(([i, c]) => `<li><span aria-hidden="true">${i}</span><b lang="en">${c}</b></li>`).join('')}</ol>${vong ? '<p>↺ Bước cuối nối về bước 1</p>' : ''}</figure>`;

/* ───── Loa: dùng giọng đọc có sẵn trên máy người học ───── */
const loa = {
  co: 'speechSynthesis' in window, ma: 0, giu: null,
  nu: /female|samantha|karen|kate|serena|fiona|moira|tessa|martha|catherine|susan|hazel|sonia|libby|natasha|zira|jenny|aria|google us english/i,
  nam: /\bmale|daniel|oliver|arthur|gordon|\blee\b|alex|aaron|george|ryan|william|david|\bmark\b|rishi|thomas|\bguy\b/i,
  ds() { return this.co ? speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)) : []; },
  chon(gioi, vung) {
    const ds = this.ds(), g = gioi === 'f' ? this.nu : this.nam;
    const dung = v => g.test(v.name) && !(gioi === 'm' && /female/i.test(v.name)), noi = v => v.lang.replace('_', '-').toUpperCase().endsWith(vung);
    return ds.find(v => dung(v) && noi(v)) || ds.find(dung) || ds.find(noi) || ds[0];
  },
  tat() { this.ma++; if (this.co) speechSynthesis.cancel(); },
  /* gọi ngay trong cú bấm: iPhone chỉ cho đọc nếu lần đầu đi thẳng từ cú bấm, mà hộp hỏi micro thì chen vào giữa */
  moKhoa() { if (!this.co) return; this.tat(); const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'en-GB'; this.giu = u; speechSynthesis.speak(u); },
  /* đọc từ dòng `tu`, gọi `dong(i)` khi sang dòng mới và `xong()` khi hết */
  doc(ds, vai, { tu = 0, toc = 1, dong = () => {}, xong = () => {}, chay = () => {} } = {}) {
    this.tat();
    const ma = this.ma, viec = [];
    ds.forEach(([ai, chu], i) => { if (i >= tu) (chu.match(/[^.?!]+[.?!]*\s*/g) || [chu]).forEach((c, k) => viec.push([i, ai, c.trim(), k])); });
    const tiep = () => {
      if (ma !== this.ma) return;
      const v = viec.shift(); if (!v) return xong();
      const [i, ai, chu, k] = v, [, gioi, vung] = vai[ai];
      if (!k) dong(i);
      const u = new SpeechSynthesisUtterance(chu), g = this.chon(gioi, vung); this.giu = u;
      if (g) { u.voice = g; u.lang = g.lang; } else u.lang = 'en-GB';
      u.rate = toc; u.pitch = gioi === 'f' ? 1.08 : .92;
      let het = false; const sang = () => { if (het) return; het = true; clearTimeout(cho); setTimeout(tiep, k || !viec.length ? 120 : 200); };
      const cho = setTimeout(() => { if (ma === this.ma) { speechSynthesis.cancel(); sang(); } }, 5000 + chu.length * 160 / toc);
      u.onstart = u.onboundary = chay; u.onend = u.onerror = sang; speechSynthesis.speak(u);
    };
    setTimeout(tiep, 80);
  },
};
if (loa.co) speechSynthesis.getVoices();

/* ───── Micro: chỉ ghi trong bộ nhớ của trang, không gửi đi đâu ───── */
const mic = {
  luong: null, may: null,
  async mo() { try { this.luong = await navigator.mediaDevices.getUserMedia({ audio: true }); return true; } catch { return false; } },
  ghi(nhan) { if (!this.luong || !window.MediaRecorder) return; const m = []; this.may = new MediaRecorder(this.luong, { audioBitsPerSecond: 64000 }); const kieu = this.may.mimeType || ''; this.may.ondataavailable = e => m.push(e.data); this.may.onstop = () => { const b = new Blob(m, { type: (m[0] && m[0].type) || kieu }); nhan(URL.createObjectURL(b), b); }; this.may.start(); },
  dung() { if (this.may && this.may.state !== 'inactive') this.may.stop(); this.may = null; },
  dong() { this.dung(); if (this.luong) this.luong.getTracks().forEach(t => t.stop()); this.luong = null; },
};
function dungLuyen() { loa.tat(); mic.dong(); nhanChu.thoi(); }

/* ───── Chấm ───── */
const gon = s => { let t = dep(s).toLowerCase().replace(/[“”"]/g, '').replace(/\s+/g, ' ').trim().replace(/[.,;]+$/, ''); if (/\d/.test(t)) t = t.replace(/[£$,\s]/g, '').replace(/:/g, '.'); return t; };
function xa(a, b) { const d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] !== b[j - 1])); p = t; } } return d[b.length]; }
function nhacLoi(x, c, v) {
  const t = gon(v), ds = c.a.map(gon); if (!t) return 'Bạn bỏ trống câu này. Đi thi cứ đoán, đừng để trống.';
  if (x.gh && v.trim().split(/\s+/).length > x.gh) return 'Quá số từ đề cho phép, nên không có điểm.';
  if (ds.some(a => a + 's' === t || a === t + 's')) return 'Đúng từ rồi nhưng sai số ít / số nhiều.';
  if (!/\d/.test(ds[0]) && ds.some(a => a.length > 3 && xa(a, t) <= 2)) return 'Gần đúng, nhưng sai chính tả là mất điểm.';
  return '';
}

/* ───── Vẽ câu hỏi ───── */
function veCau(x, c, i) {
  const ten = `c${i}`, so = `<b class="so-cau">${i + 1}</b>`;
  let r;
  if (c.k === 'dien') r = `<label class="cau-chu" lang="en">${dep(c.q).replace('___', `<input name="${ten}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu ${i + 1}">`)}</label>`;
  else if (c.k === 'ghep') r = `<label class="cau-chu"><span lang="en">${dep(c.q)}</span> <select name="${ten}" aria-label="Câu ${i + 1}"><option value="">Chọn</option>${x.ds.map(([k]) => `<option>${k}</option>`).join('')}</select></label>`;
  else {
    const o = c.o || x.chung;
    r = `<fieldset><legend${c.vi ? '' : ' lang="en"'}>${dep(c.q)}</legend><div class="lua${c.o ? '' : ' ngang'}">${o.map((t, k) => `<label${c.oVi ? '' : ' lang="en"'}><input type="${c.k === 'nhieu' ? 'checkbox' : 'radio'}" name="${ten}" value="${k}"><span>${c.o && !laDoan(c) ? `<b>${'ABCDEFG'[k]}.</b> ` : ''}${dep(t)}</span></label>`).join('')}</div></fieldset>`;
  }
  return `${c.nhom ? `<li class="nhom">${c.nhom}</li>` : ''}<li class="cau" data-i="${i}">${so}<div>${r}<div class="phan-hoi" hidden></div></div></li>`;
}
const docCau = (f, c, i) => c.k === 'dien' || c.k === 'ghep' ? f.elements[`c${i}`].value : [...f.querySelectorAll(`[name=c${i}]:checked`)].map(n => +n.value);
const trong = v => !v.length || (typeof v === 'string' && !v.trim());
function cham(x, c, v) { // trả [điểm, tối đa, đáp án dạng chữ]
  const o = c.o || x.chung;
  if (c.k === 'dien') return [+c.a.some(a => gon(a) === gon(v)), 1, c.a[0]];
  if (c.k === 'ghep') return [+(v === c.a), 1, `${c.a}${x.ds.find(d => d[0] === c.a)[1] ? `. ${dep(x.ds.find(d => d[0] === c.a)[1])}` : ''}`];
  if (c.k === 'nhieu') return [v.length > c.a.length ? 0 : v.filter(k => c.a.includes(k)).length, c.a.length, c.a.map(k => 'ABCDEFG'[k]).join(', ')];
  return [+(v[0] === c.a), 1, c.o && !laDoan(c) ? `${'ABCDEFG'[c.a]}. ${dep(o[c.a])}` : o[c.a]];
}

/* Tô bằng chứng trong transcript / bài đọc */
function toBangChung(x, chu) {
  const nhom = new Map();
  (x.cau || []).forEach((c, i) => c.dc && [].concat(c.dc).forEach(d => nhom.set(dep(d), [...(nhom.get(dep(d)) || []), i + 1])));
  let t = dep(chu);
  [...nhom].sort((a, b) => b[0].length - a[0].length).forEach(([d, so]) => { t = t.replace(d, `<mark>${d}<sup>${so.join(', ')}</sup></mark>`); });
  return t;
}
const chipBuoc = (n, b) => `<span class="chip ${MAU[(b - 1) % 5]}">Bước ${b}: ${n.giua.buoc[b - 1].t}</span>`;

/* ───── Trang danh sách ───── */
const trangThai = x => { const d = daLam[x.id]; return d ? `<em>${d[1] ? `${d[0]}/${d[1]}` : 'Đã làm'} ✓</em>` : ''; };
const theLuyen = x => `<li><a class="the-luyen" href="#/luyen/${x.id}"><small>${nhanLoai[x.kieu]} · ${x.phut} phút${x.muc ? ` · ${MUC[x.muc]}` : ''}</small><strong>${x.t}</strong>${trangThai(x)}</a></li>`;
const ganLuyen = b => { const ds = LUYEN.filter(x => x.bai === b.id); return ds.length ? `<section class="khu-luyen"><h2><span class="son la">Luyện với note này</span></h2><p>Làm xong sẽ có hướng dẫn áp dụng từng bước của note vào đúng bài đó.</p><ul class="luoi-luyen">${ds.map(theLuyen).join('')}</ul></section>` : ''; };
function trangLuyenTap() {
  const xong = LUYEN.filter(x => daLam[x.id]).length;
  main.innerHTML = `<header class="tua"><img src="img/ve/viet.webp" alt=""><div><h1><span class="son la">Luyện tập</span></h1><p>${LUYEN.length} bài, chia theo từng note. Đọc note trước, làm bài sau, rồi xem hướng dẫn áp dụng.</p><p class="tien-do"><progress max="${LUYEN.length}" value="${xong}" aria-label="Số bài đã luyện"></progress> Đã làm ${xong}/${LUYEN.length} bài</p></div></header>
  ${khuTap()}
  ${NHOM.map(([k, t, m]) => { const ds = BAI.filter(b => b.nhom === k && LUYEN.some(x => x.bai === b.id)); return ds.length ? `<section class="nhom-luyen"><h2><span class="son ${m}">${t}</span></h2>${ds.map(b => `<div class="hang-luyen"><h3><a href="#/${b.id}">${b.ten}</a></h3><ul class="luoi-luyen">${LUYEN.filter(x => x.bai === b.id).map(theLuyen).join('')}</ul></div>`).join('')}</section>` : ''; }).join('')}`;
}

/* ───── Trang một bài luyện ───── */
function trangLuyen(x) {
  const n = BAI.find(b => b.id === x.bai), cung = LUYEN.filter(y => y.bai === x.bai), ke = LUYEN[LUYEN.indexOf(x) + 1];
  const cau = x.cau ? `<ol class="ds-cau">${x.cau.map((c, i) => veCau(x, c, i)).join('')}</ol>` : '';
  const ds = x.ds && x.ds.some(d => d[1]) ? `<div class="danh-sach"><b>${x.tds || 'Danh sách lựa chọn'}</b><ul>${x.ds.map(([k, t]) => `<li><b>${k}</b> <span lang="en">${dep(t)}</span></li>`).join('')}</ul></div>` : '';
  const doan = x.doan ? `<div class="bai-doc" lang="en">${x.td ? `<h3>${x.td}</h3>` : ''}${x.doan.map(([k, t]) => `<p>${k ? `<b>${k}</b> ` : ''}<span class="chu">${dep(t)}</span></p>`).join('')}</div>` : '';
  main.innerHTML = `<article class="bl">
  <p class="ve"><a href="#/${n.id}">← ${n.ten}</a></p>
  <header class="tua-luyen"><h1><span class="son ${n.mau}">${x.t}</span></h1><p>${nhanLoai[x.kieu]} · khoảng ${x.phut} phút · bài ${cung.indexOf(x) + 1}/${cung.length} của note này</p></header>
  <section class="the kem de-bai">${x.de}<details><summary>Nhớ lại các bước trong note</summary>${so(...n.giua.buoc.map(b => b.t))}</details></section>
  <form id="lam" class="${x.doan ? 'hai-ben' : ''}" autocomplete="off">
    ${x.nghe ? '<div class="may-nghe" id="may"></div>' : ''}${x.hinh ? `<div class="hinh-de">${x.hinh}</div>` : ''}
    ${x.doan ? (x.an ? `<details class="mo-doc"><summary>Mở bài đọc (đoán thứ tự heading xong hãy mở)</summary>${doan}</details>` : doan) : ''}
    <div class="phan-lam">${x.yc ? `<p class="yc" lang="en"><b>${x.yc}</b></p>` : ''}${ds}${cau}
    ${x.viet ? '<div id="khung-viet"></div>' : ''}${x.noi ? '<div id="khung-noi"></div>' : ''}
    ${x.noi ? '' : `<div class="nop"><p class="bao" role="status"></p><button class="nut" id="nop">${x.viet ? 'Viết xong, xem hướng dẫn' : 'Nộp bài'}</button><span class="dem" aria-hidden="true"></span></div>`}</div>
  </form>
  <div id="sau" tabindex="-1"></div>
  <nav class="ke" aria-label="Bài luyện khác"><a href="#/luyen-tap">Tất cả bài luyện</a>${ke ? `<a href="#/luyen/${ke.id}">Bài tiếp: ${ke.t} →</a>` : ''}</nav></article>`;
  const f = $('#lam'), luc = Date.now(); let giay = 0;
  if (!x.noi) dongHo = setInterval(() => { giay = Math.round((Date.now() - luc) / 1000); $('.dem', f).textContent = `⏱ ${phutGiay(giay)}`; }, 1000);
  if (x.nghe) mayNghe($('#may'), x);
  if (x.viet) khungViet($('#khung-viet'), x);
  if (x.noi) khungNoi($('#khung-noi'), x, n);
  let hoi = false;
  f.onsubmit = e => {
    e.preventDefault();
    if (f.dataset.xong || x.noi) return;
    const bo = (x.cau || []).filter((c, i) => trong(docCau(f, c, i))).length;
    if (bo && !hoi) { hoi = true; $('.bao', f).textContent = `Còn ${bo} câu trống. Đi thi thì nên đoán. Bấm lần nữa để nộp luôn.`; return; }
    if (x.viet && !hoi && !khungViet.du(x)) { hoi = true; $('.bao', f).textContent = 'Bài còn trống hoặc quá ngắn. Tự viết rồi so mới thấy khác biệt. Bấm lần nữa nếu vẫn muốn xem.'; return; }
    clearInterval(dongHo); f.dataset.xong = 1; $('.nop', f).hidden = true;
    traKetQua(x, n, f, giay);
  };
}

const huongDan = (x, n) => `<section class="ap-dung"><h2><span class="son vang">Áp dụng note vào bài này</span></h2><ol>${x.ap.map((t, i) => t ? `<li><span class="stt ${MAU[i % 5]}">${i + 1}</span><div><h3>${n.giua.buoc[i].t}</h3><p>${t}</p></div></li>` : '').join('')}</ol>${x.rut ? `<p class="rut"><b>Rút ra:</b> ${x.rut}</p>` : ''}<p><a href="#/${n.id}">Mở lại note ${n.ten}</a> hoặc ${DANG[n.id] ? `<a href="#/nhat-ky/the/${n.id}">mang note này đi làm đề thật</a>` : '<a href="#/nhat-ky/on/cau">lưu câu sai của bạn vào sổ</a>'}</p></section>`;
const tuCham = x => x.tick ? `<section class="the tu-cham"><h3><span class="icon" aria-hidden="true">✅</span><span class="son la">Tự soát</span></h3>${x.tick.map(t => `<label><input type="checkbox"><span>${t}</span></label>`).join('')}</section>` : '';
const baiMau = x => x.mau ? `<section class="the bai-mau"><h3><span class="icon" aria-hidden="true">📝</span><span class="son xanh">${x.tMau || 'Bài mẫu, tô màu theo từng bước'}</span></h3>${x.mau}<p class="ghi-chu">Số nhỏ ở cuối câu là bước tương ứng trong note. Bài mẫu do người làm trang soạn, chưa qua giám khảo IELTS chấm. Xem cách dựng ý, đừng học thuộc.</p></section>` : '';

function traKetQua(x, n, f, giay) {
  let diem = 0, tong = 0, lam = false; const sai = {};
  (x.cau || []).forEach((c, i) => {
    const v = docCau(f, c, i), [d, m, a] = cham(x, c, v), li = $(`.cau[data-i="${i}"]`, f), ph = $('.phan-hoi', li);
    diem += d; tong += m; if (!trong(v)) lam = true; if (d < m) sai[c.b - 1] = (sai[c.b - 1] || 0) + 1; li.classList.add(d === m ? 'ok' : 'hong-cau');
    li.querySelectorAll('input,select').forEach(k => k.disabled = true);
    const loi = d < m && c.k === 'dien' ? nhacLoi(x, c, v) : d < m && trong(v) ? 'Bạn bỏ trống câu này.' : '';
    ph.innerHTML = `<p><b>${d === m ? 'Đúng.' : m > 1 && d ? `Được ${d}/${m}.` : 'Chưa đúng.'}</b> Đáp án: <b lang="en">${a}</b>${loi ? `. ${loi}` : ''}</p>${c.dc && !x.hinhThay ? `<p class="dc" lang="en">“${[].concat(c.dc).map(dep).join('” … “')}”</p>` : ''}<p>${chipBuoc(n, c.b)} ${c.g}</p>${d < m && luuDuoc(x, c, i) ? `<p><button type="button" class="nut-chu" data-luu="${i}">Lưu vào Sổ câu sai để làm lại</button></p>` : ''}`;
    ph.hidden = false;
  });
  ganLuuCau(x, f);
  if (tong) { const cu = daLam[x.id]; if (!cu || cu[0] <= diem) daLam[x.id] = [diem, tong]; } else daLam[x.id] = [1, 0];
  luuLuyen();
  const hoanTac = lam && ghiLoiLuyen(x, sai); // bỏ trống hết là chỉ muốn xem đáp án, không tính lỗi
  if (x.doan) { const d = $('.mo-doc'); if (d) d.open = true; document.querySelectorAll('.bai-doc .chu').forEach((s, i) => s.innerHTML = toBangChung(x, x.doan[i][1])); }
  if (x.nghe) mayNghe.mo();
  const tl = tong ? diem / tong : 0;
  $('#sau').innerHTML = `${tong ? `<section class="diem-so"><p class="to">${diem}/${tong}</p><p>${tl === 1 ? 'Đúng hết! Xem hướng dẫn để chắc là đúng nhờ cách làm chứ không phải may.' : tl >= .7 ? 'Ổn đó. Xem lại mấy câu sai coi mình vướng ở bước nào.' : 'Không sao, bài luyện là để sai. Đọc phần áp dụng bên dưới rồi làm lại.'} Bạn làm trong ${phutGiay(giay)}, mức gợi ý là ${x.phut} phút.</p></section>` : ''}
  ${hoanTac ? `<section class="the kem vao-so"><h3><span class="icon" aria-hidden="true">🔁</span><span class="son hong">Đã thêm ${Object.keys(sai).length} chỗ vướng vào sổ lỗi</span></h3><ul class="loi-quen">${Object.entries(sai).map(([l, s]) => `<li><b>${layLy(x.bai, l)[0]}</b> (${s} câu)</li>`).join('')}</ul><p>Ngày mai các thẻ này sẽ quay lại trong Ôn 10 phút.</p><p class="nut-nhom"><button type="button" class="nut trang" id="bo-ghi">Đừng ghi, mình bấm nhầm</button></p></section>` : ''}
  ${x.viet ? khungViet.soat(x) : ''}
  ${huongDan(x, n)}${baiMau(x)}
  ${x.nghe ? `<section class="the loi-doc"><h3><span class="icon" aria-hidden="true">📜</span><span class="son xanh">Lời bài nghe</span></h3><p class="ghi-chu">Phần tô vàng là chỗ chứa đáp án. Bấm vào một câu để nghe lại từ đó.</p><ol>${x.nghe.map(([ai, t], i) => `<li><button type="button" data-d="${i}" aria-label="Nghe từ câu ${i + 1}">▶</button><p lang="en">${Object.keys(x.vai).length > 1 ? `<b>${ai}:</b> ` : ''}${toBangChung(x, t)}</p></li>`).join('')}</ol></section>` : ''}
  ${tuCham(x)}<div class="nut-nhom giua-nut"><button class="nut trang" id="lam-lai">Làm lại bài này</button></div>`;
  $('#lam-lai').onclick = () => { dungLuyen(); trangLuyen(x); scrollTo(0, 0); };
  if (hoanTac) $('#bo-ghi').onclick = () => { hoanTac(); $('.vao-so').innerHTML = '<p role="status">Đã bỏ, sổ lỗi vẫn như trước khi làm bài này.</p>'; };
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = () => mayNghe.tu(+b.dataset.d));
  $('#sau').focus({ preventScroll: true }); $('#sau').scrollIntoView();
}

/* ───── Máy nghe ───── */
function mayNghe(o, x) {
  let i = 0, dang = false, lan = 0, mo = false;
  o.innerHTML = `<button type="button" class="nut" id="nghe"></button><progress max="${x.nghe.length}" value="0" aria-label="Tiến độ bài nghe"></progress>
    <label>Tốc độ <select id="toc"><option value=".8">Chậm</option><option value=".95" selected>Vừa</option><option value="1.1">Nhanh</option></select></label><p role="status"></p>`;
  const nut = $('#nghe', o), tt = $('p', o), pg = $('progress', o);
  const bao = () => {
    o.classList.toggle('dang', dang);
    nut.textContent = dang ? 'Tạm dừng' : i ? 'Nghe tiếp' : lan ? 'Nghe lại' : 'Bắt đầu nghe';
    tt.textContent = !loa.co ? 'Trình duyệt này không có giọng đọc. Thử Chrome, Edge hoặc Safari.' : dang ? 'Đang phát, vừa nghe vừa điền.' : mo ? 'Nghe lại thoải mái, có thể bấm từng câu trong lời bài nghe.' : lan ? 'Hết băng. Thi thật chỉ nghe 1 lần, nên làm xong lần đầu hãy nghe lại.' : i ? 'Đang tạm dừng.' : 'Đọc câu hỏi trước đã. Thi thật chỉ nghe 1 lần và không dừng được.';
  };
  const phat = () => { dang = true; bao(); loa.doc(x.nghe, x.vai, { tu: i, toc: +$('#toc', o).value, dong: k => { i = k; pg.value = k; document.querySelectorAll('.loi-doc li').forEach((l, m) => l.classList.toggle('dang', m === k)); }, xong: () => { dang = false; i = 0; lan++; pg.value = x.nghe.length; document.querySelectorAll('.loi-doc li').forEach(l => l.classList.remove('dang')); bao(); } }); };
  nut.onclick = () => { if (dang) { loa.tat(); dang = false; bao(); } else phat(); };
  $('#toc', o).onchange = () => { if (dang) phat(); };
  nut.disabled = !loa.co; bao();
  mayNghe.mo = () => { mo = true; bao(); };
  mayNghe.tu = k => { i = k; phat(); };
}

/* ───── Khung viết ───── */
const demTu = s => (s.trim().match(/[^\s]+/g) || []).filter(w => /[\p{L}\d]/u.test(w)).length;
function khungViet(o, x) {
  const v = x.viet, k = `ielts-nhap-${x.id}`; let cu = [];
  try { cu = JSON.parse(localStorage.getItem(k)) || []; } catch {}
  const ds = v.o || [['Bài viết của bạn', 'Viết ở đây…']];
  o.innerHTML = `${ds.map(([t, g], i) => `<label class="o-viet"><b>${t}</b><textarea rows="${v.o ? 3 : 16}" placeholder="${g}" spellcheck="false"></textarea></label>`).join('')}<p class="so-tu" role="status"></p>`;
  const ta = [...o.querySelectorAll('textarea')], ve = () => { const d = demTu(ta.map(t => t.value).join(' ')); $('.so-tu', o).textContent = v.it ? `${d} từ, cần ít nhất ${v.it}` : `${d} từ`; };
  ta.forEach((t, i) => { t.value = cu[i] || ''; t.oninput = () => { ve(); try { localStorage.setItem(k, JSON.stringify(ta.map(a => a.value))); } catch {} }; });
  ve();
}
khungViet.chu = () => [...document.querySelectorAll('#khung-viet textarea')].map(t => t.value).join('\n\n');
khungViet.du = x => demTu(khungViet.chu()) >= (x.viet.it ? x.viet.it * .5 : 8);
khungViet.soat = x => {
  const t = khungViet.chu(), v = x.viet, d = demTu(t); if (!v.it || !d) return '';
  const r = [[d >= v.it, `Đủ số từ (${d})`, `Mới ${d} từ, cần ít nhất ${v.it}`]];
  if (v.doan) { const p = t.split(/\n\s*\n|\n/).filter(s => s.trim()).length; r.push([p >= v.doan, `Có chia đoạn (${p} đoạn)`, `Mới có ${p} đoạn, nên có khoảng ${v.doan}`]); }
  (v.do || []).forEach(([re, a, b]) => r.push([re.test(t), a, b]));
  if (v.cam) v.cam.forEach(([re, a, b]) => r.push([!re.test(t), a, b]));
  return `<section class="the may-soat"><h3><span class="icon" aria-hidden="true">🔎</span><span class="son hong">Máy soát nhanh</span></h3><ul>${r.map(([k, a, b]) => `<li class="${k ? 'co' : 'thieu'}">${k ? a : b}</li>`).join('')}</ul><p class="ghi-chu">Máy chỉ đếm và dò từ, không chấm được ý hay band. So với hướng dẫn và bài mẫu để tự đánh giá.</p></section>`;
};

/* ───── Khung nói ───── */
function khungNoi(o, x, n) {
  const v = x.noi, ghi = []; let i = -1;
  o.innerHTML = `<div class="dong-ho"><p class="pha" role="status">Bấm bắt đầu, trình duyệt sẽ xin dùng micro để bạn nghe lại chính mình.</p><blockquote lang="en" hidden></blockquote><p class="gio" role="timer">${phutGiay(v.cb || v.giay)}</p><div class="nut-nhom"><button type="button" class="nut" id="chay">Bắt đầu</button></div><p class="ghi-chu">Bản ghi chỉ nằm trong trang này, không gửi đi đâu, rời trang là mất. Không cho dùng micro vẫn luyện được.</p></div>`;
  const pha = $('.pha', o), gio = $('.gio', o), chay = $('#chay', o), q = $('blockquote', o);
  const dem = (s, xong) => { const het = Date.now() + s * 1000; clearInterval(dongHo); gio.textContent = phutGiay(s); dongHo = setInterval(() => { const c = Math.max(0, Math.ceil((het - Date.now()) / 1000)); gio.textContent = phutGiay(c); if (!c) { clearInterval(dongHo); xong(); } }, 250); };
  const ket = () => {
    clearInterval(dongHo); mic.dung(); loa.tat(); setTimeout(() => mic.dong(), 300);
    daLam[x.id] = [1, 0]; luuLuyen(); o.innerHTML = '';
    setTimeout(() => {
      if (!$('#sau') || !location.hash.endsWith(x.id)) return;
      $('#sau').innerHTML = `<section class="nghe-lai"><h2><span class="son hong">Nghe lại và so sánh</span></h2>${v.cau.map((c, k) => `<div class="the"><h3 lang="en">${dep(c.q)}</h3>${ghi[k] ? `<audio controls src="${ghi[k]}"></audio>` : '<p class="ghi-chu">Không có bản ghi cho câu này.</p>'}<div class="mau-noi" lang="en"><b>Câu trả lời mẫu</b><p>${c.mau}</p></div>${c.vi ? `<p>${c.vi}</p>` : ''}</div>`).join('')}<p class="ghi-chu">Số nhỏ là bước tương ứng trong note. Câu mẫu do người làm trang soạn để minh họa cách dựng ý. Đừng học thuộc, hãy thay bằng chuyện của bạn.</p></section>${huongDan(x, n)}${tuCham(x)}<div class="nut-nhom giua-nut"><button class="nut trang" id="lam-lai">Nói lại lần nữa</button></div>`;
      $('#lam-lai').onclick = () => { dungLuyen(); trangLuyen(x); scrollTo(0, 0); };
      $('#sau').focus({ preventScroll: true }); $('#sau').scrollIntoView();
    }, 500);
  };
  const noi = () => { const k = i; pha.textContent = v.cau.length > 1 ? `Câu ${i + 1}/${v.cau.length}, nói đi nào!` : 'Nói đi nào!'; chay.textContent = i + 1 < v.cau.length ? 'Câu tiếp' : 'Xong, xem hướng dẫn'; chay.disabled = false; mic.ghi(u => ghi[k] = u); const qua = () => { mic.dung(); sang(); }; chay.onclick = qua; dem(v.giay, qua); };
  const sang = () => {
    clearInterval(dongHo); i++; if (i >= v.cau.length) return ket();
    q.hidden = false; q.innerHTML = dep(v.cau[i].de || v.cau[i].q);
    if (v.cb) { pha.textContent = v.cb < 60 ? 'Đọc đề và nghĩ ý' : 'Chuẩn bị, chỉ ghi từ khóa'; chay.textContent = 'Nói luôn'; chay.onclick = noi; return dem(v.cb, noi); }
    pha.textContent = `Câu ${i + 1}/${v.cau.length}, nghe câu hỏi`; gio.textContent = phutGiay(v.giay); chay.textContent = 'Nói luôn';
    const k = i; let da = false; const bd = () => { if (da || k !== i) return; da = true; loa.tat(); noi(); };
    chay.onclick = bd; if (loa.co) loa.doc([['G', v.cau[i].q]], { G: ['', 'f', 'GB'] }, { xong: bd }); else bd();
  };
  chay.onclick = async () => { chay.disabled = true; const co = await mic.mo(); if (!$('#khung-noi')) return mic.dong(); chay.disabled = false; if (!co) $('.ghi-chu', o).textContent = 'Không dùng được micro, bạn vẫn luyện nói theo đồng hồ bình thường.'; sang(); };
}
