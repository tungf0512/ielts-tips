/* Các sổ để ôn: lỗi hay vướng, câu sai, paraphrase, câu sửa Writing, nhớ lại note.
   Câu người dùng dán vào chỉ nằm trong localStorage của máy họ. */
const bam = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return 'k' + h.toString(36); };
const KHO_PP = CAP_PP.map(([bai, a, b]) => ({ id: bam(bai + '|' + a), bai, a, b }));
const KIEU_SUA = {
  mt: ['Mạo từ a, an, the', 'Soát từng danh từ đếm được số ít: phía trước đã có a, an, the, my hoặc this chưa?'],
  th: ['Thì của động từ', 'Gạch chân từng động từ, tự hỏi chuyện đó xảy ra lúc nào.'],
  sn: ['Số ít, số nhiều', 'Nhìn danh từ sau many, these, several: có <span class="lien">-s</span> chưa? Information, advice thì không thêm <span class="lien">-s</span>.'],
  hh: ['Chủ ngữ và động từ lệch nhau', 'Tìm chủ ngữ thật của từng động từ. Chủ ngữ số ít thì động từ hiện tại có <span class="lien">-s</span>.'],
  gt: ['Giới từ', 'Soát chữ đi sau động từ và danh từ: depend on, an increase in, the reason for.'],
  cum: ['Cụm từ không tự nhiên', 'Cụm nào bạn dịch từ tiếng Việt sang thì thay bằng cụm bạn từng đọc thấy.'],
  tl: ['Loại từ', 'Soát đuôi từ: economy, economic, economically. Trước danh từ thường cần tính từ.'],
  lap: ['Lặp từ', 'Tìm từ xuất hiện quá nhiều, đổi một chỗ hoặc dùng this + danh từ.'],
  dai: ['Câu quá dài hoặc cụt', 'Câu dài quá hai dòng thì tách. Câu thiếu động từ chính thì sửa.'],
  noi: ['Nối ý', 'Đoạn nào cũng mở bằng Moreover, Furthermore thì đổi sang this + danh từ.'],
  ct: ['Chính tả, dấu câu', 'Đọc ngược từng câu từ cuối bài lên, chỉ tìm chính tả và dấu câu.'],
};
const LUA_TF = ['TRUE', 'FALSE', 'YES', 'NO', 'NOT GIVEN'];
const nutTF = '<p class="nut-tf" role="group" aria-label="Chọn nhanh">' + LUA_TF.map(t => `<button type="button" data-tf="${t}">${t}</button>`).join('') + '</p>';
const ganTF = (r, o) => r.querySelectorAll('[data-tf]').forEach(b => b.onclick = () => { o.value = b.dataset.tf; });
const xuongDong = s => sach(s).replace(/\n/g, '<br>');
const muc = (l, id) => NK[l].find(x => String(x.i) === String(id));
const capPP = id => /^k/.test(id) ? KHO_PP.find(c => c.id === id) : muc('pp', id);
const dem = (n, chu, l) => { const t = THE[l].ds().map(lichThe).filter(c => c && c.m && !c.xong && c.han <= ngay()).length; return n ? `${n} ${chu}${t ? `, ${t} tới hạn` : ''}.` : ''; };

