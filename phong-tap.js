/* Phòng tập: các bài 3–5 phút để làm nóng trước khi mở ielmate. Khung chung nằm ở đây, từng bài nằm trong tap-nghe.js, tap-doc.js, san-loi.js, dan-y.js, phong-van.js.
   Trong NK: tap là các lượt đã tập [{ i, d, k: mã bài, n: số câu, dung, giay }]. nham là mức hay nhầm của từng thứ (0–8), càng cao càng ra nhiều.
   px là câu đã gặp ở kho có sẵn { mã: [đúng hay chưa, lúc nào] }. y là các dàn ý đã lưu. */
const PHONG_TAP = {
  'nghe-so': ['🔢', 'Nghe số, tên, ngày, giờ', 'xanh', 4, 'Máy đọc, bạn gõ. Nhầm 13 với 30 hay A với E thì cặp đó ra nhiều hơn.', ['listening-section-1', 'listening-dien-tu']],
  'ban-do': ['🗺️', 'Đi trên bản đồ', 'xanh', 4, 'Nghe chỉ đường rồi bấm vào điểm đến. Mỗi lần một bản đồ mới.', ['listening-map']],
  'phan-xa': ['⚡', 'Phản xạ Reading', 'vang', 3, 'Câu ngắn, trả lời ngay: FALSE hay NOT GIVEN, chữ nào làm câu sai, heading ôm cả đoạn hay chỉ một chi tiết.', ['reading-true-false-not-given', 'reading-matching-headings']],
  'dan-y': ['🧭', 'Dàn ý 5 phút', 'hong', 5, 'Một đề Task 2, năm phút, chỉ lập dàn ý. Ý hay được giữ trong kho ý theo chủ đề.', ['writing-task-2-dang-de', 'writing-task-2-inversion']],
  'phong-van': ['🎙️', 'Phỏng vấn thử', 'la', 5, 'Trang hỏi, bạn trả lời, nó tự hỏi tiếp. Tập riêng Part 1, Part 3, hoặc cả buổi 11–14 phút.', ['speaking-part-1', 'speaking-part-3']],
  'san-loi': ['🔍', 'Săn lỗi ngữ pháp', 'hong', 4, 'Đoạn văn có vài lỗi giấu bên trong, có đoạn không có lỗi nào. Tìm và sửa như lúc soát bài.', ['writing-tieu-chi']],
};
const tapCua = note => Object.keys(PHONG_TAP).find(k => PHONG_TAP[k][5].includes(note));
const luotTap = k => NK.tap.filter(t => t.k === k);
const linkTap = (note, lop = 'nut trang') => { const k = tapCua(note); return k ? `<a class="${lop} nut-lien-ket" href="#/tap/${k}">Làm nóng ${PHONG_TAP[k][3]} phút: ${PHONG_TAP[k][1].replace(/^./, c => c.toLowerCase())}</a>` : ''; };

/* Bốc ngẫu nhiên. rng thay được để kiểm tra tự động */
let rng = Math.random;
const boc = ds => ds[Math.floor(rng() * ds.length)];
const tron = ds => { const a = [...ds]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const bocNang = (ds, nang) => { const w = ds.map(nang); let r = rng() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < ds.length; i++) if ((r -= w[i]) < 0) return ds[i]; return ds[ds.length - 1]; };
const mucNham = k => NK.nham[k] || 0;
const doiNham = (k, d) => { const v = Math.max(0, Math.min(8, mucNham(k) + d)); if (v) NK.nham[k] = v; else delete NK.nham[k]; };

/* Lỗi trong phòng tập cũng vào Sổ lỗi. Số câu cộng dồn trong bl dưới khóa `tap:note`, để gộp hai máy không bị cộng đôi */
const noteCuaBl = id => id.startsWith('tap:') ? (DANG[id.slice(4)] ? id.slice(4) : '') : (LUYEN.find(x => x.id === id) || {}).bai || '';
function ghiLoiTap(note, buoc, n = 1) {
  const k = 'tap:' + note, b = NK.bl[k] = { ...NK.bl[k] }; b[buoc] = (b[buoc] || 0) + n;
  themLoi(`${note}:${buoc}`, { lt: n, de: 'phòng tập' });
}
const ghiLuot = (k, n, dung, giay) => { NK.tap.push({ i: Date.now(), d: ngay(), k, n, dung, giay: Math.round(giay) }); if (NK.tap.length > 400) NK.tap = NK.tap.slice(-400); luuNK(); };
/* Câu trong kho có sẵn: câu chưa gặp trước, rồi câu từng sai, rồi câu gặp đã lâu */
const xepCau = ds => tron(ds).sort((a, b) => { const h = x => { const p = NK.px[x.id]; return !p ? 0 : !p[0] ? 1 : 2 + p[1] / 1e14; }; return h(a) - h(b); });
const nhoCau = (id, dung) => { NK.px[id] = [dung ? 1 : 0, Date.now()]; };

