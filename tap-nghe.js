/* Phòng tập Listening: nghe số và tên, đi trên bản đồ. Câu nào cũng tự sinh, đọc bằng giọng có sẵn trên máy.
   Số và ngày giờ viết thành chữ trước khi đọc, chữ cái viết hoa cách nhau bằng dấu phẩy, để giọng nào cũng đọc giống nhau. */
const DON_VI = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const HANG_CHUC = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const docSo = n => n < 20 ? DON_VI[n] : n < 100 ? HANG_CHUC[Math.floor(n / 10)] + (n % 10 ? '-' + DON_VI[n % 10] : '') : n < 1000 ? `${DON_VI[Math.floor(n / 100)]} hundred${n % 100 ? ' and ' + docSo(n % 100) : ''}` : `${docSo(Math.floor(n / 1000))} thousand${n % 1000 ? (n % 1000 < 100 ? ' and ' : ', ') + docSo(n % 1000) : ''}`;
const THU_TU_SO = { one: 'first', two: 'second', three: 'third', five: 'fifth', eight: 'eighth', nine: 'ninth', twelve: 'twelfth' };
const docThuTu = n => docSo(n).replace(/[a-z]+$/, w => THU_TU_SO[w] || (w.endsWith('y') ? w.slice(0, -1) + 'ieth' : w + 'th'));
const THANG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/* Đọc từng ký tự: hai ký tự giống nhau đứng cạnh thì đọc double, số 0 đọc oh */
const docTung = s => { const ra = []; for (let i = 0; i < s.length; i++) { const c = /\d/.test(s[i]) ? (s[i] === '0' ? 'oh' : DON_VI[+s[i]]) : s[i].toUpperCase(); if (s[i] === s[i + 1]) { ra.push('double ' + c); i++; } else ra.push(c); } return ra.join(', '); };
const CAP_SO = [13, 14, 15, 16, 17, 18, 19]; // mỗi số đi với số chục của nó: 13 và 30
const HO = ['Aldridge', 'Barrett', 'Beaumont', 'Bradshaw', 'Brennan', 'Carey', 'Cavanagh', 'Chapman', 'Cheevers', 'Clifford', 'Coates', 'Daley', 'Deveraux', 'Eastwick', 'Edgerton', 'Fairley', 'Feeney', 'Gallagher', 'Garvey', 'Geraghty', 'Gifford', 'Hadley', 'Haywood', 'Hewitt', 'Iveson', 'Jarvis', 'Jeffries', 'Jennings', 'Keating', 'Kingsley', 'Lacey', 'Leighton', 'Maddox', 'Mayhew', 'McKenna', 'Mercer', 'Neville', 'Nuttall', 'Oakley', 'Paisley', 'Pemberton', 'Pickering', 'Quigley', 'Ramsey', 'Redgrave', 'Rowley', 'Sawyer', 'Seymour', 'Sheehan', 'Tierney', 'Trevino', 'Underhill', 'Vickers', 'Wainwright', 'Weatherby', 'Whitlock', 'Wycliffe', 'Yardley', 'Yeats', 'Zeller'];
const KIEU_NGHE = { sdt: 'Số điện thoại', gia: 'Giá tiền', ngay: 'Ngày tháng', gio: 'Giờ', ma: 'Mã, bưu điện', ten: 'Tên đánh vần' };
const chonCap = () => bocNang(CAP_SO, n => 1 + mucNham('n:' + n));
const chonChu = () => bocNang([...'ABCDEFGHIJKLMNPRSTUVWXYZ'], c => ('AEIGJBPVMN'.includes(c) ? 2 : 1) + 2 * mucNham('c:' + c));