/* So hai câu theo từng chữ: chữ bỏ đi và chữ thêm vào */
function soKhac(a, b) {
  const x = a.trim().split(/\s+/).slice(0, 300), y = b.trim().split(/\s+/).slice(0, 300), d = Array.from({ length: x.length + 1 }, () => new Uint16Array(y.length + 1)), ra = [];
  for (let i = x.length - 1; i >= 0; i--) for (let j = y.length - 1; j >= 0; j--) d[i][j] = x[i] === y[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  let i = 0, j = 0; const them = (t, w) => { const c = ra[ra.length - 1]; if (c && c[0] === t) c[1].push(w); else ra.push([t, [w]]); };
  while (i < x.length || j < y.length) { if (i < x.length && j < y.length && x[i] === y[j]) { them('', x[i++]); j++; } else if (i < x.length && (j >= y.length || d[i + 1][j] >= d[i][j + 1])) them('del', x[i++]); else them('ins', y[j++]); }
  return ra.map(([t, w]) => t ? `<${t}>${sach(w.join(' '))}</${t}>` : sach(w.join(' '))).join(' ');
}

const THE = {
  loi: { ten: 'Lỗi hay vướng', icon: '🔁', mau: 'hong', giay: 20, ds: () => Object.keys(NK.loi).map(k => 'loi|' + k), co: id => !!NK.loi[id],
    ke: () => { const n = Object.keys(NK.loi).length; return n ? `${n} chỗ vướng khi làm đề và làm bài luyện.` : 'Chỗ vướng khi làm đề và làm bài luyện sẽ tự vào đây.'; },
    mat: k => { const [id, l] = tachKhoa(k), c = NK.loi[k], [t, s] = layLy(id, l), b = cuaNote(id).giua.buoc[l]; return { nhan: DANG[id][0],
      truoc: `<p class="to-chu">${t}</p><p>Đã sai ${nguonSai(id, c)}${c.de ? `, gần nhất ở ${sach(c.de)}` : ''}. Lần sau gặp lại, bạn sẽ làm gì?</p>`,
      sau: () => ({ html: `<p class="rut">${s}</p>${b ? `<p><span class="chip ${MAU[l % 5]}">Bước ${+l + 1}: ${b.t}</span> <a href="#/${id}">Mở note</a></p>` : ''}${c.ghi.length ? `<p>Bạn từng ghi:</p><ul class="loi-quen">${c.ghi.map(g => `<li>${sach(g)}</li>`).join('')}</ul>` : ''}` }) }; } },

  cau: { ten: 'Sổ câu sai', icon: '🎯', mau: 'vang', giay: 60, ds: () => NK.cau.map(c => 'cau|' + c.i), co: id => !!muc('cau', id), trang: soCau,
    ke: () => dem(NK.cau.length, 'câu', 'cau') || 'Lưu câu đã làm sai để vài hôm sau làm lại từ đầu.',
    mat: id => { const c = muc('cau', id), tf = LUA_TF.includes(c.dung.trim().toUpperCase()); return { nhan: c.dang ? DANG[c.dang][0] : 'Câu đã sai', lat: 'Xem đáp án', nho: 'Làm đúng', quen: 'Vẫn sai',
      truoc: `${c.doan ? `<div class="bai-doc" lang="en"><p>${xuongDong(c.doan)}</p></div>` : ''}<p class="to-chu cau-hoi" lang="en">${xuongDong(c.q)}</p><label class="tra-loi">Câu trả lời của bạn <input id="tl" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="200"></label>${tf ? nutTF : ''}`,
      gan: lat => { const o = $('#tl'); o.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); lat(); } }; if (tf) ganTF(main, o); },
      sau: () => { const v = $('#tl').value.trim(), dung = v ? khopDap(v, c.dung) : undefined; $('#tl').disabled = true; return { dung, html: `<p class="rut">${v ? (dung ? 'Đúng rồi. ' : 'Chưa khớp. ') : ''}Đáp án: <b lang="en">${sach(c.dung)}</b></p>${c.chon ? `<p>Lần trước bạn chọn: <span lang="en">${sach(c.chon)}</span></p>` : ''}${c.lua ? `<p>Bạn bị lừa vì: ${xuongDong(c.lua)}</p>` : ''}${c.nguon ? `<p><a href="#/luyen/${c.nguon.split(':')[0]}">Mở bài luyện chứa câu này</a></p>` : ''}` }; } }; } },

  pp: { ten: 'Sổ paraphrase', icon: '🔀', mau: 'xanh', giay: 15, ds: () => [...NK.pp.map(c => 'pp|' + c.i), ...(NK.tatKho ? [] : KHO_PP.map(c => 'pp|' + c.id))], co: id => !!capPP(id), trang: soPP,
    ke: () => `${NK.pp.length ? `${NK.pp.length} cặp của bạn` : 'Chưa có cặp của bạn'}, ${KHO_PP.length} cặp có sẵn${NK.tatKho ? ' (đang tắt)' : ''}.`,
    mat: id => { const c = capPP(id), l = lichThe('pp|' + id) || {}, xuoi = ((l.bac || 0) + (l.q || 0)) % 2 === 0, x = c.bai && LUYEN.find(y => y.id === c.bai), nguon = !x ? 'bài' : x.kieu === 'nghe' ? 'băng' : 'bài đọc'; return { nhan: 'Cùng ý, khác chữ',
      truoc: `<p class="to-chu" lang="en">${sach(dep(xuoi ? c.a : c.b))}</p><p>${xuoi ? `Đây là chữ trong đề. Trong ${nguon}, ý này có thể được nói thế nào?` : `Đây là chữ trong ${nguon}. Đề có thể viết lại thành gì?`}</p>`,
      sau: () => ({ html: `<p class="rut" lang="en"><b>${sach(dep(xuoi ? c.b : c.a))}</b></p><p>Bạn nghĩ ra cách nói khác mà cùng ý thì cũng tính là nhớ.</p>${x ? `<p class="ghi-chu">Lấy từ bài <a href="#/luyen/${x.id}">${x.t}</a></p>` : ''}` }) }; } },

  sua: { ten: 'Câu sửa Writing', icon: '✏️', mau: 'tim', giay: 60, ds: () => NK.sua.map(c => 'sua|' + c.i), co: id => !!muc('sua', id), trang: soSua,
    ke: () => dem(NK.sua.length, 'câu', 'sua') || 'Giữ lại vài câu đã được sửa trong mỗi bài viết, rồi tự sửa lại.',
    mat: id => { const c = muc('sua', id); return { nhan: 'Tự sửa câu này', lat: 'So với bản đúng', nho: 'Sửa được', quen: 'Chưa sửa được',
      truoc: `<p>Câu này còn lỗi. Sửa ngay trong ô rồi so.</p><textarea id="tl" rows="4" lang="en" spellcheck="false" aria-label="Câu cần sửa" maxlength="1200">${sach(c.goc)}</textarea>`,
      sau: () => { const v = $('#tl').value.trim(), dung = gonCau(v) === gonCau(c.moi), y = v && v !== c.goc.trim(); $('#tl').disabled = true; return { dung: y ? dung || undefined : undefined, html: `${y ? dung ? '<p class="rut">Khớp hẳn với bản đúng!</p>' : `<p><b>Câu của bạn so với bản đúng</b></p><p class="so-khac" lang="en">${soKhac(v, c.moi)}</p><p class="ghi-chu">Khác chữ chưa chắc là sai. Xem bạn đã sửa đúng chỗ lỗi chưa.</p>` : ''}<p><b>Câu gốc được sửa thế này</b></p><p class="so-khac" lang="en">${soKhac(c.goc, c.moi)}</p><p>${c.kieu.map(k => `<span class="chip vang">${KIEU_SUA[k][0]}</span>`).join(' ')}</p>${c.kieu[0] ? `<p>${KIEU_SUA[c.kieu[0]][1]}</p>` : ''}` }; } }; } },

  note: { ten: 'Nhớ lại note', icon: '🧠', mau: 'la', giay: 60, ds: () => BAI.map(b => 'note|' + b.id), co: id => !!cuaNote(id), trang: soNote,
    ke: () => `Đã thuộc ${thuoc.size}/${BAI.length} note.`,
    mat: id => { const n = cuaNote(id), b = n.giua.buoc; return { nhan: n.ten, lat: 'Lật tất cả', nho: `Nhớ đủ ${b.length} ý`, quen: 'Quên ít nhất một ý',
      truoc: `<p class="to-chu">${n.giua.t}</p><p>Note này có ${b.length} ý. Nói ra hoặc gõ từng ý, rồi lật để so.</p><ol class="nho-buoc">${b.map((x, i) => `<li><span class="stt ${MAU[i % 5]}">${i + 1}</span><input aria-label="Ý ${i + 1}" autocomplete="off" maxlength="200"><button type="button" class="nut trang" data-lat="${i}" aria-label="Lật ý ${i + 1}">Lật</button><p hidden>${x.t}${x.en ? ` <small lang="en">(${x.en})</small>` : ''}</p></li>`).join('')}</ol>`,
      gan: () => document.querySelectorAll('[data-lat]').forEach(x => x.onclick = () => { const p = $('p', x.parentElement); p.hidden = false; x.hidden = true; if (![...document.querySelectorAll('[data-lat]')].some(y => !y.hidden)) $('#lat').click(); else $('[data-lat]:not([hidden])').focus({ preventScroll: true }); }),
      sau: () => { document.querySelectorAll('[data-lat]').forEach(x => { x.hidden = true; $('p', x.parentElement).hidden = false; }); return { html: `<p>Đúng ý là được, không cần đúng từng chữ. <a href="#/${id}">Mở note</a></p>` }; } }; } },
};
const gonCau = s => dep(s).toLowerCase().replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '');
/* Chấp nhận “B”, “B. chữ…”, TRUE viết tắt T, và nhiều đáp án cách nhau bằng dấu / */
function khopDap(v, dung) {
  const tat = { t: 'true', f: 'false', ng: 'not given', y: 'yes', n: 'no' }, g = s => { const t = gon(s); return tat[t] || t; }, x = g(v);
  // Các chữ cái đáp án trong chuỗi: “B”, “B. chữ…”, “A, C”, “A. … / C. …”. Không phải kiểu chữ cái thì trả ''
  const chu = s => { s = s.trim(); if (/^[A-J](\s*(,|\/|and|\s)\s*[A-J])*$/i.test(s)) return s.replace(/and/gi, ' ').match(/[A-J]/gi).join('').toLowerCase().split('').sort().join(''); const p = s.split(' / '); return p.every(t => /^[A-J][.):]\s/i.test(t)) ? p.map(t => t[0].toLowerCase()).sort().join('') : ''; };
  const cd = chu(dung); if (cd && chu(v)) return chu(v) === cd;
  const lm = s => (s.trim().match(/^([ivx]+)(?:[.):]\s|$)/i) || [])[1]; if (lm(dung) && lm(v)) return lm(dung).toLowerCase() === lm(v).toLowerCase(); // số La Mã của heading
  return g(dung) === x || (!cd && dung.split('/').some(d => g(d) === x)) || ((cd.length === 1 || !!lm(dung)) && gon(dung.trim().replace(/^([A-J]|[ivx]+)[.):]\s*/i, '')) === x);
}

