history.scrollRestoration = 'manual';
const $ = (s, r = document) => r.querySelector(s);
const main = $('#noi-dung'), hop = $('#anh-goc');
const NHOM = [['listening', 'Listening', 'xanh'], ['reading', 'Reading', 'vang'], ['writing', 'Writing', 'hong']];

// Các bài đã thuộc được nhớ ngay trên máy người xem
const KHOA = 'ielts-da-thuoc';
let thuoc = new Set();
try { thuoc = new Set(JSON.parse(localStorage.getItem(KHOA)) || []); } catch {}
const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify([...thuoc])); } catch {} };

const veThe = c => `<section class="the ${c.nen}"><h3><span class="icon" aria-hidden="true">${c.icon}</span><span class="son ${c.mau}">${c.t}</span></h3>${c.html}</section>`;

const MAU = ['tim', 'hong', 'vang', 'xanh', 'la'];
const veBuoc = (g, b, i) => `<li class="the buoc">
  <h3><span class="stt ${MAU[i]}">${i + 1}</span><span class="son ${MAU[i]}">${b.t}${b.en ? ` <small lang="en">(${b.en})</small>` : ''}</span></h3>
  ${b.y || b.html || b.q ? `<div class="ruot${b.q ? ' co-hoi' : ''}">
    <div class="y${b.anh && !b.q ? ' co-hinh' : ''}">${b.anh && !b.q ? hinh(b.anh) : ''}<div>${b.html || ul(...b.y)}</div></div>
    ${b.q ? `<div class="ben">${b.anh ? hinh(b.anh) : ''}<aside><h4>${b.nhan || g.nhan}</h4><div${b.vi ? '' : ' lang="en"'}>${ok(...b.q)}</div></aside></div>` : ''}
  </div>` : ''}
</li>`;

function trangChu() {
  const the = b => `<li><a class="note ${b.mau}" href="#/${b.id}">
    <span class="note-hinh"><img src="img/ve/${b.anh}.webp" alt=""></span>
    <strong>${b.ten}</strong><span>${b.tom}</span>
    ${thuoc.has(b.id) ? '<em>Đã thuộc ✓</em>' : ''}</a></li>`;
  main.innerHTML = `
  <section class="mo-dau">
    <div>
      <h1><span class="son tim">Sổ tay</span> <span class="son vang">mẹo IELTS</span></h1>
      <p>7 tờ note nhỏ xinh cho Listening, Reading và Writing. Mỗi tờ là một công thức làm bài, đọc vài phút là nắm được.</p>
      <p class="tien-do"><progress max="${BAI.length}" value="${thuoc.size}" aria-label="Số bài đã thuộc"></progress> Đã thuộc ${thuoc.size}/${BAI.length} bài</p>
    </div>
    <img src="img/ve/hoc.webp" alt="Bạn nữ đeo tai nghe đang ghi chép" width="252" height="158">
  </section>
  <div class="cac-nhom">${NHOM.map(([k, t, m]) => { const ds = BAI.filter(b => b.nhom === k);
    return `<section id="${k}" style="--n:${ds.length}"><h2><span class="son ${m}">${t}</span></h2><ul class="luoi">${ds.map(the).join('')}</ul></section>`; }).join('')}</div>`;
}

function trangBai(b) {
  const i = BAI.indexOf(b), tr = BAI[i - 1], sau = BAI[i + 1], g = b.giua;
  main.innerHTML = `<article>
  <header class="tua">
    <img src="img/ve/${b.anh}.webp" alt="">
    <div><h1><span class="son ${b.mau}">${b.ten}</span></h1><p>${b.phu}</p></div>
    <div class="nut-nhom"><button class="nut" id="nut-thuoc" aria-pressed="${thuoc.has(b.id)}"></button><button class="nut trang" id="nut-anh">Xem ảnh gốc</button></div>
  </header>
  <div class="ba-cot">
    <div class="cot">${b.trai.map(veThe).join('')}</div>
    <div class="cot giua"><h2><span class="son hong">${g.t}</span><small>${g.phu}</small></h2>
      <ol class="cac-buoc${g.gon ? ' gon' : ''}">${g.buoc.map((x, n) => veBuoc(g, x, n)).join('')}</ol>${g.them ? veThe(g.them) : ''}</div>
    <div class="cot">${b.phai.map(veThe).join('')}</div>
  </div>
  ${b.luyen ? '<section class="the luyen" id="luyen"></section>' : ''}
  <nav class="ke" aria-label="Bài khác">${tr ? `<a href="#/${tr.id}">← ${tr.ten}</a>` : '<span></span>'}${sau ? `<a href="#/${sau.id}">${sau.ten} →</a>` : '<a href="#/">Về trang đầu</a>'}</nav>
  </article>`;
  const nt = $('#nut-thuoc'), ve = () => { const c = thuoc.has(b.id); nt.setAttribute('aria-pressed', c); nt.textContent = c ? 'Đã thuộc ✓' : 'Đánh dấu đã thuộc'; };
  ve();
  nt.onclick = () => { thuoc.has(b.id) ? thuoc.delete(b.id) : thuoc.add(b.id); luu(); ve(); };
  $('#nut-anh').onclick = () => {
    const src = `img/goc/${b.goc}.webp`, im = $('img', hop);
    im.src = src; im.alt = `Ảnh gốc: ${b.ten}`;
    $('#tai-anh').href = src; $('#tai-anh').download = `${b.id}.webp`;
    hop.showModal();
  };
  if (b.luyen) luyenTap($('#luyen'));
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

function dieuHuong(e) {
  if (location.hash === '#noi-dung') return;
  const k = location.hash.replace(/^#\/?/, ''), b = BAI.find(x => x.id === k), n = NHOM.find(x => x[0] === k);
  if (hop.open) hop.close();
  b ? trangBai(b) : trangChu();
  document.title = b ? `${b.ten} | Sổ tay mẹo IELTS` : 'Sổ tay mẹo IELTS';
  document.querySelectorAll('.dau nav a').forEach(a => a.toggleAttribute('aria-current', a.hash === `#/${b ? b.nhom : n ? k : '-'}`));
  if (n) $('#' + k).scrollIntoView(); else scrollTo(0, 0);
  if (e) main.focus({ preventScroll: true });
}
addEventListener('hashchange', dieuHuong);
hop.addEventListener('click', e => { if (e.target === hop) hop.close(); });
dieuHuong();
