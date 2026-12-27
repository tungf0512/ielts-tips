/* 14 ngày cuối, trang xem trước giờ thi, và việc sau khi có điểm.
   Trong NK: diem là điểm bài thi thật { d: ngày thi, b: { kỹ năng: band }, may: thi trên máy, luc }. mo là câu mở quen dùng { p2, p3, t1, t2, luc }.
   cb là các việc chuẩn bị đã xong { thi: ngày thi, da: [mã], luc }, đổi ngày thi thì tính lại từ đầu. */
const HAN_OSR = 60; // ngày, theo trang One Skill Retake của IELTS
const LK_THI = {
  osr: 'https://ielts.org/take-a-test/booking-your-test/one-skill-retake',
  ngay: 'https://ielts.org/take-a-test/preparation-resources/on-test-day',
  quen: 'https://ielts.idp.com/about/ielts-familiarisation-tests',
  to: 'https://takeielts.britishcouncil.org/take-ielts/prepare/ielts-on-computer/about/highlighting-text',
};
const ngoai = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`;
const conThi = () => /^\d{4}-\d\d-\d\d$/.test(NK.thi) ? cachNgay(ngay(), NK.thi) : null;
const laNgayFull = con => [14, 11, 8, 5].includes(con);

/* ───── Việc chuẩn bị ───── */
const CHUAN_BI = [
  ['quen', () => `Làm thử giao diện thi máy một lần, trên máy tính: ${ngoai(LK_THI.quen, 'bài làm quen miễn phí của IDP')}.`],
  ['to', () => `Tập tô sáng và ghi chú: bôi đen chữ rồi bấm chuột phải. ${ngoai(LK_THI.to, 'Cách làm')}. Tô sáng chỉ có ích khi tay đã quen.`],
  ['giay', () => 'Để sẵn <b>đúng giấy tờ đã dùng lúc đăng ký</b>, bản gốc. Sai hoặc quên là không được thi.'],
  ['gio', () => 'Xem lại giờ thi, địa điểm và đường đi. Speaking có thể khác giờ hoặc khác ngày với ba phần kia.'],
  ['mang', () => 'Chai nước trong suốt. Đồng hồ đeo tay và đồ ăn không được mang vào phòng, điện thoại phải tắt và gửi bên ngoài.'],
];
const daCB = () => NK.cb.thi === NK.thi ? NK.cb.da : [];
/* Hai ngày cuối không bày thêm việc phải tập, chỉ còn giấy tờ và đường đi */
const dsCB = () => { const c = conThi(); return CHUAN_BI.filter(([k]) => !(c !== null && c <= 2 && (k === 'quen' || k === 'to'))); };
const veCB = () => `<section class="the tu-cham" id="chuan-bi"><h3><span class="icon" aria-hidden="true">🎒</span><span class="son vang">Chuẩn bị trước ngày thi</span></h3>${dsCB().map(([k, f]) => `<label><input type="checkbox" value="${k}"${daCB().includes(k) ? ' checked' : ''}><span>${f()}</span></label>`).join('')}<p class="ghi-chu">Theo ${ngoai(LK_THI.ngay, 'hướng dẫn ngày thi của IELTS')}. Quy định từng nơi có thể khác, email của nơi bạn đăng ký là chính xác nhất.</p></section>`;
const ganCB = () => { const o = $('#chuan-bi'); if (o) o.onchange = () => { NK.cb = { thi: NK.thi, da: [...daCB().filter(k => !dsCB().some(x => x[0] === k)), ...[...o.querySelectorAll(':checked')].map(x => x.value)], luc: Date.now() }; luuNK(); }; };

/* ───── Mục Hôm nay trong 14 ngày cuối ───── */
/* Dạng hay sai nhất trước. Chưa có dữ liệu thì mỗi kỹ năng một thẻ */
const dangCanNhac = n => [...new Set([...yeuNhat(60).map(x => x[0]), 'reading-chien-thuat', 'writing-task-2-dang-de', 'listening-dien-tu', 'speaking-part-3'])].filter(d => DANG[d]).slice(0, n);
function viecCuoi(con, on) {
  const nay = NK.phien.filter(p => p.d === ngay()), lk = (h, t, phu = 1) => `<a class="nut${phu ? ' trang' : ''} nut-lien-ket" href="${h}">${t}</a>`, yeu = dangCanNhac(3), onViec = [!on.n, on.n || !on.xong ? 'Ôn 10 phút' : 'Ôn xong rồi', loiOn10(on), nutOn10(on)];
  const ghi = [nay.length > 0, nay.length ? `Đã ghi ${nay.length} buổi hôm nay` : 'Ghi kết quả', 'Mỗi câu sai chỉ cần chọn dạng và chỗ vướng.', lk('#/nhat-ky/ghi', nay.length ? 'Ghi thêm' : 'Ghi kết quả')];
  const giay = [daCB().length === CHUAN_BI.length, 'Xem trước giờ thi', 'Một trang gồm lỗi hay mắc, mốc giờ và câu mở của bạn.', lk('#/nhat-ky/truoc-gio-thi', 'Mở trang này', 0)];
  if (con <= 2) return [[false, 'Đọc thẻ nhắc', 'Chỉ đọc, mỗi thẻ 1 phút. Không làm đề, không xem điểm cũ.', yeu.map(d => lk('#/nhat-ky/the/' + d, `${KN[d.split('-')[0]][0]}: ${DANG[d][0]}`)).join('')], [false, ...giay.slice(1)]];
  if (laNgayFull(con)) return [[new Set(nay.map(p => p.kn)).size > 2, con === 5 ? 'Bài đủ 4 kỹ năng, lần cuối' : 'Làm bài đủ 4 kỹ năng', 'Listening, Reading, Writing làm liền, khoảng 2 giờ 40 phút và không nghỉ, như thi thật. Nên làm đúng khung giờ bạn sẽ thi.', `<a class="nut nut-lien-ket" href="${IM}/exam-simulation" target="_blank" rel="noopener">Mở bài thi ở ielmate ↗</a>${lk('#/nhat-ky/phong', 'Phòng làm đề')}`], ghi, onViec];
  const nhe = con <= 7, chan = con % 2 === 0;
  return [onViec, [false, 'Chữa lại lỗi cũ', `${NK.cau.length ? 'Làm lại vài câu sai đã lưu, rồi đọc' : 'Đọc'} thẻ nhắc của dạng bạn hay sai nhất: ${DANG[yeu[0]][0]}.`, `${NK.cau.length ? lk('#/nhat-ky/on/cau', 'Câu sai đã lưu', 0) : ''}${lk('#/nhat-ky/the/' + yeu[0], 'Thẻ nhắc', NK.cau.length)}`],
    chan ? [NK.tap.some(t => t.k === 'phong-van' && t.d === ngay()), nhe ? 'Nói một phần, 5 phút' : 'Phỏng vấn thử', nhe ? 'Part 1 hoặc Part 3, để miệng quen tiếng Anh.' : 'Cả buổi 11–14 phút, trang tự hỏi.', lk('#/tap/phong-van' + (nhe ? '/p1' : ''), 'Vào phỏng vấn')]
      : [nay.length > 0, nhe ? 'Một phần ngắn, có bấm giờ' : 'Một phần có bấm giờ', nhe ? 'Một passage hoặc một section là đủ. Giữ nhịp, không tăng lượng.' : 'Chọn đúng dạng đang yếu nhất và làm trong giờ thật.', lk('#/nhat-ky/phong/' + yeu[0], 'Vào phòng làm đề') + moIm(yeu[0], 'Mở ielmate', 1)], ghi];
}
function nkCuoi(con) {
  const on = onHomNay(), dung0 = con === 0, tua = dung0 ? 'Hôm nay thi' : con <= 2 ? 'Chỉ đọc thẻ nhắc' : con <= 7 ? 'Tuần cuối' : 'Hai tuần cuối', ke = [14, 11, 8, 5].find(n => n < con);
  const phu = dung0 ? 'Không học gì nữa. Mở một trang này là đủ.' : `Còn ${con} ngày tới ngày thi ${ngayDep(NK.thi)}.`;
  const y = con <= 2 ? 'Đề mới lúc này chỉ làm bạn lo. Ngủ đủ và dậy đúng giờ như hôm thi.' : con <= 7 ? `Giữ nhịp, giảm lượng. ${laNgayFull(con) ? 'Sau hôm nay không làm bài đủ 4 kỹ năng nữa.' : ke ? `Bài đủ 4 kỹ năng cuối cùng vào ngày ${ngayDep(ngay(con - ke))}.` : 'Không làm bài đủ 4 kỹ năng nữa.'}` : `Ngừng học thứ mới: không mở note lạ, không thêm từ mới. ${laNgayFull(con) ? 'Hôm nay là ngày làm bài đủ 4 kỹ năng.' : `Hôm nay chữa lỗi cũ. Bài đủ 4 kỹ năng kế tiếp vào ngày ${ngayDep(ngay(con - ke))}.`}`;
  khungNK('', tua, phu, `${dung0 ? '' : `<p class="rut">${y}</p>`}${dung0 ? '' : nhacSao()}${con > 2 ? '<div id="nhac-ghi"></div>' : ''}
  ${dung0 ? `<p class="nut-nhom"><a class="nut nut-lien-ket" href="#/nhat-ky/truoc-gio-thi">Mở trang xem trước giờ thi</a></p>` : `<ol class="viec cuoi">${viecCuoi(con, on).map(([xong, t, p, nut], i) => `<li class="${xong ? 'xong' : ''}"><span class="stt ${MAU[i]}">${xong ? '✓' : i + 1}</span><div><h3>${t}</h3><p>${p}</p>${nut ? `<p class="nut-nhom">${nut}</p>` : ''}</div></li>`).join('')}</ol>`}
  ${veCB()}
  ${dung0 ? '<p>Thi xong và có điểm rồi? <a href="#/nhat-ky/sau-thi">Ghi điểm thi</a></p>' : `<p>${con > 2 ? '<a href="#/nhat-ky/truoc-gio-thi">Soạn trang xem trước giờ thi</a>' : ''}${NK.kh && con > 2 ? ' · <a href="#/nhat-ky/tuan">Xem kế hoạch tuần</a> (giờ học giữ nguyên, việc thì theo trang này)' : ''}</p>`}
  <p class="ngay-thi"><label>Ngày thi của bạn <input type="date" id="thi" value="${sach(NK.thi)}"></label></p><div id="cai"></div>`);
  $('#thi').onchange = e => { NK.thi = e.target.value; luuNK(); nkHomNay(); }; ganCB(); veCai(); ganNhacSao();
}

/* ───── Một trang để xem trước giờ thi ───── */
const O_MO = [['p2', 'Speaking Part 2, câu đầu tiên', 'I’d like to talk about …'], ['p3', 'Speaking Part 3, khi cần vài giây để nghĩ', 'That’s an interesting one. I’d say …'], ['t1', 'Writing Task 1, câu overview', 'Overall, what stands out is that …'], ['t2', 'Writing Task 2, câu nêu quan điểm', 'I believe that …, mainly because …']];
function nkTruocGio() {
  const loi = Object.entries(NK.loi).filter(([, c]) => !c.xong && tongSai(c)).sort((a, b) => b[1].n * 2 + (b[1].lt || 0) - a[1].n * 2 - (a[1].lt || 0)).slice(0, 5), con = conThi();
  const moc = [['Listening', 'Khoảng 30 phút. Băng chạy một lần. Thi máy có 2 phút cuối để soát chính tả và ô trống.'], ['Reading', '60 phút: 20, 20, 20. Hết 20 phút thì sang passage kế, đánh dấu câu còn thiếu.'], ['Writing', '60 phút: Task 1 trong 20 phút, Task 2 trong 40 phút (dàn ý 5, viết 30, soát 5).'], ['Speaking', '11–14 phút. Part 1: 2–4 câu mỗi lần. Part 2: nói tới khi được bảo dừng. Part 3: ý kiến, vì sao, ví dụ, mặt ngược lại.']];
  khungNK('', 'Xem trước giờ thi', `${con !== null && con >= 0 ? `${con ? `Còn ${con} ngày. ` : ''}` : ''}Đọc hết trong 5 phút, rồi cất điện thoại.`, `
  <h2><span class="son hong">${loi.length ? `${loi.length} lỗi bạn hay mắc` : 'Lỗi hay mắc'}</span></h2>${loi.length ? `<ol class="nam-loi">${loi.map(([k]) => { const [id, l] = tachKhoa(k), [t, s] = layLy(id, l); return `<li><b>${s}</b><span>${KN[id.split('-')[0]][0]}, ${DANG[id][0]}: ${t.toLowerCase()}</span></li>`; }).join('')}</ol>` : '<p>Chưa có lỗi nào được ghi. Ghi vài buổi làm đề thì phần này tự có.</p>'}
  ${nhacViet()}
  <h2><span class="son xanh">Mốc giờ</span></h2><dl class="moc-gio">${moc.map(([t, m]) => `<div><dt>${t}</dt><dd>${m}</dd></div>`).join('')}</dl>
  <h2><span class="son vang">Câu mở quen dùng của bạn</span></h2><p>Chỉ là câu mở để vào bài cho nhanh. Phần sau vẫn phải nói và viết theo đúng đề.</p><form id="cau-mo" autocomplete="off">${O_MO.map(([k, t, p]) => `<label>${t}<input name="${k}" lang="en" maxlength="200" value="${sach(NK.mo[k] || '')}" placeholder="${p}"></label>`).join('')}<p class="ghi-chu" role="status"></p></form>
  ${NK.chuyen.length ? `<h2><span class="son la">Chuyện Part 2 của bạn</span></h2><ul class="loi-quen thuong">${NK.chuyen.slice(0, 8).map(c => `<li><b>${sach(c.ten)}</b>${c.mo ? `: ${sach(c.mo)}` : ''}</li>`).join('')}</ul>` : ''}
  ${veCB()}<p><a href="#/nhat-ky">Về Hôm nay</a></p>`);
  const f = $('#cau-mo'); f.onsubmit = e => e.preventDefault(); f.oninput = () => { NK.mo = { ...Object.fromEntries(O_MO.map(([k]) => [k, f.elements[k].value.trim()])), luc: Date.now() }; $('.ghi-chu', f).textContent = luuNK() ? 'Đã lưu.' : 'Trình duyệt không cho lưu.'; }; ganCB();
}

/* ───── Sau ngày thi ───── */
/* Kết luận từ điểm thật và mục tiêu: 'thieu' (chưa đủ thông tin), 'dat', 'mot' (hụt đúng một kỹ năng), 'nhieu' */
function xetDiem(b, mt) {
  const ks = Object.keys(KN); if (!ks.every(k => typeof b[k] === 'number')) return { kq: 'thieu' }; const co = ks.filter(k => mt[k]); if (!co.length) return { kq: 'mt' };
  const hut = co.filter(k => b[k] < mt[k]); return { kq: !hut.length ? 'dat' : hut.length === 1 ? 'mot' : 'nhieu', hut };
}
const loiSauThi = () => { const c = conThi(); return c !== null && c < 0 && c >= -HAN_OSR && !(NK.diem && NK.diem.d === NK.thi) ? '<p class="dai-phong">Thi xong rồi. Có điểm thì <a href="#/nhat-ky/sau-thi">ghi vào đây</a>, trang xem giúp bạn nên làm gì tiếp.</p>' : c !== null && c < 0 && c >= -HAN_OSR ? '<p class="dai-phong"><a href="#/nhat-ky/sau-thi">Điểm thi và bước tiếp theo</a></p>' : ''; };
function nkSauThi() {
  const d = NK.thi, cu = NK.diem && NK.diem.d === d ? NK.diem : { b: {}, may: true }, cho = Array.from({ length: 19 }, (_, i) => i / 2);
  if (!d || d > ngay()) { khungNK('', 'Sau ngày thi', 'Mục này mở sau khi bạn thi.', `<p class="rut">${d ? `Ngày thi đang đặt là ${ngayDep(d)}.` : 'Bạn chưa đặt ngày thi.'}</p><p class="ngay-thi"><label>Ngày thi của bạn <input type="date" id="thi" value="${sach(d)}"></label></p>`); $('#thi').onchange = e => { NK.thi = e.target.value; luuNK(); nkSauThi(); }; return; }
  const han = ngay(HAN_OSR, d), conHan = cachNgay(ngay(), han), { kq, hut } = xetDiem(cu.b, NK.cd.mt), t = k => KN[k][0], bang = k => `${t(k)} ${chuBand(cu.b[k])}, cần ${chuBand(NK.cd.mt[k])}`;
  const luat = `IELTS cho thi lại đúng một kỹ năng, gọi là <span lang="en">One Skill Retake</span>: thi trong ${HAN_OSR} ngày kể từ ngày thi gốc, mỗi bài gốc chỉ một lần, và bài gốc phải thi trên máy.`, truoc = `<ul class="loi-quen thuong"><li>Nơi thi của bạn có tổ chức thi lại một kỹ năng không, và còn lịch trước ngày ${ngayDep(han)} không.</li><li>Trường hoặc cơ quan nhận điểm có chấp nhận kết quả thi lại một kỹ năng không.</li></ul>`;
  const loi = { thieu: '', mt: '<p class="rut">Đặt band cần cho từng kỹ năng thì trang mới biết bạn hụt ở đâu. <a href="#/nhat-ky/muc-tieu">Đặt mục tiêu band</a></p>', dat: '<section class="on-muoi"><div><h2>Đạt đủ mục tiêu</h2><p>Cả bốn kỹ năng đều bằng hoặc cao hơn band bạn đặt. Kiểm tra lại yêu cầu overall của nơi nhận điểm, rồi nghỉ ngơi thôi.</p></div></section>',
    mot: () => !cu.may ? `<section class="on-muoi"><div><h2>Hụt một kỹ năng: ${bang(hut[0])}</h2><p>${luat} Bài của bạn không thi trên máy nên phải thi lại cả bốn kỹ năng.</p></div></section>` : conHan < 0 ? `<section class="on-muoi"><div><h2>Hụt một kỹ năng: ${bang(hut[0])}</h2><p>${luat} Hạn đó là ngày ${ngayDep(han)}, đã qua, nên cần thi lại cả bốn kỹ năng.</p></div></section>` : `<section class="on-muoi"><div><h2>Chỉ hụt ${bang(hut[0])}</h2><p>Có thể bạn chỉ cần thi lại kỹ năng này. <b>Hạn cuối: ${ngayDep(han)}/${han.slice(0, 4)}</b>, còn ${conHan} ngày.</p></div></section><p>${luat} Hỏi trước hai việc:</p>${truoc}<p class="nut-nhom"><a class="nut nut-lien-ket" href="${LK_THI.osr}" target="_blank" rel="noopener">Đọc luật chính thức ↗</a><a class="nut trang nut-lien-ket" href="#/nhat-ky/phong/${hut[0]}">Luyện tiếp ${t(hut[0])}</a></p>`,
    nhieu: () => `<section class="on-muoi"><div><h2>Hụt ${hut.length} kỹ năng</h2><p>${hut.map(bang).join('. ')}. Thi lại một kỹ năng không đủ, nên cần thi lại cả bài. Đặt ngày thi mới ở dưới, rồi xếp lại kế hoạch.</p></div><p class="nut-nhom"><a class="nut nut-lien-ket" href="#/nhat-ky/tuan">Kế hoạch tuần</a></p></section>` }[kq];
  khungNK('', 'Sau ngày thi', `Bài thi ngày ${ngayDep(d)}. Nhập điểm trên phiếu kết quả.`, `<form id="diem-thi" autocomplete="off"><div class="hang-o">${Object.keys(KN).map(k => `<label>${t(k)} <select name="${k}"><option value="">Chưa có</option>${cho.map(b => `<option value="${b}"${cu.b[k] === b ? ' selected' : ''}>${chuBand(b)}</option>`).join('')}</select></label>`).join('')}</div><label class="mot-tick"><input type="checkbox" name="may"${cu.may ? ' checked' : ''}> <span>Bài này thi trên máy tính</span></label></form>
  <div id="kq-thi" role="status">${typeof loi === 'function' ? loi() : loi}</div>${kq !== 'thieu' && kq !== 'mt' ? `<p>Overall: <b>${chuBand(nuaBand(tbCong(Object.keys(KN).map(k => cu.b[k]))))}</b>, tính theo trung bình bốn kỹ năng.</p>` : ''}
  <p class="ghi-chu">Luật thi lại có thể đổi, nên xem ${ngoai(LK_THI.osr, 'trang chính thức')} trước khi đăng ký. Nếu Speaking của bạn khác ngày với ba phần kia, hỏi nơi thi xem ${HAN_OSR} ngày tính từ ngày nào.</p>
  <p class="ngay-thi"><label>Thi lại cả bài? Đặt ngày thi mới <input type="date" id="thi" min="${ngay(1)}"></label></p><p><a href="#/nhat-ky">Về Hôm nay</a></p>`);
  const f = $('#diem-thi'); f.onsubmit = e => e.preventDefault(); f.onchange = e => { const b = {}; Object.keys(KN).forEach(k => { if (f.elements[k].value !== '') b[k] = +f.elements[k].value; }); NK.diem = { d, b, may: f.elements.may.checked, luc: Date.now() }; luuNK(); const n = e.target.name; nkSauThi(); $(`#diem-thi [name=${n}]`).focus({ preventScroll: true }); };
  $('#thi').onchange = e => { if (e.target.value <= ngay()) return; NK.thi = e.target.value; luuNK(); location.hash = '#/nhat-ky'; };
}