/* ───── Thêm, sửa, xóa mục của một sổ ───── */
function themMuc(l, x, sua) {
  const i = sua ? sua.i : Date.now() + (NK[l].some(y => y.i === Date.now()) ? 1 : 0), m = { ...x, i, d: sua ? sua.d : ngay(), luc: Date.now() };
  if (sua) NK[l] = NK[l].map(y => y.i === i ? m : y); else { NK[l].push(m); NK.on[`${l}|${i}`] = { bac: 0, han: ngay(1), q: 0, luc: Date.now() }; }
  return luuNK() ? m : null;
}
function xoaMuc(l, i) { NK[l] = NK[l].filter(x => String(x.i) !== String(i)); delete NK.on[`${l}|${i}`]; NK.xoa.push(String(i)); luuNK(); }
const khiOn = k => { const c = lichThe(k); return !c ? 'chưa ôn' : c.xong ? 'đã nhớ chắc' : c.han <= ngay() ? 'tới hạn' : `ôn lại ${ngayDep(c.han)}`; };
const dongMuc = (l, x, chu, phu) => `<li><div>${chu}<small>${phu ? phu + ' · ' : ''}${khiOn(`${l}|${x.i}`)}</small></div><button type="button" class="nut-chu" data-sua="${x.i}">Sửa</button><button type="button" class="bo" data-xoa="${x.i}" aria-label="Xóa mục này">✕</button></li>`;
function ganMuc(l, sua) {
  document.querySelectorAll('[data-sua]').forEach(b => b.onclick = () => { sua(muc(l, b.dataset.sua)); });
  document.querySelectorAll('[data-xoa]').forEach(b => b.onclick = () => { if (!b.dataset.chac) { b.dataset.chac = 1; b.textContent = 'Xóa?'; return; } xoaMuc(l, b.dataset.xoa); THE[l].trang(); });
}
const nutOnSo = l => { const n = THE[l].ds().filter(k => !chuaOn(k) && denLuot(k)).length; return n ? `<p class="nut-nhom"><a class="nut trang nut-lien-ket" href="#/nhat-ky/on/${l}/on">Ôn ${n} thẻ tới hạn</a></p>` : ''; };
const veOn = '<p class="ve"><a href="#/nhat-ky/on">← Ôn tập</a></p>';
const HONG_LUU = 'Trình duyệt không cho lưu (có thể bạn đang ở chế độ ẩn danh).';

