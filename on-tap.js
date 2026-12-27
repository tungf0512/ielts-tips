/* Ôn tập: một khuôn thẻ chung cho mọi sổ, và hàng đợi Ôn 10 phút trộn tất cả.
   Khóa của thẻ là `loại|mã`. Lịch ôn của Lỗi hay vướng nằm ngay trong NK.loi, của các thẻ khác nằm trong NK.on:
   { bac: đang ở mốc nào của KHOANG, han: ngày ôn, q: số lần quên, m: ngày ôn lần đầu, luc, xong?, dau?: ngày nhớ được đầu tiên trong chuỗi nhớ (chỉ note) } */
const KHOA_ON = 'ielts-on-10', TRAN_ON = 600, MOI_MOI_NGAY = 5;
const tachThe = k => { const i = k.indexOf('|'); return [k.slice(0, i), k.slice(i + 1)]; };
const lichThe = k => { const [l, id] = tachThe(k); return l === 'loi' ? NK.loi[id] : NK.on[k]; };
const conThe = k => { const [l, id] = tachThe(k); return !!THE[l] && THE[l].co(id); };
const chuaOn = k => !k.startsWith('loi|') && !(lichThe(k) || {}).m;
const denLuot = k => { const c = lichThe(k); return !c || (!c.xong && c.han <= ngay()); };

/* Ghi kết quả một lần ôn. Ôn sớm mà nhớ thì giữ nguyên lịch, quên thì lúc nào cũng về mốc đầu */
function ghiOn(k, nho) {
  const [l, id] = tachThe(k), c = lichThe(k) || (NK.on[k] = { bac: 0, han: ngay(), q: 0 }), toi = c.han <= ngay();
  const n = NK.ngayOn[ngay()] || [0, 0]; NK.ngayOn[ngay()] = [n[0] + 1, n[1] + !!nho];
  c.luc = Date.now(); if (l !== 'loi' && !c.m) c.m = ngay();
  if (!nho) { c.bac = 0; c.han = ngay(1); c.q = (c.q || 0) + 1; delete c.xong; }
  else if (toi && !c.xong) { c.bac++; if (c.bac >= KHOANG.length) c.xong = true; else c.han = ngay(KHOANG[c.bac]); }
  if (l === 'note') { // đã thuộc = nhớ đủ hai lần, cách nhau từ 3 ngày
    if (!nho) { delete c.dau; thuoc.delete(id); } else { c.dau = c.dau || ngay(); if (cachNgay(c.dau, ngay()) >= 3) thuoc.add(id); }
    luu();
  }
  luuNK();
}

/* ───── Xếp hàng ───── */
const quenNhieu = k => { const c = lichThe(k); return Math.min(cachNgay(c.han, ngay()), 14) + (k.startsWith('loi|') ? 2 * Math.min(tongSai(c), 5) : 3 * (c.q || 0)); };
const moiHomNay = () => Object.values(NK.on).filter(c => c.m === ngay()).length;
/* Thẻ chưa ôn lần nào: thẻ tự lưu đi trước, rồi tới note xen với cặp có sẵn. Luôn chừa một chỗ để note không bị thẻ tự lưu lấn hết */
function theMoi() {
  const cua = ['cau', 'sua', 'pp'].flatMap(l => THE[l].ds()).filter(k => !/^pp\|k/.test(k) && chuaOn(k) && denLuot(k)).sort((a, b) => ((lichThe(a) || {}).han || '').localeCompare((lichThe(b) || {}).han || ''));
  const daHoc = new Set([...thuoc, ...Object.keys(NK.loi).map(k => tachKhoa(k)[0]), ...LUYEN.filter(x => daLam[x.id]).map(x => x.bai)]);
  const note = BAI.filter(b => daHoc.has(b.id)).map(b => 'note|' + b.id).filter(chuaOn), kho = NK.tatKho ? [] : KHO_PP.filter(c => chuaOn('pp|' + c.id)).sort((a, b) => !!daLam[b.bai] - !!daLam[a.bai]).map(c => 'pp|' + c.id), xen = [];
  while (kho.length || note.length) xen.push(...note.splice(0, 1), ...kho.splice(0, 2));
  return [...cua.slice(0, 4), ...xen.slice(0, 1), ...cua.slice(4), ...xen.slice(1)];
}
const tatCaThe = () => Object.keys(THE).flatMap(l => THE[l].ds());
const theToiHan = () => tatCaThe().filter(k => !chuaOn(k) && denLuot(k));
/* Thẻ quá hạn lâu và hay quên đi trước, các loại xen nhau, cứ hai thẻ cũ thì một thẻ mới */
function hangDoi() {
  const nhom = {}; theToiHan().sort((a, b) => quenNhieu(b) - quenNhieu(a)).forEach(k => (nhom[tachThe(k)[0]] = nhom[tachThe(k)[0]] || []).push(k));
  const cu = []; while (Object.values(nhom).some(n => n.length)) Object.values(nhom).forEach(n => n.length && cu.push(n.shift()));
  const moi = theMoi().slice(0, Math.max(0, MOI_MOI_NGAY - moiHomNay())), ra = [];
  while (cu.length || moi.length) ra.push(...cu.splice(0, 2), ...moi.splice(0, 1));
  return ra;
}
/* Bao nhiêu thẻ vừa trong số giây còn lại. Chỉ báo con số này, không dọa người học bằng cả đống thẻ tồn */
function vuaGio(ds, giay = TRAN_ON) { let n = 0, s = 0; for (const k of ds) { if (s >= giay) break; s += THE[tachThe(k)[0]].giay; n++; } return { n, phut: Math.max(1, Math.round(Math.min(s, giay) / 60)) }; }

