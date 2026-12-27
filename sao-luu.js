/* Giữ dữ liệu: bản sao (tải, gửi sang máy khác, gộp), nhắc sao lưu, cài như app, tự cập nhật bản mới.
   Không có gì được gửi đi trừ khi người dùng tự bấm Gửi và tự chọn nơi nhận. */
const BAN_DL = 6; // tăng khi đổi cấu trúc bản sao
const KHOA_SAO = 'ielts-sao-luu', KHOA_CAI = 'ielts-an-cai';
const docO = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } }, ghiO = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const laApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const coDuLieu = () => !!(NK.phien.length || NK.chuyen.length || NK.de.length || NK.cau.length || NK.pp.length || NK.sua.length || Object.keys(NK.on).length || NK.kh || NK.cd.luc || NK.tap.length || NK.y.length || NK.diem || NK.mo.luc || Object.keys(NK.loi).length);

/* Gọi sau mỗi lần lưu: đặt mốc tính ngày sao lưu và xin trình duyệt đừng tự dọn dữ liệu */
let daXin = false;
function giuDuLieu() {
  if (!docO(KHOA_SAO)) ghiO(KHOA_SAO, NK.phien.map(p => p.d).sort()[0] || ngay());
  if (!daXin && navigator.storage && navigator.storage.persist) { daXin = true; navigator.storage.persist().catch(() => {}); }
}

