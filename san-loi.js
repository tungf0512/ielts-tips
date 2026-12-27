/* Săn lỗi ngữ pháp: 60 đoạn tự soạn, 6 loại lỗi, 10 đoạn không có lỗi. Chỉ thêm đoạn mới vào cuối, vì mã đoạn là số thứ tự.
   Lỗi viết ngay trong đoạn: {chữ sai|cách sửa 1/cách sửa 2|loại}. Riêng loại ph, sau dấu | là các từ nối dùng được. Chấm câu bằng dấu chấm hoặc chấm phẩy luôn đúng */
const LOAI_SAN = {
  s: ['Thiếu hoặc thừa -s', 'Danh từ số nhiều có -s. Động từ hiện tại đi với he, she, it có -s, đi với số nhiều thì không. Has và have cũng theo luật này.', ['sn', 'hh']],
  mt: ['Thiếu a, an, the', 'Danh từ đếm được số ít không đứng một mình. Đã biết là cái nào thì dùng the, nói lần đầu thì dùng a hoặc an.', ['mt']],
  th: ['Sai thì', 'Tìm mốc thời gian trước, rồi chia động từ theo mốc đó.', ['th']],
  be: ['Thiếu động từ be', 'Tính từ, V-ing và V3 trong mệnh đề cần am, is, are, was, were hoặc be đứng trước. “Tôi mệt” là I am tired.', []],
  ph: ['Nối hai câu bằng dấu phẩy', 'Hai câu đủ chủ ngữ và động từ thì cần dấu chấm, chấm phẩy hoặc một từ nối.', ['ct', 'dai']],
  gt: ['Sai giới từ', 'Giới từ đi theo cụm, nên nhớ cả cụm: depend on, interested in, an increase in.', ['gt']],
};
const DOAN_SAN = [
  'Many {student|students|s} now take their classes {online, this|so/and|ph} gives them more freedom. However, some of them {tired|are tired/get tired/feel tired/become tired|be} after a long day in front of a screen. A good teacher {give|gives|s} them short breaks and asks them to move around.',
  'Last year, the city council {builds|built|th} a new park near the river. Before that, children had nowhere safe to {play, they|so/and|ph} often used the street. The park {has|had|th} more than two thousand visitors in its first week, and {mayor|the mayor|mt} called it a great success.',
  'Fast food is popular because it {cheap|is cheap|be} and easy to find. The problem is that people who eat it every {days|day|s} often gain weight. In my view, the government should put {small tax|a small tax/small taxes|mt} on sugary drinks and spend the money on school kitchens.',
  'The number of {tourist|tourists|s} visiting the island {rises|rose|th} from 2,000 to 9,000 between 2010 and 2020. This growth {good|was good/is good|be} for hotels, but it had a bad effect {to|on|gt} the beaches, which were covered in rubbish by the end of each summer.',
  'My brother is interested {on|in|gt} history, and he {visit|visits|s} a museum almost every month. Last Sunday, he {takes|took|th} me to an exhibition about old maps. I expected to be {bored, the|but/yet|ph} guide told such good stories that we stayed for three hours.',
  'Public transport is {important part|an important part|mt} of any large city. When buses {late|are late|be}, people return to their cars, and the roads become even more crowded. The solution depends {of|on|gt} money, but it also {need|needs|s} careful planning.',
  'Some parents believe that children should not have {phone|a phone/phones|mt} before the age of twelve. I agree {to|with|gt} them. Young children {easily influenced|are easily influenced|be} by what they see, and a phone {make|makes|s} it hard for parents to know what that is.',
  'In 1990, only ten per cent of households {own|owned|th} a computer. The figure for televisions was much {higher, almost|and/as/because|ph} every home had one. By 2010, however, the {computer|computers|s} had become just as common, and {percentage|the percentage|mt} of homes without one was tiny.',
  'Working from home saves time because nobody {need|needs|s} to travel. On the other hand, it {can lonely|can be lonely|be} for people who live alone. {Company|A company/Any company|mt} that cares about its staff should organise a meeting in person at least once {in|a/every/per/in a|gt} month.',
  'When I was at school, we had only one computer room. Each class could use it for an hour a week, and that was never enough. My teacher brought her own laptop so that more of us could practise.',
  'Museums should be free for everyone. Entry fees stop poor families from visiting, and those families are the ones who would benefit most. Although free entry costs money, much of it comes back through cafés and shops.',
  'Exercise is good {to|for|gt} the mind as well as the body. {Person|A person/Anyone|mt} who runs three times a week usually {sleep|sleeps|s} better. It is not necessary to join a {gym, a|because/as/since|ph} pair of comfortable shoes is enough to begin.',
  'The chart shows how people travelled to work in 1980 and 2020. In 1980, most workers {go|went|th} by bus. In 2020, the car {is|was|th} the most popular choice, and there was a sharp fall {on|in|gt} the number of people walking to work.',
  'Learning a second language {open|opens|s} many doors. It helps people find {better job|a better job/better jobs|mt}, and it also teaches them about another culture. Those who {afraid|are afraid|be} of making mistakes learn more {slowly, they|because/as/since|ph} rarely speak in class.',
  'Two years ago, my family {moves|moved|th} to a small town. At first, I {unhappy|was unhappy/felt unhappy|be} because I missed my friends. Then I joined {football team|a football team|mt}, and everything changed. Now I know almost everyone here, and I am proud {about|of|gt} my new home.',
  'Plastic bags are a serious problem in many {country|countries|s}. These bags {used|are used|be} for a few minutes, but they stay in the ground for hundreds of years. If shops charged {small fee|a small fee|mt} for each bag, customers would soon learn to bring their own.',
  'Old people have a lot of experience, and we should listen {them|to them|gt}. For example, my {grandmother know|grandmother knows|s} how to grow vegetables without {chemicals, she|and/because/as|ph} learned it from her own parents. Last spring, she {teaches|taught|th} me how to plant tomatoes on a balcony.',
  'Advertising has a strong influence {to|on/over|gt} children. A child who {see|sees|s} the same toy ten times a day will ask for it. For this reason, some countries have banned adverts during {children’s programmes, others|and/while/but/whereas|ph} allow them only after nine {in|at|gt} night.',
  'The first stage of the process is to collect the olives by hand. The olives are then washed and taken to a mill, where they are crushed. After the oil has been separated from the water, it is stored in dark bottles so that light does not damage it.',
  'Cities are growing quickly, and {this growth bring|this growth brings|s} both jobs and problems. Rents are rising, so young people have to live far {to|from|gt} the centre. {Government|The government/A government/Governments|mt} should build cheaper flats near train stations, where land {not|is not|be} so expensive.',
  'I {study|have studied/have been studying|th} English since I was nine, but I still find listening difficult. Native speakers talk {fast, they|and/because/as/since|ph} join their words together. My teacher told me to listen {the same recording|to the same recording|gt} several times, and this {advice help|advice helps/advice has helped/advice helped|s} me a lot.',
  'Zoos are often criticised, but many of them do useful work. They protect rare {animal|animals|s} and teach visitors about nature. What matters is the size of the cages. If an animal {kept|is kept|be} in a small space, it becomes {stressed, visitors|and/so|ph} learn nothing from it.',
  'In the past, people {write|wrote|th} letters and waited weeks for {answer|an answer/answers|mt}. Today, a message {arrive|arrives|s} in seconds. This is convenient, yet something has been lost. A letter took time to write, so every word was chosen with care.',
  'The survey was carried out {on|in|gt} 2018, when smartphones {already common|were already common|be} among teenagers. One girl in the study {explains|explained|th} that she kept her phone under her pillow. Her {parent|parents|s} had tried to take it {away, she|but/so|ph} simply bought another one. She was not the only person with such a story.',
  'A good leader does not need to know everything. What a leader {need|needs|s} is the ability to listen. People work harder when they {respected|are respected|be}, and they stay longer in the job. In my last office, the manager {asks|asked|th} for our opinion every Friday, and nobody wanted to leave.',
  'Governments spend billions {in|on|gt} roads. Some people think this is {waste of money|a waste of money|mt}, because new roads soon fill up with cars. I partly {agree, a|but/yet|ph} region without good roads cannot attract businesses. The best plan is to improve roads and railways at the same time.',
  'Tea is the most popular drink in the region. It is grown on the hills, where the air is cool and wet. The leaves are picked early in the morning, dried in the sun and then sold at the local market. Visitors often buy a small packet to take home.',
  'Reading to children {have|has|s} many benefits. It builds their vocabulary, and it gives them {chance|a chance|mt} to ask questions. My father read to me every night when I was small. Even when he {exhausted|was exhausted|be}, he never missed a {chapter, those|and/so|ph} evenings are my happiest memories.',
  'Sales of electric cars {increase|increased|th} sharply between 2015 and 2020. The main reason for this was a fall in the price of batteries. {Government|The government/Governments|mt} also helped by offering money to buyers. In contrast, sales of diesel cars {falls|fell|th} every year during the same period.',
  'Noise is a kind of pollution that many people forget. Those who live near {airport|an airport/airports|mt} often sleep badly, and their children are slower to learn to read. Building better windows {help|helps|s}, but it does not solve the {problem, the|because/as/since|ph} noise is still there outside.',
  'When I first {arrive|arrived|th} in the city, I did not know anyone. I was living in {tiny room|a tiny room|mt} above a bakery. The smell of bread woke me up at four in the morning. I was {tired, I|but/yet|ph} was never hungry, because the baker was very kind to me.',
  'Some people think that artists should be paid by the state. In my opinion, this is reasonable. Art {make|makes|s} a city more interesting, and it {attractive|is attractive|be} to visitors. However, the public should have {say|a say|mt} in how the money is spent, since it comes {of|from/out of|gt} their taxes.',
  'Volunteers {plays|play|s} a key role in our town. They clean the beach, visit old people and help {on|at/in|gt} the library. Most of them {over sixty|are over sixty|be}, but more and more teenagers are joining. Last month, a group of students {paints|painted|th} the walls of the health centre.',
  'The map shows how the village {change|changed/has changed|th} between 1995 and 2015. The farm in the north was replaced with a golf course, and a hotel was built {next|next to/by/near/beside|gt} the lake. The only building that remained the same was the church, which {stand|stands/stood|s} beside the main road.',
  'Children learn a great deal from play. When they build a tower and it falls, they try again in a different way. No one has to tell them what went wrong. For this reason, schools should not shorten the lunch break in order to add more lessons.',
  'Many young people dream about becoming famous. They see a singer on television and think that the life of a star is easy. In reality, most singers are under great pressure. They travel constantly, and they rarely see their families, and strangers follow them everywhere.',
  'There are two reasons why people move to the countryside. First, houses there {cheaper|are cheaper|be}. Second, the air is {clean, this|and|ph} matters to families with {small child|small children/a small child|s}. On the other hand, it can be hard to find work, and the nearest hospital may be {hour|an hour|mt} away.',
  'By the time the police {arrive|arrived|th}, the thief had already left. He had taken a laptop and some money, but he left his own phone on the table. The owner of the shop laughed when she {see|saw|th} it. She {surprised|was surprised|be} that anyone could make such a silly mistake.',
  'It is often said that money cannot buy happiness. This is true up to a point. A person who {worry|worries|s} about rent every month is unlikely to be happy. Once basic needs {met|are met/have been met|be}, however, extra money makes little difference {for|to/in|gt} how people feel.',
  'The graph compares the amount of water used in three countries. In 2005, Country A used the most, at around 300 litres per person a day. By 2015, this figure had fallen to 220 litres. The other two countries saw little change over the same period.',
  'Students who {has|have|s} a part-time job learn how to manage their time. I worked in {café|a café|mt} during my first year at university, and it {teach|taught|th} me a lot about people. The work was {hard, it|but/and/yet|ph} gave me confidence, and I was never short {in|of|gt} money.',
  'Robots are replacing {human|humans|s} in many factories. They do not get tired, and they {cheaper|are cheaper|be} in the long term. However, each robot needs {engineer|an engineer/engineers|mt} who can repair it. Workers should therefore be trained for these new jobs before the old {one|ones|s} disappear.',
  'Yesterday, our class {goes|went|th} to a farm outside the city. The farmer {show|showed|th} us how cheese is made, and we {allowed|were allowed|be} to taste three different kinds. Some of my {friend|friends|s} had never seen a real cow before. We all came back tired but happy.',
  'Crime usually falls when streets are well lit. In one town, the council {puts|put|th} up forty new lamps in 2016, and the number of {robbery|robberies|s} dropped by a third {on|in/during|gt} the following year. The lamps {expensive|were expensive|be}, but most residents thought that they were worth the money.',
  'Healthy food is not always {expensive, rice|and/because/as/since|ph} and beans cost very little. The real problem is time. A parent who {finish|finishes|s} work at seven does not want to cook for {hour|an hour/hours|mt}. Schools could help by teaching every child to prepare five quick {meal|meals|s}.',
  'The bridge is one of the {oldest building|oldest buildings/oldest structures|s} in the area. It {built|was built|be} in 1780 to carry farm animals across the river. In 1950, engineers {add|added|th} steel supports so that it could take cars. Today, only walkers use it, and it is {symbol|a symbol|mt} of the town.',
  'Some people prefer to travel alone. They can choose where to go, and they do not have to wait for anyone. Others find that a trip is more enjoyable with friends, who can share the cost and the memories. I have tried both, and I would not want to give up either.',
  'Teachers today have less time than before because they must fill in so many forms. A teacher who {spend|spends|s} two hours a day on paperwork cannot prepare {good lesson|a good lesson/good lessons|mt}. If schools hired more office staff, teachers would be able to concentrate {in|on|gt} their pupils.',
  'I {never forget|will never forget/have never forgotten|th} the day I learned to swim. I was seven, and the water {so cold|was so cold|be} that I could hardly breathe. My uncle held my hands and {walks|walked|th} backwards. Then he let {go, I|and/but|ph} did not notice until I reached the other side.',
  'Shopping centres have changed the way people spend their weekends. Families go there to eat, watch a film and meet friends. Small shops in the centre, however, suffer from this. {Local shop|A local shop|mt} cannot offer free parking, and its prices {higher|are higher|be}. Many have closed {since|in/over/during/within|gt} the last ten years.',
  'Climate change is {global problem|a global problem|mt}, so no country can solve it alone. Rich countries {has|have|s} a special duty, because they produced most of the pollution {on|in/during/over|gt} the last century. Poorer countries {already affected|are already affected/have already been affected|be} by floods and storms, although they did very little to cause them.',
  'A few years ago, my city {introduces|introduced|th} a bicycle scheme. Anyone can take {bike|a bike|mt} from one station and leave it {to|at/in|gt} another. The first half hour is {free, most|so/and|ph} people pay nothing at all. The scheme is so popular that ten new stations are planned for next year.',
  'Sleep {affect|affects|s} the way we learn. In one study, two groups learned the same list of words. One group slept for eight hours, while the other {stay|stayed|th} awake. The next morning, the first group {remembers|remembered|th} far more words, and they {less anxious|were less anxious|be} about the test.',
  'The company has grown quickly since it was founded in 2012. It began with four employees in a rented garage, and it now has offices in six countries. The owner says that she never planned to expand so fast. She simply said yes whenever a customer asked for something new.',
  'Tourism creates jobs, but not all of these jobs {good|are good|be}. Many hotel workers are employed only during the summer. When the season {end|ends|s}, they have to look {after|for|gt} other work. A town that {depend|depends|s} on tourists alone is therefore in {weak position|a weak position|mt}.',
  'My favourite subject at school was geography. Our teacher had travelled to more than forty countries, and she {tell|told/would tell|th} us stories about every one. She {strict|was strict|be}, but no one was afraid {from|of|gt} her. I became {geography teacher|a geography teacher|mt} myself because of those lessons.',
  'If people want to live longer, they should walk more. A short walk after dinner costs nothing and needs no special equipment. It also gives families a chance to talk without a screen between them. Small habits like this are easier to keep than a strict diet.',
  'Online reviews are useful, but they {not|are not|be} always honest. Some companies pay people to write {good review|good reviews/a good review|s} about their products. Before I buy something, I read the worst comments {first, they|because/as/since|ph} usually tell me more. Last month, this habit {saves|saved|th} me from buying a very poor camera.',
  'The health minister {plan|plans/is planning|s} to raise the price of cigarettes next year. Supporters say that this will prevent teenagers {of|from|gt} starting to smoke. Opponents argue that it is unfair {with|to/on/for|gt} poor smokers. In my opinion, both sides {right|are right|be}, so part of the money should pay for free medical help.',
  'Bread is made from very simple ingredients: flour, water, salt and yeast. First, the ingredients are mixed for ten minutes. Next, the dough is left in {warm place|a warm place|mt}, where it {double|doubles|s} in size. Finally, it {baked|is baked|be} in a hot oven. The whole process {take|takes|s} about four hours.',
];

