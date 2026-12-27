history.scrollRestoration = 'manual';
const $ = (s, r = document) => r.querySelector(s);
const main = $('#noi-dung'), hop = $('#anh-goc');
const NHOM = [['tong-quan', 'Bắt đầu từ đây', 'tim'], ['listening', 'Listening', 'xanh'], ['reading', 'Reading', 'vang'], ['writing', 'Writing', 'hong'], ['speaking', 'Speaking', 'la']];
/* Xếp bài luyện theo thứ tự note, trong mỗi note bài ngắn đứng đầu, bài khó đứng cuối */
const bacMuc = x => x.muc === 'ngan' ? 0 : x.muc === 'kho' ? 2 : 1;
LUYEN.sort((a, b) => XEP.indexOf(a.bai) - XEP.indexOf(b.bai) || bacMuc(a) - bacMuc(b));
let dongHo; // bộ đếm giờ Speaking Part 2

// Các bài đã thuộc được nhớ ngay trên máy người xem
const KHOA = 'ielts-da-thuoc';
let thuoc = new Set();
try { thuoc = new Set(JSON.parse(localStorage.getItem(KHOA)) || []); } catch {}
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify([...thuoc])); } catch {} };

const veThe = c => `<section class="the ${c.nen}"><h3><span class="icon" aria-hidden="true">${c.icon}</span><span class="son ${c.mau}">${c.t}</span></h3>${c.html}</section>`;

const MAU = ['tim', 'hong', 'vang', 'xanh', 'la'];
const veBuoc = (g, b, i) => `<li class="the buoc">
  <h3><span class="stt ${MAU[i % 5]}">${i + 1}</span><span class="son ${MAU[i % 5]}">${b.t}${b.en ? ` <small lang="en">(${b.en})</small>` : ''}</span></h3>
  ${b.y || b.html || b.q ? `<div class="ruot${b.q ? ' co-hoi' : ''}">
    <div class="y${b.anh && !b.q ? ' co-hinh' : ''}">${b.anh && !b.q ? hinh(b.anh) : ''}<div>${b.html || ul(...b.y)}</div></div>
    ${b.q ? `<div class="ben">${b.anh ? hinh(b.anh) : ''}<aside><h4>${b.nhan || g.nhan}</h4><div${b.vi ? '' : ' lang="en"'}>${ok(...b.q)}</div></aside></div>` : ''}
  </div>` : ''}
</li>`;

function trangChu() {
  const the = b => `<li><a class="note ${b.mau}" href="#/${b.id}">
    <span class="note-hinh"><img src="img/ve/${b.anh}.webp" alt=""></span>
    <strong>${b.ten}</strong><span>${b.tom}</span>
    ${LUYEN.some(x => x.bai === b.id) ? `<span class="sl">🧩 ${LUYEN.filter(x => x.bai === b.id).length} bài luyện</span>` : ''}${thuoc.has(b.id) ? '<em>Đã thuộc ✓</em>' : ''}</a></li>`;
  main.innerHTML = `
  <section class="mo-dau">
    <div>
      <h1><span class="son tim">Sổ tay</span> <span class="son vang">mẹo IELTS</span></h1>
      <p>${BAI.length} tờ note nhỏ xinh cho đủ 4 kỹ năng. Mỗi tờ là một công thức làm bài, đọc vài phút là nắm được.</p>
      <p class="tien-do"><progress max="${BAI.length}" value="${thuoc.size}" aria-label="Số bài đã thuộc"></progress> Đã thuộc ${thuoc.size}/${BAI.length} bài</p>
      <p class="nut-nhom"><a class="nut nut-lien-ket" href="#/luyen-tap">Vào luyện tập, ${LUYEN.length} bài</a><a class="nut trang nut-lien-ket" href="#/nhat-ky">Nhật ký luyện đề</a></p>
    </div>
    <img src="img/ve/hoc.webp" alt="Bạn nữ đeo tai nghe đang ghi chép" width="252" height="158">
  </section>
  <div class="cac-nhom">${NHOM.map(([k, t, m]) => { const ds = BAI.filter(b => b.nhom === k);
    return `<section id="${k}"><h2><span class="son ${m}">${t}</span></h2><ul class="luoi${ds.length === 1 ? ' mot' : ''}">${ds.map(the).join('')}</ul></section>`; }).join('')}</div>`;
}

