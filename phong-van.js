/* Phỏng vấn thử: trang đọc câu hỏi, chờ bạn nói xong rồi tự hỏi tiếp, không phải bấm giữa các câu.
   Cả buổi gồm 3 phần, 11–14 phút như thi thật. Câu hỏi lấy từ cau-phong-van.js, trang không hiểu nội dung bạn nói.
   Lượt đã tập nằm trong NK.tap với k 'phong-van': n là số câu đã trả lời, dung là số câu Part 3 trong đó. Chủ đề đã gặp nằm trong NK.px. */

/* Đồng hồ và giọng đọc để riêng, nhờ vậy bài kiểm tra tự động chạy cả buổi trong chốc lát */
const pvGio = { ms: () => Date.now(), cho: ms => new Promise(r => setTimeout(r, ms)) };
/* Bốn giây mà máy chưa cất tiếng thì gọi hong() để trang hiện chữ, chờ đủ lâu cho người học đọc thầm rồi đi tiếp */
const pvDocThem = chu => 1000 + chu.split(' ').length * 280;
let pvDoc = (chu, gioi, hong = () => {}) => new Promise(r => {
  if (!loa.co || !loa.ds().length) return setTimeout(r, pvDocThem(chu)); let ra = false; const cho = setTimeout(() => { if (ra) return; loa.tat(); hong(); setTimeout(r, pvDocThem(chu)); }, 4000);
  loa.doc([['g', chu]], { g: ['', gioi, 'GB'] }, { chay: () => { ra = true; clearTimeout(cho); }, xong: () => { ra = true; clearTimeout(cho); r(); } });
});

/* ───── Tai nghe: đo độ to của micro để biết bạn đang nói hay đã dừng ───── */
const tai = {
  ctx: null, an: null, m: null,
  chuan() { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; this.ctx = this.ctx || new A(); this.ctx.resume().catch(() => {}); }, // gọi ngay trong cú bấm, iPhone mới cho chạy
  mo(luong) { this.an = null; if (!this.ctx || !luong) return; try { const s = this.ctx.createMediaStreamSource(luong), a = this.ctx.createAnalyser(); a.fftSize = 2048; s.connect(a); this.an = a; this.m = new Float32Array(a.fftSize); } catch {} },
  muc() { if (!this.an || this.ctx.state !== 'running') return null; this.an.getFloatTimeDomainData(this.m); return doTo(this.m); }, // null: không đo được
};
/* Nền ồn là mức nhỏ nhất trong khoảng 8 giây gần đây. Giọng nói phải to hơn nền ít nhất 9 dB, và kéo dài hơn một khung */
function taoTai() {
  const v = [], gan = []; const t = { noi: 0, im: 0, moi() { t.noi = 0; t.im = 0; gan.length = 0; }, nguong: () => Math.min(-22, Math.max(-55, (v.length ? phanVi(v, .1) : -60) + 9)), day(db, ms) { v.push(db); if (v.length > 80) v.shift(); gan.push(db > t.nguong()); if (gan.length > 3) gan.shift(); if (gan.filter(Boolean).length > 1) { t.noi += ms; t.im = 0; } else t.im += ms; } }; return t;
}

const PV_MUC = { ca: ['Cả buổi, 11–14 phút', 'Đủ Part 1, 2, 3 như thi thật.'], p1: ['Part 1, khoảng 5 phút', 'Ba chủ đề quen thuộc.'], p3: ['Part 3, khoảng 5 phút', 'Một chủ đề, hỏi sâu dần.'] };
/* toi: giây tối đa cho một câu. im: im bao lâu thì coi như xong. ngan: trả lời ngắn hơn chừng này thì bị hỏi thêm */
const PV_CAU = { p1: { toi: 30, im: 2.2, cho: 10, ngan: 9 }, p2: { toi: 120, im: 7, cho: 25 }, chot: { toi: 20, im: 2.2, cho: 8 }, p3: { toi: 55, im: 3, cho: 12, ngan: 22 } };
const pvChuDe = (ds, p) => xepCau(ds.map(t => ({ id: `${p}-${t[0]}`, t }))).map(x => x.t);
const pvTim = ma => { const [p, cd, i, j] = ma.split('.'), t = (p === 'p1' ? PV_1 : p === 'p3' ? PV_3 : []).find(x => x[0] === cd), c = t && t[p === 'p1' ? 2 : 3][+i]; return c && c[+j] ? { ma, k: p, q: c[+j] } : null; };

