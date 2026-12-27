/* Mục tiêu band, band ước tính và tổng kết tuần.
   Mốc số câu đúng lấy từ trang chính thức của IELTS (điểm thô trung bình, thay đổi nhẹ theo từng đề). Ngoài các mốc này IELTS không công bố, nên trang cũng không đoán. */
const NGUON_BAND = 'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail';
const MOC_BAND = { listening: [[5, 16], [6, 23], [7, 30], [8, 35]], reading: [[5, 15], [6, 23], [7, 30], [8, 35]], readingGT: [[4, 15], [5, 23], [6, 30], [7, 35]] };
const DU_BAI = 3; // số bài tối thiểu để ước tính
const mocCuaKN = kn => MOC_BAND[kn === 'reading' && NK.cd.gt ? 'readingGT' : kn];
const chuBand = b => b.toFixed(1);
const nuaBand = x => Math.round(x * 2) / 2; // đúng cách làm tròn overall: .25 lên .5, .75 lên band kế
const tbCong = ds => ds.reduce((a, b) => a + b, 0) / ds.length;

/* Band (có lẻ) ứng với số câu đúng, nối thẳng giữa hai mốc công bố. Ngoài mốc thì trả -Infinity hoặc Infinity */
function bandTuCau(kn, n) {
  const m = mocCuaKN(kn); if (n < m[0][1]) return -Infinity; if (n > m[3][1]) return Infinity;
  for (let i = 1; i < m.length; i++) if (n <= m[i][1]) { const [a, x] = m[i - 1], [b, y] = m[i]; return a + (b - a) * (n - x) / (y - x); }
}
/* Số câu cần cho band b. ngoai: band này nằm ngoài các mốc công bố nên lấy mốc gần nhất */
function cauChoBand(kn, b) {
  const m = mocCuaKN(kn); if (b <= m[0][0]) return { n: m[0][1], ngoai: b < m[0][0] }; if (b >= m[3][0]) return { n: m[3][1], ngoai: b > m[3][0] };
  const i = m.findIndex(x => b <= x[0]), [a, x] = m[i - 1], [c, y] = m[i]; return { n: Math.ceil(x + (y - x) * (b - a) / (c - a)), ngoai: false };
}
const laNghe = kn => kn === 'listening' || kn === 'reading';
const baiTinh = kn => NK.phien.filter(p => p.kn === kn && (laNghe(kn) ? p.tong === 40 && p.dung !== null : p.band)).sort((a, b) => a.d.localeCompare(b.d) || a.i - b.i).slice(-5);