function khungTap(k, phu, ruot) {
  const [, ten, mau] = PHONG_TAP[k];
  main.innerHTML = `<div class="bl nk tap"><p class="ve"><a href="#/tap">← Phòng tập</a></p><header class="tua-luyen"><h1><span class="son ${mau}">${ten}</span></h1><p>${phu}</p></header><div id="san" tabindex="-1">${ruot}</div></div>`;
}
const san = html => { const o = $('#san'); o.innerHTML = html; return o; };
const thanhCau = (i, n, t = 'Câu') => `<p class="cau-may"><progress max="${n}" value="${i}" aria-label="Tiến độ"></progress> ${t} ${i + 1}/${n}</p>`;
/* Trang cuối mỗi lượt. loi: [[note, bước, số câu]…] đã ghi vào Sổ lỗi */
function ketLuot(k, tua, phu, loi, lai, them = '') {
  const note = PHONG_TAP[k][5][0], n = NK.tap.filter(t => t.k === k && t.d === ngay()).length;
  san(`<section class="diem-so"><p class="to">${tua}</p><p>${phu}</p></section>${them}
  ${loi.length ? `<section class="the kem"><h3><span class="icon" aria-hidden="true">🔁</span><span class="son hong">Đã ghi vào Sổ lỗi</span></h3><ul class="loi-quen">${loi.map(([d, b, c]) => { const [t, s] = layLy(d, b); return `<li><b>${t}</b> (${c} câu). ${s}</li>`; }).join('')}</ul></section>` : ''}
  <p class="nut-nhom"><button class="nut" id="tap-lai">Tập lượt nữa</button>${moIm(note, 'Sang ielmate làm đề', 1)}<a class="nut trang nut-lien-ket" href="#/tap">Bài tập khác</a></p>${n > 2 ? `<p class="ghi-chu">Hôm nay bạn tập bài này ${n} lượt rồi. Đủ nóng máy, sang làm đề thật thôi.</p>` : ''}`);
  $('#tap-lai').onclick = lai; $('#san').focus({ preventScroll: true }); scrollTo(0, 0);
}

const theTap = k => { const [icon, ten, , phut, mo] = PHONG_TAP[k], c = luotTap(k).slice(-1)[0], kq = c && (k === 'dan-y' || k === 'phong-van' ? `Lần cuối ${ngayDep(c.d)}` : `Lần cuối ${c.dung}/${c.n}, ${ngayDep(c.d)}`); return `<li><span class="icon" aria-hidden="true">${icon}</span><div><h3><a href="#/tap/${k}">${ten}</a></h3><p>${mo}</p><small>${phut} phút${kq ? ` · ${kq}` : ''}</small></div></li>`; };
const khuTap = () => `<section class="nk khu-tap"><h2><span class="son tim">Phòng tập</span></h2><p>Bài 3–5 phút, làm nóng trước khi mở đề ở ielmate.</p><ul class="cac-so">${Object.keys(PHONG_TAP).map(theTap).join('')}</ul></section>`;
function trangTap(k = '', id = '') {
  if (k === 'kho-y') return trangKhoY(id);
  if (k === 'ban-ghi') return trangGhi();
  const f = { 'nghe-so': tapNgheSo, 'ban-do': tapBanDo, 'phan-xa': tapPhanXa, 'dan-y': tapDanY, 'san-loi': tapSanLoi, 'phong-van': tapPhongVan }[k]; if (f) return f(id);
  const n = NK.y.length;
  main.innerHTML = `<div class="bl nk"><p class="ve"><a href="#/luyen-tap">← Luyện tập</a></p><header class="tua-luyen"><h1><span class="son tim">Phòng tập</span></h1><p>Bài 3–5 phút, làm nóng trước khi mở đề ở ielmate.</p></header><ul class="cac-so">${Object.keys(PHONG_TAP).map(theTap).join('')}</ul><p><a href="#/tap/ban-ghi">Nghe lại chính mình</a>${n ? ` · <a href="#/tap/kho-y">Kho ý (${n} dàn ý)</a>` : ''}</p></div>`;
}
