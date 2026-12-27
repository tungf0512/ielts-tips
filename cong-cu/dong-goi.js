/* Chạy trước mỗi lần commit: node cong-cu/dong-goi.js
   Ghi mã phiên bản (theo nội dung file) vào index.html và sw.js, để máy người xem luôn lấy đúng bản mới.
   Thêm --kiem thì chỉ kiểm tra đã đóng gói chưa, không ghi gì. */
const fs = require('fs'), path = require('path'), G = path.join(__dirname, '..');
const doc = f => fs.readFileSync(path.join(G, f)), ma = s => require('crypto').createHash('sha256').update(s).digest('hex').slice(0, 8);
let html = doc('index.html').toString().replace(/(name="ban" content=")[^"]*/, '$1');
const tep = [];
html = html.replace(/((?:src|href)=")([\w./-]+\.(?:js|css|webmanifest|png))(?:\?v=\w+)?"/g, (_, a, f) => { const u = `${f}?v=${ma(doc(f))}`; tep.push(u); return `${a}${u}"`; });
const them = ['img/app/192.png', 'img/app/512.png', ...fs.readdirSync(path.join(G, 'img/ve')).filter(f => f.endsWith('.webp')).sort().map(f => 'img/ve/' + f)];
const sw = doc('sw.js').toString().replace(/^const BAN = .*$/m, 'const BAN = \'\';').replace(/^const TEP = .*$/m, 'const TEP = [];');
const ban = ma(html + sw + them.map(f => ma(doc(f))).join());
const ra = { 'index.html': html.replace('name="ban" content="', '$&' + ban), 'sw.js': sw.replace("BAN = ''", `BAN = '${ban}'`).replace('TEP = []', 'TEP = ' + JSON.stringify(['./', ...tep, ...them])) };
const lech = Object.keys(ra).filter(f => doc(f).toString() !== ra[f]);
if (process.argv.includes('--kiem')) { if (lech.length) { console.error('Chưa đóng gói:', lech.join(', ')); process.exit(1); } console.log('Đã đóng gói, bản', ban); }
else { lech.forEach(f => fs.writeFileSync(path.join(G, f), ra[f])); console.log('Bản', ban, lech.length ? 'đã ghi ' + lech.join(', ') : 'không đổi'); }