/* Ước tính một kỹ năng từ tối đa 5 bài gần nhất: { du, n, tb, tu, den, giua, yeu } */
function uocBand(kn) {
  const ds = baiTinh(kn), n = ds.length; if (n < DU_BAI) return { du: false, n };
  if (!laNghe(kn)) {
    const tb = tbCong(ds.map(p => tbCong(p.band))), tc = TIEU_CHI[kn].map((t, i) => [t, tbCong(ds.map(p => p.band[i]))]).sort((a, b) => a[1] - b[1]);
    return { du: true, n, tb, giua: tb, tu: Math.max(0, nuaBand(tb - .5)), den: Math.min(9, nuaBand(tb + .5)), yeu: tc[0] };
  }
  const c = ds.map(p => p.dung), tb = tbCong(c), lech = Math.max(2, Math.sqrt(tbCong(c.map(x => (x - tb) ** 2)))), m = mocCuaKN(kn), xuong = x => x === -Infinity || x === Infinity ? x : Math.floor(x * 2) / 2;
  const tu = xuong(bandTuCau(kn, tb - lech)); let den = xuong(bandTuCau(kn, tb + lech)); if (den === tu && isFinite(tu)) den = tu + .5;
  // Chỉ để so kỹ năng nào xa mục tiêu hơn: ngoài mốc thì cứ 7 câu tính một band
  const g = bandTuCau(kn, tb), giua = isFinite(g) ? g : g < 0 ? m[0][0] - (m[0][1] - tb) / 7 : m[3][0] + (tb - m[3][1]) / 5;
  return { du: true, n, tb, giua, tu, den };
}
function chuKhoang(kn, u) {
  if (!laNghe(kn)) return u.tu === u.den ? chuBand(u.tu) : `${chuBand(u.tu)}–${chuBand(u.den)}`;
  const m = mocCuaKN(kn); if (u.den === -Infinity) return `dưới ${chuBand(m[0][0])}`; if (u.tu === Infinity || u.tu >= m[3][0]) return `từ ${chuBand(m[3][0])}`;
  return u.tu === -Infinity ? `dưới ${chuBand(m[0][0])} tới ${chuBand(u.den)}` : u.den === Infinity ? `${chuBand(u.tu)} tới hơn ${chuBand(m[3][0])}` : `${chuBand(u.tu)}–${chuBand(u.den)}`;
}
/* Còn cách mục tiêu bao nhiêu, nói bằng việc cụ thể */
function conCach(kn, u) {
  const mt = NK.cd.mt[kn];
  if (!u.du) {
    const le = laNghe(kn) ? NK.phien.filter(p => p.kn === kn && p.tong && p.tong < 40).slice(-5) : [], s = le.reduce((a, p) => a + p.tong, 0);
    return `Chưa đủ dữ liệu: mới có ${u.n}/${DU_BAI} ${laNghe(kn) ? 'bài đủ 40 câu' : 'bài có đủ điểm 4 tiêu chí'}.${le.length ? ` Các bài lẻ gần đây đúng ${Math.round(le.reduce((a, p) => a + p.dung, 0) / s * 100)}%, nhưng từng phần khó dễ khác nhau nên không đổi ra band được.` : ''}`;
  }
  if (laNghe(kn)) {
    const tb = `Trung bình đúng ${Math.round(u.tb)}/40 trong ${u.n} bài gần nhất.`; if (!mt) return tb;
    const c = cauChoBand(kn, mt), thieu = Math.ceil(c.n - u.tb), m = mocCuaKN(kn), ngoai = c.ngoai ? ` IELTS không công bố số câu cho band ${chuBand(mt)}, nên tính tạm theo mốc band ${chuBand(mt > m[3][0] ? m[3][0] : m[0][0])}.` : '';
    return (thieu > 0 ? `<b>Còn khoảng ${thieu} câu nữa.</b> ` : c.ngoai && mt > m[3][0] ? '<b>Đã qua mốc cao nhất được công bố.</b> ' : '<b>Đang chạm mục tiêu.</b> Giữ thêm vài bài cho chắc. ') + tb + ngoai;
  }
  const yeu = `Thấp nhất là ${u.yeu[0]}, trung bình ${chuBand(u.yeu[1])}.`; if (!mt) return yeu;
  const t = mt - nuaBand(u.tb); return (t > 0 ? `<b>Còn khoảng ${chuBand(t)} band.</b> ` : '<b>Đang chạm mục tiêu.</b> ') + yeu;
}
/* Kỹ năng xa mục tiêu nhất trong các kỹ năng đã có mục tiêu và đủ bài. Không có thì trả '' */
function xaNhat() {
  const ds = Object.keys(KN).map(kn => { const u = uocBand(kn), mt = NK.cd.mt[kn]; return [kn, mt && u.du ? mt - u.giua : 0]; }).filter(x => x[1] > .25).sort((a, b) => b[1] - a[1]);
  return ds.length ? ds[0][0] : '';
}
const suaCD = o => { NK.cd = { ...NK.cd, ...o, luc: Date.now() }; return luuNK(); };
const veThuoc = (kn, u, mt) => { const x = b => (Math.min(9, Math.max(4, b)) - 4) / 5 * 100, a = u.du ? x(u.tu) : 0, b = u.du ? x(u.den) : 0; return `<div class="thuoc" aria-hidden="true"><div>${u.du ? `<i style="left:${Math.min(a, 97)}%;width:${Math.max(3, b - a)}%"></i>` : ''}${mt ? `<b style="left:${x(mt)}%"></b>` : ''}</div><p>${[4, 5, 6, 7, 8, 9].map(n => `<span>${n}</span>`).join('')}</p></div>`; };