function soCau(dang = '', sua = null, bao = '') {
  const c = sua || { dang: DANG[dang] ? dang : '', q: '', doan: '', chon: '', dung: '', lua: '' };
  khungNK('on', 'Sổ câu sai', 'Lưu câu bạn làm sai, hôm khác làm lại mà chưa thấy đáp án.', `${veOn}${sua ? '' : nutOnSo('cau')}
  <form id="them-muc" class="o-so-moi" autocomplete="off"><h2>${sua ? 'Sửa câu này' : 'Thêm câu sai'}</h2>${sua ? '' : '<p>Mỗi buổi chọn 2–3 câu đáng nhất thôi. Chỉ cần câu hỏi và đáp án đúng, còn lại có thì tốt.</p>'}
  <label>Câu hỏi, dán kèm các lựa chọn nếu có <textarea name="q" rows="3" maxlength="1500" lang="en">${sach(c.q)}</textarea></label>
  <div class="hang-o"><label class="rong">Đáp án đúng <input name="dung" maxlength="200" value="${sach(c.dung)}"></label><label class="rong">Bạn đã chọn <input name="chon" maxlength="200" value="${sach(c.chon)}"></label></div>
  <label>Đoạn chứa đáp án <textarea name="doan" rows="4" maxlength="3000" lang="en" placeholder="Dán 2–5 câu quanh chỗ có đáp án">${sach(c.doan)}</textarea></label>
  <div class="hang-o"><label class="rong">Mình bị lừa vì… <input name="lua" maxlength="300" value="${sach(c.lua)}" placeholder="bài nói some, đề viết all"></label><label>Dạng ${chonDang('dang', c.dang).replace(/<optgroup label="(Writing|Speaking)">.*?<\/optgroup>/g, '')}</label></div>
  <p class="bao" role="status">${bao}</p><p class="nut-nhom"><button class="nut">${sua ? 'Lưu thay đổi' : 'Lưu câu này'}</button>${sua ? '<button type="button" class="nut trang" id="thoi">Thôi</button>' : ''}</p>
  <p class="ghi-chu">Câu bạn dán chỉ nằm trong máy này và trong bản sao bạn tự tải.</p></form>
  ${NK.cau.length && !sua ? `<h2><span class="son vang">${NK.cau.length} câu đã lưu</span></h2><ul class="ds-muc">${[...NK.cau].reverse().map(x => dongMuc('cau', x, `<span lang="en">${sach(catChu(x.q, 110))}</span>`, x.dang ? DANG[x.dang][0] : '')).join('')}</ul>` : ''}`);
  const f = $('#them-muc');
  f.onsubmit = e => {
    e.preventDefault(); const v = t => f.elements[t].value.trim();
    if (!v('q') || !v('dung')) { $('.bao', f).textContent = 'Cần ít nhất câu hỏi và đáp án đúng.'; return; }
    const ok = themMuc('cau', { ...(sua && sua.nguon ? { nguon: sua.nguon } : {}), dang: v('dang'), q: v('q'), doan: v('doan'), chon: v('chon'), dung: v('dung'), lua: v('lua') }, sua);
    if (ok) soCau(v('dang'), null, sua ? 'Đã sửa.' : 'Đã lưu. Mai câu này quay lại trong Ôn 10 phút.'); else $('.bao', f).textContent = HONG_LUU;
  };
  if (sua) $('#thoi').onclick = () => soCau(); else ganMuc('cau', x => { soCau('', x); scrollTo(0, 0); });
}
const catChu = (s, n) => s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s;