function trangBai(b) {
  const i = BAI.indexOf(b), tr = BAI[i - 1], sau = BAI[i + 1], g = b.giua;
  main.innerHTML = `<article>
  <header class="tua">
    <img src="img/ve/${b.anh}.webp" alt="">
    <div><h1><span class="son ${b.mau}">${b.ten}</span></h1><p>${b.phu}</p></div>
    <div class="nut-nhom"><button class="nut" id="nut-thuoc" aria-pressed="${thuoc.has(b.id)}"></button>${b.goc ? '<button class="nut trang" id="nut-anh">Xem ảnh gốc</button>' : ''}</div>
  </header>
  <div class="ba-cot">
    <div class="cot">${b.trai.map(veThe).join('')}</div>
    <div class="cot giua"><h2><span class="son hong">${g.t}</span><small>${g.phu}</small></h2>
      <ol class="cac-buoc${g.gon ? ' gon' : ''}">${g.buoc.map((x, n) => veBuoc(g, x, n)).join('')}</ol>${g.them ? veThe(g.them) : ''}</div>
    <div class="cot">${b.phai.map(veThe).join('')}</div>
  </div>
  ${b.luyen || b.quiz || b.dongho ? '<section class="the luyen" id="luyen"></section>' : ''}
  ${ganLuyen(b)}${ganIelmate(b)}
  ${b.nguon ? `<details class="nguon"><summary>Nguồn tham khảo</summary><ul>${b.nguon.map(k => `<li><a href="${NGUON[k][1]}" target="_blank" rel="noopener">${NGUON[k][0]}</a></li>`).join('')}</ul></details>` : ''}
  <nav class="ke" aria-label="Bài khác">${tr ? `<a href="#/${tr.id}">← ${tr.ten}</a>` : '<span></span>'}${sau ? `<a href="#/${sau.id}">${sau.ten} →</a>` : '<a href="#/">Về trang đầu</a>'}</nav>
  </article>`;
  const nt = $('#nut-thuoc'), ve = () => { const c = thuoc.has(b.id); nt.setAttribute('aria-pressed', c); nt.textContent = c ? 'Đã thuộc ✓' : 'Đánh dấu đã thuộc'; };
  ve();
  nt.onclick = () => { thuoc.has(b.id) ? thuoc.delete(b.id) : thuoc.add(b.id); luu(); ve(); };
  if (b.goc) $('#nut-anh').onclick = () => {
    const src = `img/goc/${b.goc}.webp`, im = $('img', hop);
    im.src = src; im.alt = `Ảnh gốc: ${b.ten}`;
    $('#tai-anh').href = src; $('#tai-anh').download = `${b.id}.webp`;
    hop.showModal();
  };
  if (b.luyen) luyenTap($('#luyen'));
  if (b.quiz) cauDo($('#luyen'), b.quiz);
  if (b.dongho) bamGio($('#luyen'), b.dongho);
}

function luyenTap(o) {
  let chon = [], xong = false;
  o.innerHTML = `<h3><span class="icon" aria-hidden="true">🧩</span><span class="son la">Thử xếp heading (không cần đọc passage)</span></h3>
    <p>Bấm các heading theo thứ tự bạn đoán. Bấm lại để bỏ chọn.</p>
    <div class="luyen-luoi"><ul class="chon">${HEADINGS.map(([k, t]) => `<li><button data-k="${k}"><i></i><span lang="en">${k}. ${t}</span></button></li>`).join('')}</ul>
    <div><p class="kq" role="status"></p><ol class="dap-an" hidden></ol><div class="nut-nhom"><button class="nut" id="kiem">Kiểm tra</button><button class="nut trang" id="lai">Làm lại</button></div></div></div>`;
  const kq = $('.kq', o), da = $('.dap-an', o), kiem = $('#kiem', o);
  const ve = () => {
    o.querySelectorAll('[data-k]').forEach(n => {
      const v = chon.indexOf(n.dataset.k);
      $('i', n).textContent = v < 0 ? '' : v + 1;
      n.setAttribute('aria-pressed', v >= 0); n.disabled = xong;
      n.className = xong ? (THU_TU[v] === n.dataset.k ? 'dung' : 'sai') : '';
    });
    kiem.disabled = xong || chon.length < HEADINGS.length;
    da.hidden = !xong;
    if (!xong) kq.textContent = `Đã xếp ${chon.length}/${HEADINGS.length} heading.`;
  };
  o.querySelectorAll('[data-k]').forEach(n => n.onclick = () => {
    const k = n.dataset.k; chon = chon.includes(k) ? chon.filter(x => x !== k) : [...chon, k]; ve();
  });
  kiem.onclick = () => {
    xong = true;
    const d = chon.filter((k, i) => k === THU_TU[i]).length;
    kq.textContent = d === HEADINGS.length ? 'Đúng hết luôn! Giờ chỉ cần đọc để kiểm chứng.' : `Đúng ${d}/${HEADINGS.length} vị trí. Thứ tự gợi ý:`;
    da.innerHTML = THU_TU.map(k => `<li>${k}. ${HEADINGS.find(h => h[0] === k)[2]}</li>`).join('');
    ve();
  };
  $('#lai', o).onclick = () => { chon = []; xong = false; ve(); };
  ve();
}

