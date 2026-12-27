/* Phòng làm đề: đồng hồ chia mốc đặt cạnh ielmate, chỗ đánh dấu câu phân vân, rồi đổ sẵn vào form Ghi kết quả.
   Giờ tính theo đồng hồ của máy (không đếm từng giây), nên khóa màn hình hay tải lại trang vẫn đúng. */
const KHOA_PHONG = 'ielts-phong';
/* [tên, số câu, [[mốc, số phút]…]]. Listening không có mốc vì băng tự dẫn giờ */
const KIEU_PHONG = {
  listening: [['Một section', 10, []], ['Cả bài', 40, []]],
  reading: [['Một passage, 20 phút', 14, [['Làm bài', 17], ['Soát và điền hết ô trống', 3]]], ['Cả bài 20 – 20 – 20', 40, [['Passage 1', 20], ['Passage 2', 20], ['Passage 3', 20]]], ['Cả bài 15 – 20 – 25', 40, [['Passage 1', 15], ['Passage 2', 20], ['Passage 3', 25]]]],
  writing: [['Task 1, 20 phút', 0, [['Đọc đề, chọn ý', 3], ['Viết', 14], ['Soát lỗi', 3]]], ['Task 2, 40 phút', 0, [['Dàn ý', 5], ['Viết', 30], ['Soát lỗi', 5]]], ['Cả hai, 60 phút', 0, [['Task 1', 20], ['Task 2: dàn ý', 5], ['Task 2: viết', 30], ['Task 2: soát lỗi', 5]]]],
  speaking: [['Part 1, 5 phút', 0, [['Trả lời', 5]]], ['Part 2: chuẩn bị 1, nói 2', 0, [['Chuẩn bị', 1], ['Nói', 2]]], ['Part 3, 5 phút', 0, [['Trả lời', 5]]]],
};

/* Buổi đang mở. bd: lúc bắt đầu, nghi: tổng ms tạm dừng, tam: lúc bấm tạm dừng, xong: lúc làm xong, dau: số của câu đầu, so: số câu, pv: câu phân vân */
function docPhong() {
  try {
    const p = JSON.parse(localStorage.getItem(KHOA_PHONG));
    return p && KIEU_PHONG[p.kn] && KIEU_PHONG[p.kn][p.kieu] && p.bd > 0 && Array.isArray(p.pv) ? p : null;
  } catch { return null; }
}
let PH = docPhong();
const luuPhong = () => { try { PH ? localStorage.setItem(KHOA_PHONG, JSON.stringify(PH)) : localStorage.removeItem(KHOA_PHONG); return true; } catch { return false; } };
const daQua = p => Math.max(0, ((p.xong || p.tam || Date.now()) - p.bd - p.nghi) / 1000);
const mocCua = p => KIEU_PHONG[p.kn][p.kieu][2];
const oPhong = () => /^#\/nhat-ky\/phong/.test(location.hash);
function boPhong() { PH = null; luuPhong(); chuong.huy(); thaMan(); }