/* Sinh một giá trị: { a: đáp án, doc: cách đọc, bay: { a, doc } giá trị dễ nhầm, khoa: thứ đang tập } */
function sinhGiaTri(k) {
  if (k === 'sdt') { const s = boc([...'23456789']) + Array.from({ length: 7 }, () => Math.floor(rng() * 10)).join(''), doi = i => s.slice(0, i) + (+s[i] + 1 + Math.floor(rng() * 8)) % 10 + s.slice(i + 1), t = doi(6 + Math.floor(rng() * 2)), d = x => `${docTung(x.slice(0, 4))}. ${docTung(x.slice(4))}`; return { a: s, doc: d(s), bay: { a: t, doc: d(t) }, khoa: [] }; }
  if (k === 'gia') {
    const c = chonCap(), chuc = (c - 10) * 10, dao = rng() < .5, [x, y] = dao ? [c, chuc] : [chuc, c], kieu = boc(['chan', 'tram', 'le']), tram = 1 + Math.floor(rng() * 9), xu = boc([20, 25, 50, 75, 99]);
    const t = v => kieu === 'chan' ? { a: String(v), doc: `${docSo(v)} pounds` } : kieu === 'tram' ? { a: String(tram * 100 + v), doc: `${docSo(tram * 100 + v)} pounds` } : { a: `${v}.${xu}`, doc: `${docSo(v)} pounds ${docSo(xu)}` };
    return { ...t(x), bay: t(y), khoa: ['n:' + c] };
  }
  if (k === 'ngay') {
    const co30 = rng() < .55 || mucNham('n:13') > 0, m = Math.floor(rng() * 12), ng = co30 ? boc([13, 30]) : 1 + Math.floor(rng() * 28), n = m === 1 && ng === 30 ? 13 : ng, b = co30 && m !== 1 ? 43 - n : n > 10 ? n - 1 : n + 10, kieu = rng() < .6;
    const t = v => ({ a: `${v} ${THANG[m]}`, doc: kieu ? `the ${docThuTu(v)} of ${THANG[m]}` : `${THANG[m]} the ${docThuTu(v)}` }); return { ...t(n), bay: t(b), khoa: co30 ? ['n:13'] : [] };
  }
  if (k === 'gio') {
    const h = 1 + Math.floor(rng() * 12), sau = h % 12 + 1, t = (g, p, doc) => ({ a: `${g}.${String(p).padStart(2, '0')}`, doc }), kieu = boc(['cap', 'kem', 'hon', 'ruoi']);
    if (kieu === 'cap') { const c = bocNang([14, 15], n => 1 + mucNham('n:' + n)), dao = rng() < .5, f = v => t(h, v, `${docSo(h)} ${docSo(v)}`); return { ...f(dao ? c : (c - 10) * 10), bay: f(dao ? (c - 10) * 10 : c), khoa: ['n:' + c] }; }
    if (kieu === 'ruoi') return { ...t(h, 30, `half past ${docSo(h)}`), bay: t(sau, 30, `half past ${docSo(sau)}`), khoa: [] };
    const p = boc([5, 10, 15, 20, 25]), chu = p === 15 ? 'quarter' : docSo(p), hon = t(h, p, `${chu} past ${docSo(h)}`), kem = t(h, 60 - p, `${chu} to ${docSo(sau)}`);
    return kieu === 'hon' ? { ...hon, bay: t(sau, p, `${chu} past ${docSo(sau)}`), khoa: [] } : { ...kem, bay: hon, khoa: ['gio:kem'] };
  }
  if (k === 'ma') { const t = [chonChu() + chonChu() + Math.floor(1 + rng() * 9), Math.floor(1 + rng() * 9) + chonChu() + chonChu()], d = x => x.map(docTung).join('. '), a = t.join(' '); return { a, doc: d(t), bay: null, khoa: [...a].filter(c => /[A-Z]/.test(c)).map(c => 'c:' + c) }; }
  const h = bocNang(HO, x => 1 + [...x.toUpperCase()].reduce((a, c) => a + mucNham('c:' + c), 0)); return { a: h, doc: `${h}. That’s ${docTung(h)}`, bay: null, khoa: [...h.toUpperCase()].map(c => 'c:' + c) };
}
/* Khung câu: [nhãn trên form, câu nói]. Câu có đổi ý thì giá trị đầu là bẫy */
const KHUNG_NGHE = {
  sdt: [['Contact number', 'The best number to reach me on is #.'], ['Phone', 'You can call the office on #.'], ['Mobile', 'My number is #.']],
  gia: [['Cost per person', 'It comes to # for each person.'], ['Deposit', 'We ask for a deposit of #.'], ['Monthly fee', 'The monthly fee is #.']],
  ngay: [['Start date', 'The course begins on #.'], ['Date of visit', 'We’re planning to come on #.'], ['Closing date', 'You need to apply by #.']],
  gio: [['Meeting time', 'Let’s meet at #.'], ['Bus leaves at', 'The bus leaves at #.'], ['Opening time', 'The doors open at #.']],
  ma: [['Postcode', 'The postcode is #.'], ['Booking reference', 'Your booking reference is #.']],
  ten: [['Surname', 'My surname is #.'], ['Name of manager', 'Ask for the manager. The name is #.'], ['Street name', 'The street is called #.']],
};
const DOI_Y = ['Oh no, sorry, I’m looking at the old list. It’s actually #.', 'Wait, that was last year. This year it’s #.', 'Actually, let me check. No, it should be #.', 'Hold on, that’s changed. It’s now #.'];
function sinhCauNghe(k, doi) {
  const v = sinhGiaTri(k), [nhan, cau] = boc(KHUNG_NGHE[k]), d = doi && v.bay, noi = d ? `${cau.replace('#', v.bay.doc)} ${boc(DOI_Y).replace('#', v.doc)}` : cau.replace('#', v.doc);
  return { k, nhan, noi, a: v.a, bay: d ? v.bay.a : '', khoa: v.khoa };
}
/* Đưa câu trả lời về một dạng để so. Ngày nhận 13 March, March 13, 13th of March, 13/3. Giờ nhận 8.45, 8:45, 08.45 */
function chuanNghe(k, s) {
  const t = String(s).trim().toLowerCase().replace(/\s+/g, ' ');
  if (k === 'ngay') {
    const so = t.match(/^(\d{1,2})\s*[/.-]\s*(\d{1,2})$/); if (so) return `${+so[1]} ${+so[2]}`;
    const n = (t.match(/\d{1,2}/) || [])[0], c = t.replace(/\d{1,2}(st|nd|rd|th)?/, '').replace(/\b(the|of)\b/g, '').replace(/[.,\s]/g, ''), m = THANG.findIndex(x => x.toLowerCase() === c || (c.length > 2 && c.length < 5 && x.toLowerCase().startsWith(c))); return n && m >= 0 ? `${+n} ${m + 1}` : t;
  }
  if (k === 'gio') { const m = t.replace(/\s*(am|pm|a\.m\.|p\.m\.|o['’]clock)$/, '').match(/^0?(\d{1,2})\s*[.:h]?\s*(\d{2})?$/); return m ? `${+m[1]}.${m[2] || '00'}` : t; }
  if (k === 'gia') { const g = t.replace(/[£$,\s]|pounds?/g, ''); return /^\d+(\.\d+)?$/.test(g) ? String(+g) : g; }
  return t.replace(/[\s-]/g, '');
}
const dungNghe = (c, v) => chuanNghe(c.k, v) === chuanNghe(c.k, c.a);
/* So từng ký tự: trả về [[ký tự, 'co' | 'thieu' | 'thua']…] */
function soKyTu(a, b) {
  const x = [...a], y = [...b], L = Array.from({ length: x.length + 1 }, () => Array(y.length + 1).fill(0)), giong = (i, j) => x[i].toLowerCase() === y[j].toLowerCase();
  for (let i = x.length - 1; i >= 0; i--) for (let j = y.length - 1; j >= 0; j--) L[i][j] = giong(i, j) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const ra = []; let i = 0, j = 0; while (i < x.length || j < y.length) { if (i < x.length && j < y.length && giong(i, j)) { ra.push([x[i], 'co']); i++; j++; } else if (j < y.length && (i >= x.length || L[i][j + 1] >= L[i + 1][j])) ra.push([y[j++], 'thua']); else ra.push([x[i++], 'thieu']); } return ra;
}
const veKyTu = (a, b) => soKyTu(a, b).map(([c, k]) => k === 'co' ? sach(c) : k === 'thua' ? `<del>${sach(c)}</del>` : `<ins>${sach(c)}</ins>`).join('');
/* Sai thì tăng mức nhầm đúng thứ đã nhầm, đúng thì giảm dần */
function chinhNham(c, v, dung) {
  doiNham('l:' + c.k, dung ? -1 : 1);
  if (c.k === 'ma' || c.k === 'ten') { const hut = dung ? [] : soKyTu(c.a.replace(/\s/g, ''), v.replace(/\s/g, '')).filter(x => x[1] === 'thieu').map(x => x[0].toUpperCase()).filter(x => /[A-Z]/.test(x)); [...new Set(c.khoa)].forEach(k => doiNham(k, hut.includes(k.slice(2)) ? 2 : -1)); } else c.khoa.forEach(k => doiNham(k, dung ? -1 : 2));
}
const buocNghe = (c, v) => c.bay && chuanNghe(c.k, v) === chuanNghe(c.k, c.bay) ? 3 : c.k === 'ma' || c.k === 'ten' ? 1 : 2;
function luotNghe(n = 8) { const ks = Object.keys(KIEU_NGHE), ds = tron(ks); while (ds.length < n) ds.push(bocNang(ks, k => 1 + mucNham('l:' + k))); let doi = 0; return tron(ds.slice(0, n)).map(k => sinhCauNghe(k, k !== 'ma' && k !== 'ten' && (doi++ % 2 === 0))); }

const giongMoi = () => ({ A: ['', boc(['f', 'm']), boc(['GB', 'GB', 'AU', 'US'])] });
const khongLoa = () => san('<p class="rut">Trình duyệt này không có giọng đọc tiếng Anh. Thử Chrome, Edge hoặc Safari.</p>');
function tapNgheSo() {
  const hay = Object.keys(NK.nham).filter(k => /^[nc]:/.test(k)).sort((a, b) => mucNham(b) - mucNham(a)).slice(0, 4).map(k => k[0] === 'n' ? `${k.slice(2)} và ${(k.slice(2) - 10) * 10}` : `chữ ${k.slice(2)}`);
  khungTap('nghe-so', '8 câu, khoảng 4 phút. Gõ đúng thứ bạn nghe được.', `<p>Mỗi câu là một ô trong form ở Section 1. Có câu người nói sẽ đổi ý giữa chừng, lúc đó chỉ lấy ý sau.</p>${hay.length ? `<p class="rut">Đang ra nhiều hơn vì bạn hay nhầm: <b>${hay.join(', ')}</b>.</p>` : ''}<p class="nut-nhom"><button class="nut" id="vao">Bắt đầu</button></p>`);
  if (!loa.co) return khongLoa();
  $('#vao').onclick = () => {
    const ds = luotNghe(), luc = Date.now(), sai = {}; let dung = 0, motLan = 0;
    const cau = i => {
      if (i === ds.length) { const loi = Object.entries(sai).map(([b, n]) => ['listening-section-1', b, n]); loi.forEach(([d, b, n]) => ghiLoiTap(d, b, n)); ghiLuot('nghe-so', ds.length, dung, (Date.now() - luc) / 1000); return ketLuot('nghe-so', `${dung}/${ds.length}`, dung === ds.length ? (motLan === dung ? 'Đúng hết, và lần nào cũng chỉ nghe một lượt.' : `Đúng hết, trong đó ${motLan} câu chỉ nghe một lượt.`) : `${motLan} câu đúng ngay lượt nghe đầu. Thứ bạn vừa nhầm sẽ ra nhiều hơn ở lượt sau.`, loi, () => { tapNgheSo(); $('#vao').click(); }); }
      const c = ds[i], vai = giongMoi(); let lan = 0;
      const o = san(`${thanhCau(i, ds.length)}<form class="the-on o-nghe" autocomplete="off"><p class="nut-nhom"><button type="button" class="nut" id="nghe-o">Nghe</button></p><label class="tra-loi"><span lang="en">${c.nhan}</span>${c.k === 'gia' ? ' (£)' : ''} <input id="tl" autocapitalize="off" autocorrect="off" spellcheck="false"${/sdt/.test(c.k) ? ' inputmode="numeric"' : c.k === 'gia' ? ' inputmode="decimal"' : ''}></label>${c.k === 'ngay' ? '<p class="ghi-chu">Viết kiểu 5 May.</p>' : c.k === 'gio' ? '<p class="ghi-chu">Viết kiểu 7.05.</p>' : ''}<p class="nut-nhom"><button class="nut" id="xem">Kiểm tra</button></p><div class="kq-tap" role="status"></div></form>`);
      const nghe = () => { lan++; $('#nghe-o').textContent = 'Nghe lại'; loa.doc([['A', c.noi]], vai, { toc: .95 }); }; $('#nghe-o').onclick = nghe; nghe(); $('#tl').focus({ preventScroll: true });
      let xong = false; $('form', o).onsubmit = e => {
        e.preventDefault(); if (xong) { loa.tat(); return cau(i + 1); } const v = $('#tl').value.trim(); if (!v) { $('.kq-tap').innerHTML = '<p>Gõ thử đã, chưa chắc cũng được. Đi thi không trừ điểm câu sai.</p>'; return; }
        xong = true; const d = dungNghe(c, v), b = d ? -1 : buocNghe(c, v); if (d) { dung++; if (lan === 1) motLan++; } else sai[b] = (sai[b] || 0) + 1; chinhNham(c, v, d); luuNK(); $('#tl').readOnly = true;
        $('.kq-tap').innerHTML = `<div class="phan-hoi ${d ? 'tot' : ''}"><p><b>${d ? 'Đúng.' : 'Chưa đúng.'}</b> ${d ? `<b>${sach(c.a)}</b>` : `<span class="so-khac ky-tu">${veKyTu(c.a, v)}</span>`}</p>${d ? '' : `<p>${b === 3 ? 'Bạn ghi giá trị đầu, trước khi người nói đổi ý.' : 'Gạch đỏ là ký tự thừa, nền xanh là ký tự đúng bị thiếu.'}</p>`}<p class="dc" lang="en">“${sach(c.noi)}”</p></div>`; $('#xem').textContent = i + 1 < ds.length ? 'Câu tiếp' : 'Xem kết quả'; $('#xem').focus({ preventScroll: true });
      };
    }; cau(0);
  };
}

/* ───── Đi trên bản đồ ─────
   Một đường chính dọc giữa bản đồ và ba đường ngang. Mỗi nhánh đường có hai nhà ở mỗi bên, tổng cộng 24 chỗ.
   Chỗ: { h: hàng 0 (dưới cùng) tới 2, b: -1 nhánh trái bản đồ / 1 nhánh phải, p: -1 phía trên đường / 1 phía dưới, x: 0 gần đường chính / 1 cuối đường } */
const HANG_Y = [470, 300, 130], toaDo = o => [300 + o.b * (o.x ? 210 : 68), HANG_Y[o.h] + o.p * 46], maO = o => [o.h, o.b, o.p, o.x].join();
const MOI_O = [0, 1, 2].flatMap(h => [-1, 1].flatMap(b => [-1, 1].flatMap(p => [0, 1].map(x => ({ h, b, p, x })))));
const THU_RE = ['first', 'second', 'third'], MOC_TEN = ['Café', 'Bank', 'Library', 'Cinema', 'Bakery', 'Museum'], DIEM_DEN = ['the ticket office', 'the art studio', 'the gift shop', 'the first-aid room', 'the bike hire', 'the information desk', 'the children’s play area', 'the staff car park'];
/* Đang đi hướng dọc v (-1 lên, 1 xuống): rẽ sang nhánh b là trái hay phải. Đang đi trên nhánh b: nhà ở phía p là bên trái hay phải */
const reBen = (v, b) => (v === -1) === (b === -1) ? 'left' : 'right', nhaBen = (b, p) => (b === -1) === (p === 1) ? 'left' : 'right';
function sinhBanDo(muc) {
  const v = muc === 1 ? -1 : muc === 2 ? 1 : boc([-1, 1]), a = boc(MOI_O), kieu = muc < 3 ? 'dem' : boc(['cuoi', 'doi', 'truoc', 'truoc']);
  const d = kieu === 'cuoi' ? { ...a, x: 1 } : kieu === 'truoc' ? { ...a, x: 0 } : { ...a }, n = v === -1 ? d.h : 2 - d.h, re = reBen(v, d.b), nha = nhaBen(d.b, d.p), ten = boc(DIEM_DEN);
  // Chữ cái đặt ở đích và các chỗ dễ nhầm: ngược nhánh, bên kia đường, nhà bên cạnh, hàng khác
  const gan = [d, { ...d, x: 1 - d.x }, { ...d, b: -d.b }, { ...d, b: -d.b, p: -d.p }, { ...d, h: (d.h + 1) % 3 }, { ...d, h: (d.h + 2) % 3 }], doi = { ...d, p: -d.p }; if (kieu !== 'doi') gan.push(doi);
  const co = new Set(gan.map(maO)), con = tron(MOI_O.filter(o => !co.has(maO(o)) && maO(o) !== maO(doi))); while (gan.length < 8) gan.push(con.pop());
  const chu = tron([...'ABCDEFGH']), o = gan.map((g, i) => ({ ...g, c: chu[i] })), mocTen = tron(MOC_TEN), moc = (kieu === 'doi' ? [doi, con.pop(), con.pop()] : [con.pop(), con.pop(), con.pop()]).map((g, i) => ({ ...g, t: mocTen[i] }));
  const vao = boc([`To get to ${ten}, start at the entrance and go straight ahead.`, `From the entrance, walk straight along the main road to find ${ten}.`]), qua = n && rng() < .5 ? ` Go past the ${n === 1 ? 'first turning' : 'first two turnings'}.` : '', reCau = ` Take the ${THU_RE[n]} turning on the ${re}.`;
  const cuoi = kieu === 'dem' ? ` It’s the ${THU_RE[d.x]} building on your ${nha}.` : kieu === 'cuoi' ? ` It’s at the far end of that street, on your ${nha}.` : kieu === 'doi' ? ` It’s directly opposite the ${moc[0].t.toLowerCase()}.` : '';
  // Trước hay sau ngã rẽ tính theo chiều đang đi: đi lên thì phía dưới đường là trước
  const truoc = (v === -1) === (d.p === 1), noi = kieu === 'truoc' ? `${vao} Don’t turn off the main road. It’s on your ${re}, just ${truoc ? 'before' : 'after'} the ${THU_RE[n]} turning.` : vao + qua + reCau + cuoi;
  const y0 = v === -1 ? 585 : 15, [tx, ty] = toaDo(d), duong = kieu === 'truoc' ? [[300, y0], [300, ty]] : [[300, y0], [300, HANG_Y[d.h]], [tx, HANG_Y[d.h]]];
  const xuong = v === 1 ? ' Bạn đang đi xuống, nên trái phải ngược với lúc nhìn bản đồ.' : '', vi = { left: 'trái', right: 'phải' };
  const giai = kieu === 'truoc' ? [`Đi thẳng trên đường chính, ${truoc ? `dừng ngay trước ngã rẽ thứ ${n + 1}` : `vừa qua ngã rẽ thứ ${n + 1} thì dừng`}.`, `Nhìn sang bên ${vi[re]}.${xuong}`] : [`Đi thẳng tới ngã rẽ thứ ${n + 1}.`, `Rẽ ${vi[re]}.${xuong}`, kieu === 'dem' ? `Nhà thứ ${d.x + 1} bên ${vi[nha]} của bạn.` : kieu === 'cuoi' ? `Đi tới cuối đường, nhà bên ${vi[nha]}.` : `Tìm ${moc[0].t}, đích nằm ngay bên kia đường.`];
  return { muc, v, kieu, o, moc, dap: o[0].c, noi, duong, giai };
}
const veBanDoTap = m => `<svg viewBox="0 0 600 600" class="ban-do-tap" role="group" aria-label="Bản đồ, chọn một điểm từ A tới H"><rect width="600" height="600" rx="18" fill="#f3fbec"/><g stroke="#e6d9bd" stroke-width="30" stroke-linecap="round"><line x1="300" y1="20" x2="300" y2="580"/>${HANG_Y.map(y => `<line x1="30" x2="570" y1="${y}" y2="${y}"/>`).join('')}</g><g class="vao-cong" transform="translate(300 ${m.v === -1 ? 578 : 22})"><circle r="17" fill="#5b3fc4"/><path d="M0 ${m.v * 9}L-8 ${-m.v * 6}L8 ${-m.v * 6}Z" fill="#fff"/><text x="26" y="6" text-anchor="start" font-weight="700">Entrance</text></g><g id="duong-di"></g>${m.moc.map(g => { const [x, y] = toaDo(g); return `<rect x="${x - 47}" y="${y - 21}" width="94" height="42" rx="9" fill="#ffe9a8" stroke="#1c1930" stroke-width="2"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-weight="700">${g.t}</text>`; }).join('')}${m.o.map(g => { const [x, y] = toaDo(g); return `<g class="o-chon" role="button" tabindex="0" data-c="${g.c}" aria-label="Điểm ${g.c}"><rect x="${x - 47}" y="${y - 28}" width="94" height="56" fill="transparent"/><rect class="nen" x="${x - 26}" y="${y - 22}" width="52" height="44" rx="10"/><text x="${x}" y="${y + 8}" text-anchor="middle" font-weight="700" class="chu-cai">${g.c}</text></g>`; }).join('')}</svg>`;
/* Chọn ngược nhánh hoặc ngược bên là nhầm trái phải (bước 2 của note), còn lại là nhầm từ chỉ vị trí (bước 3) */
const buocBanDo = (m, c) => { const a = m.o[0], x = m.o.find(g => g.c === c); return x.h === a.h && x.x === a.x ? 1 : 2; };
function tapBanDo() {
  const dat = [1, 2, 3].map(k => luotTap('ban-do-' + k).slice(-1)[0]), goi = dat[1] && dat[1].dung > 3 ? 3 : dat[0] && dat[0].dung > 3 ? 2 : 1, MUC_BD = ['Đi lên', 'Đi xuống', 'Đối diện, ngay trước, cuối đường'];
  khungTap('ban-do', '5 bản đồ, khoảng 4 phút. Nghe hết câu rồi mới bấm.', `<div class="lua ngang" role="radiogroup" aria-label="Mức">${MUC_BD.map((t, i) => `<label><input type="radio" name="muc" value="${i + 1}"${i + 1 === goi ? ' checked' : ''}><span>${i + 1}. ${t}${dat[i] ? ` (${dat[i].dung}/5)` : ''}</span></label>`).join('')}</div><p>Đặt ngón tay ở Entrance rồi đi theo từng câu. Đúng từ 4/5 thì lên mức sau.</p><p class="nut-nhom"><button class="nut" id="vao">Bắt đầu</button></p>`);
  if (!loa.co) return khongLoa();
  $('#vao').onclick = () => {
    const muc = +$('[name=muc]:checked').value, luc = Date.now(), sai = {}; let dung = 0;
    const cau = i => {
      if (i === 5) {
        const loi = Object.entries(sai).map(([b, n]) => ['listening-map', b, n]); loi.forEach(([d, b, n]) => ghiLoiTap(d, b, n)); NK.tap.push({ i: Date.now() - 1, d: ngay(), k: 'ban-do-' + muc, n: 5, dung, giay: 0 }); ghiLuot('ban-do', 5, dung, (Date.now() - luc) / 1000);
        return ketLuot('ban-do', `${dung}/5`, dung > 3 ? (muc < 3 ? `Qua mức ${muc} rồi, lượt sau thử mức ${muc + 1}.` : 'Bạn đi vững cả ba mức.') : 'Tập lại mức này thêm lượt nữa. Nhớ tưởng tượng mình đang đi trên đường.', loi, () => { tapBanDo(); $('#vao').click(); });
      }
      const m = sinhBanDo(muc), vai = giongMoi(); let xong = false;
      san(`${thanhCau(i, 5, 'Bản đồ')}<p class="nut-nhom"><button type="button" class="nut" id="nghe-o">Nghe lại</button></p><figure class="ban-do khung-bd">${veBanDoTap(m)}</figure><div class="kq-tap" role="status"></div><p class="nut-nhom" id="tiep-o" hidden><button class="nut" id="tiep">${i < 4 ? 'Bản đồ tiếp' : 'Xem kết quả'}</button></p>`);
      const nghe = () => loa.doc([['A', m.noi]], vai, { toc: .92 }); $('#nghe-o').onclick = nghe; nghe(); $('.khung-bd').scrollIntoView({ block: 'nearest' }); // thấy cả điểm Entrance ngay từ đầu
      const chon = g => {
        if (xong) return; xong = true; const c = g.dataset.c, d = c === m.dap; if (d) dung++; else { const b = buocBanDo(m, c); sai[b] = (sai[b] || 0) + 1; }
        document.querySelectorAll('.o-chon').forEach(x => { x.removeAttribute('tabindex'); x.classList.toggle('dung', x.dataset.c === m.dap); x.classList.toggle('sai', x === g && !d); });
        $('.kq-tap').innerHTML = `<div class="phan-hoi ${d ? 'tot' : ''}"><p><b>${d ? 'Đúng.' : `Chưa đúng, đáp án là ${m.dap}.`}</b></p><ol class="so-buoc">${m.giai.map(t => `<li>${t}</li>`).join('')}</ol><p class="dc" lang="en">“${m.noi}”</p></div>`;
        const g2 = $('#duong-di'), nhanh = matchMedia('(prefers-reduced-motion: reduce)').matches; m.duong.slice(1).forEach((q, k) => setTimeout(() => { if (g2.isConnected) g2.innerHTML = `<polyline points="${m.duong.slice(0, k + 2).map(z => z.join()).join(' ')}" fill="none" stroke="#5b3fc4" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 13"/>`; }, nhanh ? 0 : 250 + k * 700));
        $('#tiep-o').hidden = false; $('#tiep').onclick = () => { loa.tat(); cau(i + 1); }; $('#tiep').focus({ preventScroll: true }); $('#tiep').scrollIntoView({ block: 'nearest' });
      };
      document.querySelectorAll('.o-chon').forEach(g => { g.onclick = () => chon(g); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chon(g); } }; });
    }; cau(0);
  };
}