/* Buổi ôn đang dở, nhớ trong ngày để đóng trang rồi mở lại vẫn tiếp tục */
function docOn() { try { const x = JSON.parse(docO(KHOA_ON)); if (x && x.d === ngay() && Array.isArray(x.ds)) return x; } catch {} return null; }
const luuOn = o => ghiO(KHOA_ON, JSON.stringify(o));
const conOn = o => o.ds.filter(k => conThe(k) && denLuot(k));
/* Tình trạng hôm nay: { dang: đang dở, xong: đã ôn xong, n, phut } */
function onHomNay() {
  const o = docOn(); if (o && o.het) return { xong: true, lam: o.lam, n: 0 };
  if (o && o.lam) { const v = vuaGio(conOn(o), o.tran - o.giay); if (v.n) return { dang: true, ...v }; return { xong: true, lam: o.lam, n: 0 }; }
  const ds = hangDoi(); return ds.length ? vuaGio(ds) : { n: 0 };
}

/* ───── Khuôn thẻ chung ───── */
/* ds: các khóa thẻ, tua: tên trang, phu(): dòng dưới tên, dung(): đã tới lúc dừng chưa, sau(k, nho): sau mỗi thẻ, lui(nho): khi quay lại thẻ trước, xong(): hết thẻ */
function chayThe({ ds, tua, phu, dung = () => false, sau = () => {}, lui = () => {}, xong, moVe = () => {} }) {
  let truoc = null;
  const ve = tieuDiem => {
    while (ds.length && !conThe(ds[0])) ds.shift();
    if (!ds.length || dung()) return xong();
    const k = ds[0], [l, id] = tachThe(k), t = THE[l].mat(id);
    khungNK('on', tua, phu(ds.length), `<section class="the the-on" data-the="${k}"><h3><span class="icon" aria-hidden="true">${THE[l].icon}</span><span class="son ${THE[l].mau}">${t.nhan}</span></h3>${t.truoc}<div id="mat-sau" aria-live="polite" hidden></div><p class="nut-nhom" id="nut-on"><button type="button" class="nut" id="lat">${t.lat || 'Lật thẻ'}</button></p></section>${truoc ? '<p><button type="button" class="nut-chu" id="lui">Bấm nhầm? Quay lại thẻ trước</button></p>' : ''}`);
    const lat = () => {
      const s = t.sau(), o = $('#mat-sau'); o.innerHTML = s.html; o.hidden = false;
      $('#nut-on').innerHTML = `<button type="button" class="nut${s.dung === false ? ' trang' : ''}" id="nho">${t.nho || 'Mình nhớ đúng'}</button><button type="button" class="nut${s.dung === false ? '' : ' trang'}" id="quen">${t.quen || 'Chưa nhớ'}</button>`;
      const cham = nho => { const c = lichThe(k), cu = [c && JSON.stringify(c), thuoc.has(id), JSON.stringify(NK.ngayOn)]; ghiOn(k, nho); ds.shift(); truoc = () => traThe(k, cu, () => { ds.unshift(k); lui(nho); }); sau(k, nho); ve(true); };
      $('#nho').onclick = () => cham(true); $('#quen').onclick = () => cham(false);
      $(s.dung === false ? '#quen' : '#nho').focus({ preventScroll: true });
    };
    $('#lat').onclick = lat; if (t.gan) t.gan(lat);
    if (truoc) $('#lui').onclick = () => { const f = truoc; truoc = null; f(); ve(true); };
    if (tieuDiem) { scrollTo(0, 0); $('#lat').focus({ preventScroll: true }); }
    moVe();
  };
  ve();
}
function traThe(k, [c, th, no], tiep) {
  NK.ngayOn = JSON.parse(no);
  const [l, id] = tachThe(k), o = l === 'loi' ? NK.loi : NK.on, kh = l === 'loi' ? id : k;
  if (c) o[kh] = JSON.parse(c); else delete o[kh];
  if (l === 'note') { th ? thuoc.add(id) : thuoc.delete(id); luu(); }
  luuNK(); tiep();
}

