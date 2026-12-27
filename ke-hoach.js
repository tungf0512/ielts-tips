/* Kế hoạch tuần: chọn ngày rảnh, trang xếp 4 tuần, xuất ra file lịch để điện thoại tự nhắc.
   NK.cd giữ lựa chọn { mt, gt, ngay: [0–6, 0 là thứ Hai], gio, phut, luc }. NK.kh giữ lịch đã xếp { luc, xa, ds: [{ d, xl?: buổi xem lại, phan: [{ kn, dang, phut, k }] }] }, k là 'ca' (đủ 40 câu), 'y' (dàn ý Task 2) hoặc ''. */
const THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], THU_DAI = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
const SO_TUAN = 4, ON_DAU = 10;
const tenNgay = d => `${d === ngay() ? 'hôm nay, ' : d === ngay(1) ? 'ngày mai, ' : ''}${THU_DAI[thuCua(d)].toLowerCase()} ${ngayDep(d)}`;
const dangCua = () => ({
  listening: ['listening-section-1', 'listening-section-2', 'listening-section-3', 'listening-section-4', 'listening-map', 'listening-multiple-choice-matching', 'listening-dien-tu'],
  reading: ['reading-true-false-not-given', 'reading-matching-headings', 'reading-dien-tu', 'reading-multiple-choice-sentence-endings', 'reading-matching-information'],
  t1: NK.cd.gt ? ['writing-task-1-letter'] : ['writing-task-1-bieu-do', 'writing-task-1-process', 'writing-task-1-map'],
  t2: ['writing-task-2-dang-de', 'writing-task-2-inversion'],
  speaking: ['speaking-part-1', 'speaking-part-2', 'speaking-part-3'],
});