function nkMucTieu() {
  const { mt, gt } = NK.cd, du = Object.keys(KN).every(k => mt[k]), u = Object.fromEntries(Object.keys(KN).map(k => [k, uocBand(k)])), cho = [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
  khungNK('so-lieu', 'Mục tiêu band', 'Chọn band bạn cần cho từng kỹ năng. Trang so với các bài bạn đã ghi.', `
  <div class="lua ngang" role="radiogroup" aria-label="Loại bài thi">${[['', 'Academic'], ['1', 'General Training']].map(([v, t]) => `<label><input type="radio" name="gt" value="${v}"${!!v === !!gt ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>
  <ul class="ds-band">${Object.keys(KN).map(k => `<li><div class="dau-band"><h2>${KN[k][0]}</h2><p>${u[k].du ? `Ước tính <b>${chuKhoang(k, u[k])}</b>` : 'Chưa ước tính được'}</p><label>Mục tiêu <select name="${k}"><option value="">Chưa đặt</option>${cho.map(b => `<option value="${b}"${mt[k] === b ? ' selected' : ''}>${chuBand(b)}</option>`).join('')}</select></label></div>${veThuoc(k, u[k], mt[k])}<p>${conCach(k, u[k])}</p></li>`).join('')}</ul>
  ${du ? `<p class="rut">Đạt đúng bốn mục tiêu này thì overall là <b>${chuBand(nuaBand(tbCong(Object.keys(KN).map(k => mt[k]))))}</b>.</p>` : ''}
  <p class="nut-nhom"><a class="nut nut-lien-ket" href="#/nhat-ky/tuan">${NK.kh ? 'Xem kế hoạch tuần' : 'Lập kế hoạch tuần'}</a><a class="nut trang nut-lien-ket" href="#/nhat-ky/ghi">Ghi kết quả</a></p>
  <p class="ghi-chu">Đây là ước tính, không phải điểm thi. Listening và Reading dựa trên <a href="${NGUON_BAND}" target="_blank" rel="noopener">số câu đúng trung bình IELTS công bố</a>, và mốc này thay đổi nhẹ theo từng đề. Writing và Speaking dựa trên điểm bạn nhập, thường do AI chấm nên có thể lệch với giám khảo. Vạch đậm trên thước là mục tiêu, thanh màu là khoảng ước tính.</p>`);
  document.querySelectorAll('[name=gt]').forEach(r => r.onchange = () => { suaCD({ gt: !!r.value }); nkMucTieu(); $(`[name=gt][value="${r.value}"]`).focus({ preventScroll: true }); });
  Object.keys(KN).forEach(k => $(`select[name=${k}]`).onchange = e => { const m = { ...NK.cd.mt }; if (e.target.value) m[k] = +e.target.value; else delete m[k]; suaCD({ mt: m }); nkMucTieu(); $(`select[name=${k}]`).focus({ preventScroll: true }); });
}

/* ───── Tổng kết tuần ───── */
const thuCua = d => (new Date(d + 'T12:00').getDay() + 6) % 7; // 0 là thứ Hai
const dauTuan = d => ngay(-thuCua(d), d);
const trongKhoang = (a, b) => NK.phien.filter(p => p.d >= a && p.d <= b);
const ngayHoc = t => { const s = new Set(trongKhoang(t, ngay(6, t)).map(p => p.d)); for (let i = 0; i < 7; i++) if (NK.ngayOn[ngay(i, t)] || NK.tap.some(l => l.d === ngay(i, t))) s.add(ngay(i, t)); return s.size; };
const canHoc = () => Math.min(3, NK.cd.ngay.length || 3);
/* Số tuần liền học đủ số ngày. Tuần này chưa đủ thì chưa tính, nhưng cũng không làm đứt chuỗi */
function chuoiTuan(t = dauTuan(ngay())) { let n = ngayHoc(t) >= canHoc() ? 1 : 0; for (let k = 1; k < 200 && ngayHoc(ngay(-7 * k, t)) >= canHoc(); k++) n++; return n; }

/* Số câu sai vì một lý do, và số câu đã làm có dính tới dạng đó. Bài 40 câu chỉ tính phần của một dạng (10–14 câu) */
function demLoi(ds, id, l) {
  let c = 0, n = 0;
  ds.forEach(p => { const sai = p.loi.filter(x => x[0] === id), sec = /^listening-section/.test(id); if (!p.tong || !(p.dang === id || sai.length || (sec && p.kn === 'listening' && p.tong >= 40))) return; n += sec && p.tong >= 40 ? 10 : Math.min(p.tong, 14); c += sai.filter(x => String(x[1]) === l).reduce((a, x) => a + x[2], 0); });
  return { c, n };
}
const DU_CAU = 20;
function soLoi(t) {
  const A = trongKhoang(t, ngay(6, t)), B = trongKhoang(ngay(-28, t), ngay(-1, t)), tong = (ds, k) => ds.reduce((s, p) => s + p.loi.filter(x => `${x[0]}:${x[1]}` === k).reduce((a, x) => a + x[2], 0), 0);
  const khoa = [...new Set([...A, ...B].flatMap(p => p.loi.map(x => `${x[0]}:${x[1]}`)))], giam = [], lap = [], thieu = [];
  khoa.forEach(k => {
    const [id, l] = tachKhoa(k), a = demLoi(A, id, l), b = demLoi(B, id, l), nay = tong(A, k), truoc = tong(B, k), mong = b.n ? b.c / b.n * a.n : 0;
    if (laNghe(id.split('-')[0]) && a.n >= DU_CAU && b.n >= DU_CAU && mong >= 2 && a.c <= mong / 2) giam.push({ k, id, l, a, b });
    else if (nay && truoc) lap.push({ k, id, l, nay, truoc });
    else if (truoc >= 2 && !nay) thieu.push({ k, id, l, a, truoc });
  });
  return { giam: giam.sort((x, y) => y.b.c - x.b.c), lap: lap.sort((x, y) => y.nay - x.nay || y.truoc - x.truoc), thieu: thieu.sort((x, y) => y.truoc - x.truoc) };
}
/* Đúng một việc cho tuần tới */
function motViec(t, s) {
  const ds = trongKhoang(t, ngay(6, t));
  const loi = s.lap[0] || (() => { const m = {}; ds.forEach(p => p.loi.forEach(([d, l, n]) => { m[`${d}:${l}`] = (m[`${d}:${l}`] || 0) + n; })); const k = Object.entries(m).sort((a, b) => b[1] - a[1])[0]; if (!k || k[1] < 2) return null; const [id, l] = tachKhoa(k[0]); return { id, l, nay: k[1] }; })();
  if (loi) { const [a, b] = layLy(loi.id, loi.l), bai = baiNen(loi.id); return { t: a, p: `${loi.truoc ? 'Lỗi này đã gặp trước đó và tuần này lặp lại' : 'Lỗi nhiều nhất tuần này'} (${loi.nay} ${laNghe(loi.id.split('-')[0]) ? 'câu' : 'lần'}, ${DANG[loi.id][0]}). ${b}`, nut: `<a class="nut nut-lien-ket" href="#/nhat-ky/the/${loi.id}">Mở thẻ nhắc</a>${bai ? `<a class="nut trang nut-lien-ket" href="#/luyen/${bai.id}">Luyện: ${bai.t}</a>` : ''}` }; }
  if (ngayHoc(t) < canHoc()) return { t: `Học đủ ${canHoc()} ngày`, p: 'Buổi ngắn cũng tính, kể cả chỉ Ôn 10 phút. Đều quan trọng hơn dài.', nut: '<a class="nut nut-lien-ket" href="#/nhat-ky/tuan">Mở kế hoạch tuần</a>' };
  const thieu = Object.keys(KN).filter(k => !ds.some(p => p.kn === k)), kn = thieu.includes(xaNhat()) ? xaNhat() : thieu[0];
  if (kn) return { t: `Luyện một buổi ${KN[kn][0]}`, p: `Tuần này bạn chưa ghi buổi ${KN[kn][0]} nào.`, nut: `<a class="nut nut-lien-ket" href="#/nhat-ky/phong/${kn}">Vào phòng làm đề</a>` };
  return { t: 'Giữ nhịp này', p: 'Bạn chạm đủ 4 kỹ năng và không có lỗi nào nổi bật. Tuần tới thử một bài đủ 40 câu.', nut: '<a class="nut nut-lien-ket" href="#/nhat-ky/tuan">Mở kế hoạch tuần</a>' };
}
function nkTongKet(t) {
  const nay = dauTuan(ngay()); t = /^\d{4}-\d\d-\d\d$/.test(t) && !isNaN(new Date(t)) && t <= ngay() ? dauTuan(t) : nay;
  const ds = trongKhoang(t, ngay(6, t)), hoc = ngayHoc(t), phut = ds.reduce((a, p) => a + (p.phut || 0), 0), chuaGio = ds.filter(p => !p.phut).length, on = Array.from({ length: 7 }, (_, i) => NK.ngayOn[ngay(i, t)]).filter(Boolean), s = soLoi(t), v = motViec(t, s), chuoi = chuoiTuan(t), dang = t === nay, dongLoi = x => `<b>${layLy(x.id, x.l)[0]}</b> (${DANG[x.id][0]})`;
  khungNK('so-lieu', dang ? 'Tuần này' : 'Tổng kết tuần', `Từ ${ngayDep(t)} tới ${ngayDep(ngay(6, t))}${dang && thuCua(ngay()) < 6 ? ', tuần chưa hết' : ''}.`, `
  ${hoc ? `<ul class="so-tuan"><li><b>${ds.length}</b>buổi làm đề</li><li><b>${hoc}</b>ngày có học</li><li><b>${phut || '–'}</b>phút làm đề</li><li><b>${on.reduce((a, x) => a + x[0], 0)}</b>thẻ đã ôn</li></ul>${chuaGio && phut ? `<p class="ghi-chu">${chuaGio} buổi không ghi số phút nên chưa cộng vào.</p>` : ''}
  <p>${ds.length ? Object.keys(KN).map(k => `${KN[k][0]} ${ds.filter(p => p.kn === k).length}`).join(' · ') + ' buổi. ' : ''}${chuoi > 1 ? `Đây là tuần thứ ${chuoi} liền bạn học từ ${canHoc()} ngày trở lên.` : hoc >= canHoc() ? `Đủ ${canHoc()} ngày trong tuần, tính là một tuần học đều.` : dang ? `Học từ ${canHoc()} ngày thì tính là một tuần đều. Nghỉ một hôm không sao.` : ''}</p>
  <section class="on-muoi mot-viec"><div><h2>${dang ? 'Một việc nên tập trung' : 'Một việc cho tuần sau đó'}</h2><p><b>${v.t}</b></p><p>${v.p}</p></div><p class="nut-nhom">${v.nut}</p></section>
  <h2><span class="son la">Lỗi đang giảm</span></h2>${s.giam.length ? `<ul class="loi-quen thuong">${s.giam.slice(0, 4).map(x => `<li>${dongLoi(x)}: 4 tuần trước ${x.b.c} câu trên khoảng ${x.b.n}, tuần này ${x.a.c} trên khoảng ${x.a.n}.</li>`).join('')}</ul>` : `<p>Chưa đủ căn cứ để nói lỗi nào giảm. Cần khoảng ${DU_CAU} câu cùng dạng ở cả tuần này và 4 tuần trước.</p>`}
  <h2><span class="son hong">Lỗi còn lặp lại</span></h2>${s.lap.length ? `<ul class="loi-quen thuong">${s.lap.slice(0, 4).map(x => `<li>${dongLoi(x)}: tuần này ${x.nay}, 4 tuần trước ${x.truoc}.</li>`).join('')}</ul>` : '<p>Không có lỗi nào vừa gặp tuần này vừa gặp trong 4 tuần trước.</p>'}
  ${s.thieu.length ? `<p class="ghi-chu">Không thấy lại nhưng chưa làm đủ câu để kết luận: ${s.thieu.slice(0, 3).map(x => layLy(x.id, x.l)[0].toLowerCase()).join('; ')}.</p>` : ''}` : `<p class="rut">${dang ? 'Tuần này chưa có buổi nào.' : 'Tuần này không có buổi nào được ghi.'} ${dang ? 'Một lượt Ôn 10 phút là đủ để bắt đầu lại.' : ''}</p>${dang ? '<p class="nut-nhom"><a class="nut nut-lien-ket" href="#/nhat-ky">Về Hôm nay</a></p>' : ''}`}
  <nav class="ke" aria-label="Tuần khác"><a href="#/nhat-ky/tong-ket/${ngay(-7, t)}">← Tuần trước</a>${dang ? '' : `<a href="#/nhat-ky/tong-ket/${ngay(7, t)}">Tuần sau →</a>`}</nav>`);
}
/* Cuối tuần thì mời xem tuần này, đầu tuần thì mời xem tuần trước */
function moiTongKet() {
  const h = thuCua(ngay()), t = h === 6 ? dauTuan(ngay()) : h < 2 ? ngay(-7, dauTuan(ngay())) : ''; if (!t || !ngayHoc(t)) return '';
  return `<p class="dai-phong">${h === 6 ? 'Cuối tuần rồi.' : 'Tuần mới rồi.'} <a href="#/nhat-ky/tong-ket/${t}">Xem tổng kết ${h === 6 ? 'tuần này' : 'tuần trước'}</a></p>`;
}
/* Ba lối vào ở đầu mục Tiến bộ */
function baLoi() {
  const co = Object.keys(KN).map(k => [k, uocBand(k)]).filter(x => x[1].du), mt = Object.keys(NK.cd.mt).length, xa = xaNhat(), b = buoiKe();
  const dong = (icon, h, t, p) => `<li><span class="icon" aria-hidden="true">${icon}</span><div><h3><a href="#/${h.startsWith('../') ? h.slice(3) : 'nhat-ky/' + h}">${t}</a></h3><p>${p}</p></div></li>`;
  return `<ul class="cac-so">${dong('🎯', 'muc-tieu', 'Mục tiêu band', co.length ? co.map(([k, u]) => `${KN[k][0]} ${chuKhoang(k, u)}`).join(', ') + (xa ? `. Xa mục tiêu nhất: ${KN[xa][0]}.` : '.') : mt ? `Cần ${DU_BAI} bài đủ 40 câu để có band ước tính.` : 'Đặt band cần đạt, xem còn thiếu mấy câu.')}${dong('🗓️', 'tuan', 'Kế hoạch tuần', b ? `Buổi kế tiếp: ${tenNgay(b.d)}.` : 'Chọn ngày rảnh, trang xếp sẵn 4 tuần.')}${dong('🎧', '../tap/ban-ghi', 'Nghe lại chính mình', 'Các bản ghi âm Speaking trong máy này, và hai bản cùng đề để so.')}${dong('📊', 'tong-ket', 'Tổng kết tuần', `${trongKhoang(dauTuan(ngay()), ngay()).length} buổi làm đề tuần này, ${ngayHoc(dauTuan(ngay()))} ngày có học.`)}</ul>`;
}