function soPP(_, sua = null, bao = '') {
  const c = sua || { a: '', b: '' };
  khungNK('on', 'Sổ paraphrase', 'Cùng một ý, đề viết một kiểu, bài nói một kiểu. Ôn cả hai chiều.', `${veOn}${sua ? '' : nutOnSo('pp')}
  <form id="them-muc" class="o-so-moi" autocomplete="off"><h2>${sua ? 'Sửa cặp này' : 'Thêm một cặp'}</h2>
  <div class="hang-o"><label class="rong">Đề viết <input name="a" maxlength="200" lang="en" value="${sach(c.a)}" placeholder="cheap to run"></label><label class="rong">Bài nói <input name="b" maxlength="200" lang="en" value="${sach(c.b)}" placeholder="low running costs"></label></div>
  <p class="bao" role="status">${bao}</p><p class="nut-nhom"><button class="nut">${sua ? 'Lưu thay đổi' : 'Lưu cặp này'}</button>${sua ? '<button type="button" class="nut trang" id="thoi">Thôi</button>' : ''}</p></form>
  ${sua ? '' : `${NK.pp.length ? `<h2><span class="son xanh">${NK.pp.length} cặp của bạn</span></h2><ul class="ds-muc">${[...NK.pp].reverse().map(x => dongMuc('pp', x, `<span lang="en">${sach(x.a)} <b aria-label="nghĩa là">=</b> ${sach(x.b)}</span>`)).join('')}</ul>` : ''}
  <h2><span class="son la">Cặp có sẵn</span></h2><p>${KHO_PP.length} cặp lấy từ các bài luyện trên trang. Mỗi ngày Ôn 10 phút đưa ra vài cặp mới.</p>
  <p class="nut-nhom"><a class="nut trang nut-lien-ket" href="#/nhat-ky/on/pp/on">Ôn tối đa 10 cặp</a></p>
  <p><label class="mot-tick"><input type="checkbox" id="kho"${NK.tatKho ? '' : ' checked'}><span>Trộn cặp có sẵn vào Ôn 10 phút</span></label></p>
  <details><summary>Xem hết các cặp</summary><ul class="ds-muc kho-pp">${KHO_PP.map(x => `<li><div lang="en">${sach(dep(x.a))} <b>=</b> ${sach(dep(x.b))}</div></li>`).join('')}</ul></details>`}`);
  const f = $('#them-muc');
  f.onsubmit = e => {
    e.preventDefault(); const a = f.elements.a.value.trim(), b = f.elements.b.value.trim(), noi = t => { $('.bao', f).textContent = t; };
    if (!a || !b) return noi('Nhập cả hai vế của cặp.');
    if (!sua && NK.pp.some(x => gonCau(x.a) === gonCau(a) && gonCau(x.b) === gonCau(b))) return noi('Cặp này có trong sổ rồi.');
    if (themMuc('pp', { a, b }, sua)) { soPP('', null, sua ? 'Đã sửa.' : 'Đã lưu. Thêm cặp nữa cũng được.'); $('[name=a]').focus({ preventScroll: true }); } else noi(HONG_LUU);
  };
  if (sua) { $('#thoi').onclick = () => soPP(); return; }
  $('#kho').onchange = e => { NK.tatKho = !e.target.checked; luuNK(); };
  ganMuc('pp', x => { soPP('', x); scrollTo(0, 0); });
}