/* Xếp lịch từ ngày `tu`. Nửa thời gian cho kỹ năng xa mục tiêu nhất, phần còn lại chia đều. Chưa biết kỹ năng nào xa nhất thì chia bốn */
function xepLich(tu = ngay()) {
  const { ngay: thu, phut } = NK.cd, xa = xaNhat(), kns = Object.keys(KN), pool = dangCua(), yeu = yeuNhat(60).map(x => x[0]);
  const phan = k => !xa ? .25 : k === xa ? .5 : 1 / 6, da = Object.fromEntries(kns.map(k => [k, 0])), lan = {}, xoay = {}, ca = { listening: 0, reading: 0 }; let truocW = 't1';
  const cuoi = {}; NK.phien.forEach(p => { if (!cuoi[p.kn] || p.d > cuoi[p.kn]) cuoi[p.kn] = p.d; });
  const ds = []; for (let i = 0; i < SO_TUAN * 7; i++) { const d = ngay(i, tu); if (NK.thi && NK.thi >= tu && d >= NK.thi) break; if (thu.includes(thuCua(d))) ds.push({ d, phan: [] }); }
  // Dạng bài: một lần dạng hay sai, một lần lần lượt các dạng còn lại
  const layDang = o => { const hay = yeu.filter(d => pool[o].includes(d)).slice(0, 2), n = lan[o] = (lan[o] || 0) + 1; if (hay.length && n % 2) return hay[(n - 1) / 2 % hay.length]; const con = pool[o].filter(d => !hay.includes(d)), p = con.length ? con : pool[o]; xoay[o] = (xoay[o] || 0) + 1; return p[(xoay[o] - 1) % p.length]; };
  /* Việc của kỹ năng k vừa với số phút còn lại, null nếu không vừa */
  const viec = (k, con, tuan) => {
    const full = { listening: 45, reading: 75 }[k]; if (full && con >= full && ca[k] <= tuan / 2) return { phut: full, k: 'ca', o: k };
    if (k === 'listening') return con >= 15 ? { phut: Math.min(20, con), k: '', o: k } : null;
    if (k === 'reading') return con >= 20 ? { phut: Math.min(30, con), k: '', o: k } : null;
    if (k === 'speaking') return con >= 15 ? { phut: k === xa ? Math.min(30, con) : 15, k: '', o: k } : null;
    if (truocW === 't1') return con >= 45 ? { phut: Math.min(50, con), k: '', o: 't2' } : con >= 15 ? { phut: Math.min(20, con), k: 'y', o: 't2' } : null;
    return con >= 25 ? { phut: 25, k: '', o: 't1' } : con >= 15 ? { phut: Math.min(20, con), k: 'y', o: 't2' } : null;
  };
  const tuan = {}; ds.forEach(b => (tuan[dauTuan(b.d)] = tuan[dauTuan(b.d)] || []).push(b));
  Object.entries(tuan).forEach(([t, bs], w) => {
    if ((bs.length >= 3 || (thu.length >= 3 && bs.length === 2))) bs[bs.length - 1].xl = true;
    const cham = new Set(trongKhoang(t, ngay(6, t)).map(p => p.kn)), hoc = bs.filter(b => !b.xl && !(NK.thi && ngay(1, b.d) === NK.thi && (b.xl = true)));
    hoc.forEach((b, i) => {
      // Mỗi buổi chứa được `cho` việc, mỗi việc ít nhất 20 phút. Kỹ năng chưa chạm mà các buổi sau không đủ chỗ thì phải chừa giờ ngay trong buổi này
      let con = phut - ON_DAU; const dung = new Set(), cho = Math.min(3, Math.floor(con / 20)), sau = (hoc.length - 1 - i) * cho;
      while (b.phan.length < 3) {
        const tong = kns.reduce((a, k) => a + da[k], 0), thieu = kns.filter(k => !cham.has(k)), chua = k => Math.max(0, Math.min(thieu.filter(q => q !== k).length - sau, cho - b.phan.length - 1)) * 20;
        const co = kns.filter(k => !dung.has(k)).map(k => [k, viec(k, con - chua(k), w)]).filter(x => x[1]); if (!co.length) break;
        const moi = co.filter(([k]) => !cham.has(k)), ep = moi.length && thieu.length >= sau + cho - b.phan.length;
        const no = ([k, v]) => phan(k) * (tong + v.phut) - da[k];
        const [k, v] = (ep ? moi : co).sort((a, b) => no(b) - no(a) || (cuoi[a[0]] || '').localeCompare(cuoi[b[0]] || ''))[0];
        b.phan.push({ kn: k, dang: v.k === 'ca' && k === 'reading' ? 'reading-chien-thuat' : layDang(v.o), phut: v.phut, k: v.k });
        if (v.k === 'ca') ca[k]++; if (k === 'writing') truocW = v.o; da[k] += v.phut; con -= v.phut; cham.add(k);
        if (k !== xa || phut < 90 || b.phan.filter(p => p.kn === k).length > 1) dung.add(k); // buổi dài thì kỹ năng xa nhất được hai việc khác dạng
      }
      // Còn dư giờ thì cho thêm vào kỹ năng xa nhất, không thì vào việc đầu tiên
      const du = b.phan.find(p => p.kn === xa && p.k !== 'ca') || b.phan.find(p => p.k !== 'ca'), them = du ? Math.max(0, Math.min(con, { listening: 40, reading: 40, writing: du.k === 'y' ? 30 : du.dang.includes('task-1') ? 30 : 50, speaking: phut >= 90 ? 45 : 30 }[du.kn] - du.phut)) : 0;
      if (them) { du.phut += them; da[du.kn] += them; }
    });
  });
  return { luc: Date.now(), xa, ds };
}
const phanTram = (kh, kn) => { const p = kh.ds.flatMap(b => b.phan), t = p.reduce((a, x) => a + x.phut, 0); return t ? Math.round(p.filter(x => x.kn === kn).reduce((a, x) => a + x.phut, 0) / t * 100) : 0; };
const buoiNgay = d => NK.kh ? NK.kh.ds.find(b => b.d === d) : null;
/* Phần đầu tiên của buổi chưa có bản ghi. Hai phần cùng kỹ năng thì cần hai bản ghi */
const phanCon = (b, ghi) => { const g = [...ghi]; return b.phan.find(p => { const i = g.findIndex(x => x.kn === p.kn); if (i < 0) return true; g.splice(i, 1); return false; }); };
const buoiKe = () => NK.kh ? NK.kh.ds.find(b => b.d >= ngay()) : null;
const tenPhan = p => p.k === 'ca' ? `${KN[p.kn][0]} cả bài, 40 câu` : p.k === 'y' ? 'Writing Task 2: chỉ lập dàn ý' : p.kn === 'listening' && !/section/.test(p.dang) ? `Listening ${DANG[p.dang][0]}` : /^(Task|Part)/.test(DANG[p.dang][0]) ? `${KN[p.kn][0]} ${DANG[p.dang][0]}` : `${KN[p.kn][0]}: ${DANG[p.dang][0]}`;
const dePhan = p => p.k === 'ca' ? `${IM}?skill=${p.kn}` : DANG[p.dang][1] ? linkIm(p.dang) : '';
const phongPhan = p => p.k === 'ca' ? p.kn : p.dang;
const linkPhan = p => `<a href="#/nhat-ky/the/${p.dang}">Thẻ nhắc</a><a href="#/nhat-ky/phong/${phongPhan(p)}">Phòng làm đề</a>${dePhan(p) ? `<a href="${dePhan(p)}" target="_blank" rel="noopener">Mở đề ↗</a>` : ''}`;
/* Buổi đã qua: có ghi buổi làm đề, hoặc với buổi xem lại thì có ôn thẻ, là tính đã học */
const daHocBuoi = b => NK.phien.some(p => p.d === b.d) || !!NK.ngayOn[b.d];

