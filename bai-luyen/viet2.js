/* Bài luyện Writing, đợt 2: mỗi note thêm bài ngắn (ngan), bài vừa và bài khó (kho).
   Số liệu, địa danh và bản đồ là minh họa, không phải số liệu thật. */
const DO_NOIBUOC2 = [/\b(after|once|before|next|following|subsequently|finally)\b/i, 'Có từ nối trình tự', 'Chưa thấy từ nối trình tự như once, after, next'];
const DO_BIDONG2 = [/\b(is|are)\s+(then\s+|next\s+|also\s+|first\s+)?(\w+ed|(?!often)\w+en|cut|left|spun|put|kept|sent|built|made)\b/i, 'Có dùng bị động hiện tại đơn', 'Chưa thấy bị động hiện tại đơn như is dried, are rolled'];
const DO_LYDO2 = [/\b(because|since|as a result|this means|therefore|so that|consequently|for this reason)\b/i, 'Có từ nối chỉ lý do hoặc hệ quả', 'Chưa thấy từ nối chỉ lý do hoặc hệ quả như because, therefore'];
const DO_VIDU2 = [/\b(for example|for instance|such as)\b/i, 'Có ví dụ', 'Chưa thấy ví dụ, thử For example hoặc such as'];
const CAM_DIEMPT2 = [/\b(increased?|rises?|rose|risen|grew|grown|climbed|fell|fallen|falls?|decreased?|dropped|declined|shrank) by \d+(\.\d+)?\s?(%|per ?cent)/i, 'Không nhầm “by …%” với percentage points', 'Có cụm kiểu “fell by 10%”. Nếu bạn lấy tỉ lệ này trừ tỉ lệ kia thì phải viết 10 percentage points'];
const CAM_QUAKHU2 = [/\b(was|were)\b/i, 'Giữ hiện tại đơn, không có was / were', 'Có was hoặc were. Quy trình lặp đi lặp lại nên dùng hiện tại đơn'];
const CAM_SAO2 = [/\b(nowadays|in today['’]s (modern )?(world|society)|controversial (issue|topic)|two sides of (the|a) coin)\b/i, 'Không mở bài bằng câu sáo', 'Có câu mở quen tay như Nowadays. Thử vào thẳng nội dung của đề'];

/* Bảng số và biểu đồ tròn. ds giống veDuong: [[tên, [số cột 1, số cột 2…]]] */
const veBang2 = (t, dau, cot, ds) => `<figure class="bieu-do"><figcaption lang="en">${t}</figcaption><table class="diem" lang="en"><thead><tr><th scope="col">${dau}</th>${cot.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${ds.map(([n, v]) => `<tr><td>${n}</td>${v.map(s => `<td>${s}</td>`).join('')}</tr>`).join('')}</tbody></table></figure>`;
function veTron2(t, cot, ds) {
  const R = 88, Y = 142, P = (x, goc, r) => [x + r * Math.sin(goc), Y - r * Math.cos(goc)].map(n => n.toFixed(1));
  const tron = (c, i) => {
    const x = 600 / cot.length * (i + .5), tong = ds.reduce((s, [, v]) => s + v[i], 0); let a = 0;
    return ds.map(([, v], k) => {
      const b = a + v[i] / tong * 2 * Math.PI, g = (a + b) / 2, [x1, y1] = P(x, a, R), [x2, y2] = P(x, b, R), [xt, yt] = P(x, g, R + 24), lon = b - a > Math.PI ? 1 : 0; a = b;
      return `<path d="M${x} ${Y}L${x1} ${y1}A${R} ${R} 0 ${lon} 1 ${x2} ${y2}Z" fill="${MAU_VE[k]}" stroke="#fff" stroke-width="2"/><text x="${xt}" y="${+yt + 6}" text-anchor="middle" font-weight="700">${v[i]}%</text>`;
    }).join('') + `<text x="${x}" y="286" text-anchor="middle" font-weight="700">${c}</text>`;
  };
  return `<figure class="bieu-do"><figcaption lang="en">${t}</figcaption>${chuGiai(ds)}<svg viewBox="0 0 600 295" role="img" aria-label="${t}">${cot.map(tron).join('')}</svg>${bangSo(cot, ds, '%')}</figure>`;
}

const BA_HINH2 = veDuong('A. Visitors to three museums in Calder, 2005–2020 (thousands)', ['2005', '2010', '2015', '2020'], [['Science Museum', [20, 35, 52, 70]], ['Art Museum', [60, 58, 61, 59]], ['History Museum', [45, 38, 30, 22]]], 80, 20)
  + veTron2('B. How energy was used in homes in Lorne, 1995 and 2020', ['1995', '2020'], [['Heating', [60, 45]], ['Hot water', [18, 20]], ['Appliances and lighting', [14, 30]], ['Cooking', [8, 5]]])
  + veBang2('C. Working conditions at four companies in Bexton, 2024', 'Company', ['Hours per week', 'Days of paid holiday', 'Staff who left (%)'], [['Arden', [46, 20, 21]], ['Brook', [42, 23, 16]], ['Cole', [38, 27, 9]], ['Dean', [35, 30, 6]]]);
const BANG_THU_VIEN2 = veBang2('Percentage of adults in Fenwick using five library services, 2004–2024', 'Service', ['2004', '2014', '2024'], [['Borrowing books', [62, 48, 35]], ['Reading newspapers', [30, 18, 6]], ['Using computers', [22, 38, 26]], ['Studying or working', [15, 21, 36]], ['Attending events', [8, 17, 33]]]);
const RAC_AN2 = veCot('Food thrown away per household each week in Aldmoor, 2012 and 2022 (kg)', ['Single people', 'Couples', 'With children'], [['2012', [1.2, 2, 4.8]], ['2022', [0.9, 1.6, 3]]], 5, 1)
  + veTron2('Types of food thrown away in Aldmoor, 2012 and 2022', ['2012', '2022'], [['Fruit and vegetables', [40, 46]], ['Bread', [25, 18]], ['Leftovers', [20, 14]], ['Meat and dairy', [15, 22]]]);

const BAC2 = '<text x="578" y="30" text-anchor="middle" font-weight="700">N↑</text>';
const SAN_TRUONG2 = `<div class="hai-hinh">${veBanDo('Elmwood School, 2000', [[130, 75, 180, 90, XANHLA, 'Trees'], [130, 205, 180, 100, XAM, 'Main\nbuilding'], [130, 345, 180, 90, '#efe3c6', 'Empty land'], [435, 165, 230, 250, '#dff5cf', 'Playing field'], [435, 355, 230, 70, XAM, 'Car park']], [[275, 20, 275, 400]], BAC2)}${veBanDo('Elmwood School, 2024', [[130, 75, 180, 90, VANGN, 'Science\nblock'], [130, 205, 180, 100, XAM, 'Main\nbuilding'], [130, 345, 180, 90, XANHD, 'Swimming\npool'], [435, 92, 230, 104, DO, 'Sports hall'], [435, 225, 230, 130, '#dff5cf', 'Playing field'], [435, 355, 230, 70, XAM, 'Car park']], [[275, 20, 275, 400]], BAC2)}</div>`;
const TRUNG_TAM2 = `<div class="hai-hinh">${veBanDo('Halden town centre, today', [[115, 95, 170, 110, VANGN, 'Supermarket'], [420, 95, 310, 110, XAM, 'Car park'], [115, 325, 170, 90, DO, 'Shops'], [310, 325, 150, 90, XANHD, 'Library'], [490, 325, 160, 90, XAM, 'Old cinema\n(closed)']], [[30, 210, 570, 210]], `<text x="300" y="216" text-anchor="middle">Main road</text>${BAC2}`)}${veBanDo('Halden town centre, plan for 2030', [[115, 95, 170, 110, VANGN, 'Supermarket'], [335, 95, 140, 110, XANHLA, 'Public\ngarden'], [500, 95, 150, 110, XANHD, 'Bus\nstation'], [115, 325, 170, 90, DO, 'Shops'], [310, 325, 150, 90, XANHD, 'Library'], [490, 325, 160, 90, VANGN, 'Arts centre']], [], `<line x1="30" y1="210" x2="570" y2="210" stroke="#ffcf8a" stroke-width="30" stroke-linecap="round"/><text x="300" y="216" text-anchor="middle">Pedestrian street</text>${BAC2}`)}</div>`;
const CUA2 = '<text x="262" y="410" text-anchor="middle" font-weight="700">▲ Entrance</text>';
const PHONG_KHAM2 = `<div class="hai-hinh">${veBanDo('Wexley Clinic, 2010', [[105, 70, 180, 100, XAM, 'Store room'], [300, 70, 180, 100, XANHD, 'Consulting\nroom 1'], [495, 70, 180, 100, XANHD, 'Consulting\nroom 2'], [105, 200, 180, 110, XAM, 'Office'], [105, 330, 180, 100, '#fff', 'Toilets'], [262, 200, 110, 60, VANGN, 'Reception'], [457, 255, 256, 210, DO, 'Waiting area']], [], CUA2)}${veBanDo('Wexley Clinic, today', [[105, 70, 180, 100, XANHD, 'Consulting\nroom 3'], [300, 70, 180, 100, XANHD, 'Consulting\nroom 1'], [495, 70, 180, 100, XANHD, 'Consulting\nroom 2'], [105, 200, 180, 110, XANHLA, 'Treatment\nroom'], [105, 330, 180, 100, '#fff', 'Toilets'], [262, 335, 110, 60, VANGN, 'Reception'], [457, 200, 256, 100, DO, 'Waiting area'], [457, 312, 256, 96, XANHLA, 'Pharmacy']], [], CUA2)}</div>`;
const HAI_TRA2 = veQuyTrinh('Both types of tea: the beginning', [['🌿', 'leaves picked by hand'], ['🚚', 'taken to a factory']])
  + veQuyTrinh('Black tea only', [['🍂', 'leaves left to wither (up to 18 hours)'], ['🌀', 'rolled'], ['🟤', 'left in damp air until brown'], ['♨️', 'dried with hot air']])
  + veQuyTrinh('Green tea only', [['💨', 'leaves steamed'], ['🌀', 'rolled'], ['♨️', 'dried with hot air']])
  + veQuyTrinh('Both types of tea: the end', [['⚖️', 'sorted by size'], ['📦', 'packed']]);

LUYEN.push(
/* ───────────── Task 1: Biểu đồ ───────────── */
{
  id: 'viet-bd-ba-overview', bai: 'writing-task-1-bieu-do', muc: 'ngan', kieu: 'viet', phut: 5, t: 'Ba hình, chỉ làm overview',
  de: '<p>Một biểu đồ đường, một cặp biểu đồ tròn, một bảng. Mỗi hình nhìn <b>30 giây</b>, tự nói overview trong đầu, rồi mới đọc lựa chọn.</p>',
  hinh: BA_HINH2,
  cau: [
    { k: 'chon', nhom: 'Hình A: ba bảo tàng', q: 'Which is the best overview of chart A?', o: ['Overall, the Science Museum attracted more and more visitors and became the most popular of the three, whereas the History Museum lost visitors and numbers at the Art Museum barely changed.', 'Overall, the Science Museum rose from 20,000 to 70,000 visitors, the Art Museum stood at about 60,000, and the History Museum fell to 22,000.', 'Overall, all three museums became more popular, and the Science Museum grew fastest.'], a: 0, b: 3, g: 'A có đủ ba hướng đi (lên, xuống, đứng yên) và ai đứng đầu cuối kỳ, không kèm số. B là câu body vì toàn số. C sai dữ liệu: History giảm từ 45 xuống 22.' },
    { k: 'dien', q: 'It is also clear that the Science Museum went from being the ___ popular of the three museums to being the most popular.', a: ['least'], b: 3, g: 'Năm 2005 Science có 20 nghìn khách, thấp nhất trong ba. Đổi ngôi từ chót lên đầu là một điểm rất đáng đưa vào overview.' },
    { k: 'chon', nhom: 'Hình B: năng lượng trong nhà', q: 'Which is the best overview of the pie charts?', o: ['Overall, homes in Lorne used less energy in 2020 than in 1995, especially for heating.', 'Overall, heating fell by 15 percentage points, while appliances and lighting rose by 16.', 'Overall, there were some differences between the two years in how energy was used.', 'Overall, heating took the largest share of household energy in both years, although it became less dominant as appliances and lighting gained ground.'], a: 3, b: 3, g: 'Bẫy nặng nhất là A: biểu đồ tròn chỉ cho tỉ lệ, không cho biết tổng năng lượng tăng hay giảm. B đúng số nhưng là chi tiết của body. C đúng mà rỗng.' },
    { k: 'chon', vi: 1, oVi: 1, q: 'Thay đổi nào quá nhỏ, nên để dành cho body?', o: ['Heating giảm từ 60% xuống 45%.', 'Hot water tăng từ 18% lên 20%.', 'Appliances and lighting tăng từ 14% lên 30%.'], a: 1, b: 1, g: 'Hot water chỉ đổi 2 điểm phần trăm. Hai dòng kia đổi 15 và 16 điểm, nên chúng mới là hình dạng chính của biểu đồ.' },
    { k: 'chon', nhom: 'Hình C: bốn công ty', q: 'Which is the best overview of the table?', o: ['Overall, long hours made people unhappy, so Arden and Brook lost many employees.', 'Overall, Arden had a 46-hour week, 20 days of holiday and a leaving rate of 21%.', 'Overall, the companies with a longer working week offered fewer days of holiday and lost a larger proportion of their staff.'], a: 2, b: 3, g: 'C nối cả ba cột thành một quy luật. A đoán nguyên nhân (unhappy), bảng không nói điều đó. B chỉ đọc một dòng của bảng.' },
    { k: 'dien', q: 'In other words, the ___ the working week, the higher the proportion of staff who left.', a: ['longer'], b: 3, g: 'Mẫu “the + so sánh hơn, the + so sánh hơn” rất hợp khi các cột cùng đi theo một hướng: 46 → 35 giờ, 21% → 6%.' },
    { k: 'dien', q: 'Arden, which had the longest week, offered the ___ days of holiday.', a: ['fewest'], b: 5, g: '20 ngày là ít nhất. “days” đếm được nên dùng fewest, không dùng least. Lỗi này rất dễ lọt nếu không soát.' },
  ],
  ap: [
    'Hình A có thời gian: tìm ai lên, ai xuống, ai đứng yên. Hình B là hai bánh tròn: tìm miếng to nhất và miếng đổi nhiều nhất. Hình C không có thời gian: đọc dọc từng cột xem chúng có đi cùng hướng không.',
    'Bài này bỏ qua mở bài. Khi viết thật, câu mở bài đứng ngay trước những overview bạn vừa chọn.',
    'Câu 1, 3, 5 có cùng một kiểu bẫy: câu đầy số (body), câu rỗng, và câu nói quá dữ liệu. Overview tốt có hướng đi hoặc quy luật, và không có con số.',
    'Các câu bị loại như “rose from 20,000 to 70,000” không bỏ phí. Chúng chính là nguyên liệu cho body.',
    'Kiểm hai thứ: dữ liệu có thật sự nói vậy không (tỉ lệ khác với tổng lượng), và fewest / least đi với đếm được hay không đếm được.',
  ],
  rut: 'biểu đồ tròn cho biết phần chia, không cho biết cái bánh to hay nhỏ. Viết share hoặc proportion, đừng viết amount.',
},
{
  id: 'viet-bd-bang-thu-vien', bai: 'writing-task-1-bieu-do', kieu: 'viet', phut: 12, t: 'Bảng số: overview và một đoạn body',
  de: `<p>Bảng có 15 con số, và cái khó là <b>chọn</b>. Chỉ viết <b>overview</b> và <b>một đoạn body</b> cho một nhóm bạn tự gom (nhóm giảm hoặc nhóm tăng). Khoảng 90–140 từ.</p>${deBai('The table below shows the percentage of adults in the town of Fenwick who used five library services in 2004, 2014 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.')}`,
  hinh: BANG_THU_VIEN2,
  viet: { it: 90, doan: 2, do: [DO_OVERVIEW, [/\d+\s?(%|per ?cent)/i, 'Body có số liệu kèm %', 'Chưa thấy con số nào kèm %. Đoạn body cần số liệu'], [/\b(twice|double|half|one (third|fifth|quarter)|(more|less|higher|lower|fewer|steeper|faster) than|whereas|while|compared (with|to)|by contrast|in contrast)\b/i, 'Có phép so sánh', 'Chưa thấy phép so sánh như more than double, whereas']], cam: [CAM_TAT, CAM_VISAO, CAM_DIEMPT2] },
  ap: [
    'Đọc ngang từng dòng, ghi mũi tên. Books và newspapers đi xuống, studying và events đi lên, computers lên rồi xuống (22 → 38 → 26). Rồi đọc dọc cột cuối: 36, 35, 33 gần như bằng nhau, khác hẳn cột 2004.',
    'Bài này không yêu cầu mở bài. Nếu viết đủ, bạn đổi “used five library services” thành “made use of five services at the library”.',
    'Hai ý: dịch vụ gắn với đọc thì giảm, đến để học và dự sự kiện thì tăng. Thêm một ý về ngôi đầu: đến 2024 books không còn đứng nhất.',
    'Bài mẫu chọn nhóm giảm. Nó dùng 5 trong 6 con số của nhóm này, và số nào quan trọng cũng đi kèm một nhận xét: more than double, one fifth of its original level. Nếu bạn chọn nhóm tăng: events từ 8% lên 33%, hơn gấp bốn; studying từ 15% lên 36%.',
    'Kiểm: 62% xuống 35% là giảm 27 percentage points, không phải “fell by 27%”. Dòng computers nếu nhắc tới thì phải nói cả lên lẫn xuống.',
  ],
  mau: `<p lang="en">${B(3, 'Overall, the library was used less and less for reading, with both borrowing books and looking at newspapers falling out of favour. Studying or working there and attending events, by contrast, became far more common, and by 2024 borrowing was no longer the most widely used service.')}</p><p lang="en">${B(4, 'In 2004, borrowing books was by far the most common activity, at 62%, which was more than double the figure for reading newspapers, in second place at 30%. Both then declined without interruption. The proportion of adults who borrowed books dropped to 48% in 2014 and 35% in 2024. The fall in newspaper reading was even steeper in relative terms: it stood at only 6% in the final year, one fifth of its original level. Newspapers therefore went from being the second most popular service to the least popular of the five.')}</p>`,
  tick: ['Overview không có con số, và nói được cả nhóm giảm lẫn nhóm tăng.', 'Đoạn body chỉ nói về một nhóm, không kể hết 5 dòng.', 'Có ít nhất một tỉ lệ kiểu more than double hoặc one fifth, và tôi đã tính lại.', 'Không có câu nào đoán lý do (Internet, điện thoại…).'],
  rut: 'với bảng, vẽ mũi tên cạnh từng dòng trước. Dòng nào cùng hướng thì vào cùng một đoạn.',
},
{
  id: 'viet-bd-rac-thuc-an', bai: 'writing-task-1-bieu-do', muc: 'kho', kieu: 'viet', phut: 20, t: 'Hai biểu đồ cùng lúc: rác thực phẩm',
  de: `<p>Một biểu đồ cột và một cặp biểu đồ tròn trong cùng đề. Viết cả bài trong <b>20 phút</b>. Có một bẫy về <b>tỉ lệ và khối lượng</b>, thử tự tìm trước khi viết.</p>${deBai('The bar chart below shows how much food three types of household in Aldmoor threw away each week in 2012 and 2022. The pie charts show what kinds of food were thrown away. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.')}`,
  hinh: RAC_AN2,
  viet: { it: 150, doan: 4, do: [DO_OVERVIEW, [/\bkg\b|\bkilo(gram(me)?)?s?\b/i, 'Có đơn vị kg cho biểu đồ cột', 'Chưa thấy đơn vị kg. Biểu đồ cột đo khối lượng'], [/\d+\s?(%|per ?cent)/i, 'Có % cho biểu đồ tròn', 'Chưa thấy số liệu % của biểu đồ tròn'], [/\b(share|proportion|percentage|accounted for|made up)\b/i, 'Có từ chỉ tỉ trọng (share, proportion, accounted for)', 'Chưa thấy share, proportion hoặc accounted for khi tả biểu đồ tròn']], cam: [CAM_TAT, CAM_VISAO, CAM_DIEMPT2, [/\b(amount|quantity|weight) of (wasted )?(meat|dairy|fruit|vegetables)[^.]*\b(rose|increased|grew|climbed|went up)\b/i, 'Không nói lượng thịt hay rau bị bỏ đi tăng lên', 'Bạn viết lượng thịt hoặc rau tăng. Biểu đồ tròn chỉ cho thấy tỉ trọng tăng']] },
  ap: [
    'Hai hình đo hai thứ khác nhau: kg mỗi tuần và % theo loại. Cột: cả ba nhóm đều giảm, families cao nhất. Tròn: rau quả lớn nhất cả hai năm, meat and dairy từ nhỏ nhất (15%) lên thứ hai (22%).',
    'Một câu nói cả hai hình: “The bar chart compares…, while the pie charts break this waste down by type of food.” Cụm “this waste” nối hai hình lại.',
    'Overview hai câu, mỗi hình một câu. Thiếu một trong hai hình là overview chưa đủ.',
    'Body 1 cho biểu đồ cột, Body 2 cho biểu đồ tròn. Ở Body 2, bài mẫu gom miếng tăng (rau quả, thịt sữa) rồi miếng giảm (bánh mì, đồ ăn thừa).',
    'Bẫy: meat and dairy tăng từ 15% lên 22% <b>của một tổng đã nhỏ đi</b>, nên không được viết “more meat was thrown away”. Kiểm thêm phép chia: 4,8 / 1,2 = 4 lần, 4,8 / 2 = 2,4 lần.',
  ],
  mau: `<p lang="en">${B(2, 'The bar chart compares how much food three types of household in Aldmoor threw away each week in 2012 and 2022, while the pie charts break this waste down by type of food.')}</p><p lang="en">${B(3, 'Overall, every type of household wasted less food in 2022 than ten years earlier, although families with children were still by far the most wasteful. Fruit and vegetables made up the largest part of the waste in both years, while the shares of bread and leftovers shrank.')}</p><p lang="en">${B(4, 'In 2012, an average family with children threw away 4.8 kg of food a week, four times as much as a person living alone (1.2 kg) and more than twice as much as a couple (2 kg). By 2022, the figure for families had dropped to 3 kg, which was the largest fall of the three. The reductions for couples and single people were much smaller, at 0.4 kg and 0.3 kg respectively.')}</p><p lang="en">${B(4, 'As for the content of this waste, fruit and vegetables accounted for 40% in 2012 and an even larger 46% in 2022. The proportion of meat and dairy products also grew, from 15% to 22%, which lifted it from the smallest category to the second largest. In contrast, bread fell from a quarter of the total to 18%, and leftovers declined from 20% to 14%, making them the smallest category in the later year.')}</p>`,
  tick: ['Mở bài và overview đều nhắc tới cả hai hình.', 'Biểu đồ cột dùng kg, biểu đồ tròn dùng %, không lẫn.', 'Khi tả biểu đồ tròn, tôi nói share hoặc proportion chứ không nói amount.', 'Tôi không viết hết 14 con số thành một danh sách.', 'Các phép so sánh gấp mấy lần đã được tính lại.'],
  rut: 'đề hai hình thì hỏi thêm một câu: hình thứ hai chia nhỏ, giải thích hay chỉ đứng cạnh hình thứ nhất? Câu trả lời cho bạn cụm nối trong mở bài.',
},
/* ───────────── Task 1: Map ───────────── */
{
  id: 'viet-map-san-truong', bai: 'writing-task-1-map', muc: 'ngan', kieu: 'viet', phut: 5, t: 'Sân trường: câu chữ cho bản đồ',
  de: '<p>Nhìn ra thay đổi thì dễ, <b>viết thành câu đúng</b> mới khó: giới từ chỉ vị trí, bị động, và gộp hai thay đổi vào một câu. Hướng bắc ở phía trên.</p>',
  hinh: SAN_TRUONG2,
  cau: [
    { k: 'chon', vi: 1, oVi: 1, q: 'Câu nào gọi đúng tên xu hướng chung?', o: ['Trường có thêm chỗ học và chỗ chơi thể thao, đổi lại mất bớt không gian xanh.', 'Trường có thêm một khu khoa học.', 'Trường chuyển thành khu dân cư.'], a: 0, b: 1, g: 'A gộp được cả ba công trình mới lẫn hai thứ bị mất (cây, một nửa sân). B chỉ là một chi tiết. C không có trong hình.' },
    { k: 'dien', q: 'The trees in the north-west were cut ___ to make room for a science block.', a: ['down'], b: 4, g: '“cut down” là chặt hạ cây. Một mình “cut” chỉ là cắt, còn “cut back” là tỉa bớt.' },
    { k: 'chon', q: 'Choose the correct phrase: "A swimming pool was built ___ the main building."', o: ['in the south of', 'on the south from', 'to the south of'], a: 2, b: 3, g: 'Bể bơi nằm ngoài tòa nhà, về phía nam: “to the south of”. “in the south of the main building” nghĩa là nằm bên trong tòa nhà. B sai giới từ.' },
    { k: 'dien', q: 'The main building and the car park (remain) ___ unchanged between 2000 and 2024.', a: ['remained'], b: 4, g: '“between 2000 and 2024” là một khoảng đã đóng nên dùng quá khứ đơn. remain không có dạng bị động, đừng viết “were remained”.' },
    { k: 'chon', q: 'Which sentence is grammatically correct?', o: ['The northern half of the playing field replaced by a sports hall.', 'The northern half of the playing field gave way to a sports hall.', 'The northern half of the playing field was gave way to a sports hall.'], a: 1, b: 4, g: '“gave way to” (nhường chỗ cho) là chủ động dù nghĩa giống “was replaced by”. A thiếu was. C trộn hai cấu trúc.' },
    { k: 'chon', q: 'Which version groups the new sports facilities best?', o: ['A swimming pool was built. A sports hall was also built. They were both built after 2000.', 'There was a swimming pool, there was a sports hall and there was a car park in 2024.', 'Two sports facilities were added: a swimming pool in the south-west and a sports hall in the north-east.'], a: 2, b: 2, g: 'C gộp theo loại, rồi cho vị trí từng cái. A lặp “built” ba lần, giống kiểm kê. B nhét cả car park, thứ không mới và không phải thể thao.' },
    { k: 'chon', vi: 1, q: 'Câu nào phải bỏ vì bản đồ không cho biết?', o: ['The playing field was reduced to about half of its original size.', 'The pool was added because students had asked for it.', 'The car park is still in the south-east.'], a: 1, b: 5, g: 'Bản đồ không nói lý do. Câu A nhìn hình là thấy, và câu C đúng ở cả hai bản đồ.' },
  ],
  ap: [
    'Gom trước khi gọi tên: ba thứ mới đều phục vụ học hoặc thể thao, hai thứ mất đều là màu xanh. Ghép lại là xu hướng.',
    'Mất: trees, nửa sân bóng, empty land. Thêm: science block, pool, sports hall. Giữ: main building, car park. Câu 6 cho thấy gộp theo loại thì một câu chứa được hai thay đổi.',
    'Có hướng bắc thì dùng hướng. “to the south of” là ở bên ngoài, “in the south-west” là ở trong khu vực đó.',
    'Ba kiểu động từ trong bài: bị động (was built, were cut down), chủ động đặc biệt (gave way to), và remain luôn chủ động.',
    'Đọc lại, gạch mọi chữ because. Bản đồ hầu như không bao giờ cho biết lý do.',
  ],
  rut: 'học ba cặp là đủ dùng: “was replaced by”, “gave way to”, “was converted into”.',
},
{
  id: 'viet-map-ke-hoach', bai: 'writing-task-1-map', kieu: 'viet', phut: 12, t: 'Bản đồ tương lai: overview và một đoạn',
  de: `<p>Lần này bản đồ thứ hai là <b>kế hoạch</b>, chưa xảy ra. Chỉ viết <b>overview</b> và <b>một đoạn</b> tả các thay đổi. Khoảng 90–120 từ. Thì động từ là chỗ dễ mất điểm nhất.</p>${deBai('The maps below show the centre of the town of Halden today and a plan for its redevelopment by 2030. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.')}`,
  hinh: TRUNG_TAM2,
  viet: { it: 90, doan: 2, do: [DO_OVERVIEW, [/\b(will|would)\s+(\w+\s+)?be\s+(\w+ed|built|made|kept|cut|put|given)\b|\b(is|are)\s+(expected|planned|due|set|going)\s+to\b/i, 'Có dùng tương lai bị động (will be built…)', 'Chưa thấy tương lai bị động như will be converted, will be built'], [/\b(remain|unchanged|stay|kept|retained|still)\b/i, 'Có nhắc thứ được giữ lại', 'Chưa thấy câu nào nói về thứ được giữ lại']], cam: [CAM_TAT, CAM_VISAO, [/\b(was|were|has been|have been)\s+(\w+ed|built)\b/i, 'Không tả kế hoạch bằng thì quá khứ', 'Có was replaced hoặc has been built. Kế hoạch chưa xảy ra, hãy dùng will be']] },
  ap: [
    'Hỏi: ai được lợi từ thay đổi này? Đường xe thành phố đi bộ, bãi xe thành vườn và bến xe buýt. Vậy xu hướng là từ trung tâm cho ô tô sang trung tâm cho người đi bộ và đi xe buýt.',
    'Bài này chỉ viết một đoạn nên gộp mất và thêm theo cặp: car park → garden và bus station, main road → pedestrian street, cinema → arts centre. Phần giữ nguyên để cuối đoạn.',
    'Con đường chia hình thành hai nửa. Đi từ đường, lên phía bắc, rồi xuống phía nam.',
    'Bài mẫu dùng “will be closed”, “will become”, “will be turned into”. Muốn đổi giọng thì có “is expected to”, “is due to”.',
    'Soát từng động từ: tả hiện tại thì is / are, tả kế hoạch thì will. Không có chỗ nào cho was.',
  ],
  mau: `<p lang="en">${B(1, 'Overall, the plan will turn a town centre that is built around cars into one designed mainly for pedestrians and bus passengers, while the existing buildings will all be kept.')}</p><p lang="en">${B(4, 'The most significant change concerns the main road, which will be closed to traffic and converted into a pedestrian street.')} ${B(3, 'To the north of it, the large car park will disappear: its western half will become a public garden, and a bus station will be built on the eastern half. South of the street, the old cinema, which is currently closed, will be turned into an arts centre.')} ${B(2, 'By contrast, the supermarket, the shops and the library will stay where they are.')}</p>`,
  tick: ['Overview gọi tên được xu hướng, không liệt kê từng tòa nhà.', 'Mọi thay đổi dùng will hoặc is expected to.', 'Có nói car park được chia thành hai phần khác nhau.', 'Có nhắc supermarket, shops hoặc library được giữ lại.', 'Không khen kế hoạch này tốt hay xấu.'],
  rut: 'nhìn chữ trên hình thứ hai trước khi viết: năm đã qua, today, hay plan? Chữ đó quyết định thì của cả bài.',
},
{
  id: 'viet-map-phong-kham', bai: 'writing-task-1-map', muc: 'kho', kieu: 'viet', phut: 20, t: 'Mặt bằng phòng khám: thay đổi khó thấy',
  de: `<p>Hình là <b>mặt bằng một tầng nhà</b>, không có la bàn, và thay đổi khá kín: phòng đổi chức năng, bị thu nhỏ, bị dời chỗ. Soi hai hình cho đủ rồi hãy viết. 20 phút.</p>${deBai('The plans below show the ground floor of Wexley Clinic in 2010 and today. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.')}`,
  hinh: PHONG_KHAM2,
  viet: { it: 150, doan: 4, do: [DO_OVERVIEW, [/\b(has|have)\s+(\w+\s+)?been\s+\w+/i, 'Có present perfect bị động (has been moved…)', 'Chưa thấy present perfect bị động như has been converted'], [/\b(unchanged|remains?|still|not changed|the same|as before)\b/i, 'Có nhắc thứ giữ nguyên', 'Chưa thấy câu nào nói về thứ giữ nguyên'], [/\b(rear|back|front|left|right|centre|middle|opposite|beside|next to|behind)\b/i, 'Có từ chỉ vị trí trong nhà', 'Chưa thấy từ chỉ vị trí như at the rear, on the left']], cam: [CAM_TAT, CAM_VISAO, [/\b(north|south|east|west)(ern)?\b/i, 'Không dùng hướng bắc nam đông tây', 'Có north hoặc south, nhưng hình này không có la bàn. Dùng at the rear, on the left']] },
  ap: [
    'Đếm phòng theo chức năng. Khám chữa bệnh: từ 2 phòng khám thành 3, thêm treatment room và pharmacy. Hành chính, kho và chỗ chờ: giảm. Đường bao tòa nhà không đổi. Đó là xu hướng.',
    'Body 1 (mất và thu nhỏ): store room, office, một nửa waiting area. Body 2 (thêm, dời, giữ): consulting room 3, treatment room, pharmacy, reception dời ra trước, và những thứ giữ nguyên.',
    'Lấy cửa ra vào làm mốc: entrance ở phía trước nên hàng phòng khám là phía sau (at the rear). Bài mẫu đi bên trái trước, rồi bên phải, rồi khu giữa.',
    'Ba loại thay đổi, ba động từ: đổi chức năng “has been converted into”, thu nhỏ “has been cut to”, dời chỗ “has been moved”.',
    'Hai lỗi dễ mắc: bỏ quên reception vì nó vẫn còn đó, chỉ đổi chỗ; và viết tòa nhà được mở rộng, trong khi nó không to thêm.',
  ],
  mau: `<p lang="en">${B(4, 'The two plans show how the ground floor of Wexley Clinic has been rearranged since 2010.')}</p><p lang="en">${B(1, 'Overall, the building is no larger than before, but much more of it is now used for treating patients. This has been achieved by giving up rooms for administration and storage and by reducing the waiting area.')}</p><p lang="en">${B(2, 'Some of the original space has been lost to new uses.')} ${B(3, 'In 2010, the left-hand side of the clinic contained a store room in the rear corner and an office in front of it. Neither of these exists today. On the right, the waiting area used to stretch from the consulting rooms almost to the front wall, but it has been cut to roughly half of its original size.')}</p><p lang="en">${B(2, 'The areas that became free now serve a medical purpose.')} ${B(3, 'The former store room is a third consulting room, beside the two original ones, and the office has been converted into a treatment room. A pharmacy occupies the front part of the old waiting area. In addition, the reception desk, which used to stand in the centre of the building, has been moved forward and now faces the entrance.')} ${B(2, 'The first two consulting rooms, the toilets and the entrance itself remain unchanged.')}</p>`,
  tick: ['Overview nói được hai ý: diện tích không đổi, chức năng đổi.', 'Có nhắc reception được dời chỗ.', 'Có nói waiting area thu nhỏ, không phải biến mất.', 'Vị trí tả bằng rear, front, left, right một cách nhất quán.', 'Có câu cho những thứ giữ nguyên.'],
  rut: 'soi bản đồ khó bằng 5 câu hỏi: mất, thêm, đổi chức năng, đổi kích thước, đổi chỗ?',
},
/* ───────────── Task 1: Process ───────────── */
{
  id: 'viet-pr-chai-thuy-tinh', bai: 'writing-task-1-process', muc: 'ngan', kieu: 'viet', phut: 5, t: 'Chai thủy tinh: nối hai bước thành một câu',
  de: '<p>Kể từng bước thì ai cũng làm được. Bài này chỉ luyện <b>cách nối bước</b> mà không dùng “then” mãi. Chữ trong ngoặc là động từ gốc, bạn chia lại cho đúng.</p>',
  hinh: veQuyTrinh('How glass bottles are recycled', [['♻️', 'used bottles collected'], ['🎨', 'sorted by colour'], ['🔨', 'crushed into small pieces'], ['🔥', 'melted in a furnace (1,500°C)'], ['🍾', 'shaped into new bottles'], ['🛒', 'filled and sent to shops']], 1),
  cau: [
    { k: 'chon', vi: 1, oVi: 1, q: 'Sơ đồ này thuộc loại nào, và nên viết ra sao?', o: ['Tự nhiên, vòng tròn: câu chủ động.', 'Do con người làm, đi thẳng: câu bị động, kết thúc ở bước 6.', 'Do con người làm, vòng tròn: câu bị động, cuối bài nối về bước 1.'], a: 2, b: 1, g: 'Có người thu gom, phân loại, nung chảy nên cần bị động. Bước 6 lại nối về bước 1, nên phải có câu nối vòng.' },
    { k: 'chon', q: 'Which is the best overview?', o: ['Overall, the glass is melted at 1,500°C, which is an extremely high temperature.', 'Overall, this is a six-stage cycle in which used bottles are collected, turned into new ones and sent back to the shops.', 'Overall, recycling glass is good for the environment and should be encouraged.'], a: 1, b: 3, g: 'B có số bước, điểm đầu, điểm cuối và cả tính vòng tròn. A là chi tiết của bước 4. C là ý kiến.' },
    { k: 'dien', q: 'After (sort) ___ by colour, the bottles are crushed.', a: ['being sorted', 'they are sorted', 'they have been sorted', 'having been sorted'], b: 4, g: 'Chai được phân loại, nên sau After cần dạng bị động: being sorted. Viết “After sorting” thì thành chai tự đi phân loại.' },
    { k: 'dien', q: 'The bottles are crushed into small pieces, ___ which they are melted in a furnace.', a: ['after', 'following'], b: 4, g: '“…, after which …” nối bước sau vào bước trước trong một câu. Trước which cần giới từ, bỏ trống là sai ngữ pháp.' },
    { k: 'dien', q: 'The pieces are heated to 1,500°C, ___ turns them into liquid glass.', a: ['which'], b: 4, g: '“which” thay cho cả vế trước (việc nung nóng). Sau dấu phẩy không dùng “that”.' },
    { k: 'chon', q: 'Which sentence joins stages 3 and 4 correctly?', o: ['Once it has been crushed, the glass is melted in a furnace.', 'After being crushed, the furnace melts the glass.', 'The glass is crushed, it is melted in a furnace.'], a: 0, b: 4, g: 'B nghe trôi nhưng nói rằng cái lò bị nghiền, vì chủ ngữ sau dấu phẩy là “the furnace”. C nối hai câu chỉ bằng dấu phẩy.' },
    { k: 'chon', q: 'Which sentence is grammatically correct?', o: ['The liquid glass is then shape into new bottles.', 'The liquid glass are then shaped into new bottles.', 'The liquid glass is then shaped into new bottles.'], a: 2, b: 5, g: 'glass (chất liệu) không đếm được nên đi với is, và bị động cần V3 “shaped”. Đây là hai lỗi phải bắt được khi soát.' },
  ],
  ap: [
    'Đếm 6 bước, thấy dấu ↺ nghĩa là vòng tròn. Hỏi thêm “ai làm?”: con người, nên bị động.',
    'Bài này không luyện mở bài. Khi viết đủ, bạn đổi tiêu đề thành “the process by which old bottles are made into new ones”.',
    'Câu 2: six-stage + collected + sent back to the shops. Chữ “back” báo cho người đọc biết đây là vòng tròn.',
    'Bốn cách nối bạn vừa dùng: After being + V3, “after which”, “which turns…”, và Once + has been + V3. Mỗi cách dùng một lần là đủ cho cả bài.',
    'Kiểm chủ ngữ sau “After being…, ”: có đúng là thứ bị tác động không? Câu 6 cho thấy lỗi này khó thấy vì câu vẫn đọc trôi.',
  ],
  rut: 'sau “After being + V3,” chữ đầu tiên phải là vật bị tác động, không phải cái máy.',
},
{
  id: 'viet-pr-hai-loai-tra', bai: 'writing-task-1-process', kieu: 'viet', phut: 12, t: 'Hai loại trà: quy trình có nhánh rẽ',
  de: `<p>Quy trình <b>tách làm hai</b> ở giữa rồi nhập lại. Chỉ viết <b>overview</b> và <b>một đoạn body</b> cho phần từ nhà máy trở đi. Khoảng 90–130 từ.</p>${deBai('The diagram below shows how black tea and green tea are produced. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.')}`,
  hinh: HAI_TRA2,
  viet: { it: 90, doan: 2, do: [DO_OVERVIEW, DO_BIDONG2, DO_NOIBUOC2, [/\b(while|whereas|by contrast|in contrast|unlike|however|on the other hand|both)\b/i, 'Có so sánh hai nhánh', 'Chưa thấy từ so sánh hai nhánh như whereas, by contrast, both']], cam: [CAM_TAT, CAM_VISAO, CAM_QUAKHU2] },
  ap: [
    'Có nhánh rẽ: 2 bước chung ở đầu, 4 bước cho trà đen, 3 bước cho trà xanh, 2 bước chung ở cuối. Rolled và dried xuất hiện ở cả hai nhánh, nên khác biệt thật nằm ở bước làm héo, hấp và để lá chuyển nâu.',
    'Bài này không yêu cầu mở bài. Nếu viết đủ: “how tea leaves are processed into two different products”.',
    'Overview của quy trình có nhánh cần ba ý: đầu giống nhau, cuối giống nhau, giữa khác nhau thế nào.',
    'Kể trọn nhánh trà đen trước, rồi tả trà xanh bằng cách so với nó. “rolled and dried in the same way” giúp bạn khỏi viết lại hai bước.',
    'Kiểm: leaves đi với are, tea đi với is. Giữ chi tiết “up to 18 hours”. Không giải thích vì sao lá chuyển nâu, hình không nói.',
  ],
  mau: `<p lang="en">${B(3, 'Overall, the production of both teas begins with the picking of leaves and ends with sorting and packing. The difference lies in the middle of the process, where black tea goes through four stages and green tea only three.')}</p><p lang="en">${B(4, 'Once the leaves have reached the factory, the two methods separate. To make black tea, the leaves are first left to wither for up to 18 hours. They are then rolled and kept in damp air until they turn brown, after which they are dried with hot air. The leaves for green tea, by contrast, are steamed at the very beginning, before being rolled and dried in the same way. At no point are they allowed to turn brown. Finally, both types of tea are sorted by size and packed.')}</p>`,
  tick: ['Overview nói cả điểm giống và điểm khác.', 'Tôi không kể hai nhánh như hai bài rời nhau.', 'Đủ các bước từ nhà máy trở đi của cả hai loại.', 'Hiện tại đơn, bị động, is / are đúng.'],
  rut: 'gặp nhánh rẽ, kể nhánh dài trước, nhánh ngắn chỉ kể chỗ khác.',
},
{
  id: 'viet-pr-mat-ong', bai: 'writing-task-1-process', muc: 'kho', kieu: 'viet', phut: 20, t: 'Mật ong: nửa chủ động, nửa bị động',
  de: `<p>Nửa đầu do ong làm, nửa sau do người làm. Bạn phải <b>đổi từ chủ động sang bị động</b> đúng chỗ mà bài vẫn liền mạch. Viết cả bài trong 20 phút.</p>${deBai('The diagram below shows how honey is produced, from the flower to the jar. Summarise the information by selecting and reporting the main features. Write at least 150 words.')}`,
  hinh: veQuyTrinh('From flower to jar: how honey is produced', [['🌸', 'bees collect nectar from flowers'], ['🐝', 'carry it to the hive'], ['💨', 'fan it with their wings: water evaporates'], ['🔶', 'seal the honey in cells with wax'], ['🧑‍🌾', 'beekeeper takes out the frames'], ['🔪', 'wax layer cut off'], ['🌀', 'frames spun in a machine: honey runs out'], ['🧹', 'honey filtered (pieces of wax removed)'], ['⏳', 'left in a tank (1–2 days)'], ['🍯', 'poured into jars']]),
  viet: { it: 150, doan: 4, do: [DO_OVERVIEW, [/\b(bees|they)\s+(then\s+|also\s+|first\s+)?(collect|gather|carry|fan|seal|store|bring|take|transport|cover|visit|use|turn)\b/i, 'Phần của ong dùng câu chủ động', 'Chưa thấy câu chủ động với bees, như bees collect nectar'], DO_BIDONG2, DO_NOIBUOC2], cam: [CAM_TAT, CAM_QUAKHU2, [/\bbees (are|is) (collected|carried|sealed|filtered)\b/i, 'Không đặt nhầm ong vào câu bị động', 'Có câu như bees are collected, nghĩa là ong bị thu gom']] },
  ap: [
    '10 bước, đi thẳng. Hỏi “ai làm?” cho từng bước: 1–4 là ong, 5–10 là người và máy. Chỗ đổi người làm chính là chỗ ngắt đoạn.',
    '“how honey is produced” thành “how nectar from flowers is turned into jars of honey”. Một câu, có cả điểm đầu và điểm cuối.',
    'Số bước + hai đầu + cách chia bốn và sáu. Overview như vậy báo trước luôn bố cục hai đoạn body.',
    'Body 1 chủ động: bees collect, carry, fan, seal. Body 2 mở bằng “when the beekeeper takes…” để chuyển người làm, rồi mới sang bị động: is cut off, are placed, is left, is poured.',
    'Kiểm đủ 10 bước, giữ “1–2 days”. honey, nectar, wax không đếm được nên đi với is. bees đi với động từ không -s.',
  ],
  mau: `<p lang="en">${B(2, 'The diagram illustrates how nectar from flowers is turned into jars of honey.')}</p><p lang="en">${B(3, 'Overall, there are ten stages in this process, which starts with the collection of nectar and ends when the honey is put into jars. The first four are carried out by bees, and the remaining six by people and machines.')}</p><p lang="en">${B(4, 'To begin with, bees collect nectar from flowers and carry it back to their hive. There, they fan it with their wings, which causes much of the water in it to evaporate. Once the nectar has become honey, the bees seal it inside the small cells of the hive with a layer of wax.')}</p><p lang="en">${B(4, 'The second half of the process begins when the beekeeper takes the frames out of the hive. The wax layer is cut off, and the open frames are then placed in a machine which spins them so that the honey runs out. After being filtered to remove any pieces of wax, the honey is left in a tank for one to two days. In the final stage, it is poured into jars.')}</p>`,
  tick: ['Đoạn của ong viết chủ động, đoạn của người chủ yếu bị động.', 'Có câu chuyển ở chỗ đổi người làm.', 'Đủ 10 bước, không thêm bước dán nhãn hay bán hàng.', 'Dùng ít nhất 3 cách nối bước khác nhau.', 'Danh từ không đếm được đi với is.'],
  rut: 'chủ động hay bị động không phải chuyện của cả bài, mà của từng bước: ai làm bước này?',
},
/* ───────────── Task 1: Letter ───────────── */
{
  id: 'viet-thu-doi-giong', bai: 'writing-task-1-letter', muc: 'ngan', kieu: 'viet', phut: 5, t: 'Chỉnh giọng thư: 7 câu nhanh',
  de: '<p>General Training. Mỗi câu là một lá thư khác nhau. Trước khi trả lời, hỏi: <b>viết cho ai?</b></p>',
  cau: [
    { k: 'chon', vi: 1, oVi: 1, q: 'Bạn viết cho chủ nhà, Ms Grant, người bạn mới gặp hai lần. Mở thư thế nào?', o: ['Hi there!', 'Dear Ms Grant,', 'Dear Sir or Madam,'], a: 1, b: 1, g: 'Bạn biết tên và quan hệ là công việc, nên dùng họ. Hi there! quá suồng sã, còn Dear Sir or Madam dành cho người bạn không biết tên.' },
    { k: 'dien', q: 'British style: "Dear Ms Grant, … Yours ___,"', a: ['sincerely'], b: 4, g: 'Có tên thì “Yours sincerely”. “Yours faithfully” đi với “Dear Sir or Madam”. Để ý chữ e: sincerely.' },
    { k: 'chon', q: 'You write to a hotel you have never stayed at. Which first sentence is best?', o: ['How are you? I hope your family is well.', 'I just wanna ask about a room for 8 May.', 'I am writing to enquire about booking a meeting room for twelve people on 8 May.'], a: 2, b: 2, g: 'C nêu mục đích và chi tiết ngay câu đầu. A là lời hỏi thăm bạn bè, chưa nói vì sao viết. B có “wanna”, lệch giọng.' },
    { k: 'chon', q: 'Which request suits a letter to Ms Grant, your landlady?', o: ['I would be grateful if you could have the bedroom window repaired before the winter.', 'You must fix the bedroom window right now.', 'Could you sort the window out, mate?'], a: 0, b: 3, g: 'A lịch sự mà vẫn rõ việc và hạn. B ra lệnh. C là cách nói với bạn thân.' },
    { k: 'dien', q: 'I look forward to (hear) ___ from you.', a: ['hearing'], b: 4, g: '“to” ở đây là giới từ nên theo sau là V-ing. “look forward to hear” là lỗi rất hay gặp ở câu cuối thư.' },
    { k: 'dien', q: 'I apologise ___ any inconvenience this may cause.', a: ['for'], b: 5, g: 'apologise for + điều gì, apologise to + người nào. Bản thân mật của câu này là “Sorry about…”.' },
    { k: 'nhieu', vi: 1, q: 'Thư cho bạn thân. Hai câu nào lệch giọng? Chọn 2.', o: ['It was great to catch up last week.', 'I am writing with regard to your recent message.', 'Fancy coming to the lake on Sunday?', 'Please find enclosed the requested photographs.', 'Let me know what you think!'], a: [1, 3], b: 5, g: 'Câu B và D là văn thư công ty. Bản thân mật: “Thanks for your message” và “Here are those photos”.' },
  ],
  ap: [
    'Chia người nhận làm ba: bạn thân, người quen có tên, người lạ. Ms Grant thuộc nhóm giữa, nên lịch sự nhưng không cứng.',
    'Câu 3: “I am writing to enquire about…” rồi tới ngày và số người. Người đọc hiểu việc sau một câu.',
    'Bài này không viết đoạn, nhưng câu 4 cho thấy một yêu cầu tốt cần đủ: việc gì, ở đâu, trước khi nào.',
    'Câu 2 và câu 5 là hai dòng cuối của gần như mọi thư trang trọng. Viết sai ở đó thì rất lộ.',
    'Soát giọng như câu 7: đọc từng câu và hỏi “mình có nói câu này với người đó không?”.',
  ],
  rut: 'giọng thư nằm ở người nhận, không nằm ở chủ đề. Cùng cái cửa sổ hỏng, viết cho bạn và cho chủ nhà là hai câu khác nhau.',
},
{
  id: 'viet-thu-mat-tui', bai: 'writing-task-1-letter', kieu: 'viet', phut: 12, t: 'Quên túi trên tàu: mở thư và hai đoạn',
  de: `<p>General Training. Chỉ viết <b>lời chào, câu nêu mục đích và hai đoạn</b> cho hai gạch đầu dòng đầu tiên. Khoảng 90–140 từ. Mục tiêu là <b>chi tiết đủ để người đọc nhận ra cái túi</b>.</p>${deBai('You left a bag on a train last week. Write a letter to the lost property office of the train company. In your letter: describe the bag and its contents; say when and where you think you lost it; explain what you would like the office to do.')}`,
  viet: { it: 90, doan: 3, do: [[/\bdear (sir|madam|mr|ms|mrs)\b/i, 'Có lời chào trang trọng', 'Chưa thấy lời chào trang trọng như Dear Sir or Madam'], [/\bI am writing\b/i, 'Nêu mục đích bằng I am writing', 'Chưa thấy câu nêu mục đích như I am writing to ask whether'], [/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|\d{1,2}[.:]\d{2}|\d{1,2} ?(a\.?m|p\.?m))/i, 'Có ngày hoặc giờ cụ thể', 'Chưa thấy ngày hoặc giờ. Văn phòng cần biết chuyến tàu nào']], cam: [CAM_TAT] },
  ap: [
    'Viết cho một văn phòng, không biết tên ai: trang trọng, “Dear Sir or Madam”.',
    'Mục đích thật là hỏi xem túi đã được nộp lại chưa. Câu mẫu nói luôn điều đó, không kể chuyến đi trước.',
    'Đoạn 1 đi từ ngoài vào trong: màu, kích thước, dấu hiệu riêng (khóa kéo hỏng), rồi đồ bên trong. Đoạn 2 đi từ rộng tới hẹp: chuyến nào, toa nào, để ở đâu.',
    'Bài này dừng trước gạch thứ ba nên chưa có kết. Nếu viết tiếp: xin họ gọi điện khi tìm thấy, rồi “I look forward to hearing from you”.',
    'Soát: không viết tắt, các chi tiết không mâu thuẫn. Kiểm quá khứ hoàn thành: “I had put the bag…” xảy ra trước lúc xuống tàu.',
  ],
  mau: `<p lang="en">${B(1, 'Dear Sir or Madam,')}</p><p lang="en">${B(2, 'I am writing to ask whether a bag that I left on one of your trains last week has been handed in.')}</p><p lang="en">${B(3, 'It is a dark green backpack, about 40 centimetres high, with a broken zip on the front pocket. Inside it there were a grey laptop, a pair of reading glasses and a blue notebook with my name on the cover. The notebook matters most to me, as it contains six months of notes for my course.')}</p><p lang="en">${B(3, 'I believe that I left the bag on the 17.45 service from Leeds to York on Tuesday 12 May. I was sitting in the second carriage and had put it on the shelf above my seat. I realised that it was missing when I reached the station exit, but by then the train had already departed.')}</p>`,
  tMau: 'Phần thư mẫu, tô màu theo từng bước',
  tick: ['Câu đầu nói rõ tôi cần gì.', 'Có ít nhất một dấu hiệu riêng giúp phân biệt cái túi này với túi khác.', 'Có ngày, giờ, tuyến tàu và chỗ để túi.', 'Hai đoạn dài gần bằng nhau.'],
  rut: 'chi tiết tự nghĩ ra phải có việc để làm. “Khóa kéo hỏng” giúp tìm túi, “chiếc túi rất đẹp” thì không.',
},
{
  id: 'viet-thu-hang-xom', bai: 'writing-task-1-letter', muc: 'kho', kieu: 'viet', phut: 20, t: 'Báo hàng xóm sắp sửa nhà: giọng ở giữa',
  de: `<p>General Training. Giọng <b>bán trang trọng</b> khó hơn hai giọng kia, vì dễ trượt sang cứng quá hoặc thân quá. Viết cả thư trong 20 phút.</p>${deBai('You are going to have some building work done at your home. Write a letter to a neighbour whom you do not know very well. In your letter: explain what work will be done and when; apologise for the problems it may cause; suggest how you could reduce these problems. Write at least 150 words. You do NOT need to write any addresses.')}`,
  viet: { it: 150, doan: 5, do: [[/\bdear (mr|mrs|ms|miss|dr)\b/i, 'Lời chào có họ của hàng xóm', 'Chưa thấy lời chào kiểu Dear Mr Harris'], [/\b(I am|I['’]m) writing\b|\blet you know\b/i, 'Nêu mục đích ngay đầu thư', 'Chưa thấy câu nêu mục đích như I am writing to let you know'], [/\b(apologi[sz]e|apologies|sorry)\b/i, 'Có lời xin lỗi (gạch thứ hai)', 'Chưa thấy lời xin lỗi, đề yêu cầu apologise'], [/\b(yours sincerely|(kind|best|warm) regards|best wishes)\b/i, 'Có lời kết hợp giọng', 'Chưa thấy lời kết như Yours sincerely hoặc Kind regards']], cam: [[/\b(dear sir|yours faithfully|hereby|with reference to)\b/i, 'Không quá cứng', 'Có cụm quá cứng như Yours faithfully. Hàng xóm có tên và ở ngay bên cạnh'], [/\b(gonna|wanna|hey|cheers|mate|kinda|no worries)\b/i, 'Không quá suồng sã', 'Có từ quá thân như hey hoặc mate. Bạn chưa thân với người này']] },
  ap: [
    'Hàng xóm có tên nhưng chưa thân: “Dear Mr Harris” và “Yours sincerely”. Câu đủ chủ vị, từ ngữ hằng ngày. Bài mẫu không viết tắt, nhưng một hai chỗ như I’ll cũng không sai ở giọng này.',
    '“I am writing to let you know about…”: let you know nhẹ hơn inform you, rất hợp giọng ở giữa.',
    'Đoạn 1: việc gì, từ ngày nào, giờ nào. Đoạn 2: ồn, bụi, xe tải, rồi xin lỗi trước. Đoạn 3: hai cách giảm phiền và một lời đề nghị mở. Mỗi cách giảm phiền trả lời một vấn đề ở đoạn 2.',
    'Kết bằng số điện thoại và lời mời liên hệ. Việc sẽ kéo dài cả tháng nên đây là bước tiếp theo hợp lý.',
    'Đọc lại và thử hai câu hỏi: ông Harris có thấy bị ra lệnh không? Có thấy mình xin lỗi quá đà không?',
  ],
  mau: `<p lang="en">${B(1, 'Dear Mr Harris,')}</p><p lang="en">${B(2, 'I am writing to let you know about some building work that will take place at our house, number 14, next month.')}</p><p lang="en">${B(3, 'We are having our kitchen made larger, which means that the back wall will be taken down and rebuilt. The builders will start on Monday 1 June and expect to finish by the end of the month. They will be here from 8 a.m. to 5 p.m. on weekdays only, so your weekends should not be affected.')}</p><p lang="en">${B(3, 'Unfortunately, the first week will probably be noisy, and there may be some dust near the fence between our gardens. A lorry will also have to stop outside our houses on one or two mornings. I know that you sometimes work from home, so I would like to apologise in advance for the disturbance.')}</p><p lang="en">${B(3, 'There are a few things that we could do to make this easier for you. I have asked the builders to leave the loudest jobs until after 10 a.m., and I could send you a message the day before each delivery. If there is a day when you need complete quiet, please tell me and I will do my best to arrange it.')}</p><p lang="en">${B(4, 'My number is 07700 900318, so please feel free to call me at any time.')}</p><p lang="en">${B(1, 'Yours sincerely,')}<br>Linh Tran</p>`,
  tMau: 'Thư mẫu, tô màu theo từng bước',
  tick: ['Đủ 3 gạch đầu dòng, mỗi gạch một đoạn.', 'Mỗi cách giảm phiền khớp với một vấn đề tôi đã nêu.', 'Có ngày bắt đầu, ngày kết thúc và giờ làm việc.', 'Không câu nào nghe như thư công ty, không câu nào nghe như nhắn cho bạn thân.', 'Lời chào và lời kết khớp nhau.'],
  rut: 'giọng bán trang trọng là câu đầy đủ với từ hằng ngày: let you know thay cho inform, tell me thay cho notify me.',
},
/* ───────────── Task 2: Dạng đề ───────────── */
{
  id: 'viet-t2-thesis', bai: 'writing-task-2-dang-de', muc: 'ngan', kieu: 'viet', phut: 5, t: 'Câu lập trường có trả lời đúng đề không?',
  de: '<p>Mỗi đề một dạng khác nhau. Chọn câu <b>trả lời trọn câu hỏi</b>. Có câu nghe rất hay nhưng lại trả lời một đề khác.</p>',
  cau: [
    { k: 'chon', q: '"Public transport should be free for everyone. To what extent do you agree or disagree?" Which thesis answers the question?', o: ['This essay will look at free public transport from several different angles.', 'I largely agree, because free buses and trains would reduce traffic, although tourists should still pay.', 'Free public transport has both benefits and drawbacks.'], a: 1, b: 3, g: '“largely agree” trả lời đúng “to what extent”, và phần “although” cho biết giới hạn ở đâu. A chỉ báo chủ đề. C trả lời một đề ưu và nhược điểm.' },
    { k: 'chon', q: '"Many schools now give pupils tablets instead of textbooks. Do the advantages of this outweigh the disadvantages?" Which thesis answers the question?', o: ['Although tablets can distract pupils, I believe that their benefits are greater, above all because lessons can be adapted to each child.', 'Tablets bring several advantages to the classroom, but they also have some serious disadvantages.', 'I think that technology will continue to change the way in which children learn.'], a: 0, b: 1, g: 'outweigh đòi một phép cân, và chỉ A nói bên nào nặng hơn. B có cả hai mặt nhưng không cân. C là dự đoán về tương lai.' },
    { k: 'chon', q: '"Some people think that museums should be free. Others believe that visitors should pay. Discuss both views and give your own opinion." Which thesis covers the whole task?', o: ['Some people want museums to be free, while others think that tickets are necessary.', 'I believe that museums should be free, and this essay will explain why.', 'While entrance fees give museums a steady income, I side with those who want free entry, since it opens culture to everyone.'], a: 2, b: 3, g: 'Đề có ba việc. A có hai phía mà thiếu ý kiến, B có ý kiến mà bỏ một phía. Chỉ C có đủ ba.' },
    { k: 'chon', q: '"In many countries, people are having fewer children. Why is this happening? What effects will it have on society?" Which thesis covers both questions?', o: ['Families are getting smaller mainly because housing and childcare have become so expensive.', 'Governments should pay parents more so that they can afford larger families.', 'The main cause is the cost of raising a child, and the most serious effect will be a shortage of workers.'], a: 2, b: 1, g: 'Hai câu hỏi, và C có “cause” lẫn “effect”. A mới trả lời câu Why. B đưa giải pháp, thứ đề không hỏi.' },
    { k: 'chon', q: '"More and more people get all their news from social media. Is this a positive or negative development?" Which plan takes a clear side?', o: ['It is negative overall: false stories spread quickly, and people see only views they already share.', 'It is positive for some people and negative for others, so it depends on the user.', 'It is happening because phones are cheap and people are busy.'], a: 0, b: 2, g: 'Chỉ A chọn một phía, và mỗi lý do dùng được cho một đoạn body. B né câu hỏi. C trả lời câu “vì sao”.' },
    { k: 'chon', q: 'Look at question 1 again. Which topic sentence would open a body paragraph best?', o: ['There are a lot of cars on the roads in most cities today.', 'The strongest argument for free public transport is that it would persuade many drivers to leave their cars at home.', 'For example, a friend of mine drives to work every day.'], a: 1, b: 4, g: 'Câu chủ đề phải nêu ý chính và nối về lập trường. A là một sự thật chung, chưa phải lập luận. C là ví dụ, phải đứng sau ý.' },
    { k: 'chon', q: 'Look at question 3 again. Which conclusion is consistent with the correct thesis?', o: ['In conclusion, both opinions are equally valid, and each museum must decide for itself.', 'In conclusion, museums should also open more cafés and gift shops.', 'In conclusion, although ticket sales are useful, I believe that free entry is the fairer policy.'], a: 2, b: 5, g: 'C giữ đúng phe đã chọn ở mở bài. A quay sang trung lập. B thêm ý mới.' },
  ],
  ap: [
    'Khoanh từ hỏi trước khi đọc lựa chọn: to what extent, outweigh, both views + own opinion, why + effects, positive or negative.',
    'Câu 5 là bước chọn phe: một phía rõ, kèm hai lý do. Có đủ như vậy mới bắt đầu viết.',
    'Mẫu dùng được cho nhiều dạng: “Although / While + mặt kia, I believe + phe mình + lý do ngắn”. Nhưng phần sau while phải lấy từ đề, không chép sẵn.',
    'Câu 6: câu chủ đề có hai phần, chủ đề (free public transport) và ý chính (drivers would leave their cars at home).',
    'Đặt câu kết cạnh câu lập trường và so. Cùng phe, khác chữ, không thêm ý là đạt.',
  ],
  rut: 'che đề đi, chỉ đọc câu lập trường. Nếu bạn đoán lại được đề hỏi gì thì câu đó đã trả lời đúng.',
},
{
  id: 'viet-t2-dan-y', bai: 'writing-task-2-dang-de', kieu: 'viet', phut: 13, t: 'Làm việc sau tuổi hưu: dàn ý và mở bài',
  de: `<p>Luyện đúng <b>12 phút đầu</b> của Task 2: mổ đề, chọn phe, dàn ý, mở bài. Ô 1 đến 4 viết tiếng Việt hay tiếng Anh đều được. Ô 5 viết tiếng Anh, 40–55 từ.</p>${deBai('In many countries, a growing number of people continue to work after the usual retirement age. Is this a positive or a negative development?')}`,
  viet: { it: 80, o: [['1. Đề hỏi mấy việc? Phạm vi tới đâu?', 'Đề hỏi… Không nói về…'], ['2. Tôi chọn phe nào? (một câu)', 'Phần lớn là… vì…'], ['3. Body 1: ý chính, lý do, ví dụ', 'Ý chính… Vì… Ví dụ…'], ['4. Body 2: ý chính, lý do, ví dụ', 'Ý chính… Vì… Ví dụ…'], ['5. Mở bài bằng tiếng Anh (2 câu)', 'It is no longer unusual…']], do: [DO_YKIEN, [/\b(positive|negative|beneficial|harmful|welcome|worrying)\b/i, 'Mở bài có trả lời positive hay negative', 'Chưa thấy chữ positive hoặc negative. Mở bài phải trả lời đúng câu hỏi của đề']], cam: [CAM_TAT, CAM_SAO2] },
  ap: [
    'Một câu hỏi: tích cực hay tiêu cực. Phạm vi là người <b>tiếp tục làm việc</b> sau tuổi nghỉ hưu. Viết về viện dưỡng lão hay sức khỏe người già là lạc đề.',
    'Phe của bài mẫu có điều kiện: tích cực khi là lựa chọn. Điều kiện đó sinh ra luôn Body 2. Mỗi body đủ ba mảnh: ý, lý do, ví dụ.',
    'Câu 1 đổi cách nói đề: “continue to work after the usual retirement age” thành “stay in their jobs well beyond the age at which they could stop”. Câu 2 là lập trường, có chữ positive.',
    'Chưa viết body, nhưng câu chủ đề đã có trong dàn ý. Từ đó viết tiếp thành 80–90 từ mỗi đoạn không khó.',
    'Thử ngay câu kết trong đầu: “although some have no choice, I believe…”. Nếu câu này cãi lại mở bài thì sửa dàn ý bây giờ, còn rẻ.',
  ],
  tMau: 'Dàn ý và mở bài mẫu, tô màu theo từng bước',
  mau: `<p>${B(1, 'Đề hỏi một việc: xu hướng này tích cực hay tiêu cực. Chỉ nói về người còn đi làm sau tuổi hưu.')}</p><p>${B(2, 'Phe: phần lớn tích cực, miễn là họ tự chọn.')}</p><p>${B(2, 'Body 1:')} <span lang="en">${B(4, 'Working longer benefits both older people and their employers.')}</span> ${B(2, 'Lý do: họ có thu nhập và bạn bè, công ty giữ được kinh nghiệm. Ví dụ: một thợ điện 67 tuổi làm hai ngày một tuần để kèm người mới.')}</p><p>${B(2, 'Body 2:')} <span lang="en">${B(4, 'The trend becomes harmful only when people have no alternative.')}</span> ${B(2, 'Lý do: lương hưu quá thấp buộc họ làm việc nặng. Ví dụ: người bốc vác 68 tuổi bị đau lưng nhưng không dám nghỉ.')}</p><p lang="en">${B(3, 'It is no longer unusual for people to stay in their jobs well beyond the age at which they could stop. I believe that this is a largely positive trend, as it benefits both older workers and their employers, provided that it is a matter of choice rather than financial need.')}</p>`,
  tick: ['Ô 2 là một câu có phe rõ, không phải “có cả hai mặt”.', 'Mỗi body có ý, lý do và một ví dụ nhìn thấy được.', 'Hai body không nói cùng một ý.', 'Mở bài dài 40–55 từ và có positive hoặc negative.', 'Tôi làm xong trong khoảng 12 phút.'],
  rut: 'phe có điều kiện (“tốt, miễn là…”) thường cho bạn sẵn hai đoạn body: một đoạn vì sao tốt, một đoạn khi nào không tốt.',
},
{
  id: 'viet-t2-review', bai: 'writing-task-2-dang-de', muc: 'kho', kieu: 'viet', phut: 40, t: 'Đánh giá trên mạng: đề hai câu hỏi',
  de: `<p>Đề hai câu hỏi, mà câu thứ hai lại là “to what extent”. Hai câu phải <b>cân nhau</b> và có một lập trường xuyên suốt. Viết cả bài trong 40 phút.</p>${deBai('Many people now decide what to buy by reading online reviews written by strangers. Why do people rely on these reviews? To what extent should they be trusted? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.')}`,
  viet: { it: 250, doan: 4, do: [DO_YKIEN, DO_KET, DO_LYDO2, [/\b(extent|partly|partial|limited|largely|completely|fully|limits?|cautio\w+|careful\w*|critical\w*)\b/i, 'Có nói tin tới mức nào', 'Chưa thấy từ nói mức độ như to a limited extent, partly. Đề hỏi to what extent'], DO_VIDU2], cam: [CAM_TAT, CAM_SAO2] },
  ap: [
    'Hai việc: (1) vì sao người ta dựa vào đánh giá, (2) nên tin tới mức nào. Câu 2 hỏi mức độ, nên “nên tin” hay “không nên tin” đều chưa đủ.',
    'Phe: tin có giới hạn. Body 1 trả lời câu 1, Body 2 trả lời câu 2. Nối hai câu lại: lý do khiến người ta tin (có vẻ khách quan) cũng là chỗ dễ bị lợi dụng.',
    'Câu 1 đi vào một hình ảnh cụ thể (mua điện thoại, đặt khách sạn). Câu 2 trả lời cả hai câu hỏi trong một lượt: “mainly because…, but… only to a limited extent”.',
    'Body 1 có ví dụ mua đôi walking boots. Body 2 có hai lý do nghi ngờ, rồi nói rõ nên tin kiểu gì: đọc chi tiết mà nhiều người cùng nhắc. Nhờ câu đó mà “to what extent” được trả lời thật.',
    'Kết nhắc lại hai câu trả lời, mỗi câu một dòng. Khi soát, đếm: hai đoạn body có chênh nhau quá nhiều không?',
  ],
  mau: `<p lang="en">${B(3, 'Before buying a phone or booking a hotel, many of us now turn first to the opinions of people we have never met. In my view, shoppers rely on these reviews mainly because they seem more honest than advertising, but they should be trusted only to a limited extent.')}</p><p lang="en">${B(4, 'The main reason for their popularity is that reviewers appear to have nothing to gain. A company will always present its own product in the best possible light, whereas an ordinary customer is free to mention that the zip broke after a week. Reviews also answer practical questions that advertisements avoid. For example, when I was looking for walking boots, the manufacturer’s website told me only that they were comfortable, but several buyers explained that the sizes were small and advised ordering a larger pair. Information of this kind saves both time and money, so it is natural that people look for it.')}</p><p lang="en">${B(2, 'However, I believe that this trust should have clear limits.')} ${B(4, 'Some reviews are not written by real customers at all, since a business can pay for praise or even attack a competitor. Genuine reviews can be misleading as well, because people who are delighted or furious are more likely to write one than those who are simply satisfied. A restaurant with a handful of angry comments may therefore be perfectly good. For this reason, reviews are most useful when they are treated as evidence rather than as a final verdict. A careful reader looks for details that several people mention independently and ignores comments that contain nothing but emotion.')}</p><p lang="en">${B(5, 'In conclusion, people depend on online reviews because they offer practical advice that sellers do not provide. Nevertheless, I believe that they deserve only partial trust and should be read critically rather than simply believed.')}</p>`,
  tick: ['Mở bài trả lời cả hai câu hỏi, không chỉ một.', 'Tôi nói rõ tin tới mức nào và đọc thế nào cho đúng.', 'Hai đoạn body dài gần bằng nhau.', 'Có ít nhất một ví dụ từ trải nghiệm thật.', 'Kết bài không thêm ý mới.'],
  rut: 'đề hai câu hỏi thì viết câu lập trường có hai vế, mỗi vế trả lời một câu.',
},
/* ───────────── Task 2: Inversion ───────────── */
{
  id: 'viet-inv-mat-ngu', bai: 'writing-task-2-inversion', muc: 'ngan', kieu: 'viet', phut: 5, t: 'Thiếu ngủ: lật từng ý một',
  de: `<p>Phần khó nhất là <b>lật cho đúng</b>: giải pháp phải chạm vào đúng cách làm tệ hơn, không trượt sang chuyện khác.</p>${deBai('Many teenagers do not get enough sleep. What are the causes of this, and what can parents and schools do about it?')}`,
  yc: 'Questions 2–5: match each way of making the problem worse with the solution (A–F) that reverses it. There are two extra solutions.',
  tds: 'Solutions',
  ds: [['A', 'Give pupils several days to finish each piece of homework.'], ['B', 'Tell teenagers how important sleep is.'], ['C', 'Move the start of the school day to a later time.'], ['D', 'Offer only caffeine-free drinks on school premises.'], ['E', 'Build more sports centres for young people.'], ['F', 'Charge every phone in the kitchen overnight.']],
  cau: [
    { k: 'chon', vi: 1, oVi: 1, q: 'Câu nào là vấn đề gốc tốt nhất để bắt đầu đảo ngược?', o: ['Thanh thiếu niên ngày nay lười hơn trước.', 'Xã hội hiện đại có nhiều áp lực.', 'Giờ học, bài tập và màn hình lấn vào giờ ngủ.'], a: 2, b: 1, g: 'C chỉ ra thứ gì lấy mất giờ ngủ, nên bạn đảo ngược được từng thứ. A trách người, B quá rộng, từ đó khó ra hành động nào.' },
    { k: 'ghep', q: 'Begin the first lesson at 6.30 in the morning.', a: 'C', b: 3, g: 'Vấn đề là giờ bắt đầu, nên lật lại phải là giờ bắt đầu: later time.' },
    { k: 'ghep', q: 'Set long tasks in the evening that are due the next day.', a: 'A', b: 3, g: 'Cái ác ở đây là hạn nộp quá gấp. A nới hạn ra nhiều ngày. Để ý “tasks” trong đề là “homework” ở đáp án.' },
    { k: 'ghep', q: 'Let teenagers keep a screen beside the pillow all night.', a: 'F', b: 3, g: '“a screen beside the pillow” là chiếc điện thoại. F đưa nó ra khỏi phòng ngủ. B cũng nói về giấc ngủ nhưng không chạm tới cái màn hình.' },
    { k: 'ghep', q: 'Sell strong coffee and energy drinks in the canteen all afternoon.', a: 'D', b: 3, g: 'Cà phê và nước tăng lực giữ người ta tỉnh nhờ caffeine. D bỏ đúng thứ đó khỏi trường.' },
    { k: 'chon', q: 'Which sentence turns "Begin the first lesson at 6.30" into a CAUSE for your essay?', o: ['Schools should begin their lessons later.', 'One cause is that lessons start so early that many pupils have to get up before they have slept enough.', 'If lessons began at 6.30, pupils would be exhausted.'], a: 1, b: 3, g: 'Một ý đảo ngược cho bạn hai câu: nguyên nhân (B, đang xảy ra) và giải pháp (A). C vẫn là chuyện giả định, chưa dùng được trong bài.' },
    { k: 'chon', q: 'Which idea is the strongest one to develop into a paragraph?', o: ['Schools could start an hour later, which would let pupils sleep longer without changing their bedtime.', 'Parents and schools should work together to raise awareness of this problem.', 'Teenagers should try harder to go to bed early.'], a: 0, b: 4, g: 'A có người làm (schools), việc cụ thể (start an hour later) và cơ chế (ngủ thêm mà không phải đổi giờ đi ngủ). B và C không cho biết làm bằng cách nào.' },
  ],
  ap: [
    'Vấn đề gốc nên có một động từ nhìn thấy được, như “lấn vào giờ ngủ”. Nó dẫn thẳng tới câu hỏi: thứ gì lấn vào?',
    'Bốn cách làm tệ hơn ở câu 2–5 đều cụ thể: có giờ (6.30), có đồ vật (screen, coffee). Ý ác càng cụ thể thì lật lại càng dễ.',
    'Lật đúng thứ đã nêu: giờ → giờ, hạn nộp → hạn nộp, đồ uống → đồ uống. B và E trong danh sách nghe hợp lý nhưng không lật ý nào cả.',
    'Thử ba câu hỏi với mỗi ý: ai làm, làm gì, vì sao có tác dụng? Câu 7 chỉ có A trả lời đủ.',
  ],
  rut: 'giải pháp nào không chỉ ra được nó lật dòng nào thì khoan đưa vào bài.',
},
{
  id: 'viet-inv-so-cuu', bai: 'writing-task-2-inversion', kieu: 'viet', phut: 13, t: 'Dạy sơ cứu ở trường: một đoạn từ kịch bản xấu nhất',
  de: `<p>Đảo ngược cũng dùng được cho đề đồng ý / không đồng ý. Ghi ra giấy: <b>nếu không ai biết sơ cứu thì chuyện gì xảy ra?</b> Rồi viết <b>một đoạn body</b> ủng hộ ý kiến trong đề, 90–120 từ.</p>${deBai('Every secondary school should teach its pupils first aid. To what extent do you agree or disagree?')}`,
  viet: { it: 90, doan: 1, do: [DO_LYDO2, DO_VIDU2, [/\b(if|unless|without|otherwise|instead of)\b/i, 'Có dùng tình huống giả định hoặc đối lập', 'Chưa thấy if, without hoặc instead of. Kịch bản xấu nên có mặt trong đoạn']], cam: [CAM_TAT, [/\brais(e|ing) (\w+['’]s )?(public )?awareness\b/i, 'Không dựa vào ý “raise awareness” chung chung', 'Có raise awareness. Ý này dễ chung chung, thử nói rõ học sinh làm được gì']] },
  ap: [
    'Vấn đề gốc: tai nạn hay xảy ra ở chỗ không có bác sĩ. Câu đầu của bài mẫu chính là điều này.',
    'Kịch bản xấu: mọi người đứng nhìn, mất mấy phút quý giá, người muốn giúp lại làm vết thương nặng hơn. Viết ra được cảnh là được.',
    'Lật lại: mất thời gian → hành động ngay; làm sai → biết cách cầm máu, biết đặt người bất tỉnh nằm an toàn. Hai cái hại thành hai lợi ích.',
    'Chọn một mạch duy nhất rồi đi hết: ý → kịch bản xấu → lợi ích → ví dụ → vì sao phải là <b>trường học</b>. Mảnh cuối nối đoạn văn về đúng đề.',
  ],
  tMau: 'Đoạn mẫu, tô màu theo từng bước',
  mau: `<p lang="en">${B(1, 'The strongest argument for teaching first aid in every secondary school is that emergencies rarely happen next to a doctor.')} ${B(2, 'If nobody present knows what to do, valuable minutes are lost while people wait for an ambulance, and well-meaning helpers may even make an injury worse.')} ${B(3, 'A school course would prevent this, because pupils would learn how to stop heavy bleeding or place an unconscious person in a safe position.')} ${B(4, 'For example, a teenager whose grandfather collapses at home could act at once instead of panicking. Since almost all young people attend school, such a course would gradually put at least one trained person in most families, which no voluntary class could achieve.')}</p>`,
  tick: ['Tôi đã ghi ít nhất 3 điều tệ sẽ xảy ra trước khi viết.', 'Mỗi lợi ích trong đoạn lật từ một điều tệ cụ thể.', 'Đoạn chỉ có một ý chính.', 'Có câu nói vì sao nên dạy ở trường, không phải ở nơi khác.'],
  rut: 'đề hỏi “có nên làm X không” thì hỏi ngược “không có X thì sao?”. Câu trả lời thường là lý do mạnh nhất.',
},
{
  id: 'viet-inv-ngon-ngu', bai: 'writing-task-2-inversion', muc: 'kho', kieu: 'viet', phut: 28, t: 'Ngôn ngữ nhỏ biến mất: lật cả ý của đối phương',
  de: `<p>Chủ đề trừu tượng, rất dễ viết chung chung. Viết <b>2 đoạn body</b>, khoảng 180–220 từ. Đoạn 1: đảo ngược để tìm lý do của bạn. Đoạn 2: <b>đảo ngược ý của phía bên kia</b>, hỏi “muốn ý này đúng thì phải có điều kiện gì?”.</p>${deBai('Some people say that it does not matter if small languages disappear, because life is easier when everyone speaks a few major languages. To what extent do you agree or disagree?')}`,
  viet: { it: 180, doan: 2, do: [DO_YKIEN, DO_LYDO2, DO_VIDU2, [/\b(those who|some (people )?(argue|say|believe|claim)|opponents|supporters|it is (sometimes |often )?(argued|said|claimed)|this argument|critics)\b/i, 'Có nhắc ý của phía bên kia', 'Chưa thấy ý của phía bên kia như Those who disagree say hoặc It is often argued']], cam: [CAM_TAT, CAM_SAO2] },
  ap: [
    'Vấn đề gốc không phải “mất từ vựng” mà là mất thứ chỉ lưu trong ngôn ngữ đó. Với phía bên kia, gốc là giao tiếp khó khăn. Hai đoạn, hai vấn đề gốc.',
    'Đoạn 1: tưởng tượng mọi ngôn ngữ nhỏ biến mất ngay ngày mai. Ai thiệt? Đứa cháu không hiểu chuyện của bà, làng chài mất tên gọi của gió và thủy triều. Có người, có vật thì hết chung chung.',
    'Lật lại đoạn 1 thành lợi ích: giữ ngôn ngữ là giữ gắn kết gia đình và kiến thức địa phương. Ở đoạn 2, lật giả định của đối phương: ý của họ chỉ đúng nếu mỗi người chỉ học được một thứ tiếng, mà điều đó không đúng.',
    'Chọn ý có hình ảnh thay vì “văn hóa rất quan trọng”. Câu cuối đoạn 2 kéo cả hai đoạn về lập trường: I disagree.',
  ],
  tMau: 'Hai đoạn mẫu, tô màu theo từng bước',
  mau: `<p lang="en">${B(1, 'What is lost when a small language dies is not a list of words but the knowledge stored in it.')} ${B(2, 'If every such language vanished tomorrow, songs and jokes would lose their meaning, and children would no longer fully understand the stories that their grandparents tell. There would be practical losses too, since the language of a fishing village may have precise names for local winds and tides that exist nowhere else.')} ${B(3, 'Keeping these languages alive therefore protects both family ties and useful knowledge.')} ${B(4, 'It does not have to be expensive either: a village school could, for example, teach some of its lessons in the local language.')}</p><p lang="en">${B(1, 'Those who take the opposite view say that communication would be easier if everyone shared a few major languages.')} ${B(2, 'This argument would be convincing only if people were able to learn just one language, so that they had to choose.')} ${B(3, 'In reality, millions of people use one language at home and another at work, and a child can learn English or Spanish without giving up the language of the village.')} ${B(4, 'What holds people back is not the existence of small languages but a lack of good teaching in large ones. For this reason, I strongly disagree that their disappearance does not matter, because the benefit that is promised can be achieved without the loss.')}</p>`,
  tick: ['Đoạn 1 có ít nhất một hình ảnh cụ thể: ai mất gì.', 'Đoạn 2 trình bày ý của đối phương một cách công bằng trước khi phản bác.', 'Tôi chỉ ra được giả định sai trong ý của đối phương.', 'Lập trường ở hai đoạn không cãi nhau.', 'Không có số liệu bịa về ngôn ngữ.'],
  rut: 'muốn phản bác, đừng nói “ý đó sai”. Hãy hỏi ý đó cần điều kiện gì để đúng, rồi cho thấy điều kiện đó không có.',
},
/* ───────────── 4 tiêu chí ───────────── */
{
  id: 'viet-tc-cum-tu', bai: 'writing-tieu-chi', muc: 'ngan', kieu: 'viet', phut: 5, t: 'Thị trấn du lịch: cụm từ đi với nhau',
  de: '<p>8 câu đều về một thị trấn đông khách du lịch. Phần lớn luyện <b>cột Từ vựng</b>: từ nào đi với từ nào. Cụm nào mới với bạn thì chép lại, dùng được cho nhiều đề khác.</p>',
  cau: [
    { k: 'chon', q: 'Mass tourism can ___ a threat to local wildlife.', o: ['make', 'pose', 'do'], a: 1, b: 3, g: '“pose a threat to” là cụm cố định. Dịch từ “tạo ra mối đe dọa” dễ ra make, nhưng tiếng Anh không nói vậy.' },
    { k: 'chon', q: 'Large hotels ___ jobs for people in the area.', o: ['invent', 'born', 'create'], a: 2, b: 3, g: '“create jobs” là cụm chuẩn. invent là phát minh ra máy móc. born không phải động từ dùng được ở đây.' },
    { k: 'dien', q: 'Visitors bring considerable (economy) ___ benefits to the town.', a: ['economic'], b: 3, g: 'Trước danh từ benefits cần tính từ. economic là thuộc về kinh tế, còn economical là tiết kiệm.' },
    { k: 'chon', q: 'On summer weekends there is ___ traffic in the old town.', o: ['heavy', 'strong', 'big'], a: 0, b: 3, g: '“heavy traffic”, giống “heavy rain”. strong đi với wind, coffee, argument.' },
    { k: 'chon', q: 'House prices in the town have doubled in ten years. ___ has forced many young families to leave.', o: ['Moreover', 'These increase', 'This increase'], a: 2, b: 2, g: '“This + danh từ” gói cả câu trước lại rồi đi tiếp. Moreover không làm chủ ngữ được. These phải đi với số nhiều.' },
    { k: 'dien', q: 'The number of tourists (grow) ___ steadily since 2015.', a: ['has grown', 'has been growing'], b: 4, g: 'since 2015 kéo tới hiện tại nên dùng hiện tại hoàn thành. Chủ ngữ là “The number” nên dùng has.' },
    { k: 'dien', q: 'Tourism, (that / which) ___ brings in most of the town’s income, depends on good weather.', a: ['which'], b: 4, g: 'Mệnh đề nằm giữa hai dấu phẩy là thông tin thêm, không dùng that. Câu kiểu này ngắn mà vẫn tính là câu phức.' },
    { k: 'chon', q: 'Which sentence develops the idea "tourism creates jobs" best?', o: ['Jobs are very important for everyone who lives in the town.', 'A single hotel may employ cleaners, cooks and drivers all year round, so young people do not have to move away to find work.', 'There are many jobs, such as cook, driver, cleaner, guide and manager.'], a: 1, b: 1, g: 'B đi tiếp tới hệ quả: người trẻ không phải rời thị trấn. A nói lại điều hiển nhiên. C chỉ liệt kê.' },
  ],
  ap: [
    'Câu 8: ý được mở rộng khi câu sau trả lời “rồi sao nữa?”. Có việc làm, rồi người trẻ ở lại.',
    'Câu 5: “This increase” vừa nối câu vừa đổi từ (doubled → increase). Một cụm ăn điểm cả hai cột.',
    'Câu 1–4: pose a threat, create jobs, economic benefits, heavy traffic. Ghi nguyên cụm vào sổ, kèm một câu của chính bạn.',
    'Câu 6 và 7: since + hiện tại hoàn thành, và which giữa hai dấu phẩy. Cả hai đều là câu dài hơn mà bạn kiểm soát được.',
  ],
  rut: 'khi học một danh từ, học luôn động từ đứng trước nó: pose a threat, meet a need, solve a problem.',
},
{
  id: 'viet-tc-viet-lai', bai: 'writing-tieu-chi', kieu: 'viet', phut: 14, t: 'Viết lại một đoạn yếu theo 4 cột',
  de: `<p>Đọc đoạn dưới đây (soạn để luyện tập), giữ lại ý đáng giữ, rồi viết lại thành <b>một đoạn 90–120 từ</b>. Đi từng cột một: ý trước, nối câu sau, rồi từ, cuối cùng là ngữ pháp.</p>${deBai('Đề: All school pupils should do some sport every day. Do you agree or disagree?')}<blockquote lang="en">Firstly, sport is very good for student. Firstly, it make them healthy. Moreover, it make them happy. Furthermore, they can make friend. Moreover, sport is very important in the life. So all school must do sport.</blockquote>`,
  viet: { it: 90, doan: 1, do: [DO_YKIEN, DO_LYDO2, [/\b(this|these|such)\s+[a-z]+/i, 'Có nối câu bằng this / such', 'Chưa thấy this hoặc such để nối câu'], [/\b(who|which|although|while|whereas|if|when)\b/i, 'Có câu phức', 'Chưa thấy câu phức với who, which, although hoặc if']], cam: [CAM_TAT, [/\b(firstly|secondly|thirdly|moreover|furthermore)\b/i, 'Không dựa vào Firstly, Moreover', 'Còn Firstly hoặc Moreover. Không sai, nhưng bài này tập nối bằng nội dung'], [/\bvery (good|important|happy|healthy|bad)\b/i, 'Không còn very good, very important', 'Còn cụm như very good. Thử nói rõ tốt ở điểm nào']] },
  ap: [
    'Đoạn gốc có 4 ý, không ý nào được giải thích. Bài mẫu giữ hai ý (khỏe để học tốt hơn, và bạn bè), rồi hỏi “vì sao?” cho từng ý. Câu đầu có lập trường và chữ daily của đề, vì đề hỏi về <b>mỗi ngày</b>.',
    'Bỏ hết Firstly, Moreover. Bài mẫu nối bằng “This does not have to be competitive” và “Such benefits”. Đoạn văn vẫn liền vì câu sau nói tiếp chuyện của câu trước.',
    '“make them healthy” thành “find it hard to concentrate”, “a genuine break”, “build lasting friendships”. Toàn từ quen, chỉ là ghép đúng.',
    'Lỗi gốc: it make, student và friend thiếu -s, “in the life”, và “school must do sport” (học sinh tập, không phải trường tập). Bài mẫu có who, since, if và một câu điều kiện loại 2.',
  ],
  tMau: 'Đoạn viết lại, tô màu theo từng tiêu chí',
  mau: `<p lang="en">${B(1, 'I believe that daily sport should be part of every pupil’s timetable, mainly because it helps children to learn.')} ${B(4, 'Pupils who have been sitting for three hours')} ${B(3, 'find it hard to concentrate, and half an hour of activity gives them a genuine break.')} ${B(2, 'This does not have to be competitive:')} ${B(4, 'a child who dislikes football can benefit just as much from dancing or climbing.')} ${B(3, 'Regular exercise also helps pupils to build lasting friendships,')} ${B(1, 'since team activities bring them together with classmates they might otherwise never speak to.')} ${B(2, 'Such benefits')} ${B(4, 'would be much weaker if sport were offered only once a week,')} ${B(1, 'which is why I support a short session every day.')}</p>`,
  tick: ['Tôi chỉ giữ một hoặc hai ý và giải thích tới nơi.', 'Đoạn có trả lời chữ “every day” trong đề.', 'Bỏ hết từ nối đầu câu mà đoạn vẫn dễ theo dõi.', 'Tôi đã soát riêng -s của danh từ và động từ.'],
  rut: 'viết lại thì sửa ý trước. Sửa ngữ pháp cho một câu sắp bị xóa là phí thời gian.',
},
{
  id: 'viet-tc-hai-doan', bai: 'writing-tieu-chi', muc: 'kho', kieu: 'viet', phut: 11, t: 'Hai đoạn văn, đoạn nào hơn và vì sao?',
  de: `<p>Hai đoạn body cho cùng một đề (soạn để luyện tập). Một đoạn dùng nhiều từ “kêu”, một đoạn thì không. Cả hai <b>đều có lỗi ngữ pháp</b>. Đọc kỹ rồi trả lời.</p>${deBai('Đề: Should rental electric scooters be banned from city centres?')}<p><b>Đoạn X</b></p><blockquote lang="en">[1] It is an undeniable fact that electric scooters bring a myriad of problems in the contemporary era. [2] First and foremost, they are dangerous. [3] Moreover, they are left everywhere on the pavement. [4] Furthermore, many accidents are happened every day. [5] Therefore, the government should take action to tackle this issue.</blockquote><p><b>Đoạn Y</b></p><blockquote lang="en">[1] The strongest argument for a ban is that rented scooters are often left in the middle of the pavement. [2] For most people this is merely annoying, but for someone who uses a wheelchair, a single scooter can block the whole route. [3] Some cities have tried to solve the problem by requiring users to park in marked bays. [4] However, such rules work only if they are enforced, and checking thousands of scooters cost more than many councils can afford. [5] A ban would therefore be simpler and fairer.</blockquote>`,
  cau: [
    { k: 'chon', vi: 1, oVi: 1, q: 'Vì sao đoạn Y mạnh hơn về Trả lời đề?', o: ['Vì Y dài hơn nên có nhiều ý hơn.', 'Vì Y đi sâu một lý do: ai chịu thiệt, và vì sao cách nhẹ hơn chưa đủ.', 'Vì Y không có lỗi ngữ pháp.'], a: 1, b: 1, g: 'Y thật ra ít ý hơn X, nhưng ý đó được mở rộng qua 5 câu. C sai vì câu [4] của Y có lỗi. Lỗi đó thuộc cột Ngữ pháp, không làm ý yếu đi.' },
    { k: 'chon', vi: 1, oVi: 1, q: 'Câu X[5] có vấn đề gì lớn nhất?', o: ['Không nói có nên cấm hay không.', 'Dùng Therefore thay vì So.', 'Thiếu số liệu về tai nạn.'], a: 0, b: 1, g: 'Đề hỏi có nên cấm. “take action” có thể là phạt, là làn đường riêng, là bất cứ gì. So với Y[5]: “A ban would therefore be simpler and fairer”. Số liệu thì đề không bắt buộc.' },
    { k: 'chon', q: 'In Y[4], what does "such rules" refer to?', o: ['a complete ban on scooters', 'the needs of wheelchair users', 'the requirement to park in marked bays'], a: 2, b: 2, g: '“such rules” gói lại câu [3]: requiring users to park in marked bays. Nhờ vậy câu [4] phản bác đúng cách làm vừa nêu.' },
    { k: 'chon', q: 'Which sentence, added after X[3], would extend the idea most effectively?', o: ['This is a very serious matter that must not be ignored.', 'Parents with prams, for instance, may have to step into the road to get past them.', 'Electric scooters are now used in many countries around the world.'], a: 1, b: 1, g: 'B cho thấy ai bị ảnh hưởng và ra sao, nên ý “left everywhere” có hậu quả. A chỉ nói to hơn. C lạc sang độ phổ biến.' },
    { k: 'chon', q: 'Which is the best replacement for "a myriad of problems in the contemporary era" in X[1]?', o: ['a plethora of issues in the modern epoch', 'so many big problems nowadays', 'several practical problems, especially for pedestrians'], a: 2, b: 3, g: 'C dùng từ quen nhưng chính xác, và cho biết vấn đề của ai. A đổi từ kêu này lấy từ kêu khác. B thành văn nói và vẫn mơ hồ.' },
    { k: 'dien', q: 'Correct X[4]: "Many accidents (are happened) ___ every day."', a: ['happen', 'occur', 'take place'], b: 4, g: 'happen không có dạng bị động. occur và take place cũng vậy. Lỗi này hay xuất hiện khi bạn quen tay thêm are trước động từ thêm -ed.' },
    { k: 'dien', q: 'Correct Y[4]: "Checking thousands of scooters (cost) ___ more than many councils can afford."', a: ['costs', 'would cost', 'can cost', 'may cost', 'could cost'], b: 4, g: 'Chủ ngữ là “Checking”, số ít, không phải “scooters” đứng ngay cạnh động từ. Lỗi này lọt cả trong bài viết tốt.' },
    { k: 'chon', q: 'Complete the collocation: "A parking rule is useless if nobody ___ it."', o: ['enforces', 'forces', 'obliges'], a: 0, b: 3, g: '“enforce a rule / a law” là bắt người ta tuân theo quy định. force và obliges đi với người: force someone to do something.' },
  ],
  ap: [
    'Hỏi hai câu cho mỗi đoạn: đoạn này trả lời đề chưa, và ý chính được đào sâu mấy câu? Y dành cả 5 câu cho một lý do, còn X có ba ý mà không ý nào được giải thích.',
    'X có từ nối ở đầu 4 trên 5 câu mà các câu vẫn rời nhau. Y chỉ có However và therefore, còn lại nối bằng this, the problem, such rules.',
    'myriad và contemporary era không ghi điểm khi chúng không cho thêm thông tin. enforced, marked bays, block the whole route thì có, vì chúng chính xác.',
    'Hai lỗi thuộc hai loại: happen không có bị động, và động từ hòa hợp với chủ ngữ ở xa. Khi soát, gạch chân chủ ngữ thật của mỗi động từ.',
  ],
  tMau: 'Đoạn X sau khi sửa, tô màu theo từng tiêu chí',
  mau: `<p lang="en">${B(1, 'Rental scooters should be banned from city centres')} ${B(3, 'because they cause several practical problems, especially for pedestrians.')} ${B(1, 'Riders often leave them on the pavement, and parents with prams, for instance, may have to step into the road to get past them.')} ${B(2, 'This danger')} ${B(4, 'is even greater at night, when a dark scooter lying on the ground is almost impossible to see.')} ${B(1, 'Since pavements are meant for people on foot, a ban in the busiest streets would be a reasonable step.')}</p>`,
  rut: 'cắt những từ kêu ra khỏi một câu. Nếu câu không mất thông tin nào thì những từ đó chưa làm được việc gì.',
},
);