/* Các bài viết đã lưu câu, mới nhất trước: [[tên bài, [các câu]]…] */
function baiSua() { const m = new Map(); [...NK.sua].sort((a, b) => b.i - a.i).forEach(c => { const k = c.bai ? c.bai.toLowerCase() : c.d; if (!m.has(k)) m.set(k, []); m.get(k).push(c); }); return [...m.values()]; }
/* Loại lỗi hay gặp nhất trong 10 bài gần đây: [[kiểu, số câu]…] */
function loiVietNhieu() { const n = {}; baiSua().slice(0, 10).flat().forEach(c => c.kieu.forEach(k => { n[k] = (n[k] || 0) + 1; })); return Object.entries(n).sort((a, b) => b[1] - a[1]); }
function bangSua() {
  const bai = baiSua(), co = (ds, k) => ds.filter(b => b.some(c => c.kieu.includes(k))).length, ga = bai.slice(0, 5), xa = bai.slice(5, 10), ds = loiVietNhieu(); if (!ds.length) return '';
  return `<h2><span class="son hong">Loại lỗi hay gặp</span></h2><ul class="loai-loi">${ds.map(([k, n]) => `<li><div><b>${KIEU_SUA[k][0]}</b><small>${n} câu${bai.length > 1 ? `, có trong ${co(ga, k)}/${ga.length} bài gần nhất` : ''}${xa.length === 5 ? `, 5 bài trước đó: ${co(xa, k)}/5` : ''}</small></div>${bai.length > 1 ? `<span class="cham-bai" aria-hidden="true">${[...ga].reverse().map(b => `<i class="${b.some(c => c.kieu.includes(k)) ? 'co' : ''}"></i>`).join('')}</span>` : ''}</li>`).join('')}</ul>${bai.length > 1 ? '<p class="ghi-chu">Mỗi chấm là một bài viết, bài mới nhất ở bên phải. Chấm đậm là bài có lỗi đó trong các câu bạn đã lưu.</p>' : ''}`;
}
const nhacViet = () => { const ds = loiVietNhieu().slice(0, 3); return ds.length ? `<section class="the kem nhac-viet"><h3><span class="icon" aria-hidden="true">✏️</span><span class="son tim">Lúc soát bài, săn ${ds.length} lỗi này trước</span></h3><ul class="loi-quen">${ds.map(([k, n]) => `<li><b>${KIEU_SUA[k][0]}</b> (${n} câu đã lưu). ${KIEU_SUA[k][1]}</li>`).join('')}</ul><p><a href="#/tap/san-loi">Tập săn lỗi 4 phút</a></p></section>` : ''; };