const formLich = () => { const c = NK.cd, thu = c.ngay.length ? c.ngay : [0, 2, 4, 6]; return `<form id="lap-lich" autocomplete="off">
  <fieldset><legend>Ngày nào bạn học được?</legend><div class="lua ngang">${THU.map((t, i) => `<label><input type="checkbox" name="thu" value="${i}" aria-label="${THU_DAI[i]}"${thu.includes(i) ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>
  <div class="hang-o"><label>Bắt đầu lúc <input type="time" name="gio" value="${sach(c.gio)}" required></label><label>Mỗi buổi <select name="phut">${[30, 45, 60, 90, 120].map(n => `<option value="${n}"${n === c.phut ? ' selected' : ''}>${n} phút</option>`).join('')}</select></label><label>Ngày thi (nếu có) <input type="date" name="thi" value="${sach(NK.thi)}"></label></div>
  <p class="bao" role="status"></p><p class="nut-nhom"><button class="nut">Xếp ${SO_TUAN} tuần</button></p></form>`; };
function ganLich() {
  const f = $('#lap-lich'); if (!f) return;
  f.onsubmit = e => {
    e.preventDefault(); const thu = [...f.querySelectorAll('[name=thu]:checked')].map(x => +x.value), thi = f.elements.thi.value, bao = t => { $('.bao', f).textContent = t; };
    if (!thu.length) return bao('Chọn ít nhất một ngày.');
    if (thi && thi <= ngay()) return bao('Ngày thi phải sau hôm nay. Chưa có ngày thi thì để trống.');
    NK.thi = thi; suaCD({ ngay: thu, gio: f.elements.gio.value || '20:00', phut: +f.elements.phut.value }); xepLai();
  };
}
function xepLai() { NK.kh = xepLich(); luuNK(); nkTuan(); scrollTo(0, 0); main.focus({ preventScroll: true }); }

function nkTuan(chon = '') {
  const kh = NK.kh;
  if (!kh) { khungNK('', 'Kế hoạch tuần', 'Chọn ngày rảnh, trang chia việc cho từng buổi và nhắc giờ qua lịch của điện thoại.', `${formLich()}<p class="ghi-chu">Mỗi buổi mở đầu bằng Ôn 10 phút. Từ 3 buổi một tuần thì buổi cuối tuần chỉ để xem lại.</p>`); return ganLich(); }
  const nay = ngay(), con = kh.ds.filter(b => b.d >= nay), lo = kh.ds.filter(b => b.d < nay && b.d >= ngay(-7) && !daHocBuoi(b)).length, hetThi = NK.thi && NK.thi >= nay && cachNgay(nay, NK.thi) <= 28;
  const tuan = {}; kh.ds.filter(b => b.d >= dauTuan(nay)).forEach(b => (tuan[dauTuan(b.d)] = tuan[dauTuan(b.d)] || []).push(b));
  const cham = new Set(con.filter(b => b.d <= ngay(6)).flatMap(b => b.phan.map(p => p.kn))), ngan = NK.cd.phut < 55;
  const ve = b => { const qua = b.d < nay, xong = daHocBuoi(b); return `<li id="b-${b.d}" class="${b.d === nay ? 'nay' : qua ? 'qua' : ''}"><p class="ngay"><b>${THU[thuCua(b.d)]}</b>${ngayDep(b.d)}${b.d === nay ? '<em>Hôm nay</em>' : qua || xong ? `<small>${xong ? 'Đã học ✓' : 'Đã qua'}</small>` : ''}</p><div>${b.xl ? `<p><b>Buổi xem lại</b>, không làm đề mới</p><p class="lien-ket"><a href="#/nhat-ky/on">Ôn tập</a><a href="#/nhat-ky/on/cau">Sổ câu sai</a><a href="#/nhat-ky/tong-ket">Tổng kết tuần</a></p>` : b.phan.map(p => `<p><b>${tenPhan(p)}</b>, ${p.phut} phút</p>${qua ? '' : `<p class="lien-ket">${linkPhan(p)}</p>`}`).join('')}</div></li>`; };
  khungNK('', 'Kế hoạch tuần', `${NK.cd.ngay.length} buổi mỗi tuần, ${NK.cd.phut} phút, bắt đầu lúc ${sach(NK.cd.gio)}. Mở đầu mỗi buổi bằng Ôn 10 phút.`, `
  ${!con.length ? '<p class="rut">Lịch này đã hết. Bấm Xếp lại từ hôm nay để có 4 tuần mới theo kết quả gần đây.</p>' : lo ? `<p class="rut">Tuần qua lỡ ${lo} buổi, không cần học bù. Bấm Xếp lại từ hôm nay, trang bỏ việc cũ và chia lại từ đầu.</p>` : `<p class="rut">${kh.xa ? `<b>${KN[kh.xa][0]}</b> được nhiều giờ nhất, khoảng ${phanTram(kh, kh.xa)}% thời gian làm đề, vì đang xa mục tiêu nhất.` : 'Đang chia đều 4 kỹ năng, vì chưa biết kỹ năng nào xa mục tiêu nhất. <a href="#/nhat-ky/muc-tieu">Xem mục tiêu band</a>'}</p>`}
  <p class="nut-nhom">${con.length ? '<button type="button" class="nut" id="tai-lich">Thêm vào lịch điện thoại</button>' : ''}<button type="button" class="nut${con.length ? ' trang' : ''}" id="xep-lai">Xếp lại từ hôm nay</button></p><p class="bao" role="status"></p>
  ${con.length && cham.size < 4 && !hetThi ? `<p class="ghi-chu">Với thời gian này, một tuần chưa chạm đủ 4 kỹ năng, nên trang xoay vòng qua các tuần.</p>` : ''}${ngan ? '<p class="ghi-chu">Buổi dưới 55 phút không đủ viết trọn Task 2 và ôn thẻ, nên trang xếp lập dàn ý thay vào. Có buổi nào dư giờ thì viết cả bài.</p>' : ''}
  ${Object.entries(tuan).map(([t, bs]) => `<h2><span class="son ${t === dauTuan(nay) ? 'vang' : 'xanh'}">${t === dauTuan(nay) ? 'Tuần này' : t === ngay(7, dauTuan(nay)) ? 'Tuần sau' : `Tuần từ ${ngayDep(t)}`}</span></h2><ol class="lich">${bs.map(ve).join('')}</ol>`).join('')}
  <details class="the kem"><summary>Đổi ngày, giờ hoặc ngày thi</summary>${formLich()}</details>`);
  ganLich();
  $('#xep-lai').onclick = xepLai;
  if (con.length) $('#tai-lich').onclick = async () => {
    const r = await guiLich(con), b = $('.nk .bao'); if (!r || !b) return;
    b.innerHTML = `${{ mo: 'Chọn Thêm tất cả ở màn vừa hiện. Không thấy gì thì <button type="button" class="nut-chu" id="gui-file">gửi file lịch</button> cho mình, rồi mở file đó.', gui: 'Mở file vừa gửi, rồi chọn thêm tất cả vào Lịch.', tai: 'Đã tải file lịch. Mở file để thêm vào Lịch. Dùng Google Calendar thì vào calendar.google.com trên máy tính, chọn Cài đặt rồi Nhập.' }[r]} Sau này xếp lại thì xóa các buổi cũ trong lịch trước khi thêm lần nữa.`;
    if ($('#gui-file')) $('#gui-file').onclick = () => guiLich(con, true);
  };
  const o = chon && $('#b-' + CSS.escape(chon)); if (o) o.scrollIntoView({ block: 'center' });
}

/* ───── File lịch (iCalendar). Giờ không gắn múi giờ, nên máy ở đâu thì nhắc theo giờ ở đó ───── */
const thoatICS = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
/* Mỗi dòng tối đa 75 byte, dòng sau bắt đầu bằng một dấu cách */
function gapDong(s) { const ra = []; let d = '', n = 0; for (const c of s) { const b = new TextEncoder().encode(c).length; if (n + b > 74) { ra.push(d); d = ' '; n = 1; } d += c; n += b; } return [...ra, d].join('\r\n'); }
function lichICS(ds) {
  const goc = location.origin + location.pathname, so = d => d.replace(/-/g, ''), dau = new Date().toISOString().replace(/[-:]|\.\d+/g, ''), gio = NK.cd.gio.replace(':', '') + '00';
  const dong = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ielts-tips//Ke hoach tuan//VI', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  ds.forEach(b => {
    const link = `${goc}#/nhat-ky/tuan/${b.d}`, ten = b.xl ? 'IELTS: buổi xem lại' : 'IELTS: ' + b.phan.map(p => p.k === 'ca' ? KN[p.kn][0] + ' cả bài' : KN[p.kn][0]).join(', ');
    const ta = b.xl ? `Ôn 10 phút: ${goc}#/nhat-ky/on/10\nTổng kết tuần: ${goc}#/nhat-ky/tong-ket` : [`Ôn 10 phút: ${goc}#/nhat-ky/on/10`, ...b.phan.map(p => `${tenPhan(p)}, ${p.phut} phút\nThẻ nhắc: ${goc}#/nhat-ky/the/${p.dang}${dePhan(p) ? `\nĐề: ${dePhan(p)}` : ''}`)].join('\n\n');
    dong.push('BEGIN:VEVENT', `UID:buoi-${so(b.d)}@ielts-tips`, `DTSTAMP:${dau}`, `DTSTART:${so(b.d)}T${gio}`, `DURATION:PT${NK.cd.phut}M`, `SUMMARY:${thoatICS(ten)}`, `DESCRIPTION:${thoatICS(ta)}`, `URL:${link}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT10M', `DESCRIPTION:${thoatICS(ten)}`, 'END:VALARM', 'END:VEVENT');
  });
  return [...dong, 'END:VCALENDAR', ''].map(gapDong).join('\r\n');
}
/* iPhone, iPad: mở thẳng file (không đặt tên tải về) thì Safari hiện màn Thêm tất cả. Máy cảm ứng khác thì gửi file, máy tính thì tải về */
let laIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
async function guiLich(ds, gui = false) {
  const h = new Date(), luc = `${String(h.getHours()).padStart(2, '0')}:${String(h.getMinutes()).padStart(2, '0')}`; ds = ds.filter(b => b.d > ngay() || NK.cd.gio > luc); // buổi hôm nay đã qua giờ thì thôi
  const f = new File([lichICS(ds)], 'lich-hoc-ielts.ics', { type: 'text/calendar' }), mo = laIOS() && !gui;
  if (!mo && matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return 'gui'; } catch (e) { if (e.name === 'AbortError') return ''; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); if (!mo) a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return mo ? 'mo' : 'tai';
}