/* ───── Trang Ôn tập ───── */
const nutOn10 = (h, trang) => h.n ? `<a class="nut${trang ? ' trang' : ''} nut-lien-ket" href="#/nhat-ky/on/10">${h.dang ? 'Ôn tiếp' : 'Ôn ngay'}</a>` : '';
const loiOn10 = h => h.dang ? `Đang dở, còn khoảng ${h.n} thẻ.` : h.n ? `Khoảng ${h.n} thẻ, ${h.phut} phút. ${h.phut >= 10 ? 'Đủ 10 phút là dừng, phần còn lại để mai.' : ''}` : h.xong ? `Đã ôn ${h.lam} thẻ hôm nay.` : 'Hôm nay không có thẻ nào cần ôn.';
function nkOn(so = '', id = '') {
  if (so === '10') return on10();
  if (so === 'note' && cuaNote(id)) return onMotNote(id);
  if (THE[so] && id === 'on') return onRieng(so);
  if (so === 'loi') return onRieng('loi');
  if (THE[so]) return THE[so].trang(id);
  const h = onHomNay();
  khungNK('on', 'Ôn tập', 'Mỗi ngày một lượt ngắn, trộn thẻ từ mọi sổ. Nhớ thì lâu mới gặp lại, quên thì mai gặp.', `
  <section class="on-muoi"><div><h2>Ôn 10 phút</h2><p>${loiOn10(h)}</p></div>${nutOn10(h)}</section>
  <h2><span class="son vang">Các sổ</span></h2><ul class="cac-so">${Object.keys(THE).map(l => { const t = THE[l], n = t.ds().filter(k => !chuaOn(k) && denLuot(k)).length; return `<li><span class="icon" aria-hidden="true">${t.icon}</span><div><h3>${l === 'loi' ? t.ten : `<a href="#/nhat-ky/on/${l}">${t.ten}</a>`}</h3><p>${t.ke()}</p></div>${n ? `<a class="nut trang nut-lien-ket" href="#/nhat-ky/on/${l}/on" aria-label="Ôn ${n} thẻ trong ${t.ten}">Ôn ${n} thẻ</a>` : l === 'loi' ? '' : `<a class="nut trang nut-lien-ket" href="#/nhat-ky/on/${l}" aria-label="Mở ${t.ten}">Mở sổ</a>`}</li>`; }).join('')}</ul>`);
}