/* Tiếng báo được hẹn trước theo đồng hồ âm thanh, nên vẫn kêu đúng lúc khi tab này nằm phía sau */
const chuong = {
  ctx: null, ds: [],
  huy() { this.ds.forEach(o => { try { o.stop(); } catch {} }); this.ds = []; },
  keu(luc, lan) {
    for (let i = 0; i < lan; i++) {
      const o = this.ctx.createOscillator(), g = this.ctx.createGain(), t = luc + i * .32;
      o.frequency.value = 880; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.28, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + .26);
      o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + .28); this.ds.push(o);
    }
  },
  hen(thu) {
    this.huy(); if (!PH || PH.tam || PH.xong || !PH.tieng) return;
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    this.ctx = this.ctx || new A(); this.ctx.resume(); if (thu) this.keu(this.ctx.currentTime + .05, 1);
    let t = 0; const q = daQua(PH), ds = mocCua(PH);
    ds.forEach(([, m], i) => { t += m * 60; if (t > q) this.keu(this.ctx.currentTime + t - q, i === ds.length - 1 ? 3 : 2); });
  },
};
let khoaMan = null; // giữ màn hình sáng khi đang làm bài
const thaMan = () => { if (khoaMan) khoaMan.release().catch(() => {}); khoaMan = null; };
const giuMan = async () => { try { if (navigator.wakeLock && PH && !PH.tam && !PH.xong && !document.hidden) { thaMan(); khoaMan = await navigator.wakeLock.request('screen'); } } catch {} };
document.addEventListener('visibilitychange', () => { if (!document.hidden && PH && !PH.xong && oPhong()) { giuMan(); if (chuong.ctx) chuong.hen(); } });
/* Mở trang ở hai tab: tab này theo kịp những gì tab kia vừa lưu */
addEventListener('storage', e => {
  if (e.key === KHOA_NK) NK = docNK();
  if (e.key === KHOA_PHONG) { PH = docPhong(); if (!PH || PH.tam || PH.xong) chuong.huy(); if (oPhong()) dieuHuong(); }
  if (e.key === KHOA_LUYEN) { try { daLam = JSON.parse(e.newValue) || {}; } catch {} }
  if (e.key === KHOA) { try { thuoc = new Set(JSON.parse(e.newValue) || []); } catch {} }
});

