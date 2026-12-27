/* Kiểm tra cả trang trước khi đẩy lên: node kiem-tra/chay.js   (cần Node 22+ và Google Chrome, không cài thêm gì)
   Không ghi số thì chia ba nhóm chạy song song; muốn chạy riêng phần nào thì ghi số, ví dụ: node kiem-tra/chay.js 4 5
   Tự mở Chrome ẩn với hồ sơ tạm, nên không đụng tới dữ liệu thật của bạn. */
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), { spawn, execFileSync } = require('child_process');
const G = path.join(__dirname, '..'), TAM = fs.mkdtempSync(path.join(os.tmpdir(), 'ielts-tips-'));
const CHROME = process.env.CHROME || ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(f => fs.existsSync(f));
const nghi = ms => new Promise(r => setTimeout(r, ms)), hong = []; let so = 0;
const dung = (ten, ok, them) => { so++; if (!ok) { hong.push(ten); console.log('  ✗', ten, them === undefined ? '' : JSON.stringify(them)); } };
const LOAI = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png', webmanifest: 'application/manifest+json', svg: 'image/svg+xml' };

const phan = process.argv.slice(2), lam = n => phan.includes(String(n));
let goc = G, may; // thư mục đang phục vụ
const moMay = cong => new Promise(r => { may = http.createServer((q, s) => {
  let f = path.join(goc, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith('/') || f === goc) f = path.join(f, 'index.html');
  fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { 'content-type': LOAI[f.split('.').pop()] || 'text/plain', 'cache-control': 'max-age=600' }); s.end(e ? '' : d); });
}).listen(cong, '127.0.0.1', () => r(may.address().port)); });
const tatMay = () => new Promise(r => { may.close(r); may.closeAllConnections(); });