/* Một buổi 10 phút. Giờ chỉ chạy khi trang đang mở, và mỗi thẻ tính tối đa 3 phút phòng khi bạn đi pha trà */
function on10() {
  let o = docOn(), theGiay = 0; if (o && o.het && o.lam) return ketOn(o);
  if (!o || !o.lam) o = { d: ngay(), giay: 0, tran: TRAN_ON, lam: 0, nho: 0, ds: hangDoi() };
  o.ds = conOn(o);
  if (!o.ds.length && !o.lam) return khungNK('on', 'Ôn 10 phút', '', `<p class="rut">Hôm nay không có thẻ nào cần ôn.${ngayGan()}</p><p class="nut-nhom"><a class="nut nut-lien-ket" href="#/nhat-ky/on">Mở các sổ</a></p>`);
  const hetGio = () => o.giay >= o.tran, chu = () => hetGio() ? 'Hết giờ, làm nốt thẻ này' : `Còn ${phutGiay(o.tran - o.giay)}`;
  const dong = () => { const e = $('#gio-on'); if (!e) return; $('b', e).textContent = chu(); $('i', e).style.width = Math.min(100, o.giay / o.tran * 100) + '%'; };
  luuOn(o); clearInterval(dongHo);
  dongHo = setInterval(() => { if (document.hidden || theGiay >= 180 || hetGio()) return; theGiay++; o.giay++; dong(); if (o.giay % 5 === 0) luuOn(o); }, 1000);
  chayThe({ ds: o.ds, tua: 'Ôn 10 phút', phu: () => `<span id="gio-on"><b></b><span><i></i></span></span>`, dung: hetGio, moVe: () => { theGiay = 0; dong(); },
    sau: (k, nho) => { o.lam++; if (nho) o.nho++; luuOn(o); }, lui: nho => { o.lam--; if (nho) o.nho--; luuOn(o); },
    xong: () => { clearInterval(dongHo); o.het = true; luuOn(o); ketOn(o); main.focus({ preventScroll: true }); } });
}
function ketOn(o) {
  const con = conOn(o).length || hangDoi().length;
  khungNK('on', 'Xong rồi!', '', `<p class="rut">Bạn ôn ${o.lam} thẻ, nhớ ${o.nho}. ${o.lam > o.nho ? 'Thẻ chưa nhớ sẽ quay lại ngày mai.' : 'Nhớ hết luôn!'}</p>${con ? '<p>Vẫn còn thẻ chờ, để mai ôn tiếp cũng được.</p>' : `<p>Hôm nay hết thẻ rồi.${ngayGan()}</p>`}<p class="nut-nhom"><a class="nut nut-lien-ket" href="#/nhat-ky">Về Hôm nay</a>${con ? '<button type="button" class="nut trang" id="them-gio">Ôn thêm 5 phút</button>' : ''}</p>`);
  if (con) $('#them-gio').onclick = () => { delete o.het; o.tran = o.giay + 300; if (!conOn(o).length) o.ds = hangDoi(); luuOn(o); on10(); };
}
const ngayGan = () => { const d = tatCaThe().map(lichThe).filter(c => c && !c.xong && c.han > ngay()).map(c => c.han).sort()[0]; return d ? ` Thẻ gần nhất quay lại ngày ${ngayDep(d)}.` : ''; };

/* Ôn riêng một sổ: hết thẻ tới hạn thì lấy thêm tới 10 thẻ mới */
function onRieng(l) {
  const t = THE[l], cu = t.ds().filter(k => !chuaOn(k) && denLuot(k)).sort((a, b) => quenNhieu(b) - quenNhieu(a)), ds = l === 'loi' ? cu : [...cu, ...t.ds().filter(k => chuaOn(k)).slice(0, Math.max(0, 10 - cu.length))];
  let lam = 0, nho = 0; const ve = l === 'loi' ? '#/nhat-ky/on' : `#/nhat-ky/on/${l}`;
  chayThe({ ds, tua: t.ten, phu: n => `Còn ${n} thẻ. Tự trả lời trước rồi mới lật.`, sau: (k, n) => { lam++; if (n) nho++; }, lui: n => { lam--; if (n) nho--; },
    xong: () => { khungNK('on', t.ten, '', `<p class="rut">${lam ? `Xong ${lam} thẻ, nhớ ${nho}. ${lam > nho ? 'Thẻ chưa nhớ sẽ quay lại ngày mai.' : ''}` : l === 'loi' && !Object.keys(NK.loi).length ? 'Chưa có lỗi nào trong sổ. Làm một bài luyện, hoặc làm đề rồi ghi kết quả, lỗi sẽ tự xuất hiện ở đây.' : `Sổ này chưa có thẻ nào tới hạn.${ngayGan()}`}</p><p class="nut-nhom"><a class="nut nut-lien-ket" href="${ve}">${l === 'loi' ? 'Về Ôn tập' : 'Về sổ'}</a>${l === 'loi' && !lam ? '<a class="nut trang nut-lien-ket" href="#/nhat-ky/ghi">Ghi kết quả</a>' : ''}</p>`); if (lam) main.focus({ preventScroll: true }); } });
}
function onMotNote(id) {
  const k = 'note|' + id, n = cuaNote(id); let nho = null;
  chayThe({ ds: [k], tua: 'Nhớ lại note', phu: () => 'Đừng mở note ra xem trước. Nói thành tiếng hoặc gõ ra đều được.', sau: (_, x) => { nho = x; },
    xong: () => { const c = lichThe(k); khungNK('on', 'Nhớ lại note', '', `<p class="rut">${!nho ? 'Quên là chuyện thường. Đọc lại note một lượt, ngày mai thẻ này quay lại.' : thuoc.has(id) ? `Note ${n.ten} được tính là đã thuộc.` : `Nhớ đủ lần 1. Nhớ thêm một lần nữa từ ngày ${ngayDep(ngay(3, c.dau))} thì note được tính là đã thuộc.`}</p><p class="nut-nhom"><a class="nut nut-lien-ket" href="#/${id}">Mở note</a><a class="nut trang nut-lien-ket" href="#/nhat-ky/on/note">Các note khác</a></p>`); main.focus({ preventScroll: true }); } });
}