/* Tách đoạn thành từng chữ, nhớ mỗi lỗi nằm từ chữ a tới chữ b */
function tachDoan(d) {
  const loi = [], tho = d.replace(/\{([^|]+)\|([^|]+)\|(\w+)\}/g, (m, x, y, k) => { loi.push({ k, sai: x, dung: y.split('/') }); return x.split(' ').map(w => `\u0001${loi.length - 1}\u0002${w}`).join(' '); });
  const chu = tho.split(/\s+/).map((w, i) => { const m = w.match(/\u0001(\d+)\u0002/); if (m) { const l = loi[+m[1]]; if (l.a === undefined) l.a = i; l.b = i; } return w.replace(/\u0001\d+\u0002/, ''); });
  return { chu, loi };
}
const KHO_SAN = DOAN_SAN.map((d, i) => ({ id: 'sl' + (i + 1), ...tachDoan(d) }));
const gonSan = s => s.toLowerCase().replace(/[‘’]/g, "'").replace(/\bcan't\b/g, 'cannot').replace(/n't\b/g, ' not').replace(/'re\b/g, ' are').replace(/\b(it|he|she|that|this|there)'s\b/g, '$1 is').replace(/'ll\b/g, ' will').replace(/[.,;:!?"“”]/g, ' ').replace(/\s+/g, ' ').trim();
const giuDau = s => s.toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
/* sua = { vị trí chữ: chữ mới }. Xét cả chữ liền trước và liền sau, vì thêm “the” vào chữ nào cũng được.
   Trả về tt: trạng thái từng lỗi ('dung', 'cham' là tìm ra nhưng sửa chưa đúng, 'sot'), nham: các chữ vốn đúng mà bị sửa */
function chamSan({ chu, loi }, sua) {
  const nay = chu.map((w, i) => sua[i] === undefined ? w : sua[i]), doi = chu.map((w, i) => giuDau(nay[i]) !== giuDau(w)), trong = new Set();
  const tt = loi.map(l => {
    const lo = Math.max(0, l.a - 1), hi = Math.min(chu.length - 1, l.b + 1), ban = nay.slice(lo, hi + 1).join(' '), truoc = chu.slice(lo, l.a).join(' '), sau = chu.slice(l.b + 1, hi + 1).join(' ');
    let co = false; for (let i = lo; i <= hi; i++) { trong.add(i); co = co || doi[i]; } if (!co) return 'sot';
    if (l.k !== 'ph') return l.dung.flatMap(d => l.k === 'mt' && /^an? /i.test(d) ? [d, d.replace(/^an? /i, 'the ')] : d).some(d => gonSan([truoc, d, sau].join(' ')) === gonSan(ban)) ? 'dung' : 'cham';
    const [x, y] = l.sai.split(', '), b = giuDau(ban), t = giuDau(truoc + ' ' + x), s = giuDau(y + ' ' + sau), giua = b.startsWith(t) && b.endsWith(s) ? b.slice(t.length, b.length - s.length).trim() : null;
    if (giua !== null) return /^[.;:–—]$/.test(giua) || [...l.dung, 'and'].includes(giua.replace(/^[,;]\s*/, '')) ? 'dung' : 'cham';
    return /^(this|that|it)$/i.test(y) && b === giuDau(`${truoc} ${x}, which ${sau}`) ? 'dung' : 'cham';
  });
  return { tt, nham: chu.map((w, i) => i).filter(i => doi[i] && !trong.has(i)) };
}
const suaMau = l => { if (l.k !== 'ph') return l.dung[0]; const [x, y] = l.sai.split(', '); return `${x}. ${y[0].toUpperCase()}${y.slice(1)}`; };

/* Loại lỗi hay mắc nhất: gộp Sổ câu sửa với những lần bỏ sót ở đây */
function loiSan() { const n = {}, sua = Object.fromEntries(loiVietNhieu()); Object.entries(LOAI_SAN).forEach(([k, l]) => { const v = l[2].reduce((a, x) => a + (sua[x] || 0), 0) * 2 + mucNham('v:' + k); if (v) n[k] = v; }); return Object.entries(n).sort((a, b) => b[1] - a[1]).map(x => x[0]); }
/* Ba đoạn một lượt. Hai đoạn chắc chắn có loại lỗi hay mắc nhất, tối đa một đoạn không có lỗi */
function chonDoan(n = 3) {
  const top = loiSan()[0], kho = xepCau(KHO_SAN), co = k => x => x.loi.some(l => l.k === k), ds = top ? kho.filter(co(top)).slice(0, Math.ceil(n / 2)) : [], sach0 = rng() < .4;
  if (sach0 && ds.length < n) ds.push(kho.find(x => !x.loi.length)); while (ds.length < n) ds.push(kho.find(x => x.loi.length && !ds.includes(x))); return tron(ds);
}
function tapSanLoi() {
  const top = loiSan()[0];
  khungTap('san-loi', '3 đoạn, khoảng 4 phút. Tìm lỗi như lúc soát bài.', `<p>Bấm vào chữ sai rồi gõ lại. Thiếu chữ thì bấm vào chữ đứng cạnh và gõ thêm. Có đoạn không có lỗi nào.</p>
  ${top ? `<p class="rut">Lượt này ra nhiều <b>${LOAI_SAN[top][0].replace(/^./, c => c.toLowerCase())}</b>, loại bạn hay mắc nhất.</p>` : '<p class="rut">Khi bạn lưu câu vào <a href="#/nhat-ky/on/sua">Sổ câu sửa Writing</a>, bài này sẽ ra nhiều hơn đúng loại lỗi bạn hay mắc.</p>'}
  <details class="the kem"><summary>6 loại lỗi có thể gặp</summary><ul class="loi-quen">${Object.values(LOAI_SAN).map(([t, g]) => `<li><b>${t}.</b> ${g}</li>`).join('')}</ul></details><p class="nut-nhom"><button class="nut" id="vao">Bắt đầu</button></p>`);
  $('#vao').onclick = () => {
    const ds = chonDoan(), luc = Date.now(); let tong = 0, dung = 0, thua = 0;
    const doan = i => {
      if (i === ds.length) { const sot = tong - dung; if (sot) ghiLoiTap('writing-tieu-chi', 3, sot); ghiLuot('san-loi', tong, dung, (Date.now() - luc) / 1000); return ketLuot('san-loi', `${dung}/${tong}`, `${sot ? `Còn sót ${sot} lỗi.` : 'Không sót lỗi nào.'}${thua ? ` Bạn sửa nhầm ${thua} chữ vốn đúng.` : ''} Lúc soát bài thật, đọc riêng một lượt cho loại lỗi bạn hay mắc nhất.`, sot ? [['writing-tieu-chi', 3, sot]] : [], () => { tapSanLoi(); $('#vao').click(); }); }
      const x = ds[i], sua = {};
      san(`${thanhCau(i, ds.length, 'Đoạn')}<section class="the-on"><p class="doan-san" lang="en"></p><p class="ghi-chu" id="goi-san"><button type="button" class="nut-chu">Cho biết có mấy lỗi</button></p></section><div class="kq-tap" role="status"></div><p class="nut-nhom"><button class="nut" id="xong">Soát xong</button></p>`);
      const o = $('.doan-san'), ve = tro => {
        o.innerHTML = x.chu.map((w, j) => `<button type="button" data-j="${j}"${sua[j] !== undefined ? ` class="da-sua" aria-label="Đã sửa ${sach(w)} thành ${sach(sua[j]) || 'bỏ trống'}"` : ''}>${sua[j] === '' ? `<del>${w}</del>` : sach(sua[j] ?? w)}</button>`).join(' ');
        o.querySelectorAll('button').forEach(b => b.onclick = () => mo(+b.dataset.j)); if (tro !== undefined) $(`[data-j="${tro}"]`, o).focus({ preventScroll: true });
      };
      let dongO = null, bam = ''; o.onpointerdown = e => { const b = e.target.closest('[data-j]'); bam = b ? b.dataset.j : ''; };
      const mo = j => {
        if (dongO) dongO(true);
        const b = $(`[data-j="${j}"]`, o), v = document.createElement('input'); v.value = sua[j] ?? x.chu[j]; v.size = Math.max(6, v.value.length + 5); v.maxLength = 60; v.autocapitalize = 'off'; v.spellcheck = false; v.setAttribute('autocorrect', 'off'); v.setAttribute('aria-label', `Sửa chữ ${x.chu[j]}`); b.replaceWith(v); v.focus(); v.setSelectionRange(v.value.length, v.value.length);
        let roi = false; const dong = (luu, tro) => { if (roi) return; roi = true; dongO = null; const m = v.value.trim().replace(/\s+/g, ' '); if (luu) { if (m === x.chu[j]) delete sua[j]; else sua[j] = m; } ve(tro); };
        v.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); dong(true, j); } else if (e.key === 'Escape') dong(false, j); };
        // Bấm thẳng sang chữ khác: đóng ô này rồi mở chữ kia, vì vẽ lại sẽ làm mất cú bấm. Safari không báo relatedTarget nên tự nhớ chữ vừa chạm
        dongO = dong; v.onblur = () => { if (roi) return; const k = bam; dong(true); if (k !== '' && +k !== j) mo(+k); }; bam = '';
      };
      ve(); $('#goi-san button').onclick = () => { $('#goi-san').textContent = x.loi.length ? `Đoạn này có ${x.loi.length} lỗi.` : 'Đoạn này không có lỗi nào.'; };
      $('#xong').onclick = () => {
        if (dongO) dongO(true);
        const kq = chamSan(x, sua), n = kq.tt.filter(t => t === 'dung').length; tong += x.loi.length; dung += n; thua += kq.nham.length;
        x.loi.forEach((l, j) => doiNham('v:' + l.k, kq.tt[j] === 'dung' ? -1 : 1)); nhoCau(x.id, n === x.loi.length && !kq.nham.length); luuNK();
        o.classList.add('xong'); o.innerHTML = x.chu.map((w, j) => { const l = x.loi.findIndex(z => j >= z.a && j <= z.b); if (l < 0) return kq.nham.includes(j) ? `<span class="nham">${sach(sua[j]) || '…'}</span>` : w; const z = x.loi[l], duoi = z.k === 'ph' ? '' : (x.chu[z.b].match(/[.,;:!?]+$/) || [''])[0].slice((z.sai.match(/[.,;:!?]+$/) || [''])[0].length); return j === z.a ? `<span class="so-khac"><del>${z.sai}</del> <ins>${suaMau(z)}</ins></span>${duoi}` : ''; }).filter(Boolean).join(' '); $('#goi-san').remove();
        const TT = { dung: ['✓', 'Sửa đúng'], cham: ['~', 'Tìm ra, sửa chưa đúng'], sot: ['✕', 'Bỏ sót'] };
        $('.kq-tap').innerHTML = `<div class="phan-hoi ${n === x.loi.length && !kq.nham.length ? 'tot' : ''}"><p><b>${!x.loi.length ? (kq.nham.length ? 'Đoạn này không có lỗi nào.' : 'Đúng rồi, đoạn này không có lỗi nào.') : `Bạn sửa đúng ${n}/${x.loi.length} lỗi.`}</b>${kq.nham.length ? ` Chỗ gạch chân là chữ vốn đúng: ${kq.nham.map(j => `<span lang="en">${x.chu[j].replace(/[.,;:!?]+$/, '')}</span>`).join(', ')}.` : ''}</p>${x.loi.length ? `<ul class="tt-loi">${x.loi.map((l, j) => `<li class="${kq.tt[j]}"><i aria-hidden="true">${TT[kq.tt[j]][0]}</i><span><b lang="en">${suaMau(l)}</b> <small>${TT[kq.tt[j]][1]} · ${LOAI_SAN[l.k][0]}</small>${kq.tt[j] === 'dung' ? '' : `<br>${LOAI_SAN[l.k][1]}${l.k === 'ph' ? ` Ở đây cũng dùng được: ${l.dung.join(', ')}.` : ''}`}</span></li>`).join('')}</ul>` : ''}</div>`;
        const b = $('#xong'); b.textContent = i + 1 < ds.length ? 'Đoạn tiếp' : 'Xem kết quả'; b.onclick = () => { doan(i + 1); scrollTo(0, 0); }; $('.kq-tap').scrollIntoView({ block: 'nearest' });
      };
    }; doan(0);
  };
}