function cauDo(o, q) {
  o.innerHTML = `<h3><span class="icon" aria-hidden="true">🧩</span><span class="son la">${q.t}</span></h3>
    <blockquote lang="en">${q.doan}</blockquote>
    <ol class="cau-do">${q.cau.map(([t], i) => `<li><p><b>${i + 1}.</b> <span lang="en">${t}</span></p>
      <div class="nut-nhom" role="group" aria-label="Câu ${i + 1}">${q.chon.map((c, k) => `<button class="nut trang" data-i="${i}" data-c="${k}">${c}</button>`).join('')}</div>
      <p class="giai" role="status"></p></li>`).join('')}</ol>`;
  o.querySelectorAll('[data-c]').forEach(n => n.onclick = () => {
    const [, a, vi] = q.cau[n.dataset.i], li = n.closest('li'), dung = +n.dataset.c === a;
    li.querySelectorAll('button').forEach((x, k) => { x.disabled = true; x.classList.toggle('dung', k === a); x.classList.toggle('sai', x === n && !dung); });
    $('.giai', li).innerHTML = `<b>${dung ? 'Đúng rồi!' : `Đáp án là ${q.chon[a]}.`}</b> ${vi}`;
  });
}

function bamGio(o, de) {
  let i = Math.floor(Math.random() * de.length);
  o.innerHTML = `<h3><span class="icon" aria-hidden="true">⏱️</span><span class="son la">Luyện nói với đồng hồ</span></h3>
    <blockquote lang="en"></blockquote>
    <div class="dong-ho"><p class="pha" role="status"></p><p class="gio" role="timer"></p>
    <div class="nut-nhom"><button class="nut" id="chay"></button><button class="nut trang" id="de-khac">Đề khác</button></div></div>`;
  const pha = $('.pha', o), gio = $('.gio', o), chay = $('#chay', o);
  const hien = s => gio.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const dem = (giay, xong) => {
    const het = Date.now() + giay * 1000;
    clearInterval(dongHo); hien(giay);
    dongHo = setInterval(() => { const s = Math.max(0, Math.ceil((het - Date.now()) / 1000)); hien(s); if (!s) { clearInterval(dongHo); xong(); } }, 250);
  };
  const dau = () => { clearInterval(dongHo); $('blockquote', o).textContent = de[i]; pha.textContent = '1 phút chuẩn bị, rồi 2 phút nói'; hien(60); chay.textContent = 'Bắt đầu'; chay.onclick = chuanBi; };
  const noi = () => { pha.textContent = 'Nói đi nào!'; chay.textContent = 'Dừng'; chay.onclick = dau; dem(120, () => { pha.textContent = 'Hết giờ. Làm tốt lắm!'; chay.textContent = 'Làm lại'; }); };
  const chuanBi = () => { pha.textContent = 'Đang chuẩn bị, chỉ ghi từ khóa'; chay.textContent = 'Nói luôn'; chay.onclick = noi; dem(60, noi); };
  $('#de-khac', o).onclick = () => { i = (i + 1) % de.length; dau(); };
  dau();
}

function dieuHuong(e) {
  if (location.hash === '#noi-dung') return;
  const k = location.hash.replace(/^#\/?/, ''), b = BAI.find(x => x.id === k), l = LUYEN.find(x => 'luyen/' + x.id === k), ds = k === 'luyen-tap', nk = /^nhat-ky(\/|$)/.test(k), n = NHOM.find(x => x[0] === k);
  if (hop.open) hop.close();
  clearInterval(dongHo); dungLuyen();
  b ? trangBai(b) : l ? trangLuyen(l) : ds ? trangLuyenTap() : nk ? trangNhatKy(...k.split('/').slice(1)) : trangChu();
  const ten = b ? b.ten : l ? l.t : ds ? 'Luyện tập' : nk ? 'Nhật ký luyện đề' : '';
  document.title = `${ten ? ten + ' | ' : ''}Sổ tay mẹo IELTS`;
  const o = b || (l && BAI.find(x => x.id === l.bai));
  document.querySelectorAll('.dau nav a, .dau .vao-luyen').forEach(a => a.toggleAttribute('aria-current', a.hash === `#/${o ? o.nhom : n || ds ? k : '-'}` || (l && a.hash === '#/luyen-tap') || (nk && a.hash === '#/nhat-ky')));
  if (n) $('#' + k).scrollIntoView(); else scrollTo(0, 0);
  if (e) main.focus({ preventScroll: true });
}
addEventListener('hashchange', dieuHuong);
hop.addEventListener('click', e => { if (e.target === hop) hop.close(); });
dieuHuong();