/* Một buổi. ui là phần hiện ra màn hình, song() trả false khi người học đã rời đi. Trả về danh sách câu đã trả lời */
async function chayBuoi({ kieu, de, gioi, cham }, ui, song, ra = []) {
  const luc0 = pvGio.ms(), tu = t => (pvGio.ms() - t) / 1000;
  const noi = async (chu, cau) => { if (!song()) return; ui.hoi(chu, cau); await Promise.race([ui.cam ? pvGio.cho(pvDocThem(chu)) : pvDoc(chu, gioi, ui.hong), ui.huy]); };
  const hoi = async (cau, luat, them = {}) => {
    for (;;) { await noi(cau.q, true); if (!song()) return null; const r = await ui.nghe({ ...luat, im: luat.im * (cham ? 1.8 : 1), ...them }, cau); if (!song()) return null; if (r.lai) continue; ra.push({ ...cau, ...r }); return r; }
  };
  const part1 = async () => {
    const t = pvGio.ms(), dau = pvChuDe(PV_1.slice(0, 3), 'v1'), con = pvChuDe(PV_1.slice(3), 'v1'); ui.phan('p1');
    await noi("Let's begin with some questions about you.");
    const ds = [dau[0], ...con];
    for (let k = 0; k < ds.length && song() && tu(t) < 250; k++) {
      const [ma, , cau] = ds[k]; nhoCau('v1-' + ma, true); if (k) await noi(k === 1 ? "Let's move on to a different topic." : "Now let's talk about something else.");
      for (let i = 0; i < cau.length && song() && tu(t) < 250; i++) {
        if (i === 3 && k < 2 && tu(t) > 95 * (k + 1)) break; // đã nói nhiều ở chủ đề này thì sang chủ đề khác
        const r = await hoi({ ma: `p1.${ma}.${i}.0`, k: 'p1', q: cau[i][0] }, PV_CAU.p1); if (!r || !song()) return;
        if ((r.giay < PV_CAU.p1.ngan || i % 2) && tu(t) < 250) await hoi({ ma: `p1.${ma}.${i}.1`, k: 'p1', q: cau[i][1] }, PV_CAU.p1);
      }
    }
  };
  const part2 = async () => {
    const d = DE_P2.find(x => x[0] === de); ui.phan('p2', d);
    await noi("Now I'm going to give you a topic. You have one minute to prepare, and then you can talk for up to two minutes."); if (!song()) return;
    await ui.chuanBi(60, d); await noi("All right. Please start speaking now."); if (!song()) return;
    const r = await ui.nghe({ ...PV_CAU.p2, im: PV_CAU.p2.im * (cham ? 1.5 : 1) }, { k: 'p2', q: `Describe ${d[2]}`, de: d }); if (!song()) return;
    ra.push({ ma: d[0], k: 'p2', q: `Describe ${d[2]}`, ...r }); await noi("Thank you."); await hoi({ k: 'chot', q: PV_CHOT[d[1]] }, PV_CAU.chot);
  };
  const part3 = async () => {
    const t = pvGio.ms(), ca = kieu === 'ca', dau = PV_3.find(x => x[0] === PV_NOI[de]), ds = [dau, ...pvChuDe(PV_3.filter(x => x !== dau), 'v3')], con = () => ca ? tu(luc0) < 775 && (tu(t) < 255 || tu(luc0) < 690) : tu(t) < 260; ui.phan('p3');
    for (let k = 0; k < ds.length && song() && con(); k++) {
      const [ma, ten, , cau] = ds[k]; nhoCau('v3-' + ma, true); await noi(k ? `Let's move on to ${ten}.` : `${ca ? "We've been talking about your topic. Now I'd like to discuss" : "Let's discuss"} some more general questions about ${ten}.`);
      for (let i = 0; i < cau.length && song() && con(); i++) for (let j = 0; j < 3 && song() && con(); j++) {
        const r = await hoi({ ma: `p3.${ma}.${i}.${j}`, k: 'p3', q: cau[i][j] }, PV_CAU.p3); if (!r) return;
        if (r.giay >= PV_CAU.p3.ngan && (j || i % 2)) break; // câu ngắn thì bị hỏi tới, câu đủ dài thì chỉ thỉnh thoảng mới hỏi thêm
      }
    }
  };
  if (kieu === 'lai') await hoi({ ...pvTim(de) }, PV_CAU[pvTim(de).k]);
  else { if (kieu !== 'p3') await part1(); if (kieu === 'ca' && song()) await part2(); if (kieu !== 'p1' && song()) await part3(); }
  if (kieu === 'ca') await noi("Thank you. That is the end of the speaking test.");
  return ra;
}