if (!phan.length) { // chạy cả ba nhóm cùng lúc, mỗi nhóm một Chrome riêng
  execFileSync('node', [path.join(G, 'cong-cu/dong-goi.js'), '--kiem'], { stdio: 'inherit' }); fs.rmSync(TAM, { recursive: true });
  Promise.all([['1', '2'], ['3', '4', '5', '6'], ['7']].map(n => new Promise(r => { const c = spawn(process.execPath, [__filename, ...n]); let b = ''; c.stdout.on('data', d => b += d); c.stderr.on('data', d => b += d); c.on('close', k => { process.stdout.write(b); r(k); }); }))).then(k => { const h = k.some(Boolean); console.log(h ? 'KẾT QUẢ: HỎNG' : 'KẾT QUẢ: đạt hết'); process.exit(h ? 1 : 0); });
} else (async () => {
  const cong = await moMay(0), U = `http://127.0.0.1:${cong}/`;
  const cr = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + path.join(TAM, 'cr'), '--no-first-run', '--mute-audio', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const ket = async () => { cr.kill(); await tatMay().catch(() => {}); await nghi(300); fs.rmSync(TAM, { recursive: true, force: true, maxRetries: 5 }); };
  try {
    const ws0 = await new Promise((r, x) => { let b = ''; cr.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) r(m[0]); }); setTimeout(() => x(new Error('Chrome không mở được')), 20000); });
    const cd = new WebSocket(ws0); await new Promise(r => cd.onopen = r);
    let n = 0; const cho = new Map(), loiTrang = [];
    cd.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const c = cho.get(m.id); cho.delete(m.id); m.error ? c[1](new Error(m.error.message)) : c[0](m.result); } else if (m.method === 'Runtime.exceptionThrown') loiTrang.push((m.params.exceptionDetails.exception || {}).description || m.params.exceptionDetails.text); };
    const goi = (method, params = {}, sessionId) => new Promise((r, x) => { cho.set(++n, [r, x]); cd.send(JSON.stringify({ id: n, method, params, sessionId })); });
    const { targetId } = await goi('Target.createTarget', { url: 'about:blank' }), { sessionId: S } = await goi('Target.attachToTarget', { targetId, flatten: true });
    const T = (m, p) => goi(m, p, S); await T('Page.enable'); await T('Runtime.enable');
    const chay = async (f, ...a) => { const r = await T('Runtime.evaluate', { expression: `(${f})(${a.map(x => JSON.stringify(x)).join(',')})`, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception || {}).description || r.exceptionDetails.text); return r.result.value; };
    const co = (w, h = 844) => T('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 });
    const mo = async (duoi = '') => { await T('Page.navigate', { url: 'about:blank' }); await T('Page.navigate', { url: U + duoi }); for (let i = 0; i < 150; i++) { await nghi(80); if (await chay(`() => document.readyState === 'complete' && location.href !== 'about:blank' && !!document.querySelector('main *')`).catch(() => false)) return; } throw new Error('không mở được ' + duoi); };
    // Phần tử thò ra ngoài bề ngang w, trừ thứ nằm trong khung tự cuộn. Không so với innerWidth vì chế độ điện thoại tự nới theo nội dung
    await T('Page.addScriptToEvaluateOnNewDocument', { source: `window.rongQua = w => [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); if (!r.width || !r.height || r.right <= w + 1 || e.closest('svg')) return false; for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX) && p.getBoundingClientRect().right <= w + 1) return false; return true; }).map(e => e.tagName + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right))` });
    const xoaDL = () => chay('() => localStorage.clear()');

    let r; await co(390); await mo();
    if (lam(1)) { console.log('1. Dữ liệu bài');
    dung('mỗi dạng có đủ số bước và mỗi câu gắn đúng bước', !(await chay(`() => BAI.filter(b => DANG[b.id] && DANG[b.id][2].length !== b.giua.buoc.length).map(b => b.id).concat(LUYEN.filter(x => !DANG[x.bai] || (x.cau || []).some(c => !DANG[x.bai][2][c.b - 1])).map(x => x.id))`)).length);

    } if (lam(2)) { console.log('2. Tự giải mọi bài luyện ở 390px');
    const r2 = await chay(`async () => { const w = ms => new Promise(r => setTimeout(r, ms)), out = [];
      for (const x of LUYEN) { location.hash = '#/luyen/' + x.id; await w(40); const f = $('#lam'); if (!f) { out.push([x.id, 'không có bài']); continue; }
        (x.cau || []).forEach((c, i) => { if (c.k === 'dien' || c.k === 'ghep') f.elements['c' + i].value = [].concat(c.a)[0]; else [].concat(c.a).forEach(k => f.querySelector('[name=c' + i + '][value="' + k + '"]').checked = true); });
        const tran = () => rongQua(390).length; if (tran()) out.push([x.id, 'tràn']);
        if (x.noi) continue; f.requestSubmit(); if (!f.dataset.xong) f.requestSubmit(); await w(20);
        const s = $('.to'), t = (x.cau || []).reduce((n, c) => n + (c.k === 'nhieu' ? c.a.length : 1), 0);
        if (t && (!s || s.textContent !== t + '/' + t)) out.push([x.id, 'điểm', s && s.textContent]); if (tran()) out.push([x.id, 'tràn sau khi nộp']);
        if (/undefined|NaN|\\[object/.test(main.textContent)) out.push([x.id, 'chữ lỗi']); if ($('.vao-so')) out.push([x.id, 'đúng hết mà vẫn ghi lỗi']); }
      return out; }`); dung('120 bài', !r2.length, r2);
    dung('đúng hết thì Sổ lỗi trống', await chay('() => !Object.keys(NK.loi).length'));

    } if (lam(3)) { console.log('3. Câu sai trong bài luyện vào Sổ lỗi'); await xoaDL(); await mo();
    const sai = `async (id, k, trong) => { const w = ms => new Promise(r => setTimeout(r, ms)), x = LUYEN.find(y => y.id === id); location.hash = '#/'; await w(60); location.hash = '#/luyen/' + id; await w(60); const f = $('#lam');
      if (!trong) x.cau.forEach((c, i) => { const s = i < k; if (c.k === 'dien') f.elements['c' + i].value = s ? 'zzz' : c.a[0]; else if (c.k === 'ghep') f.elements['c' + i].value = s ? x.ds.find(d => d[0] !== c.a)[0] : c.a; else { const v = [].concat(c.a); (s ? [[0, 1, 2].find(q => !v.includes(q))] : v).forEach(q => f.querySelector('[name=c' + i + '][value="' + q + '"]').checked = true); } });
      f.requestSubmit(); if (!f.dataset.xong) f.requestSubmit(); await w(40); return { lt: Object.values(NK.loi).reduce((a, c) => a + c.lt, 0), n: Object.values(NK.loi).reduce((a, c) => a + c.n, 0), bao: !!$('.vao-so'), han: Object.values(NK.loi).every(c => c.han === ngay(1)), luu: JSON.stringify(docNK().loi) === JSON.stringify(NK.loi) && JSON.stringify(docNK().bl) === JSON.stringify(NK.bl) }; }`;
    const bai = await chay(`() => LUYEN.find(x => x.kieu === 'doc' && x.cau.length >= 5 && x.cau.every(c => c.k !== 'nhieu')).id`);
    r = await chay(sai, bai, 3); dung('sai 3 câu', r.lt === 3 && r.n === 0 && r.bao && r.han && r.luu, r);
    r = await chay(sai, bai, 3); dung('làm lại không cộng trùng', r.lt === 3 && r.bao, r);
    r = await chay(sai, bai, 4); dung('sai thêm 1 thì cộng 1', r.lt === 4, r);
    await chay(`() => $('#bo-ghi').click()`); dung('bấm Đừng ghi thì trả lại như cũ', await chay('() => Object.values(NK.loi).reduce((a, c) => a + c.lt, 0) === 3 && Object.values(docNK().loi).reduce((a, c) => a + c.lt, 0) === 3'));
    r = await chay(sai, bai, 0, true); dung('bỏ trống hết thì không ghi', !r.bao && r.lt === 3, r);
    const on = await chay(`async () => { Object.values(NK.loi).forEach(c => c.han = ngay()); luuNK(); location.hash = '#/nhat-ky/on'; await new Promise(r => setTimeout(r, 80)); const t = main.textContent, s = denHan().length; $('#lat').click(); $('#nho').click(); return { t, s, con: denHan().length, xau: /undefined|NaN/.test(t) }; }`);
    dung('thẻ hiện trong Ôn lỗi và ôn được', /câu trong bài luyện/.test(on.t) && !/khi làm đề/.test(on.t) && on.con === on.s - 1 && !on.xau, on);

    } if (lam(4)) { console.log('4. Phòng làm đề'); await xoaDL(); await mo('#/nhat-ky/phong/listening-section-2');
    r = await chay(`() => ({ kn: $('[name=kn]:checked').value, dau: $('[name=dau]').value, so: $('[name=so]').value, dang: $('[name=dang]').value, tieng: !!$('[name=tieng]') })`);
    dung('Section 2 tự đặt câu 11–20, không có tiếng báo', r.kn === 'listening' && r.dau === '11' && r.so === '10' && r.dang === 'listening-section-2' && !r.tieng, r);
    dung('mọi kỹ năng, mọi kiểu buổi đều chạy', !(await chay(`() => { const xau = []; for (const kn in KIEU_PHONG) KIEU_PHONG[kn].forEach((k, i) => { PH = { kn, kieu: i, dang: '', de: '', so: k[1], dau: 1, bd: Date.now() - 1e5, nghi: 0, tam: 0, xong: 0, pv: [] }; phongChay(); if (/undefined|NaN/.test(main.textContent) || !/\\d:\\d\\d/.test($('.gio').textContent)) xau.push([kn, i]); }); boPhong(); return xau; }`)).length);
    await mo('#/nhat-ky/phong/reading-true-false-not-given');
    await chay(`() => { $('[name=de]').value = 'VOL 1 <b>Test</b>'; $('#mo-phong').requestSubmit(); [3, 5, 9].forEach(n => $('[data-so="' + n + '"]').click()); }`);
    dung('đang ở mốc đầu, có hẹn tiếng', await chay(`() => $('.pha').textContent === 'Làm bài' && chuong.ds.length >= 5 && !$('main b b')`));
    await chay(`() => { PH.bd -= 18 * 60000; luuPhong(); }`); await mo('#/nhat-ky/phong');
    r = await chay(`() => [$('.pha').textContent, $('.gio').textContent, document.querySelectorAll('.o-so [aria-pressed=true]').length]`); dung('tải lại trang, giờ và câu phân vân còn đúng', r[0].startsWith('Soát') && /^[12]:\d\d$/.test(r[1]) && r[2] === 3, r);
    r = await chay(`async () => { $('#ph-tam').click(); const a = daQua(PH); await new Promise(r => setTimeout(r, 1200)); const b = daQua(PH); $('#ph-tam').click(); return [a, b, daQua(PH)]; }`); dung('tạm dừng thì giờ đứng yên', r[1] === r[0] && r[2] - r[0] < .3, r);
    r = await chay(`() => { PH.bd -= 5 * 60000; luuPhong(); dieuHuong(); return [$('.pha').textContent, $('.gio').textContent]; }`); dung('quá giờ', r[0] === 'Hết giờ' && r[1].startsWith('+'), r);
    r = await chay(`async () => { const w = () => new Promise(r => setTimeout(r, 80)); location.hash = '#/nhat-ky'; await w(); const dai = !!$('.dai-phong'); location.hash = '#/nhat-ky/phong'; await w(); $('#ph-xong').click(); await w(); const f = $('#ghi'), t = { dai, kn: $('[name=kn]:checked').value, de: f.elements.de.value, phut: f.elements.phut.value, dang: $('#cac-loi [name=dang]').value };
      [3, 7, 8].forEach(n => $('[data-so="' + n + '"]').click()); t.dung = f.elements.dung.value; t.tong = f.elements.tong.value; t.n = $('#cac-loi [name=n]').value; $('#cac-loi [name=ly]').value = '1'; f.requestSubmit(); await w(); t.xong = main.textContent; t.p = NK.phien[0]; t.ph = localStorage.getItem('ielts-phong'); return t; }`);
    dung('form Ghi câu sai điền sẵn', r.dai && r.kn === 'reading' && r.de === 'VOL 1 <b>Test</b>' && r.phut === '23' && r.dang === 'reading-true-false-not-given' && r.dung === '11' && r.tong === '14' && r.n === '3', r);
    dung('tách câu chắc mà sai, phân vân mà đúng', /Tưởng chắc mà sai: câu 7, 8\./.test(r.xong) && /Phân vân mà đúng: câu 5, 9\./.test(r.xong) && r.p && r.p.cs.join() === '3,7,8' && r.p.pv.join() === '3,5,9' && r.ph === null, r);
    await mo('#/nhat-ky/so-lieu'); r = await chay(`() => ($('.hai-so') || {}).textContent`); dung('thống kê đoán đúng tới đâu', /2\/11 \(18%\)/.test(r) && /2\/3 \(67%\)/.test(r), r);
    r = await chay(`async () => { PH = { kn: 'reading', kieu: 0, dang: 'reading-dien-tu', de: '', so: 14, dau: 1, bd: Date.now() - 9e5, nghi: 0, tam: 0, xong: Date.now(), pv: [] }; luuPhong(); location.hash = '#/nhat-ky/ghi'; await new Promise(r => setTimeout(r, 80)); $('#dung-het').click(); $('#ghi').requestSubmit(); return [NK.phien.length, NK.phien[1] && NK.phien[1].dung, NK.phien[1] && NK.phien[1].loi.length]; }`); dung('đúng hết thì lưu được luôn', r.join() === '2,14,0', r);

    } if (lam(5)) { console.log('5. Bản sao và gộp');
    r = await chay(`() => { const p = (i, l) => ({ i, d: ngay(), kn: 'reading', de: 'A' + i, dung: 1, tong: 5, phut: 1, band: null, loi: l }), k = 'reading-dien-tu', bai = LUYEN.find(x => x.bai === k && x.cau).id;
      const g = (o) => ({ phien: [], loi: {}, bl: {}, xoa: [], chuyen: [], de: [], noi: {}, thi: '', ...o }), L = (n, lt, luc, bac, ghi) => ({ n, lt, bac, han: ngay(bac + 1), de: '', ghi, luc });
      const a = g({ phien: [p(1, [[k, '0', 2, '']]), p(2, [[k, '0', 1, '']])], loi: { [k + ':0']: L(3, 1, 10, 0, ['a']) }, bl: { [bai]: { 0: 1 } }, chuyen: [{ i: 7, loai: 'hoc', ten: 'cũ', luc: 5 }] });
      const b = g({ phien: [p(1, [[k, '0', 2, '']]), p(3, [[k, '1', 4, '']])], loi: { [k + ':0']: L(2, 2, 20, 2, ['b']), [k + ':1']: L(4, 0, 9, 0, []) }, bl: { [bai]: { 0: 2 } }, xoa: ['2'], chuyen: [{ i: 7, loai: 'hoc', ten: 'mới', luc: 9 }, { i: 8, loai: 'di', ten: 'x' }] });
      const x = gopNK(a, b), y = gopNK(b, a), z = gopNK(x, b); return { i: x.phien.map(q => q.i).join(), n: x.loi[k + ':0'].n, lt: x.loi[k + ':0'].lt, bac: x.loi[k + ':0'].bac, ghi: x.loi[k + ':0'].ghi.join(), n1: x.loi[k + ':1'].n, c: x.chuyen.map(c => c.ten).join(), doi: JSON.stringify([y.phien.map(q => q.i), y.loi[k + ':0'].n, y.loi[k + ':0'].bac]), lai: JSON.stringify(z) === JSON.stringify(x) }; }`);
    dung('gộp: không mất, không cộng đôi, mục đã xóa không sống lại', r.i === '1,3' && r.n === 2 && r.lt === 2 && r.bac === 2 && r.ghi === 'b,a' && r.n1 === 4 && r.c === 'mới,x' && r.doi === '[[1,3],2,2]' && r.lai, r);
    await xoaDL(); await mo('#/nhat-ky'); await chay(`() => { [1, 2].forEach(i => NK.phien.push({ i, d: ngay(), kn: 'reading', de: 'A', dung: 1, tong: 5, phut: 3, band: null, loi: i < 2 ? [['reading-dien-tu', '1', 3, 'x']] : [], pv: [1], cs: [2, 3, 4, 5] })); themLoi('reading-dien-tu:1', { n: 3, ghi: 'x' }); luuNK(); }`);
    const nap = `async (chu, nut) => { const w = () => new Promise(r => setTimeout(r, 120)); location.hash = '#/nhat-ky/so-lieu'; await w(); const d = new DataTransfer(); d.items.add(new File([chu], 'a.txt', { type: 'text/plain' })); $('#tep-nk').files = d.files; $('#tep-nk').dispatchEvent(new Event('change')); await w(); const xem = $('#xem-nhap').textContent; for (const n of nut || []) $(n).click(); await w(); return { bao: $('.nk .bao').textContent, xem, phien: NK.phien.length, loi: Object.keys(NK.loi).length, xau: /undefined|NaN/.test(main.textContent) }; }`;
    const sao = await chay(`() => { ghiO('ielts-nhap-' + LUYEN.find(x => x.viet).id, '["bài nháp"]'); thuoc.add(BAI[1].id); luu(); return chuBanSao(); }`), vong = await chay(`() => JSON.stringify(kiemBanSao(JSON.parse(chuBanSao())).nk) `);
    r = await chay(nap, sao, ['#gop-nk']); dung('gộp chính nó thì không đổi', r.phien === 2 && r.loi === 1 && /Đã gộp/.test(r.bao) && /0 buổi mới/.test(r.xem) && !r.xau, r);
    await xoaDL(); await mo('#/nhat-ky/so-lieu'); r = await chay(nap, sao); dung('máy trống thì nhập thẳng', r.phien === 2 && /Đã nhập/.test(r.bao), r);
    dung('nhập rồi xuất lại y nguyên', vong === await chay(`() => JSON.stringify(kiemBanSao(JSON.parse(chuBanSao())).nk)`) && await chay(`() => docO('ielts-nhap-' + LUYEN.find(x => x.viet).id) === '["bài nháp"]' && thuoc.has(BAI[1].id)`));
    for (const [t, c, m] of [['file hỏng', '{abc', /không phải/], ['file lạ', '{"a":1}', /không phải/], ['thiếu nk', '{"loai":"ielts-nhat-ky"}', /không phải/], ['bản mới hơn', '{"loai":"ielts-nhat-ky","v":99,"nk":{"phien":[]}}', /mới hơn/]]) { r = await chay(nap, c); dung(t + ' bị từ chối', m.test(r.bao) && r.phien === 2, r); }
    const cuKy = JSON.stringify({ loai: 'ielts-nhat-ky', nk: { phien: [{ i: 5, d: '2026-12-01', kn: 'reading', de: 'cũ', dung: 3, tong: 5, phut: 9, band: null, loi: [['reading-dien-tu', '0', 2, '<img src=x onerror=window.xau=1>']] }], loi: { 'reading-dien-tu:0': { n: 2, bac: 1, han: '2026-12-02', de: 'cũ', ghi: ['<img src=x onerror=window.xau=1>'] }, 'la:9': { n: 1, han: '2026-12-02' } }, thi: '' }, luyen: {}, thuoc: [] });
    r = await chay(nap, cuKy, ['#thay-nk', '#thay-nk']); dung('bản sao kiểu cũ vẫn đọc được', r.phien === 1 && r.loi === 1 && !r.xau, r);
    await mo('#/nhat-ky/on'); await nghi(150); dung('chữ lạ trong bản sao không chạy thành mã', await chay(`() => { $('#lat').click(); return !window.xau && !$('main img'); }`));
    r = await chay(`async () => { ghiO(KHOA_SAO, ngay(-15)); location.hash = '#/nhat-ky'; await new Promise(r => setTimeout(r, 80)); const a = !!$('.nhac-sao'); ghiO(KHOA_SAO, ngay(-13)); dieuHuong(); return [a, !!$('.nhac-sao')]; }`); dung('nhắc sao lưu từ ngày 14', r.join() === 'true,false', r);
    r = await chay(`() => { const f = navigator.share, c = navigator.canShare; let g = []; navigator.canShare = o => /txt$/.test(o.files[0].name); navigator.share = async o => { g.push(o.files[0].name); }; return guiBanSao().then(k => { navigator.canShare = c; navigator.share = f; return [k, ...g]; }); }`); dung('máy không gửi được .json thì gửi .txt', r[0] === 'gui' && r.length === 2 && /\.txt$/.test(r[1]), r);

    } if (lam(6)) { console.log('6. Các cỡ màn hình');
    await chay(`() => { PH = null; luuPhong(); moiCai = { prompt() {}, userChoice: Promise.resolve() }; }`);
    for (const w of [320, 390, 600, 820, 1100]) { await co(w); r = await chay(`async rong => { const w = () => new Promise(r => setTimeout(r, 90)), out = [], xem = t => { document.querySelectorAll('details').forEach(d => d.open = true); const q = rongQua(rong); if (q.length) out.push([t, ...q.slice(0, 3)]); };
      ghiO(KHOA_SAO, ngay(-20)); moiCai = { prompt() {} };
      for (const h of ['', 'luyen-tap', BAI[1].id, 'nhat-ky', 'nhat-ky/the', 'nhat-ky/ghi', 'nhat-ky/on', 'nhat-ky/chuyen', 'nhat-ky/so-lieu', 'nhat-ky/phong', 'nhat-ky/phong/writing-task-2-dang-de']) { location.hash = '#/' + h; await w(); xem(h); }
      for (const [kn, k] of [['reading', 1], ['writing', 2], ['listening', 1]]) { PH = { kn, kieu: k, dang: '', de: 'VOL 9 Test 10', so: KIEU_PHONG[kn][k][1], dau: 1, bd: Date.now() - 3e5, nghi: 0, tam: 0, xong: 0, pv: [2, 40] }; phongChay(); xem('phòng ' + kn); PH.xong = Date.now(); nkGhi(''); xem('ghi ' + kn); boPhong(); }
      return out; }`, w); dung('không tràn ngang ở ' + w + 'px', !r.length, r); }
    await co(390);

    } if (lam(7)) { console.log('7. Mất mạng và bản mới'); await chay(`() => { NK.phien.push({ i: 1, d: ngay(), kn: 'reading', de: '', dung: 1, tong: 2, phut: 3, band: null, loi: [] }); luuNK(); }`); await mo('?sw#/nhat-ky');
    dung('trang được lưu sẵn', await chay(`async () => { for (let i = 0; i < 150 && !navigator.serviceWorker.controller; i++) await new Promise(r => setTimeout(r, 100)); return !!navigator.serviceWorker.controller && !$('#ban-moi'); }`));
    await tatMay(); await mo('?sw#/' + await chay('() => BAI[3].id'));
    dung('mất mạng vẫn mở note, hình, bài luyện, nhật ký', await chay(`async () => { const w = () => new Promise(r => setTimeout(r, 150)); await w(); const n = !!$('.cac-buoc'), h = [...document.querySelectorAll('main img')].every(i => i.complete && i.naturalWidth); location.hash = '#/luyen/' + LUYEN[0].id; await w(); const l = !!$('#lam'); location.hash = '#/nhat-ky/so-lieu'; await w(); return n && h && l && NK.phien.length === 1; }`));
    const moi = path.join(TAM, 'web'); fs.cpSync(G, moi, { recursive: true, filter: f => !/\/\.(git|claude)(\/|$)/.test(f) });
    fs.appendFileSync(path.join(moi, 'app.js'), '\nwindow.BAN_THU = 2;'); execFileSync('node', [path.join(moi, 'cong-cu/dong-goi.js')]); goc = moi; await moMay(cong);
    r = await chay(`async () => { (await navigator.serviceWorker.getRegistration()).update(); for (let i = 0; i < 100 && !$('#ban-moi'); i++) await new Promise(r => setTimeout(r, 100)); return [!!$('#ban-moi'), window.BAN_THU || 0]; }`); dung('trang đang mở báo có bản mới, không tự tải lại', r.join() === 'true,0', r);
    await mo('?sw#/nhat-ky'); dung('mở lại thì có bản mới, dữ liệu còn nguyên', await chay('() => window.BAN_THU === 2 && NK.phien.length === 1'));
    await tatMay(); await mo('?sw#/nhat-ky'); r = await chay('async () => [window.BAN_THU, (await caches.keys()).filter(k => k.startsWith("ielts-tips-")).length]'); dung('mất mạng thì dùng bản mới, bản cũ đã dọn', r[0] === 2 && r[1] === 2, r);
    }
    dung('không có lỗi JavaScript', !loiTrang.length, loiTrang.slice(0, 5));
  } catch (e) { hong.push(e.message); console.error(e); }
  await ket(); console.log(hong.length ? `HỎNG ${hong.length}/${so}: ${hong.join('; ')}` : `Đạt cả ${so} mục.`); process.exit(hong.length ? 1 : 0);
})();
