/* Bài luyện Speaking. noi: { cb: giây chuẩn bị, giay: giây nói, cau: [{ q, de?, mau, vi }] } */
LUYEN.push(
{
  id: 'noi-p1-que', bai: 'speaking-part-1', kieu: 'noi', phut: 4, t: 'Part 1: quê hương',
  de: '<p>4 câu hỏi, mỗi câu tối đa 30 giây. Máy đọc câu hỏi, bạn trả lời luôn. Nhắm <b>2–3 câu</b>, xong thì bấm “Câu tiếp”.</p>',
  noi: { giay: 30, cau: [
    { q: "Where do you come from?", mau: `${B(1, "I'm from Nam Dinh, a small city in the north of Vietnam.")} ${B(2, "It's about ninety kilometres from Hanoi, so it's quite easy to get to.")}`, vi: 'Câu hỏi dễ thì trả lời gọn. Hai câu là đủ, không cần kể lịch sử thành phố.' },
    { q: "What do you like most about your hometown?", mau: `${B(1, "Definitely the food.")} ${B(2, "Everything's cheap and really fresh, because most of it comes from farms nearby.")} ${B(3, "Whenever I go home, the first thing I do is have a bowl of beef pho at a little place near the station.")}`, vi: 'Chỉ chọn một điều. Kể ba điều mỗi thứ một chữ thì không khoe được gì.' },
    { q: "Has your hometown changed much since you were a child?", mau: `${B(1, "Yes, quite a lot, actually.")} ${B(2, "The streets have got much busier, and a big shopping centre has opened.")} ${B(3, "There used to be a pond where I went fishing with my brother, but it's a car park now.")}`, vi: 'Hỏi “Has … changed” thì đáp bằng present perfect. “used to” là cấu trúc rất hợp để so xưa và nay.' },
    { q: "Would you like to live there in the future?", mau: `${B(1, "Maybe one day, but not right now.")} ${B(2, "There aren't many jobs in my field there.")} ${B(3, "I might go back when I have children, because it's a much calmer place to grow up than Hanoi.")}`, vi: 'Không cần trả lời Yes hoặc No tuyệt đối. “Maybe, but not right now” vẫn là trả lời thẳng.' },
  ] },
  ap: [
    'Nghe lại: chữ đầu tiên của bạn đã trả lời câu hỏi chưa? “Definitely the food” trả lời ngay trong 3 từ.',
    'Mỗi câu mẫu có đúng một lý do hoặc chi tiết: khoảng cách, giá rẻ, trung tâm thương mại, thiếu việc.',
    'Ba câu sau có thêm một ví dụ riêng: tô phở, cái ao, chuyện nuôi con. Đây là chỗ nghe thật nhất và không thể học thuộc.',
    'Không câu nào quá 4 câu. Nếu bạn dùng hết 30 giây cho “Where do you come from?”, bạn đang nói dư.',
  ],
  tick: ['Tôi trả lời thẳng trong câu đầu tiên.', 'Tôi dùng đúng thì của câu hỏi.', 'Mỗi câu có ít nhất một lý do hoặc chi tiết.', 'Tôi không nói một mạch tới hết giờ.'],
  rut: 'ghi 3 chi tiết thật về quê bạn. Ba chi tiết đó dùng được cho gần như mọi câu hỏi về quê.',
},
{
  id: 'noi-p1-hang-ngay', bai: 'speaking-part-1', kieu: 'noi', phut: 4, t: 'Part 1: công việc và thói quen',
  de: '<p>4 câu, có câu hỏi về <b>quá khứ</b> và câu buộc bạn <b>chọn một bên</b>. Nghe kỹ thì của câu hỏi.</p>',
  noi: { giay: 30, cau: [
    { q: "Do you work, or are you a student?", mau: `${B(1, "I work. I'm an accountant at a small furniture company.")} ${B(2, "I've been there for about two years, and I got the job straight after university.")}`, vi: 'Câu này gần như luôn có. Chuẩn bị ý trước là hợp lý, nhưng đừng đọc như một đoạn thuộc lòng.' },
    { q: "What do you usually do in the evening?", mau: `${B(1, "Not much, to be honest!")} ${B(2, "I usually get home at about seven, so I cook something simple and watch a series.")} ${B(3, "Every now and then I meet friends for iced tea, especially on Fridays.")}`, vi: '“usually” và “every now and then” cho thấy bạn dùng được nhiều cách nói tần suất.' },
    { q: "Do you prefer mornings or evenings?", mau: `${B(1, "Evenings, without a doubt.")} ${B(2, "I'm terrible at getting up, and I can't think clearly until I've had a coffee.")} ${B(3, "I actually did most of my university work after ten at night.")}`, vi: 'Câu hỏi chọn bên thì chọn hẳn một bên. Nói “cả hai” cũng được, nhưng phải nói khi nào thích cái nào.' },
    { q: "Did you play any sport when you were a child?", mau: `${B(1, "Yes, I played a lot of badminton.")} ${B(2, "There was a court right behind our house, so my sister and I were out there every afternoon.")} ${B(3, "I hardly ever play now, which is a shame.")}`, vi: 'Hỏi “Did you” thì đáp “I played”, không phải “I play”. Câu cuối quay về hiện tại, khoe được hai thì.' },
  ] },
  ap: [
    'Kiểm thì: câu 1–3 hiện tại, câu 4 quá khứ. Nghe lại bản ghi xem động từ đầu tiên của bạn có đúng thì không.',
    'Mỗi câu thêm một “vì sao” hoặc “khi nào”: về nhà lúc 7 giờ, dậy sớm rất tệ, sân ngay sau nhà.',
    'So sánh xưa và nay (câu 4) hoặc ngoại lệ (câu 2, thứ Sáu) là cách thêm ý rẻ nhất.',
    'Dừng khi đủ ý. Im lặng một nhịp để giám khảo hỏi tiếp là bình thường.',
  ],
  tick: ['Câu 4 tôi dùng thì quá khứ.', 'Câu 3 tôi chọn rõ một bên.', 'Tôi không trả lời câu nào chỉ bằng Yes hoặc No.', 'Giọng tôi nghe như đang nói chuyện, không phải đọc bài.'],
  rut: 'bốn cách thêm ý dùng được cho mọi câu: vì sao, khi nào, với ai, trước đây thì sao.',
},
{
  id: 'noi-p2-ky-nang', bai: 'speaking-part-2', kieu: 'noi', phut: 5, t: 'Part 2: một kỹ năng khó học',
  de: '<p>Chuẩn bị giấy bút. Bạn có <b>1 phút ghi từ khóa</b>, rồi nói tối đa <b>2 phút</b>. Nói tới khi đồng hồ hết, đừng dừng sớm.</p>',
  noi: { cb: 60, giay: 120, cau: [
    { q: "Describe a skill that you found difficult to learn", de: "<b>Describe a skill that you found difficult to learn.</b> You should say:<ul><li>what the skill is</li><li>when you learned it</li><li>how you learned it</li></ul>and explain why it was difficult for you.",
      mau: `${B(1, "I'd like to talk about learning to swim, which most people do as children, but I only managed at the age of twenty-two.")} ${B(2, "This was about three years ago, when I'd just started my first job. My colleagues were planning a trip to the beach, and I was too embarrassed to tell them that I couldn't swim. So I secretly signed up for lessons at a pool near my office, twice a week, at six in the morning.")} ${B(3, "At first, it was a disaster. I was the only adult in the group, and the children next to me were jumping in without any fear, while I was holding on to the side. For two weeks, all I did was practise breathing. Then one morning my teacher asked me to stop trying so hard and just lie on the water. I did, and it turned out that I could float. After that, everything got easier, and by the end of the second month I could swim a whole length.")} ${B(4, "The reason it was so difficult wasn't really physical. I'd had a bad experience in a river when I was seven, so my body was fighting the water the whole time. What I remember most is how proud I felt on that beach trip, even though nobody knew why.")} ${B(5, "Looking back, I think it taught me that being a beginner isn't something to be ashamed of. If I have the chance, I'd like to learn to dive next.")}`,
      vi: 'Ghi chú 1 phút cho bài này chỉ cần: swim, 22 tuổi, beach trip, 6 a.m., kids, float, river age 7, proud. Tám từ khóa đủ cho gần 2 phút.' },
  ] },
  ap: [
    'Câu mở nói luôn kỹ năng gì, kèm một chi tiết gây tò mò (22 tuổi mới biết bơi).',
    'Bối cảnh trả lời gạch “when”: khi nào, vì sao, ở đâu, bao lâu một lần.',
    'Diễn biến trả lời gạch “how”: At first → For two weeks → Then one morning → After that → by the end. Kể theo thời gian nên không bao giờ bí câu tiếp theo.',
    'Gạch cuối “why it was difficult” được cho hẳn một đoạn, có nguyên nhân (chuyện ở sông) và cảm xúc.',
    'Còn giờ thì nhìn lại và nói tới tương lai: “Looking back”, “If I have the chance”.',
  ],
  tick: ['Tôi nói được ít nhất 1 phút 30.', 'Tôi trả lời đủ các gợi ý trên thẻ.', 'Phần “vì sao” dài hơn một câu.', 'Tôi dùng thì quá khứ đều tay.', 'Khi quên từ, tôi nói vòng thay vì dừng hẳn.'],
  rut: 'chưa đủ 2 phút thì phần mỏng nhất thường là diễn biến. Thêm một khoảnh khắc cụ thể: ai nói gì, bạn làm gì.',
},
{
  id: 'noi-p2-noi-chon', bai: 'speaking-part-2', kieu: 'noi', phut: 5, t: 'Part 2: một nơi bạn hay đến để thư giãn',
  de: '<p>Đề về <b>nơi chốn</b> khó kể hơn đề về sự kiện, vì không có cốt truyện sẵn. Mẹo: chọn <b>một lần cụ thể</b> bạn tới đó để kể.</p>',
  noi: { cb: 60, giay: 120, cau: [
    { q: "Describe a place where you like to relax", de: "<b>Describe a place where you like to relax.</b> You should say:<ul><li>where it is</li><li>how often you go there</li><li>what you do there</li></ul>and explain why you find it relaxing.",
      mau: `${B(1, "The place I've chosen is a tiny café on the fourth floor of an old apartment building, about ten minutes from where I live.")} ${B(2, "I found it by accident last year, when I was trying to get out of the rain. You have to walk up a dark staircase, so most people have no idea it's there. Inside there are only six tables, a lot of plants and an old cat that sleeps on the bookshelf. I go there most Sunday mornings, usually on my own.")} ${B(3, "I normally order an egg coffee and sit by the window. Sometimes I read, but to be honest, I often just watch the street. I remember one Sunday in particular. I'd had an awful week at work, and I'd planned to answer emails there. But the internet wasn't working, so I ended up playing chess with the owner, who's in his seventies. He beat me three times, and I completely forgot about work.")} ${B(4, "I think what makes it so relaxing is that nothing is expected of me there. Nobody's in a hurry, the music is quiet, and the owner never asks you to order more. The rest of my week is full of screens and deadlines, so two hours without either feels like a short holiday.")} ${B(5, "I do worry that it'll become popular one day, and I'll have to queue for a table. For now, though, I'm happy to keep it a secret.")}`,
      vi: 'Gạch “what you do” được cứu bằng một lần cụ thể: Chủ nhật đó, mạng hỏng, chơi cờ. Từ tả cảnh thành kể chuyện là hết bí.' },
  ] },
  ap: [
    'Nói luôn nơi đó là gì và ở đâu. Một câu trả lời xong gạch đầu tiên.',
    'Bối cảnh của một nơi chốn: tìm ra nó thế nào, trông ra sao, bao lâu tới một lần.',
    '“I remember one Sunday in particular” là câu chuyển thần kỳ. Từ đây bạn kể quá khứ theo trình tự như mọi bài khác.',
    'Phần vì sao so nơi này với phần còn lại của cuộc sống (screens and deadlines). So sánh giúp ý sâu hơn chữ “quiet”.',
    'Nối thêm bằng một nỗi lo nhỏ về tương lai. Vẫn đúng chủ đề trên thẻ.',
  ],
  tick: ['Tôi có kể một lần cụ thể, không chỉ tả chung chung.', 'Tôi nói vì sao nó thư giãn bằng ít nhất 2 lý do.', 'Tôi trộn hiện tại đơn (thói quen) và quá khứ (câu chuyện).', 'Tôi không đọc nguyên câu từ giấy nháp.'],
  rut: 'câu chuyện quán café này còn dùng được cho đề “một nơi yên tĩnh”, “một người lớn tuổi thú vị”, “một lần mất mạng”.',
},
{
  id: 'noi-p3-hoc-hanh', bai: 'speaking-part-3', kieu: 'noi', phut: 5, t: 'Part 3: học kỹ năng mới',
  de: '<p>Nối tiếp đề Part 2 về kỹ năng khó học. Mỗi câu tối đa 50 giây. Nhớ <b>zoom từ “tôi” ra “mọi người”</b>.</p>',
  noi: { giay: 50, cau: [
    { q: "Why do some people give up when they learn something new?", mau: `${B(1, "I'd say it's mainly because they expect results too quickly.")} ${B(2, "At the beginning you make a lot of mistakes and hardly any progress, and that can be really discouraging.")} ${B(3, "Take language learning, for instance. Thousands of people download an app in January, and most of them have stopped by March.")} ${B(4, "That said, giving up isn't always a bad thing. Sometimes people just realise that it isn't for them.")}`, vi: 'Câu hỏi nguyên nhân. Chọn một nguyên nhân chính rồi giải thích, tốt hơn là kể bốn cái.' },
    { q: "Do you think children learn faster than adults?", mau: `${B(1, "It depends on what they're learning.")} ${B(2, "Children are less afraid of looking silly, so they pick up things like pronunciation or skating very naturally.")} ${B(4, "Adults, on the other hand, are better at planning and at understanding rules.")} ${B(3, "In Vietnam, for example, plenty of people start learning English seriously in their twenties, and some of them overtake those who began at primary school.")}`, vi: '“It depends” hợp lệ vì ngay sau đó nói rõ tùy vào đâu. Thứ tự các bước có thể đổi, miễn là đủ mảnh.' },
    { q: "How has technology changed the way people learn?", mau: `${B(1, "The biggest change, I think, is that people don't have to wait for a teacher any more.")} ${B(2, "If you want to repair a bike, you can watch someone do it, pause and try it yourself.")} ${B(3, "In rural areas this has made a real difference, because students can follow classes that simply didn't exist there before.")} ${B(4, "The downside is that there's so much material that people tend to jump from one video to the next without practising.")}`, vi: 'Câu hỏi thay đổi. Dùng “don’t have to … any more” để so trước và nay trong một câu.' },
    { q: "Will people still need teachers in the future?", mau: `${B(1, "I believe so, yes, although their role is likely to change.")} ${B(2, "Software can explain things and mark exercises, but it doesn't notice when a student is losing confidence.")} ${B(3, "Think of teenagers preparing for a big exam. What many of them need isn't more information but someone who keeps them going.")} ${B(4, "So I suspect teachers will become more like coaches, even if machines do part of the teaching.")}`, vi: 'Câu hỏi dự đoán. “is likely to”, “I suspect” thay cho “will” tuyệt đối.' },
  ] },
  ap: [
    'Nghe lại câu đầu của mỗi câu trả lời. Nếu nó chỉ lặp lại câu hỏi, thử bắt đầu bằng ý kiến luôn: “I’d say it’s mainly because…”.',
    'Sau mỗi ý, hỏi “vì sao?” thêm một lần. Bỏ cuộc vì kỳ vọng nhanh → vì sao nản? → vì đầu tiên sai nhiều mà tiến ít.',
    'Ví dụ ở đây là về nhóm người: người tải app, sinh viên ở nông thôn, học sinh ôn thi. Không câu nào bắt đầu bằng “My friend…”.',
    'Mặt kia có trong cả bốn câu: That said, on the other hand, The downside is, even if. Chỉ một câu là đủ.',
  ],
  tick: ['Tôi nói ít nhất 4 câu cho mỗi câu hỏi.', 'Tôi nói về mọi người hoặc xã hội, không chỉ về mình.', 'Mỗi ý kiến có một lý do.', 'Tôi dùng tend to, likely to, might thay vì always, everyone.'],
  rut: 'chọn câu trả lời ngắn nhất của bạn và nói lại, thêm đúng bước còn thiếu.',
},
{
  id: 'noi-p3-thanh-pho', bai: 'speaking-part-3', kieu: 'noi', phut: 5, t: 'Part 3: thư giãn và đời sống đô thị',
  de: '<p>Nối tiếp đề Part 2 về nơi thư giãn. Bốn câu thuộc bốn loại: <b>so sánh, nguyên nhân, giải pháp, giả định</b>. Nhận ra loại câu hỏi là biết dùng mẫu nào.</p>',
  noi: { giay: 50, cau: [
    { q: "Do people today relax differently from their parents' generation?", mau: `${B(1, "Yes, very differently, I think.")} ${B(2, "Our parents mostly relaxed with other people, whereas we tend to do it alone with a screen, mainly because it's easier after a long day.")} ${B(3, "In Hanoi, neighbours used to sit outside and chat in the evening, but in modern apartment blocks you rarely see that.")} ${B(4, "While that sounds a bit sad, younger people do keep in touch online, so it isn't as lonely as it looks.")}`, vi: 'So sánh: whereas, used to, rarely now. Chủ ngữ là “our parents” và “we”, không phải “my dad” và “I”.' },
    { q: "Why do many people find it hard to relax?", mau: `${B(1, "I'd put it down to work following us home.")} ${B(2, "Once your boss can message you at nine in the evening, you never completely switch off, and that leads to stress even on days when nothing happens.")} ${B(3, "Office workers in big cities are probably the worst affected.")} ${B(4, "That said, some of it is our own fault. Nobody forces us to check our phones in bed.")}`, vi: 'Nguyên nhân: put it down to, leads to. Có cơ chế ở giữa: tin nhắn → không tắt được → căng thẳng.' },
    { q: "What could cities do to help people relax?", mau: `${B(1, "The most useful thing would be to create small parks close to where people live.")} ${B(2, "A huge park on the edge of the city is lovely, but nobody goes there on a Tuesday evening.")} ${B(3, "Some cities close certain streets to traffic at weekends, like the area around Hoan Kiem Lake in Hanoi, and they fill up with families straight away.")} ${B(4, "It isn't free, of course, and drivers complain, but I think it's worth it.")}`, vi: 'Giải pháp: nói rõ ai làm (cities), làm gì, và vì sao cách này hơn cách khác.' },
    { q: "If people worked only four days a week, would they be happier?", mau: `${B(1, "I think most people would, at least at first.")} ${B(2, "They'd have a whole day for things that usually get pushed aside, such as seeing a doctor or simply sleeping.")} ${B(4, "It would depend on their pay, though. If salaries fell as well, the extra day might just bring extra worry.")} ${B(3, "For people in restaurants or factories, who are often paid by the hour, that would be a real problem.")}`, vi: 'Giả định: If + quá khứ, would. Giữ “would” trong suốt câu trả lời.' },
  ] },
  ap: [
    'Mỗi loại câu hỏi có câu mở riêng: Yes, very differently (so sánh), I’d put it down to (nguyên nhân), The most useful thing would be (giải pháp), I think most people would (giả định).',
    'Câu 2 là ví dụ rõ nhất về hai lần “vì sao”: khó thư giãn → vì công việc theo về nhà → vì tin nhắn lúc 9 giờ tối.',
    'Ví dụ dùng Hà Nội, dân văn phòng, người làm ở nhà hàng. Cụ thể mà vẫn ở tầm xã hội.',
    'Câu 3 và 4 thừa nhận cái khó (tốn tiền, giảm lương) rồi vẫn giữ ý. Đó là “nhìn mặt kia” đúng nghĩa.',
  ],
  tick: ['Câu 1 tôi có dùng từ so sánh (whereas, more than, used to).', 'Câu 4 tôi giữ được would / might.', 'Tôi đưa ví dụ ở tầm nhóm người hoặc thành phố.', 'Tôi thừa nhận ít nhất một ý ngược.'],
  rut: 'trước khi trả lời, gọi thầm tên loại câu hỏi. Mẫu câu sẽ tự tới.',
},
{
  id: 'noi-tc-giam-khao', bai: 'speaking-tieu-chi', kieu: 'noi', phut: 8, t: 'Bạn là giám khảo Speaking',
  de: '<p>Đọc vài câu trả lời được chép lại từ băng (soạn để luyện tập), rồi xét theo từng tiêu chí. Riêng phát âm thì phải nghe, nên câu hỏi về phát âm là về cách luyện.</p>',
  cau: [
    { k: 'chon', q: "Question: “Do you like reading?” Which answer shows the best fluency and coherence?", o: ["“Yes. I like. Um… book. Because… because it is… good.”", "“Yeah, I do, mostly crime novels. I tend to read on the train, so I get through about one a month.”", "“Reading is an essential activity which broadens our horizons and enriches our souls in modern society.”"], a: 1, b: 1, g: 'B nối ý tự nhiên và đi tiếp được. A đứt mạch khi tìm từ đơn giản. C trôi chảy nhưng nghe như học thuộc, và không trả lời về chính người nói.' },
    { k: 'chon', vi: 1, oVi: 1, q: '“I like it so I go there so my friend go too so we are happy.” Vấn đề chính về mạch lạc là gì?', o: ['Dùng một từ nối duy nhất, lặp đi lặp lại.', 'Nói quá nhanh.', 'Không có từ nối.'], a: 0, b: 1, g: 'Bảng mô tả nhắc tới việc lạm dụng vài từ nối quen thuộc ở mức thấp. Đổi bằng because, which means, that’s why.' },
    { k: 'chon', q: "You forget the word “corkscrew”. What is the best thing to say?", o: ["“I need… I need… sorry, I don't know.”", "“I need the thing you use to open a bottle of wine.”", "Say the word in Vietnamese and continue."], a: 1, b: 2, g: 'Diễn đạt vòng (paraphrase) hiệu quả là một dấu hiệu của band 7 về từ vựng. Quên từ mà nói vòng được thì lại là cơ hội.' },
    { k: 'chon', q: "Which answer uses vocabulary most naturally?", o: ["“The food was good and the place was good and the people were good.”", "“The cuisine was exceedingly delectable and the populace was benevolent.”", "“The food was incredible, and everyone went out of their way to help us.”"], a: 2, b: 2, g: '“went out of their way” là thành ngữ dùng đúng chỗ. A lặp good, B dùng từ nặng không ai nói như vậy.' },
    { k: 'chon', q: "“Last year I go to Da Nang and I stay there three day.” What should this speaker practise first?", o: ["past tenses and plural endings", "the passive voice", "longer and more complex sentences"], a: 0, b: 3, g: 'Ba lỗi cơ bản trong một câu: go, stay, day. Band 7 cần câu không lỗi xuất hiện thường xuyên. Sửa lỗi lặp trước, câu dài tính sau.' },
    { k: 'chon', vi: 1, oVi: 1, q: 'Về phát âm, việc nào đáng luyện nhất?', o: ['Bắt chước giọng Anh hoặc giọng Mỹ cho giống.', 'Nói thật nhanh cho có vẻ trôi chảy.', 'Đọc rõ âm cuối và nhấn đúng từ quan trọng.'], a: 2, b: 4, g: 'Giọng địa phương không bị trừ điểm. Thứ được chấm là người nghe có hiểu dễ dàng không, và âm cuối với trọng âm quyết định điều đó.' },
  ],
  ap: [
    'Câu 1 và 2: trôi chảy nghĩa là ý đi tiếp, không phải nói nhanh hay nói bóng bẩy. Đếm xem bạn dùng “so” mấy lần trong một phút.',
    'Câu 3 và 4: nói vòng khi quên từ, và dùng cụm tự nhiên. Không cần từ hiếm.',
    'Câu 5: tìm lỗi lặp lại của mình (thường là thì quá khứ và -s) và chỉ săn một loại mỗi lần nghe.',
    'Câu 6: ghi âm, nghe xem mình có nuốt âm cuối không. “three days” khác “three day” chỉ ở một âm, nhưng tính cả vào ngữ pháp.',
  ],
  rut: 'bài sau, bạn sẽ làm giám khảo cho chính mình.',
},
{
  id: 'noi-tc-noi-lai', bai: 'speaking-tieu-chi', kieu: 'noi', phut: 6, t: 'Nói một câu, hai lần',
  de: '<p>Cùng một câu hỏi, nói <b>hai lần</b>, mỗi lần 60 giây. Lần 1 nói thoải mái. Trước lần 2, nghĩ xem lần 1 mình vướng gì. Cuối bài nghe lại cả hai và so.</p>',
  noi: { giay: 60, cau: [
    { q: "What is the best way to spend a free day?", mau: `I think best way is go out with friend. Because we can talk, we can eat, and… um… we can relax. If I stay at home I feel boring. Last week I go to the park with my friend and it was very good. So I think go out is very good.`, vi: 'Đây là ví dụ một lần nói đầu tiên, <b>cố ý để nguyên lỗi</b>: the best way is <b>to</b> go, <b>friends</b>, I feel <b>bored</b>, I <b>went</b>, <b>going</b> out. Từ “good” lặp lại hai lần.' },
    { q: "What is the best way to spend a free day? Try again, and improve one thing.", mau: `${B(1, "For me, it's getting out of the house with a couple of close friends.")} ${B(2, "When I stay in, I end up scrolling on my phone, and by the evening I feel worse than before.")} ${B(3, "Last Saturday, for example, we took a picnic to the park, and we were having such a good time that we didn't notice it had started to rain.")} ${B(1, "It didn't cost much, which is another reason why I'd recommend it.")}`, vi: 'Ý giữ nguyên: đi chơi với bạn, ở nhà thì chán, một lần đi công viên. Chỉ có cách nói thay đổi. Bạn cũng nên giữ ý của lần 1 và sửa cách nói.' },
  ] },
  ap: [
    'So hai bản ghi: lần 2 có ít “um” hơn không, có bớt lặp because / so không? Nói lại cùng một nội dung là cách nhanh nhất để thấy mình trôi hơn.',
    'Chọn 2 từ bạn lặp nhiều nhất ở lần 1 (thường là good, very) và thay bằng cụm cụ thể hơn.',
    'Nghe lần 1 chỉ để tìm lỗi thì quá khứ và -s. Ghi lại 3 lỗi, xem lần 2 còn mấy.',
    'Nghe âm cuối: friends, went, bored. Rồi nghe xem bạn có nhấn từ quan trọng hay mọi từ đều đều.',
  ],
  tick: ['Lần 2 tôi ngập ngừng ít hơn.', 'Lần 2 tôi sửa được ít nhất một lỗi ngữ pháp.', 'Tôi thay được ít nhất một từ bị lặp.', 'Âm cuối của tôi nghe rõ.', 'Tôi biết tiêu chí nào mình yếu nhất.'],
  rut: 'làm bài này mỗi ngày với một câu hỏi khác. Tiến bộ nằm ở khoảng cách giữa lần 1 và lần 2.',
},
);
/* Xếp bài theo thứ tự các note */
LUYEN.sort((a, b) => XEP.indexOf(a.bai) - XEP.indexOf(b.bai));