/* ───── Trang ───── */
let pvHuy = null; // dừng buổi đang chạy khi rời trang
addEventListener('hashchange', () => { if (pvHuy) pvHuy(true); });
const pvLuot = () => luotTap('phong-van'), pvNacMacDinh = () => pvLuot().filter(t => t.dung).length < 3; // ba buổi đầu có gợi ý bốn nấc, sau đó tắt
function tapPhongVan(id = '') {
  const lai = id.startsWith('lai-') && pvTim(id.slice(4)), noiDe = id.startsWith('p3-') && PV_NOI[id.slice(3)] ? id.slice(3) : '', chon = noiDe || id === 'p3' ? 'p3' : id === 'p1' ? 'p1' : 'ca';
  khungTap('phong-van', lai ? 'Nói lại một câu cũ để so với bản trước.' : 'Trang hỏi, bạn trả lời, nó tự hỏi tiếp. Không cần bấm gì giữa các câu.', `<form id="mo-pv" autocomplete="off">
  ${lai ? `<blockquote class="de-p2" lang="en"><b>${lai.q}</b></blockquote>` : `<div class="lua" role="radiogroup" aria-label="Phần muốn tập">${Object.entries(PV_MUC).map(([k, [t, m]]) => `<label><input type="radio" name="kieu" value="${k}"${k === chon ? ' checked' : ''}><span><b>${t}</b><br>${k === 'p3' && noiDe ? `Nối tiếp đề <span lang="en">${DE_P2.find(d => d[0] === noiDe)[2]}</span>.` : m}</span></label>`).join('')}</div>`}
  <div class="tuy-pv"><label class="mot-tick"><input type="checkbox" name="chu"> <span>Hiện chữ của câu hỏi</span></label><label class="mot-tick"><input type="checkbox" name="cham"> <span>Chờ mình lâu hơn khi ngập ngừng</span></label>${lai && lai.k === 'p1' ? '' : `<label class="mot-tick"><input type="checkbox" name="nac"${pvNacMacDinh() ? ' checked' : ''}> <span>Part 3: hiện 4 nấc của câu trả lời</span></label>`}</div>
  <p class="bao" role="status"></p><p class="nut-nhom"><button class="nut">Bắt đầu</button></p></form>
  <p class="ghi-chu">Câu hỏi nối tiếp chọn từ bộ soạn sẵn, không phải AI hiểu bạn vừa nói gì, nên đôi khi nghe hơi lạc. Trả lời ngắn thì bị hỏi thêm. Trang cần micro để biết bạn đã nói xong. Bản ghi chỉ nằm trong máy bạn. Dùng tai nghe thì micro không lẫn tiếng trang đọc.</p>`);
  const f = $('#mo-pv');
  f.onsubmit = async e => {
    e.preventDefault(); const o = f.elements, kieu = lai ? 'lai' : o.kieu.value, boDe = noiDe || bocDe() || boc(DE_P2)[0], cd3 = pvChuDe(PV_3, 'v3')[0][0], de = lai ? lai.ma : kieu === 'ca' ? (DE_P2.some(d => d[0] === boDe) ? boDe : boc(DE_P2)[0]) : noiDe || boc(DE_P2.filter(d => PV_NOI[d[0]] === cd3))[0], tuy = { chu: o.chu.checked, cham: o.cham.checked, nac: !!(o.nac && o.nac.checked) };
    tai.chuan(); loa.moKhoa(); $('button', f).disabled = true; $('.bao', f).textContent = 'Đang mở micro. Trình duyệt có hỏi thì bấm Cho phép.'; const co = await mic.mo(); if (!f.isConnected) return mic.dong(); tai.mo(mic.luong);
    pvChay({ kieu, de, gioi: rng() < .5 ? 'f' : 'm', cham: tuy.cham }, tuy, co, () => tapPhongVan(id));
  };
}