function soSua(_, sua = null, bao = '', bai = null) {
  const p = [...NK.phien].reverse().find(x => x.kn === 'writing' && x.d === ngay()), c = sua || { bai: bai !== null ? bai : p ? p.de : '', goc: '', moi: '', kieu: [] };
  khungNK('on', 'Câu sửa Writing', 'Giữ lại câu gốc và câu đã được sửa. Vài hôm sau bạn tự sửa lại câu gốc.', `${veOn}${sua ? '' : nutOnSo('sua')}
  <form id="them-muc" class="o-so-moi" autocomplete="off"><h2>${sua ? 'Sửa mục này' : 'Thêm câu đã sửa'}</h2>${sua ? '' : '<p>Mỗi bài viết chọn 3 câu, ưu tiên lỗi bạn đã gặp nhiều lần.</p>'}
  <label>Tên bài viết <input name="bai" maxlength="80" value="${sach(c.bai)}" placeholder="Task 2, đề về giao thông"></label>
  <label>Câu gốc của bạn <textarea name="goc" rows="3" maxlength="1200" lang="en" spellcheck="false">${sach(c.goc)}</textarea></label>
  <label>Câu đã sửa <textarea name="moi" rows="3" maxlength="1200" lang="en" spellcheck="false">${sach(c.moi)}</textarea></label>
  <fieldset><legend>Lỗi loại nào? Chọn 1–2 loại</legend><div class="lua ngang">${Object.keys(KIEU_SUA).map(k => `<label><input type="checkbox" name="kieu" value="${k}"${c.kieu.includes(k) ? ' checked' : ''}><span>${KIEU_SUA[k][0]}</span></label>`).join('')}</div></fieldset>
  <p class="bao" role="status">${bao}</p><p class="nut-nhom"><button class="nut">${sua ? 'Lưu thay đổi' : 'Lưu câu này'}</button>${sua ? '<button type="button" class="nut trang" id="thoi">Thôi</button>' : ''}</p></form>
  ${sua ? '' : bangSua()}
  ${NK.sua.length && !sua ? `<h2><span class="son tim">${NK.sua.length} câu đã lưu</span></h2><ul class="ds-muc">${[...NK.sua].reverse().map(x => dongMuc('sua', x, `<span lang="en">${sach(catChu(x.goc, 110))}</span>`, [x.bai && sach(x.bai), ...x.kieu.map(k => KIEU_SUA[k][0])].filter(Boolean).join(' · '))).join('')}</ul>` : ''}`);
  const f = $('#them-muc');
  f.onsubmit = e => {
    e.preventDefault(); const v = t => f.elements[t].value.trim(), noi = t => { $('.bao', f).textContent = t; }, kieu = [...f.querySelectorAll('[name=kieu]:checked')].map(x => x.value);
    if (!v('goc') || !v('moi')) return noi('Cần cả câu gốc và câu đã sửa.');
    if (v('goc') === v('moi')) return noi('Hai câu đang giống hệt nhau.');
    if (!kieu.length) return noi('Chọn ít nhất một loại lỗi.');
    if (!themMuc('sua', { bai: v('bai'), goc: v('goc'), moi: v('moi'), kieu }, sua)) return noi(HONG_LUU);
    const n = v('bai') ? NK.sua.filter(x => x.bai === v('bai')).length : 0;
    soSua('', null, sua ? 'Đã sửa.' : n >= 3 ? `Đã lưu ${n} câu cho bài này, đủ rồi đó.` : 'Đã lưu. Mai câu này quay lại trong Ôn 10 phút.', v('bai'));
  };
  if (sua) $('#thoi').onclick = () => soSua(); else ganMuc('sua', x => { soSua('', x); scrollTo(0, 0); });
}