/* ───── Tạo và gửi bản sao ───── */
const layNhap = () => Object.fromEntries(LUYEN.filter(x => x.viet).map(x => { try { return [x.id, JSON.parse(localStorage.getItem('ielts-nhap-' + x.id))]; } catch { return [x.id, null]; } }).filter(([, v]) => Array.isArray(v) && v.some(Boolean)));
const chuBanSao = () => JSON.stringify({ loai: KHOA_NK, v: BAN_DL, luc: Date.now(), nk: NK, luyen: daLam, thuoc: [...thuoc], nhap: layNhap() });
const daSao = () => ghiO(KHOA_SAO, ngay());
function taiBanSao() {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([chuBanSao()], { type: 'application/json' }));
  a.download = `nhat-ky-ielts-${ngay()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); daSao();
}
/* Chrome không cho chia sẻ file .json nên thử thêm .txt; máy không chia sẻ được thì tải về. Trả về 'gui', 'tai' hoặc '' (người dùng hủy) */
async function guiBanSao() {
  for (const [duoi, kieu] of [['json', 'application/json'], ['txt', 'text/plain']]) {
    const f = new File([chuBanSao()], `nhat-ky-ielts-${ngay()}.${duoi}`, { type: kieu });
    if (!navigator.canShare || !navigator.canShare({ files: [f] })) continue;
    try { await navigator.share({ files: [f] }); daSao(); return 'gui'; } catch (e) { if (e.name === 'AbortError') return ''; }
  }
  taiBanSao(); return 'tai';
}

/* ───── Đọc bản sao: chỉ nhận đúng các trường mình biết, bỏ mọi thứ lạ trong file ───── */
function kiemBanSao(x) {
  if (!x || x.loai !== KHOA_NK || !x.nk || !Array.isArray(x.nk.phien)) return null;
  if (x.v > BAN_DL) return 'moi-hon';
  const so = v => typeof v === 'number' && isFinite(v) ? v : null, la = d => /^\d{4}-\d\d-\d\d$/.test(d), hop = (d, l) => DANG[d] && layLy(d, l)[0], cau = a => a.filter(n => Number.isInteger(n) && n > 0 && n < 100).slice(0, 40), mang = v => Array.isArray(v) ? v : [];
  const phien = x.nk.phien.filter(p => p && KN[p.kn] && la(p.d) && so(p.i)).map(p => ({ i: p.i, d: p.d, kn: p.kn, de: String(p.de || '').slice(0, 80), dung: so(p.dung), tong: so(p.tong), phut: so(p.phut), band: Array.isArray(p.band) && p.band.length === 4 && p.band.every(b => so(b) !== null) ? p.band : null, ...(DANG[p.dang] ? { dang: p.dang } : {}), loi: mang(p.loi).filter(l => Array.isArray(l) && hop(l[0], l[1]) && so(l[2])).map(l => [l[0], String(l[1]), l[2], String(l[3] || '').slice(0, 160)]), ...(Array.isArray(p.cs) && Array.isArray(p.pv) && so(p.tong) ? { pv: cau(p.pv), cs: cau(p.cs) } : {}) }));
  const loi = {}, bl = {}, luyen = {}, nhap = {};
  Object.entries(x.nk.loi || {}).forEach(([k, c]) => { if (c && hop(...tachKhoa(k)) && so(c.n) !== null && la(c.han)) loi[k] = { n: c.n, lt: so(c.lt) || 0, bac: so(c.bac) || 0, han: c.han, de: String(c.de || '').slice(0, 80), ghi: mang(c.ghi).slice(0, 3).map(g => String(g).slice(0, 160)), luc: so(c.luc) || 0, ...(c.xong ? { xong: true } : {}) }; });
  Object.entries(x.nk.bl || {}).forEach(([id, b]) => { const y = noteCuaBl(id); if (!y || !b) return; const o = Object.fromEntries(Object.entries(b).filter(([l, n]) => hop(y, l) && so(n) > 0)); if (Object.keys(o).length) bl[id] = o; });
  Object.entries(x.luyen || {}).forEach(([k, v]) => { if (Array.isArray(v) && so(v[0]) !== null && so(v[1]) !== null) luyen[k] = [v[0], v[1]]; });
  Object.entries(x.nhap || {}).forEach(([k, v]) => { if (Array.isArray(v) && LUYEN.some(l => l.id === k && l.viet)) nhap[k] = v.slice(0, 12).map(s => String(s || '').slice(0, 20000)); });
  const so3 = { ...kiemSo(x.nk, { so, la, mang }), ...kiemLich(x.nk, { so, la, mang }), ...kiemTap(x.nk, { so, la, mang }), ...kiemThi(x.nk, { so, la, mang }) };
  return { nk: { ...kiemChuyen(x.nk), ...so3, phien, loi, bl, xoa: mang(x.nk.xoa).map(String).filter(s => /^[a-z0-9]{1,30}$/.test(s)), thi: la(x.nk.thi) ? x.nk.thi : '' }, luyen, thuoc: mang(x.thuoc).filter(t => cuaNote(t)), nhap };
}

/* ───── Gộp hai bản nhật ký: không mất mục chỉ có ở một bên, mục đã xóa không sống lại, mục có ở cả hai thì bản sửa sau thắng ───── */
function gopNK(a, b) {
  const xoa = [...new Set([...a.xoa, ...b.xoa])], con = x => !xoa.includes(String(x.i)), luc = x => x.luc || (typeof x.i === 'number' ? x.i : 0);
  const gop = (p, q) => { const m = new Map(p.map(x => [String(x.i), x])); q.forEach(x => { const c = m.get(String(x.i)); if (!c || luc(x) > luc(c)) m.set(String(x.i), x); }); return [...m.values()].filter(con); };
  const phien = gop(a.phien, b.phien).sort((x, y) => x.i - y.i), chuyen = gop(a.chuyen, b.chuyen), de = gop(a.de, b.de), noi = { ...a.noi }, bl = {}, loi = {};
  Object.entries(b.noi).forEach(([k, n]) => { if (!noi[k] || n.d > noi[k].d) noi[k] = n; }); xoa.forEach(k => delete noi[k]);
  [a.bl, b.bl].forEach(o => Object.entries(o).forEach(([id, v]) => { bl[id] = bl[id] || {}; Object.entries(v).forEach(([l, n]) => { bl[id][l] = Math.max(n, bl[id][l] || 0); }); }));
  // Số câu sai tính lại từ các buổi và bài luyện đã gộp, nên không bị cộng đôi
  const n = {}, lt = {};
  phien.forEach(p => p.loi.forEach(([d, l, c]) => { n[`${d}:${l}`] = (n[`${d}:${l}`] || 0) + c; }));
  Object.entries(bl).forEach(([id, v]) => { const y = noteCuaBl(id); if (y) Object.entries(v).forEach(([l, c]) => { lt[`${y}:${l}`] = (lt[`${y}:${l}`] || 0) + c; }); });
  new Set([...Object.keys(a.loi), ...Object.keys(b.loi)]).forEach(k => {
    if (!n[k] && !lt[k]) return;
    const x = a.loi[k], y = b.loi[k], sau = !y ? x : !x ? y : (y.luc || 0) !== (x.luc || 0) ? ((y.luc || 0) > (x.luc || 0) ? y : x) : y.han < x.han ? y : x, kia = sau === x ? y : x;
    loi[k] = { ...sau, n: n[k] || 0, lt: lt[k] || 0, ghi: [...new Set([...sau.ghi, ...(kia ? kia.ghi : [])])].slice(0, 3) };
  });
  const cau = gop(a.cau, b.cau), pp = gop(a.pp, b.pp), sua = gop(a.sua, b.sua), on = {}, ton = new Set([...cau.map(c => 'cau|' + c.i), ...pp.map(c => 'pp|' + c.i), ...sua.map(c => 'sua|' + c.i)]);
  // Lịch ôn: lần ôn sau cùng thắng, ngày gặp đầu tiên lấy ngày sớm hơn. Thẻ đã xóa thì bỏ luôn lịch
  new Set([...Object.keys(a.on), ...Object.keys(b.on)]).forEach(k => {
    if (!/^(note\||pp\|k)/.test(k) && !ton.has(k)) return;
    const x = a.on[k], y = b.on[k], sau = !y ? x : !x ? y : (y.luc || 0) > (x.luc || 0) ? y : x, m = [x, y].map(c => c && c.m).filter(Boolean).sort()[0];
    on[k] = { ...sau, ...(m ? { m } : {}) };
  });
  // Lựa chọn và lịch học: bên nào sửa sau thì lấy cả gói. Số thẻ đã ôn mỗi ngày lấy bên nhiều hơn, vì hai máy có thể đã gộp trước đó
  const cd = b.cd.luc > a.cd.luc ? b.cd : a.cd, kh = !a.kh || (b.kh && b.kh.luc > a.kh.luc) ? b.kh : a.kh, ngayOn = { ...a.ngayOn };
  Object.entries(b.ngayOn).forEach(([d, v]) => { if (!ngayOn[d] || v[0] > ngayOn[d][0]) ngayOn[d] = v; });
  // Phòng tập: mức hay nhầm lấy bên tập sau cùng, câu đã gặp lấy lần gặp sau
  const cuoi = x => Math.max(0, ...x.tap.map(t => t.i)), tap = gop(a.tap, b.tap).sort((x, y) => x.i - y.i).slice(-400), nham = cuoi(b) > cuoi(a) ? b.nham : a.nham, px = { ...a.px }, y = gop(a.y, b.y).sort((p, q) => p.i - q.i);
  Object.entries(b.px).forEach(([k, v]) => { if (!px[k] || v[1] > px[k][1]) px[k] = v; });
  // Ngày thi: điểm và câu mở lấy bên sửa sau. Việc chuẩn bị chỉ gộp khi hai bên cùng ngày thi
  const thi = a.thi || b.thi, sauHon = (p, q) => !p || (q && (q.luc || 0) > (p.luc || 0)) ? q : p, cungThi = [a.cb, b.cb].filter(c => c.thi === thi && c.da.length), cb = { thi, da: [...new Set(cungThi.flatMap(c => c.da))].sort(), luc: Math.max(0, ...cungThi.map(c => c.luc || 0)) };
  return { phien, loi, bl, xoa, chuyen, de, noi, cau, pp, sua, on, cd, kh, ngayOn, tap, nham, px, y, diem: sauHon(a.diem, b.diem), mo: sauHon(a.mo, b.mo), cb, tatKho: a.tatKho, thi };
}
/* Mục tiêu, lịch học và số thẻ ôn mỗi ngày trong bản sao */
function kiemLich(nk, { so, la, mang }) {
  const c = nk.cd || {}, mt = {}, ngayOn = {}; Object.keys(KN).forEach(k => { const b = c.mt && so(c.mt[k]); if (b >= 4 && b <= 9) mt[k] = nuaBand(b); });
  const cd = { mt, gt: c.gt === true, ngay: [...new Set(mang(c.ngay).filter(n => Number.isInteger(n) && n >= 0 && n < 7))].sort(), gio: /^([01]\d|2[0-3]):[0-5]\d$/.test(c.gio) ? c.gio : '20:00', phut: [30, 45, 60, 90, 120].includes(c.phut) ? c.phut : 60, luc: so(c.luc) || 0 };
  Object.entries(nk.ngayOn || {}).forEach(([d, v]) => { if (la(d) && Array.isArray(v) && so(v[0]) > 0) ngayOn[d] = [v[0], so(v[1]) || 0]; });
  const phan = p => p && KN[p.kn] && DANG[p.dang] && p.dang.startsWith(p.kn) && so(p.phut) > 0, kh = nk.kh && Array.isArray(nk.kh.ds) ? { luc: so(nk.kh.luc) || 0, xa: KN[nk.kh.xa] ? nk.kh.xa : '', ds: nk.kh.ds.filter(b => b && la(b.d)).slice(0, 60).map(b => ({ d: b.d, ...(b.xl ? { xl: true } : {}), phan: mang(b.phan).filter(phan).slice(0, 3).map(p => ({ kn: p.kn, dang: p.dang, phut: p.phut, k: ['ca', 'y'].includes(p.k) ? p.k : '' })) })) } : null;
  return { cd, kh, ngayOn };
}
/* Điểm thi thật, câu mở quen dùng, việc chuẩn bị trong bản sao */
function kiemThi(nk, { so, la, mang }) {
  const d = nk.diem, b = {}, mo = {}, m = nk.mo || {}, c = nk.cb || {}; if (d && d.b) Object.keys(KN).forEach(k => { const v = so(d.b[k]); if (v !== null && v >= 0 && v <= 9) b[k] = nuaBand(v); });
  O_MO.forEach(([k]) => { if (typeof m[k] === 'string' && m[k]) mo[k] = m[k].slice(0, 200); }); if (so(m.luc)) mo.luc = m.luc;
  return { diem: d && la(d.d) ? { d: d.d, b, may: d.may !== false, luc: so(d.luc) || 0 } : null, mo, cb: { thi: la(c.thi) ? c.thi : '', da: mang(c.da).filter(k => CHUAN_BI.some(x => x[0] === k)), luc: so(c.luc) || 0 } };
}
/* Phòng tập và kho ý trong bản sao */
function kiemTap(nk, { so, la, mang }) {
  const bai = /^(nghe-so|ban-do(-[123])?|phan-xa(-[abc])?|dan-y|san-loi|phong-van)$/, px = {}, nham = {}, co = new Set([...Object.values(PX).flatMap(p => p[2].map(c => c.id)), ...KHO_SAN.map(c => c.id), ...PV_1.map(t => 'v1-' + t[0]), ...PV_3.map(t => 'v3-' + t[0])]), chu = (v, n) => String(v == null ? '' : v).slice(0, n);
  const tap = mang(nk.tap).filter(t => t && so(t.i) && la(t.d) && bai.test(t.k) && so(t.n) !== null && so(t.dung) !== null).slice(-400).map(t => ({ i: t.i, d: t.d, k: t.k, n: t.n, dung: t.dung, giay: so(t.giay) || 0 }));
  Object.entries(nk.nham || {}).forEach(([k, v]) => { if (/^(n:1[3-9]|c:[A-Z]|gio:kem|l:(sdt|gia|ngay|gio|ma|ten)|v:(s|mt|th|be|ph|gt))$/.test(k) && so(v) > 0) nham[k] = Math.min(8, v); });
  Object.entries(nk.px || {}).forEach(([k, v]) => { if (co.has(k) && Array.isArray(v) && so(v[1]) !== null) px[k] = [v[0] ? 1 : 0, v[1]]; });
  const y = mang(nk.y).filter(y => y && so(y.i) && la(y.d) && Object.hasOwn(DANG_Y, y.dang) && Object.hasOwn(CHU_DE_Y, y.cd) && Array.isArray(y.o) && (timY(y.de) || y.t)).map(y => ({ i: y.i, luc: so(y.luc) || 0, d: y.d, de: timY(y.de) ? y.de : '', t: chu(y.t, 600), dang: y.dang, cd: y.cd, o: [0, 1, 2, 3, 4, 5, 6].map(k => chu(y.o[k], 400)), ...(y.hay ? { hay: true } : {}) }));
  return { tap, nham, px, y };
}
/* Phần các sổ ôn trong bản sao, cũng chỉ nhận trường mình biết */
function kiemSo(nk, { so, la, mang }) {
  const chu = (v, n) => String(v == null ? '' : v).slice(0, n), goc = c => ({ i: c.i, d: la(c.d) ? c.d : ngay(), luc: so(c.luc) || 0 }), loc = (ds, ok) => mang(ds).filter(c => c && so(c.i) && ok(c));
  const cau = loc(nk.cau, c => c.q && c.dung).map(c => ({ ...goc(c), ...(/^[a-z0-9-]+:\d+$/.test(c.nguon) ? { nguon: c.nguon } : {}), dang: DANG[c.dang] ? c.dang : '', q: chu(c.q, 1500), doan: chu(c.doan, 3000), chon: chu(c.chon, 200), dung: chu(c.dung, 200), lua: chu(c.lua, 300) }));
  const pp = loc(nk.pp, c => c.a && c.b).map(c => ({ ...goc(c), a: chu(c.a, 200), b: chu(c.b, 200) }));
  const sua = loc(nk.sua, c => c.goc && c.moi).map(c => ({ ...goc(c), bai: chu(c.bai, 80), goc: chu(c.goc, 1200), moi: chu(c.moi, 1200), kieu: mang(c.kieu).filter(k => Object.hasOwn(KIEU_SUA, k)) }));
  const co = new Set([...cau.map(c => 'cau|' + c.i), ...pp.map(c => 'pp|' + c.i), ...sua.map(c => 'sua|' + c.i), ...KHO_PP.map(c => 'pp|' + c.id), ...BAI.map(b => 'note|' + b.id)]), on = {};
  Object.entries(nk.on || {}).forEach(([k, c]) => { if (co.has(k) && c && la(c.han)) on[k] = { bac: Math.min(KHOANG.length, Math.max(0, so(c.bac) || 0)), han: c.han, q: so(c.q) || 0, luc: so(c.luc) || 0, ...(la(c.m) ? { m: c.m } : {}), ...(la(c.dau) ? { dau: c.dau } : {}), ...(c.xong ? { xong: true } : {}) }; });
  return { cau, pp, sua, on, tatKho: nk.tatKho === true };
}
function dungBanSao(x, gop) {
  if (gop) {
    NK = gopNK(NK, x.nk); const tl = d => d[1] ? d[0] / d[1] : 1;
    Object.entries(x.luyen).forEach(([k, v]) => { if (!daLam[k] || tl(v) > tl(daLam[k])) daLam[k] = v; }); x.thuoc.forEach(t => thuoc.add(t));
    BAI.forEach(b => { const c = NK.on['note|' + b.id]; if (c && c.m && !c.bac) thuoc.delete(b.id); }); // lần kiểm tra sau cùng là quên
  } else { NK = x.nk; daLam = x.luyen; thuoc = new Set(x.thuoc); }
  Object.entries(x.nhap).forEach(([k, v]) => { if (!gop || !docO('ielts-nhap-' + k)) ghiO('ielts-nhap-' + k, JSON.stringify(v)); });
  const ok = luuNK(); luuLuyen(); luu(); return ok;
}

/* ───── Phần Bản sao trong mục Tiến bộ ───── */
const khungBanSao = () => `<h2><span class="son la">Bản sao</span></h2><p>Dữ liệu chỉ nằm trên ${laApp ? 'app' : 'trình duyệt'} này. Muốn học trên hai máy thì gửi bản sao qua AirDrop, Zalo hoặc Drive, rồi mở trang này ở máy kia và nhập vào.</p>
  <p class="nut-nhom"><button class="nut" id="gui-nk">Gửi sang máy khác</button><button class="nut trang" id="tai-nk">Tải bản sao</button><button class="nut trang" id="nhap-nk">Nhập bản sao</button><input type="file" id="tep-nk" accept="application/json,text/plain,.json,.txt" aria-label="Chọn file bản sao" hidden></p><p class="bao" role="status"></p><div id="xem-nhap" tabindex="-1"></div>
  <p class="ghi-chu">Bản sao gồm nhật ký, mục tiêu, kế hoạch, các sổ ôn, kho chuyện, kho ý, kết quả phòng tập, điểm bài luyện, bài viết nháp và note đã thuộc. File không có mật khẩu, nên đừng gửi vào nhóm chung.</p>`;
function ganBanSao() {
  const bao = t => { $('.nk .bao').textContent = t; };
  $('#tai-nk').onclick = () => { taiBanSao(); bao('Đã tải bản sao về máy.'); };
  $('#gui-nk').onclick = async () => { const r = await guiBanSao(); if ($('#gui-nk')) bao(r === 'gui' ? 'Đã gửi. Ở máy kia, vào Tiến bộ rồi bấm Nhập bản sao.' : r === 'tai' ? 'Máy này không mở được bảng chia sẻ, nên file đã được tải về. Bạn tự gửi file đó sang máy kia nhé.' : ''); };
  $('#nhap-nk').onclick = () => $('#tep-nk').click();
  $('#tep-nk').onchange = async e => {
    const t = e.target.files[0]; if (!t) return; let x = null;
    try { x = kiemBanSao(JSON.parse(await t.text())); } catch {}
    e.target.value = ''; const o = $('#xem-nhap'); if (!o) return; o.innerHTML = ''; bao('');
    if (!x) return bao('File này không phải bản sao nhật ký.');
    if (x === 'moi-hon') return bao('Bản sao này đến từ bản trang mới hơn. Tải lại trang để cập nhật rồi nhập lại.');
    const nap = gop => { const ok = dungBanSao(x, gop); nkSoLieu(); $('.nk .bao').textContent = !ok ? 'Trình duyệt không cho lưu, dữ liệu sẽ mất khi đóng trang.' : gop ? 'Đã gộp bản sao vào máy này.' : 'Đã nhập bản sao.'; };
    if (!coDuLieu()) return nap(false);
    const g = gopNK(NK, x.nk), them = (k, c) => g[k].filter(y => !NK[k].some(z => z.i === y.i)).length + ' ' + c;
    o.innerHTML = `<section class="the kem"><h3><span class="icon" aria-hidden="true">📦</span><span class="son vang">Bản sao có ${x.nk.phien.length} buổi, ${x.nk.chuyen.length} chuyện</span></h3><p>So với máy này: thêm ${them('phien', 'buổi mới')}, ${them('chuyen', 'chuyện mới')}, ${['cau', 'pp', 'sua'].reduce((n, k) => n + parseInt(them(k, '')), 0)} thẻ ôn mới. Gộp thì hai bên đều giữ, mục nào sửa sau sẽ được dùng.</p><p class="nut-nhom"><button class="nut" id="gop-nk">Gộp vào máy này</button><button class="nut trang" id="thay-nk">Thay hết bằng bản sao</button><button class="nut trang" id="thoi-nk">Thôi</button></p></section>`;
    $('#gop-nk').onclick = () => nap(true); $('#thoi-nk').onclick = () => { o.innerHTML = ''; };
    $('#thay-nk').onclick = ev => { const b = ev.target; if (!b.dataset.chac) { b.dataset.chac = 1; b.textContent = `Bấm lần nữa: xóa ${NK.phien.length} buổi, ${NK.chuyen.length} chuyện đang có`; return; } nap(false); };
    o.focus({ preventScroll: true }); o.scrollIntoView({ block: 'nearest' });
  };
}

/* ───── Nhắc sao lưu ở mục Hôm nay ───── */
function nhacSao() {
  if (!coDuLieu()) return laApp ? '<p class="rut">App vừa cài thì chưa có dữ liệu cũ. Nếu bạn từng ghi nhật ký trong trình duyệt, vào <a href="#/nhat-ky/so-lieu">Tiến bộ</a> và nhập bản sao.</p>' : '';
  const moc = docO(KHOA_SAO) || NK.phien.map(p => p.d).sort()[0], n = moc ? cachNgay(moc, ngay()) : 0;
  return n >= 14 ? `<p class="rut nhac-sao"><span>Đã ${n} ngày chưa có bản sao mới. Tải một bản để lỡ mất dữ liệu còn lấy lại được.</span> <button class="nut trang" id="tai-ngay">Tải ngay</button></p>` : '';
}
function ganNhacSao() { if ($('#tai-ngay')) $('#tai-ngay').onclick = () => { taiBanSao(); $('.nhac-sao').textContent = 'Đã tải bản sao về máy.'; }; }

/* ───── Cài như app ───── */
let moiCai = null; // lời mời cài của Chrome, Edge
addEventListener('beforeinstallprompt', e => { e.preventDefault(); moiCai = e; veCai(); });
addEventListener('appinstalled', () => { moiCai = null; ghiO(KHOA_CAI, '1'); veCai(); });
function veCai() {
  const o = $('#cai'); if (!o) return;
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), saf = /Safari/.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|EdgiOS|Edg\//.test(ua), adr = /Android/.test(ua);
  if (laApp || docO(KHOA_CAI) || !(moiCai || ios || adr || saf)) { o.innerHTML = ''; return; }
  const rieng = ios || saf, b = rieng && coDuLieu() ? ['Vào <a href="#/nhat-ky/so-lieu">Tiến bộ</a>, tải bản sao trước. App và Safari giữ dữ liệu riêng nhau.'] : [];
  if (ios) b.push('Bấm nút Chia sẻ (iPhone đời mới để trong nút ⋯ ở góc dưới), chọn <b>Xem thêm</b> nếu có, rồi <b>Thêm vào MH chính</b>.'); else if (saf) b.push('Trên thanh menu, chọn <b>Tệp</b> rồi <b>Thêm vào Dock</b>.'); else if (!moiCai) b.push('Mở menu ⋮ của trình duyệt, chọn <b>Thêm vào màn hình chính</b> hoặc <b>Cài đặt ứng dụng</b>.');
  if (b.length && rieng && coDuLieu()) b.push('Mở app vừa cài, vào Tiến bộ và nhập bản sao.');
  o.innerHTML = `<details class="the kem cai"><summary>Cài trang này như một app</summary><p>${rieng ? 'Safari có thể xóa dữ liệu của trang nếu bạn dùng Safari 7 ngày mà không ghé lại đây. Cài thành app thì tránh được chuyện đó, và mở được cả khi mất mạng.' : 'Mở nhanh từ màn hình chính, và dùng được cả khi mất mạng.'}</p>${b.length ? `<ol class="so-buoc">${b.map(t => `<li>${t}</li>`).join('')}</ol>` : ''}<p class="nut-nhom">${moiCai ? '<button class="nut" id="cai-ngay">Cài ngay</button>' : ''}<button class="nut trang" id="an-cai">Đừng nhắc nữa</button></p></details>`;
  if (moiCai) $('#cai-ngay').onclick = async () => { const m = moiCai; moiCai = null; m.prompt(); await m.userChoice.catch(() => {}); veCai(); };
  $('#an-cai').onclick = () => { ghiO(KHOA_CAI, '1'); veCai(); };
}

/* ───── Chạy không cần mạng và tự lấy bản mới (sw.js). Trên máy phát triển chỉ bật khi thêm ?sw vào địa chỉ ───── */
if ('serviceWorker' in navigator && (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /[?&]sw\b/.test(location.search))) {
  navigator.serviceWorker.addEventListener('message', e => {
    const ban = $('meta[name=ban]').content;
    if (!e.data || !e.data.ban || e.data.ban === ban || $('#ban-moi')) return;
    document.body.insertAdjacentHTML('beforeend', '<div id="ban-moi" role="status"><span>Trang có bản mới.</span> <button class="nut" type="button">Tải lại</button></div>');
    $('#ban-moi button').onclick = () => location.reload();
  });
  navigator.serviceWorker.startMessages();
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); })).catch(() => {});
}