async function pvChay(buoi, tuy, co, lai) {
  const phan = { p1: 'Part 1', p2: 'Part 2', p3: 'Part 3' }, coLoa = loa.co && loa.ds().length > 0; let hienChu = tuy.chu || !coLoa;
  san(`<div class="dong-ho phong pv"><p class="cau-may"><b id="pv-phan"></b><span id="pv-tong" role="timer"></span></p><p class="pha" role="status"></p><p class="gio" role="timer"></p><div id="pv-song" aria-hidden="true"><i></i></div><blockquote lang="en" id="pv-cau" hidden></blockquote><ol id="pv-nac" hidden>${PV_NAC.map(([t, m]) => `<li><b>${t}</b><small lang="en">${m}</small></li>`).join('')}</ol>
  <p class="nut-nhom"><button type="button" class="nut" id="pv-tiep" hidden>Tôi nói xong</button><button type="button" class="nut trang" id="pv-lai" hidden>Hỏi lại câu này</button><button type="button" class="nut trang" id="pv-hien" hidden>Hiện câu hỏi</button></p><p class="ghi-chu" id="pv-nhac">${co ? '' : 'Không dùng được micro, nên trang không biết khi nào bạn nói xong. Mỗi câu chờ hết giờ, hoặc bạn tự bấm Tôi nói xong.'}</p><p class="ghi-chu bo-dong"><button type="button" class="nut-chu" id="pv-dung">Dừng buổi này</button></p></div>`);
  const o = $('.pv'), pha = $('.pha', o), gio = $('.gio', o), cauO = $('#pv-cau'), nac = $('#pv-nac'), song0 = $('#pv-song i'), nut = { tiep: $('#pv-tiep'), lai: $('#pv-lai'), hien: $('#pv-hien') }, bat = pvGio.ms(), nghe = taoTai();
  let dung = false, roi = false, bam = '', khoa = null, thoat; const huy = new Promise(r => { thoat = r; }); pvHuy = r => { dung = true; roi = roi || !!r; loa.tat(); thoat(); }; const song = () => !dung && o.isConnected; urlGhi.forEach(u => URL.revokeObjectURL(u)); urlGhi.clear();
  try { if (navigator.wakeLock) khoa = await navigator.wakeLock.request('screen'); } catch {} if (!o.isConnected) { if (khoa) khoa.release().catch(() => {}); return; }
  const tongO = $('#pv-tong'), phanO = $('#pv-phan'), nhacO = $('#pv-nhac');
  const chuGio = () => { tongO.textContent = phutGiay(Math.floor((pvGio.ms() - bat) / 1000)); };
  const nutHien = (...ds) => Object.entries(nut).forEach(([k, b]) => { b.hidden = !ds.includes(k); });
  nut.tiep.onclick = () => { bam = 'tiep'; }; nut.lai.onclick = () => { bam = 'lai'; }; nut.hien.onclick = () => { cauO.hidden = false; nut.hien.hidden = true; };
  $('#pv-dung').onclick = () => pvHuy();
  const ui = {
    huy, cam: false,
    hong() { ui.cam = hienChu = true; cauO.hidden = false; pha.textContent = 'Đọc câu hỏi'; nhacO.textContent = 'Máy không đọc thành tiếng được, nên buổi này câu hỏi hiện bằng chữ.' + (co ? '' : ' Micro cũng không dùng được, nói xong thì bấm Tôi nói xong.'); },
    phan(p) { phanO.textContent = phan[p]; nac.hidden = true; if (p !== 'p2') cauO.classList.remove('the-de'); if (co && !ui.cam) nhacO.textContent = ''; },
    hoi(chu, cau) { pha.textContent = ui.cam ? 'Đọc câu hỏi' : 'Giám khảo đang nói'; gio.textContent = ''; nutHien(); nac.hidden = true; cauO.textContent = chu; cauO.hidden = !(hienChu || !cau); song0.style.width = 0; chuGio(); },
    async chuanBi(s, d) {
      cauO.innerHTML = theDe(d); cauO.hidden = false; pha.textContent = 'Chuẩn bị: ghi 4–5 từ khóa ra giấy'; nut.tiep.textContent = 'Nói luôn'; nutHien('tiep'); bam = ''; const t = pvGio.ms();
      while (song() && bam !== 'tiep') { const con = s - (pvGio.ms() - t) / 1000; if (con <= 0) break; gio.textContent = phutGiay(Math.ceil(con)); chuGio(); await pvGio.cho(100); }
      nut.tiep.textContent = 'Tôi nói xong';
    },
    /* Nghe tới khi: bấm nút, im đủ lâu sau khi đã nói, chờ mãi không thấy nói, hoặc hết giờ */
    async nghe({ toi, im, cho }, cau) {
      let am = null, url = '', xongGhi; const hetGhi = new Promise(r => { xongGhi = r; }); bam = ''; nghe.moi(); pha.textContent = 'Đến lượt bạn'; const dai = cau.k === 'p2';
      if (dai) { cauO.innerHTML = theDe(cau.de); cauO.hidden = false; } nutHien('tiep', ...(dai ? [] : ['lai']), ...(cauO.hidden ? ['hien'] : []));
      const coNac = tuy.nac && cau.k === 'p3'; nac.hidden = !coNac; const li = [...nac.children]; li.forEach(x => x.classList.remove('sang'));
      await pvGio.cho(250); if (!song()) return {}; nhanChu.mo(); mic.ghi((u, b) => { url = u; am = b; urlGhi.add(u); xongGhi(); });
      const dangGhi = !!mic.may, t = pvGio.ms(); let truoc = t, q = 0, vi = 'gio', mucCo = false;
      while (song()) {
        await pvGio.cho(100); if (!song()) break; const nay = pvGio.ms(), db = tai.muc(); q = (nay - t) / 1000;
        if (db !== null) { mucCo = true; nghe.day(db, nay - truoc); song0.style.width = Math.max(0, Math.min(100, (db + 60) * 2)) + '%'; } truoc = nay;
        gio.textContent = dai ? phutGiay(Math.max(0, Math.ceil(toi - q))) : phutGiay(Math.floor(q)); chuGio(); if (coNac) li.forEach((x, i) => x.classList.toggle('sang', q >= PV_NAC[i][2]));
        if (bam) { vi = bam; break; } if (q >= toi) break;
        if (mucCo && nghe.noi >= 400 && nghe.im >= im * 1000) { vi = 'im'; break; } if (mucCo && nghe.noi < 400 && q >= cho) { vi = 'bo'; break; }
      }
      mic.dung(); nhanChu.thoi(); if (dangGhi) await Promise.race([hetGhi, new Promise(r => setTimeout(r, 1500))]); if (nhanChu.bat()) await pvGio.cho(700); // chữ cuối về hơi trễ
      if (vi === 'lai') return { lai: true };
      const giay = vi === 'bo' ? 0 : Math.max(0, vi === 'im' ? q - nghe.im / 1000 : q); return { giay: Math.round(giay), vi, url: vi === 'bo' ? '' : url, am: vi === 'bo' ? null : am, chu: nhanChu.chu.trim(), mucCo };
    },
  };
  const ra = [], huyNay = pvHuy; try { await chayBuoi(buoi, ui, song, ra); } finally { if (pvHuy === huyNay) { pvHuy = null; mic.dong(); nhanChu.thoi(); } if (khoa) khoa.release().catch(() => {}); }
  if (roi || !o.isConnected) return; pvKet(buoi, ra, Math.round((pvGio.ms() - bat) / 1000), dung, lai);
}