/* Dải nhắc trên các mục khác của Nhật ký khi còn buổi dang dở */
function daiPhong() {
  if (!PH || oPhong() || (PH.xong && /^#\/nhat-ky\/ghi/.test(location.hash))) return '';
  return `<p class="dai-phong">${PH.xong ? `Buổi ${KN[PH.kn][0]} vừa xong chưa ghi. <a href="#/nhat-ky/ghi">Ghi ngay</a>` : `Đang làm ${KN[PH.kn][0]}, đồng hồ vẫn chạy. <a href="#/nhat-ky/phong">Quay lại phòng làm đề</a>`}</p>`;
}

function nkPhong(id) {
  if (PH && !PH.xong) return phongChay();
  if (PH) {
    khungNK('the', 'Phòng làm đề', 'Còn một buổi đã làm xong nhưng chưa ghi.', `<p class="rut">${KN[PH.kn][0]}${PH.de ? `, ${sach(PH.de)}` : ''}: ${phutGiay(Math.round(daQua(PH)))} làm bài.</p><p class="nut-nhom"><a class="nut nut-lien-ket" href="#/nhat-ky/ghi">Ghi buổi này</a><button class="nut trang" id="bo-buoi">Bỏ, làm buổi mới</button></p>`);
    $('#bo-buoi').onclick = () => { boPhong(); nkPhong(id); };
    return;
  }
  phongMo(DANG[id] ? id : '', KN[id] ? id : '');
}

/* ca: tên kỹ năng, khi mở thẳng kiểu làm cả bài */
function phongMo(id, ca = '') {
  let kn = ca || (id ? id.split('-')[0] : 'reading');
  const kieuDau = () => ca && KIEU_PHONG[kn][1][1] === 40 ? 1 : /task-2|part-2|chien-thuat/.test(id) ? 1 : /part-3/.test(id) ? 2 : 0;
  khungNK('the', 'Phòng làm đề', 'Mở cạnh ielmate. Ở đây có mốc giờ, chỗ đánh dấu câu phân vân, và làm xong thì nhật ký đã điền sẵn.', `<form id="mo-phong" autocomplete="off">
  <div class="lua ngang" role="radiogroup" aria-label="Kỹ năng">${Object.keys(KN).map(k => `<label><input type="radio" name="kn" value="${k}"${k === kn ? ' checked' : ''}><span>${KN[k][0]}</span></label>`).join('')}</div>
  <div id="chon-kieu"></div>
  <p class="nut-nhom"><button class="nut">Bắt đầu tính giờ</button><span id="mo-im"></span>${window.name === 'phong' ? '' : '<button type="button" class="nut trang chi-may-tinh" id="tach">Tách ra cửa sổ nhỏ</button>'}</p></form>
  <p class="ghi-chu">Mở đề ở ielmate trước, tới lúc bắt đầu làm thì bấm tính giờ. Bạn sẽ nghe một tiếng thử, trừ khi làm Listening. Trên điện thoại, nếu khóa màn hình thì không có tiếng báo, nhưng giờ vẫn chạy đúng.</p>`);
  const f = $('#mo-phong');
  const veIm = () => { const v = f.elements.dang.value; $('#mo-im').innerHTML = v ? moIm(v, 'Mở đề ở ielmate', 1) : `<a class="nut trang nut-lien-ket" href="${IM}?skill=${kn}" target="_blank" rel="noopener">Mở ielmate ↗</a>`; };
  const veSo = () => {
    if (!f.elements.so) return;
    const k = +f.elements.kieu.value, s = (f.elements.dang.value.match(/section-(\d)/) || [])[1];
    f.elements.so.value = KIEU_PHONG[kn][k][1]; f.elements.dau.value = kn === 'listening' && k === 0 && s ? (s - 1) * 10 + 1 : 1;
  };
  const ve = () => {
    const d = kieuDau(), co = KIEU_PHONG[kn][0][1];
    $('#chon-kieu').innerHTML = `<div class="lua ngang" role="radiogroup" aria-label="Kiểu buổi">${KIEU_PHONG[kn].map(([t], i) => `<label><input type="radio" name="kieu" value="${i}"${i === d ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>
    <div class="hang-o"><label class="rong">Dạng bài (không bắt buộc) ${chonDang('dang', id, kn)}</label><label class="rong">Tên đề (không bắt buộc) <input name="de" maxlength="80" placeholder="VOL 9 Test 10"></label></div>
    ${co ? '<div class="hang-o"><label>Số câu <input name="so" type="number" min="1" max="40" inputmode="numeric" required></label><label>Bắt đầu từ câu <input name="dau" type="number" min="1" max="40" inputmode="numeric" required></label></div>' : ''}
    ${kn === 'listening' ? '<p class="ghi-chu">Listening chỉ đếm giờ và không phát tiếng, để không lẫn vào băng.</p>' : '<p><label class="mot-tick"><input type="checkbox" name="tieng" checked> <span>Kêu báo khi tới mốc</span></label></p>'}`;
    veSo(); veIm();
    f.querySelectorAll('[name=kieu]').forEach(r => r.onchange = veSo);
    f.elements.dang.onchange = () => { veSo(); veIm(); };
  };
  ve();
  f.querySelectorAll('[name=kn]').forEach(r => r.onchange = () => { kn = r.value; id = ''; ca = ''; ve(); });
  if ($('#tach')) $('#tach').onclick = () => { const v = f.elements.dang.value; window.open(location.pathname + location.search + '#/nhat-ky/phong' + (v ? '/' + v : ''), 'phong', 'width=430,height=760'); };
  f.onsubmit = e => {
    e.preventDefault(); const o = f.elements, so = o.so ? +o.so.value : 0;
    PH = { kn, kieu: +o.kieu.value, dang: o.dang.value, de: o.de.value.trim(), so, dau: so ? +o.dau.value : 1, tieng: !!(o.tieng && o.tieng.checked), bd: Date.now(), nghi: 0, tam: 0, xong: 0, pv: [] };
    luuPhong(); chuong.hen(true); giuMan(); phongChay(); scrollTo(0, 0); main.focus({ preventScroll: true });
  };
}

/* Đang ở mốc nào sau s giây */
function mocLuc(ds, s) {
  let t = 0;
  for (let i = 0; i < ds.length; i++) { t += ds[i][1] * 60; if (s < t) return { i, con: t - s }; }
  return { i: -1, qua: s - t };
}

function phongChay() {
  const p = PH, ds = mocCua(p), tong = ds.reduce((a, b) => a + b[1], 0) * 60;
  khungNK('the', `Đang làm ${KN[p.kn][0]}`, `${KIEU_PHONG[p.kn][p.kieu][0]}${p.de ? ` · ${sach(p.de)}` : ''}`, `
  <div class="dong-ho phong"><p class="pha" role="status"></p><p class="gio" role="timer"></p><p class="ghi-chu" id="da-qua"></p>
  ${ds.length > 1 ? `<ol class="moc">${ds.map(([t, m]) => `<li style="flex-grow:${m}"><i><b></b></i><span>${t}<small>${m} phút</small></span></li>`).join('')}</ol>` : ''}
  <p class="nut-nhom"><button class="nut" id="ph-xong">Làm xong</button><button class="nut trang" id="ph-tam"></button>${p.dang ? moIm(p.dang, 'Mở đề', 1) : ''}</p></div>
  ${p.so ? `<h2><span class="son vang">Câu đang phân vân</span></h2><p>Chọn đáp án rồi mà chưa chắc thì bấm số câu, và làm tiếp. Đừng dừng lại nghĩ.</p>${oSo(p, new Set(p.pv), 'Phân vân câu')}` : ''}
  <p class="ghi-chu bo-dong"><button type="button" class="nut-chu" id="ph-bo">Bỏ buổi này</button></p>`);
  const pha = $('.pha'), gio = $('.gio'), qua = $('#da-qua'), tam = $('#ph-tam'); let cu = null;
  const ve = () => {
    const s = daQua(p), m = mocLuc(ds, s), ten = !ds.length ? 'Đang nghe' : m.i < 0 ? 'Hết giờ' : ds[m.i][0];
    const chu = (p.tam ? 'Tạm dừng: ' : '') + ten;
    if (pha.textContent !== chu) pha.textContent = chu;
    gio.textContent = !ds.length ? phutGiay(Math.floor(s)) : m.i < 0 ? '+' + phutGiay(Math.floor(m.qua)) : phutGiay(Math.ceil(m.con));
    qua.textContent = !ds.length ? 'Nghe hết băng, soát xong thì bấm Làm xong.' : m.i < 0 ? 'Đi thi là phải nộp rồi. Bấm Làm xong, phần quá giờ vẫn được ghi lại.' : `Đã làm ${phutGiay(Math.floor(s))} trên ${tong / 60} phút`;
    $('.phong').classList.toggle('het', ds.length > 0 && m.i < 0);
    let t = 0; document.querySelectorAll('.moc li').forEach((li, i) => { const d = ds[i][1] * 60; $('b', li).style.width = Math.min(100, Math.max(0, (s - t) / d * 100)) + '%'; li.classList.toggle('dang', i === m.i); t += d; });
    if (cu !== null && cu !== m.i && !p.tam && navigator.vibrate) navigator.vibrate([250, 120, 250]);
    cu = m.i; document.title = `${gio.textContent} ${ten} | Phòng làm đề`;
  };
  const veTam = () => { tam.textContent = p.tam ? 'Tiếp tục' : 'Tạm dừng'; };
  veTam(); ve(); clearInterval(dongHo); dongHo = setInterval(ve, 250);
  tam.onclick = () => {
    if (p.tam) { p.nghi += Date.now() - p.tam; p.tam = 0; } else p.tam = Date.now();
    luuPhong(); p.tam ? (chuong.huy(), thaMan()) : (chuong.hen(), giuMan()); veTam(); ve();
  };
  $('#ph-xong').onclick = () => { p.xong = p.tam || Date.now(); luuPhong(); chuong.huy(); thaMan(); location.hash = '#/nhat-ky/ghi'; };
  $('#ph-bo').onclick = e => { const b = e.target; if (!b.dataset.chac) { b.dataset.chac = 1; b.textContent = 'Bấm lần nữa để bỏ, không ghi lại gì'; return; } boPhong(); location.hash = '#/nhat-ky'; };
  ganOSo(new Set(p.pv), pv => { p.pv = [...pv].sort((a, b) => a - b); luuPhong(); });
}

/* Hàng ô số câu, bấm để bật tắt */
const oSo = (p, bat, nhan, dau = new Set()) => `<div class="o-so" role="group" aria-label="Số câu">${Array.from({ length: p.so }, (_, i) => p.dau + i).map(n => `<button type="button" data-so="${n}" aria-pressed="${bat.has(n)}" aria-label="${nhan} ${n}${dau.has(n) ? ', đã đánh dấu phân vân' : ''}">${n}${dau.has(n) ? '<sup>?</sup>' : ''}</button>`).join('')}</div>`;
const ganOSo = (bat, doi) => document.querySelectorAll('.o-so [data-so]').forEach(b => b.onclick = () => { const n = +b.dataset.so; bat.has(n) ? bat.delete(n) : bat.add(n); b.setAttribute('aria-pressed', bat.has(n)); doi(bat); });

/* Trong form Ghi kết quả: bấm các câu sai, điểm tự tính */
function veOSai(p, cs, doi) {
  $('#o-sai').innerHTML = `<h2><span class="son vang">Bấm vào các câu bạn sai</span></h2><p>Điểm tự tính theo đó.${p.pv.length ? ' Dấu ? là câu bạn đã phân vân.' : ''} Đúng hết thì <button type="button" class="nut-chu" id="dung-het">bấm vào đây</button>.</p>${oSo(p, cs, 'Sai câu', new Set(p.pv))}`;
  $('#o-sai .o-so').classList.add('o-sai'); ganOSo(cs, doi);
  $('#dung-het').onclick = () => { cs.clear(); document.querySelectorAll('.o-so [data-so]').forEach(b => b.setAttribute('aria-pressed', false)); doi(cs); };
}

/* So câu phân vân với câu sai */
function soPhanVan(p) {
  if (!p.cs) return '';
  const pv = new Set(p.pv), cs = new Set(p.cs), chac = p.cs.filter(n => !pv.has(n)), may = p.pv.filter(n => !cs.has(n)), ke = ds => ds.slice(0, 12).join(', ') + (ds.length > 12 ? '…' : '');
  const y = [];
  if (chac.length) y.push(`<li><b>Tưởng chắc mà sai: câu ${ke(chac)}.</b> Xem lại những câu này trước, vì lúc thi bạn sẽ không quay lại soát chúng.</li>`);
  if (may.length) y.push(`<li><b>Phân vân mà đúng: câu ${ke(may)}.</b> Đọc giải thích để chắc là đúng nhờ hiểu chứ không phải may.</li>`);
  return y.length ? `<section class="the kem"><h3><span class="icon" aria-hidden="true">🎯</span><span class="son vang">Nên mở giải thích câu nào trước</span></h3><ul class="loi-quen">${y.join('')}</ul></section>` : '';
}
function thongKePhanVan(ds) {
  const co = ds.filter(p => p.cs), pv = co.reduce((a, p) => a + p.pv.length, 0), pvSai = co.reduce((a, p) => a + p.cs.filter(n => p.pv.includes(n)).length, 0);
  const chac = co.reduce((a, p) => a + p.tong - p.pv.length, 0), chacSai = co.reduce((a, p) => a + p.cs.length, 0) - pvSai, pt = (a, b) => `${a}/${b} (${Math.round(a / b * 100)}%)`;
  if (!pv || !chac) return '';
  return `<h2><span class="son vang">Bạn đoán mình đúng tới đâu</span></h2><p>Tính từ ${co.length} buổi làm trong phòng làm đề.</p><ul class="loi-quen hai-so"><li>Câu bạn <b>chắc</b> nhưng sai: <b>${pt(chacSai, chac)}</b></li><li>Câu bạn <b>phân vân</b> nhưng đúng: <b>${pt(pv - pvSai, pv)}</b></li></ul>`;
}