const tinhNote = id => { const c = NK.on['note|' + id]; return thuoc.has(id) ? 'Đã thuộc ✓' : c && c.dau ? `Nhớ 1/2 lần, ôn lại từ ${ngayDep(ngay(3, c.dau))}` : c && c.m ? 'Chưa nhớ đủ' : 'Chưa thử'; };
function soNote() {
  khungNK('on', 'Nhớ lại note', 'Che note đi và tự nhớ các ý. Nhớ đủ hai lần, cách nhau từ 3 ngày, thì note được tính là đã thuộc.', `${veOn}${nutOnSo('note')}
  ${NHOM.map(([g, t, m]) => `<h2><span class="son ${m}">${t}</span></h2><ul class="ds-muc">${BAI.filter(b => b.nhom === g).map(b => `<li><div><a href="#/nhat-ky/on/note/${b.id}">${b.ten}</a><small>${tinhNote(b.id)}</small></div></li>`).join('')}</ul>`).join('')}`);
}
/* Nút trong từng tờ note */
const nutNote = b => `<a class="nut nut-lien-ket${thuoc.has(b.id) ? ' da-thuoc' : ''}" id="nut-thuoc" href="#/nhat-ky/on/note/${b.id}">${thuoc.has(b.id) ? 'Đã thuộc ✓ Thử lại' : 'Thử nhớ lại note này'}</a>`;

/* ───── Lưu câu sai ngay từ bài luyện ───── */
/* Đoạn văn quanh đáp án. Câu NOT GIVEN không có bằng chứng thì lấy từ đoạn của câu trước tới đoạn của câu sau */
function doanQuanh(x, i) {
  const ds = (x.doan || x.nghe || []).map(d => dep(d[1])), tim = c => c && c.dc ? [].concat(c.dc).map(t => ds.findIndex(d => d.includes(dep(t)))).filter(n => n >= 0) : []; if (!ds.length) return '';
  let v = tim(x.cau[i]);
  if (!v.length) { let a = [], b = []; for (let k = i - 1; k >= 0 && !a.length; k--) a = tim(x.cau[k]); for (let k = i + 1; k < x.cau.length && !b.length; k++) b = tim(x.cau[k]); if (!a.length && !b.length) return ''; v = [...(a.length ? a : [0]), ...(b.length ? b : [ds.length - 1])]; }
  let tu = Math.min(...v), den = Math.max(...v); if (x.nghe) { tu = Math.max(0, tu - 1); den = Math.min(ds.length - 1, den + 1); }
  const t = (x.doan || x.nghe).slice(tu, den + 1).map(d => (x.nghe && Object.keys(x.vai).length > 1 ? d[0] + ': ' : '') + dep(d[1])).join('\n').replace(/<[^>]+>/g, '');
  return t.length <= 3000 ? t : '';
}
/* Chỉ lưu được câu làm lại được mà không cần bản đồ hay cả bài đọc */
const luuDuoc = (x, c, i) => !c.vi && !x.hinh && !x.hinhThay && !(c.o && laDoan(c)) && !(c.k === 'ghep' && x.ds.some(d => !d[1])) && !!doanQuanh(x, i);
function cauTuBai(x, i, v, dung) {
  const c = x.cau[i], bo = s => dep(s).replace(/<[^>]+>/g, ''), o = c.o || x.chung, lua = c.k === 'ghep' ? x.ds.map(([k, t]) => `${k}. ${bo(t)}`) : c.k === 'dien' || !c.o ? [] : o.map((t, k) => `${'ABCDEFG'[k]}. ${bo(t)}`);
  const chon = typeof v === 'string' ? v : v.map(k => c.o ? `${'ABCDEFG'[k]}. ${bo(o[k])}` : o[k]).join(' / ');
  return { nguon: `${x.id}:${i}`, dang: x.bai, q: [bo(c.q), ...lua].join('\n').slice(0, 1500), doan: doanQuanh(x, i), chon: chon.slice(0, 200), dung: bo(c.k === 'nhieu' ? c.a.map(k => `${'ABCDEFG'[k]}. ${o[k]}`).join(' / ') : dung).slice(0, 200), lua: '' };
}
function ganLuuCau(x, f) {
  f.querySelectorAll('[data-luu]').forEach(b => {
    const i = +b.dataset.luu, da = () => NK.cau.some(c => c.nguon === `${x.id}:${i}`), xong = () => { b.disabled = true; b.textContent = 'Đã có trong Sổ câu sai ✓'; };
    if (da()) return xong();
    b.onclick = () => { if (themMuc('cau', cauTuBai(x, i, docCau(f, x.cau[i], i), cham(x, x.cau[i], [])[2]))) xong(); else b.textContent = 'Trình duyệt không cho lưu'; };
  });
}