/* ───── Trang cuối buổi ───── */
function pvKet(buoi, ds, giay, dung, lai) {
  const co = ds.filter(c => c.giay > 0), p3 = co.filter(c => c.k === 'p3').length; if (co.length && buoi.kieu !== 'lai') ghiLuot('phong-van', co.length, p3, giay);
  const tuNoi = co.filter(c => c.mucCo), ngan = (k, n) => { const x = tuNoi.filter(c => c.k === k); return [x.filter(c => c.giay < n).length, x.length]; }, [n1, t1] = ngan('p1', 7), [n3, t3] = ngan('p3', 20);
  const y = [t1 && n1 > t1 / 3 && `<b>Part 1:</b> ${n1}/${t1} câu dưới 7 giây. Thêm đúng một lý do hoặc một chi tiết là đủ.`, t3 && n3 > t3 / 3 && `<b>Part 3:</b> ${n3}/${t3} câu dưới 20 giây. Tự hỏi vì sao thêm một lần, rồi lấy ví dụ về một nhóm người.`, tuNoi.some(c => c.k === 'p1' && c.vi === 'gio') && '<b>Part 1:</b> có câu bị hết giờ. Đi thi giám khảo cũng sẽ ngắt, nên dừng sau 2–4 câu.'].filter(Boolean);
  const nhom = [['p1', 'Part 1', 'vang'], ['p2', 'Part 2', 'xanh'], ['chot', 'Câu hỏi ngắn sau Part 2', 'xanh'], ['p3', 'Part 3', 'la']].filter(([k]) => ds.some(c => c.k === k)), vuong = [['p1', 'speaking-part-1'], ['p2', 'speaking-part-2'], ['p3', 'speaking-part-3']].filter(([k]) => buoi.kieu !== 'lai' && co.some(c => c.k === k));
  san(`<section class="diem-so"><p class="to">${buoi.kieu === 'lai' ? phutGiay(co[0] ? co[0].giay : 0) : phutGiay(giay)}</p><p>${!co.length ? 'Chưa ghi được câu trả lời nào.' : buoi.kieu === 'lai' ? 'là độ dài câu trả lời lần này.' : `${dung ? 'Bạn dừng sớm. ' : ''}Trả lời ${co.length} câu.`}</p></section>
  ${y.length ? `<ul class="loi-quen thuong rut">${y.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
  ${nhom.length ? `<h2><span class="son xanh">Nghe lại từng câu</span></h2><p>Các bản này mất khi bạn rời trang. Riêng Part 2 được giữ sẵn, câu khác thì bấm Giữ lại.</p>${nhom.map(([k, t]) => `<h3>${t}</h3><ul class="cac-ghi">${ds.map((c, i) => [c, i]).filter(([c]) => c.k === k).map(([c, i]) => `<li><p lang="en"><b>${c.q}</b></p>${c.url ? `<p class="ghi-chu">${phutGiay(c.giay)}${c.chu ? `, khoảng ${demChu(c.chu, c.giay).phut} từ mỗi phút` : ''}</p><audio controls preload="none" src="${c.url}"></audio>` : `<p class="ghi-chu">${c.giay ? phutGiay(c.giay) + ', không có bản ghi.' : 'Không nghe thấy bạn trả lời.'}</p>`}${c.am && c.ma ? `<p class="nut-nhom"><button type="button" class="nut trang" data-giu="${i}">Giữ lại</button></p>` : ''}</li>`).join('')}</ul>`).join('')}` : ''}
  ${vuong.length ? `<form id="pv-vuong" class="the kem"><h3><span class="icon" aria-hidden="true">🔁</span><span class="son hong">Bạn vướng ở đâu?</span></h3><p>Chọn chỗ rõ nhất, trang sẽ nhắc lại trong Ôn 10 phút. Không vướng thì bỏ qua.</p>${vuong.map(([k, n]) => `<fieldset><legend>${DANG[n][0]}</legend>${DANG[n][2].map(([t], i) => `<label class="mot-tick"><input type="checkbox" name="v" value="${n}:${i}"> <span>${t}</span></label>`).join('')}</fieldset>`).join('')}<p class="nut-nhom"><button class="nut trang">Ghi vào Sổ lỗi</button></p></form>` : ''}
  <p class="nut-nhom"><button class="nut" id="pv-nua">${buoi.kieu === 'lai' ? 'Nói lại lần nữa' : 'Buổi khác'}</button><a class="nut trang nut-lien-ket" href="#/tap/ban-ghi">Nghe lại chính mình</a>${moIm(buoi.kieu === 'p1' ? 'speaking-part-1' : 'speaking-part-3', 'Nói ở ielmate để AI chấm', 1)}</p>`);
  const giu = async (i, b) => { const c = ds[i]; if (b) b.disabled = true; const x = await luuGhi({ k: c.k, de: c.ma, q: c.q, giay: c.giay, chu: c.chu }, c.am); if (b && b.isConnected) b.outerHTML = `<span class="ghi-chu">${x ? `Đã giữ${x.nhai ? ', có bản cũ để so' : ''}.` : 'Máy không cho lưu.'}</span>`; };
  document.querySelectorAll('[data-giu]').forEach(b => { const c = ds[b.dataset.giu]; if (c.k === 'p2' || buoi.kieu === 'lai') giu(b.dataset.giu, b); else b.onclick = () => giu(b.dataset.giu, b); });
  if ($('#pv-vuong')) $('#pv-vuong').onsubmit = e => { e.preventDefault(); const v = [...e.target.querySelectorAll(':checked')].map(x => x.value); if (!v.length) return; v.forEach(k => { const [n, i] = tachKhoa(k); ghiLoiTap(n, i); }); luuNK(); e.target.innerHTML = '<p><b>Đã ghi vào Sổ lỗi.</b> Mai trang nhắc lại trong Ôn 10 phút.</p>'; };
  $('#pv-nua').onclick = lai; $('#san').focus({ preventScroll: true }); scrollTo(0, 0);
}
