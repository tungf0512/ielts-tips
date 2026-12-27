/* Kho chuyện Speaking Part 2: soạn vài chuyện thật bằng từ khóa, rồi tập bẻ mỗi chuyện sang nhiều đề.
   Chuyện của người dùng nằm trong NK (localStorage), không gửi đi đâu. */
NK = { chuyen: [], de: [], noi: {}, ...NK };

/* Loại chuyện: tên, màu, nên chọn chuyện nào, gợi ý cho từng ô (mở, bối cảnh, diễn biến, cảm xúc, bây giờ, từ vựng) */
const LOAI_CHUYEN = {
  nguoi: ['Một người', 'hong', 'Chọn người bạn kể được ít nhất một việc họ đã làm, không chỉ tính cách. Người từng dạy hoặc giúp bạn là linh hoạt nhất.', ['my aunt Lan, tailor', 'since childhood, her tiny shop, every summer', 'I ruined a customer’s shirt\nshe didn’t shout\nshowed me how to fix it\ncustomer never noticed', 'calm, felt trusted; people learn more when not afraid', 'still call her every Sunday; she’s teaching my cousin', 'keep calm, a second chance, look up to, be good with her hands']],
  di: ['Một chuyến đi', 'xanh', 'Chọn chuyến có trục trặc: lỡ xe, trời mưa, lạc đường. Chuyến đi trơn tru rất khó kể đủ 2 phút.', ['trip to Ha Giang, motorbike, 3 days', 'two years ago, October, with two friends', 'left late\nengine died in the rain\na farmer let us stay\nsaw the valley next morning', 'scared, then grateful; best part wasn’t planned', 'still message the farmer; want to go back', 'break down, soaked to the skin, in the middle of nowhere, take us in']],
  vat: ['Một món đồ', 'vang', 'Chọn món có lai lịch: ai tặng, để dành bao lâu, từng suýt mất. Điện thoại thường khó kể, trừ khi có chuyện riêng.', ['old film camera, black, heavy', 'from my grandfather, when I turned 16', 'didn’t know how to use it\nfirst roll came out black\nlearned from videos\ntook his portrait', 'feels like borrowing his eyes; makes me slow down', 'use it once a month; photo hangs in his living room', 'pass down, a roll of film, worth a lot to me, take my time']],
  kho: ['Một lần khó khăn', 'tim', 'Chọn lần có ba đoạn rõ: vấn đề, bạn đã làm gì, kết quả. Kết quả không cần tốt đẹp, chỉ cần bạn rút ra được điều gì.', ['failed my first driving test / group project went wrong', 'second year at university, one week before deadline', 'a teammate quit\nI tried to do everything\nasked for help at last\nfinished at 2 a.m.', 'stressed, then relieved; asking early is not weakness', 'now I split work on day one', 'fall behind, under pressure, pull together, in the end']],
  noi: ['Một nơi', 'la', 'Chọn nơi bạn đã tới nhiều lần và có một kỷ niệm ở đó. Nơi chỉ tới một lần thì để vào loại chuyến đi.', ['small lake behind my old school', 'went there after class, age 12–15, with my best friend', 'learned to fish there\nfell in once\nit was nearly filled in\nneighbours cleaned it up', 'peaceful, nobody could find us; reminds me of being free', 'there’s a path and lights now; I jog there', 'tucked away, clear my head, lose track of time, bring back memories']],
  hoc: ['Một thứ bạn đã học', 'hong', 'Chọn kỹ năng hoặc sở thích có lúc bạn suýt bỏ cuộc. Kể được ngày đầu tệ thế nào và bây giờ ra sao.', ['swimming, started at 20', 'local pool, 6 a.m., taught by a retired coach', 'couldn’t float\nswallowed water\nalmost quit in week two\none day it just clicked', 'proud; it was fear, not lack of talent', 'swim twice a week; taught my sister', 'get the hang of, give up, bit by bit, it clicked']],
};
const O_CHUYEN = [['ten', 'Tên gọi ngắn', 'Để bạn nhận ra trong danh sách'], ['mo', 'Mở: ai hoặc cái gì', ''], ['bc', 'Bối cảnh: khi nào, ở đâu, với ai', ''], ['db', 'Diễn biến: 3–5 mốc, mỗi mốc một dòng', ''], ['cx', 'Cảm xúc và ý nghĩa', ''], ['nay', 'Nối thêm: bây giờ thì sao', ''], ['tu', 'Vài cụm tiếng Anh muốn dùng', '']];

/* Đề: [mã, nhóm, describe…, [gợi ý], explain…, {loại chuyện: [câu mở, nhấn vào đâu]}] */
const DE_P2 = [
  ['giup', 'Người', 'a person who helped you when you needed it', ['who this person is', 'what problem you had', 'how they helped you'], 'how you felt about their help', {
    nguoi: ['The person who came to my mind straight away is …', 'Chỉ lấy đúng một lần người đó giúp bạn. Bỏ phần kể về tính cách chung chung.'],
    kho: ['I’d like to talk about …, who stepped in when things were going badly for me.', 'Chuyện giữ nguyên, nhưng nhân vật chính là người giúp. Dành nửa thời gian cho việc họ đã làm.'],
    di: ['I don’t even know this person’s full name, but I’ll never forget what they did for me on a trip to …', 'Bỏ phần cảnh đẹp. Vào thẳng lúc trục trặc và người đã giúp.'] }],
  ['lon-tuoi', 'Người', 'an older person you enjoy talking to', ['who this person is', 'how often you see each other', 'what you usually talk about'], 'why you enjoy talking to this person', {
    nguoi: ['The older person I love talking to most is …', 'Nhấn vào các cuộc trò chuyện: họ hay kể gì, câu nào bạn còn nhớ.'],
    vat: ['I’m going to tell you about …, the person who gave me my favourite …', 'Món đồ là cớ để hai người nói chuyện. Kể họ đã nói gì khi đưa nó cho bạn.'],
    hoc: ['I’d like to talk about …, who taught me how to …', 'Đổi trọng tâm từ kỹ năng sang người dạy: những lúc nghỉ hai người nói chuyện gì.'] }],
  ['gioi', 'Người', 'someone who is very good at their job', ['who this person is', 'what job they do', 'how you know they are good at it'], 'what you admire about the way they work', {
    nguoi: ['If you want to see somebody who’s brilliant at their job, you should meet …', 'Chứng minh bằng một ca khó họ xử lý trước mắt bạn. Đừng chỉ nói hard-working.'],
    hoc: ['The person I’ve chosen is my teacher, …, who taught me …', 'Kể cách họ dạy lúc bạn làm sai. Đó là bằng chứng họ giỏi nghề.'],
    di: ['On my trip to …, I met a … who was amazing at what they did.', 'Chỉ dùng được nếu chuyến đi có tài xế, hướng dẫn viên hoặc đầu bếp đáng nhớ.'] }],
  ['vui', 'Người', 'a friend you always have a good time with', ['who this friend is', 'how you became friends', 'what you usually do together'], 'why you enjoy spending time with this friend', {
    nguoi: ['I’ve got a friend called … and I honestly can’t remember a boring day with them.', 'Chỉ hợp nếu người đó là bạn bè. Lấy một lần hai người cười nhiều nhất.'],
    di: ['The friend I’d like to talk about is …, and the best way to describe them is to tell you about a trip we took.', 'Chuyến đi là ví dụ. Khoe cách bạn mình phản ứng khi mọi thứ hỏng.'],
    noi: ['My closest friend is …, and most of our friendship happened in one place.', 'Tả nơi đó một câu thôi, phần còn lại là hai người làm gì ở đấy.'] }],
  ['kien-tri', 'Người', 'a person who did not give up in a difficult situation', ['who this person is', 'what the difficulty was', 'what they did about it'], 'what you learned from this person', {
    nguoi: ['The most determined person I know is …', 'Cần một khó khăn của chính họ. Kết bằng điều bạn làm khác đi nhờ họ.'],
    kho: ['I’d like to talk about …, who was in the same difficult situation as me.', 'Đề hỏi về người khác, nên chọn đồng đội trong chuyện đó. Đừng kể về chính bạn.'] }],
  ['moi-gap', 'Người', 'someone you met for a short time but would like to meet again', ['who this person was', 'where you met them', 'what you did or talked about'], 'why you would like to meet this person again', {
    di: ['I met this person for less than a day, on a trip to …', 'Chuyến đi thu lại còn một câu bối cảnh. Kể kỹ cuộc gặp.'],
    hoc: ['When I first started learning …, I met somebody I’d love to see again.', 'Người học cùng buổi đầu, hoặc người chỉ bạn đúng một mẹo rồi không gặp lại.'] }],

  ['thu-gian', 'Nơi chốn', 'a place where you go to relax', ['where it is', 'how often you go there', 'what you do there'], 'why it helps you relax', {
    noi: ['When my head is full, there’s one place I go to, and that’s …', 'Dùng hiện tại đơn cho thói quen, rồi chèn một kỷ niệm ở quá khứ.'],
    hoc: ['The place where I relax isn’t a café. It’s the … where I learned to …', 'Lấy nơi bạn tập (hồ bơi, bếp, sân bóng). Kỹ năng chỉ là lý do bạn tới đó.'] }],
  ['dong-nguoi', 'Nơi chốn', 'a crowded place you have been to', ['where it was', 'when you went there', 'what people were doing there'], 'how you felt about being there', {
    di: ['The most crowded place I’ve ever been to was …, on my trip to …', 'Phóng to đúng một cảnh: bến xe, chợ, lễ hội. Tả bằng âm thanh và mùi.'],
    noi: ['… is usually peaceful, but I once went there on a day when it was packed.', 'Hợp nếu nơi của bạn có một ngày đông bất thường. Dùng tương phản hai ngày.'],
    kho: ['I still remember how crowded the … was on the day that …', 'Dùng nếu chuyện khó xảy ra ở phòng thi, bến xe, bệnh viện.'] }],
  ['quay-lai', 'Nơi chốn', 'a place you would like to visit again', ['where it is', 'when you first went there', 'what you did there'], 'why you would like to go back', {
    di: ['I’ve only been to … once, and I left feeling I hadn’t finished with it.', 'Nói rõ chuyện gì còn dang dở. Phần cuối dùng would và next time.'],
    noi: ['I grew up going to …, but I haven’t been back for years.', 'Hợp nếu giờ bạn ít tới. So ngày đó với điều bạn muốn làm khi quay lại.'],
    nguoi: ['I’d love to go back to …, mainly because of the person who lives there.', 'Nơi ở của người đó là chủ đề. Người chỉ là lý do ở gạch cuối.'] }],
  ['tuoi-tho', 'Nơi chốn', 'a place you remember well from your childhood', ['where it was', 'who you went there with', 'what you used to do there'], 'why you remember it so well', {
    noi: ['If I close my eyes, I can still see …', 'Khoe used to và would. Chọn một kỷ niệm, không kể hết mọi thứ.'],
    nguoi: ['The place I remember best is …, where … used to live.', 'Đổi người thành nơi: nhà, tiệm, khu vườn của họ. Tả đồ vật trong đó.'],
    vat: ['I remember my grandparents’ house best, because that’s where I first saw …', 'Tả góc nhà nơi món đồ từng nằm, rồi mới nhắc tới món đồ. Đổi nơi cho đúng chuyện của bạn.'] }],
  ['thay-doi', 'Nơi chốn', 'a place that has changed a lot since you first knew it', ['where it is', 'what it was like before', 'how it has changed'], 'whether you think the changes are good or bad', {
    noi: ['The place I’m going to describe hardly looks the same as it did when I was a child.', 'Trộn used to be với has been + V3. Nêu một điều được và một điều mất.'],
    nguoi: ['I’d like to talk about the street where … works, because it’s changed so much.', 'Người đó là nhân chứng: họ kể ngày xưa ra sao, họ nghĩ gì về thay đổi.'] }],
  ['noi-hoc', 'Nơi chốn', 'a place where you learned something important', ['where it was', 'what you learned there', 'who you were with'], 'why it was important to you', {
    hoc: ['Most people would say a classroom, but for me it was …', 'Tả nơi học một câu, rồi kể khoảnh khắc bạn bắt đầu làm được.'],
    kho: ['I learned something important in a place where I was having a terrible time: …', 'Bài học là đích đến. Tua nhanh phần vấn đề.'],
    noi: ['I learned how to … in a place that isn’t a school at all.', 'Gắn nơi quen của bạn với một điều học được ở đó, dù rất nhỏ.'] }],

  ['qua', 'Đồ vật', 'a gift that meant a lot to you', ['what the gift was', 'who gave it to you', 'when you received it'], 'why it meant so much to you', {
    vat: ['The gift I’m going to talk about isn’t expensive at all. It’s …', 'Hợp nếu món đồ được tặng. Kể lúc mở quà và phản ứng của bạn.'],
    nguoi: ['A few years ago, … gave me something I still have today.', 'Chọn một món người đó từng tặng. Tính cách của họ giải thích vì sao họ chọn nó.'] }],
  ['mat', 'Đồ vật', 'something important that you lost or almost lost', ['what it was', 'how you lost it', 'what you did to find it'], 'how you felt when you realised it was missing', {
    vat: ['I nearly lost … last year, and I’ve never searched for anything so hard.', 'Đảo thứ tự: vào thẳng lúc phát hiện mất, rồi mới nói vì sao nó quý.'],
    di: ['In the middle of a trip to …, I put my hand in my pocket and it was empty.', 'Dùng nếu chuyến đi có mất đồ. Khoe quá khứ hoàn thành: I had left it …'],
    kho: ['The worst moment of that week was when I realised that my … had gone.', 'Hợp nếu trục trặc của bạn là mất file, mất giấy tờ.'] }],
  ['hang-ngay', 'Đồ vật', 'a useful object that you own', ['what it is', 'how you got it', 'what you use it for'], 'why it is so useful to you', {
    vat: ['It doesn’t look like much, but … is one of the most useful things I own.', 'Lai lịch còn một câu. Nhấn vào một lần nó cứu bạn.'],
    hoc: ['When I started learning …, the first thing I bought was …', 'Lấy dụng cụ của kỹ năng đó: kính bơi, con dao, cây đàn. Kể dùng nó thế nào.'],
    di: ['There’s one thing I’d never travel without, and that’s …', 'Chọn một món đã dùng trong chuyến đi, và tình huống nó phát huy tác dụng.'] }],
  ['do-cu', 'Đồ vật', 'something old that your family has kept', ['what it is', 'who it belonged to first', 'where it is kept now'], 'why your family has kept it', {
    vat: ['There’s a … in my house that’s older than I am.', 'Hợp nếu món đồ được truyền lại. Đổi I thành we ở phần ý nghĩa.'],
    nguoi: ['My family still keeps a … that belongs to …', 'Chọn món đồ gắn với nghề hoặc thói quen của người đó. Nó kể thay cho họ.'] }],
  ['anh', 'Đồ vật', 'a photograph that you like', ['what is in the photograph', 'when and where it was taken', 'who took it'], 'why you like this photograph', {
    di: ['It’s a photo from my trip to …, and technically it’s a terrible photo.', 'Tả trong ảnh có gì bằng hiện tại, rồi kể chuyện ngay trước khi bấm máy.'],
    nguoi: ['The photo is of …, and they had no idea I was taking it.', 'Dáng, tay, đồ vật quanh người đó nói lên tính cách.'],
    noi: ['I’ve got a photo of … on my phone that I look at more than any other.', 'Bức ảnh là khung hình, còn chuyện là những gì nằm ngoài khung.'],
    hoc: ['Somebody took a photo of me on the day I finally managed to …', 'Khoảnh khắc làm được chính là bức ảnh. Tả mặt mình lúc đó.'] }],
  ['de-danh', 'Đồ vật', 'something you had to save money to buy', ['what it was', 'how long it took you to save', 'how you saved the money'], 'how you felt when you finally bought it', {
    vat: ['It took me … months to be able to afford …', 'Chỉ hợp nếu bạn tự mua. Kể một lần suýt tiêu mất tiền.'],
    hoc: ['I wanted to get serious about …, so I decided to save up for a proper …', 'Món đồ của kỹ năng. Ngày mua được là cao trào.'] }],

  ['doi-ke-hoach', 'Trải nghiệm', 'a time when your plans changed at the last minute', ['what you had planned to do', 'why the plan changed', 'what you did instead'], 'how you felt about the change', {
    di: ['We’d planned everything for our trip to …, and then it all fell apart in one morning.', 'Khoe We were going to … but. So cái đã định với cái đã xảy ra.'],
    kho: ['With only a few days to go, I had to throw away my whole plan.', 'Nhấn vào quyết định đổi hướng, không phải nỗi lo.'] }],
  ['cho-doi', 'Trải nghiệm', 'a time when you had to wait a long time for something', ['what you were waiting for', 'where you were', 'what you did while you waited'], 'how you felt while you were waiting', {
    di: ['The longest wait I can remember was on the way to …', 'Phóng to lúc chờ xe, chờ mưa tạnh. Quá khứ tiếp diễn là chỗ ăn điểm.'],
    kho: ['The hardest part wasn’t the problem itself. It was waiting to find out …', 'Chờ kết quả, chờ trả lời. Kể từng việc nhỏ bạn làm để bớt lo.'],
    vat: ['I once waited … weeks for a … to arrive.', 'Hợp nếu bạn từng chờ giao, chờ sửa hoặc chờ để dành đủ tiền.'] }],
  ['sai-lam', 'Trải nghiệm', 'a mistake that taught you something', ['what the mistake was', 'when it happened', 'what happened as a result'], 'what you learned from it', {
    kho: ['Looking back, it was completely my fault, but I’m almost glad it happened.', 'Gọi tên lỗi của bạn trong 15 giây đầu. Bài học phải cụ thể: now I always …'],
    hoc: ['When I was learning …, I made one mistake again and again.', 'Lỗi kỹ thuật cũng là lỗi. Ai chỉ ra và bạn sửa thế nào.'],
    di: ['On a trip to …, I made a mistake that nobody in my group has let me forget.', 'Không xem dự báo, đặt sai ngày. Kể nhẹ nhàng, hơi buồn cười là được.'] }],
  ['tu-hao', 'Trải nghiệm', 'something you did that made you feel proud', ['what you did', 'when you did it', 'how difficult it was'], 'why it made you feel proud', {
    hoc: ['It may sound small, but I’m really proud that I learned to … at the age of …', 'So ngày đầu với hôm nay bằng con số: hai mét, rồi một cây số.'],
    kho: ['I’m proud of something that nearly went completely wrong.', 'Chuyện giữ nguyên, nhưng dành đoạn cuối cho việc bạn đã tự làm được.'],
    nguoi: ['I felt proud when … told me I’d done a good job, because they don’t say that often.', 'Việc bạn làm vẫn phải là chính. Lời khen của người đó là cái kết.'] }],
  ['loi-khuyen', 'Trải nghiệm', 'a time when someone gave you good advice', ['who gave you the advice', 'what the advice was', 'what you did after hearing it'], 'why the advice was good', {
    nguoi: ['The best advice I’ve ever had came from …, and it was only one sentence.', 'Trích đúng câu đó bằng lời kể: They told me to … Rồi kể bạn làm theo ra sao.'],
    kho: ['I was about to give up when somebody told me to …', 'Lời khuyên nằm giữa chuyện, chia trước và sau.'],
    hoc: ['My teacher gave me one piece of advice about … that I now use for everything.', 'Mẹo kỹ thuật nhưng dùng được trong đời. Cho một ví dụ ngoài kỹ năng đó.'] }],
  ['lan-dau', 'Trải nghiệm', 'the first time you tried something new', ['what it was', 'where and when you tried it', 'how you prepared for it'], 'how you felt about it afterwards', {
    hoc: ['The first time I tried …, I lasted about ten minutes.', 'Chỉ kể buổi đầu tiên. Bây giờ giỏi ra sao để dành cho câu cuối.'],
    di: ['My trip to … was the first time I’d ever …', 'Chọn đúng một cái đầu tiên: đi xe đêm, ngủ lều, đi một mình.'] }],
  ['ban-giup', 'Trải nghiệm', 'a time when you helped someone', ['who you helped', 'why they needed help', 'how you helped them'], 'how you felt after helping them', {
    nguoi: ['For once, it was my turn to help …', 'Đảo vai: người hay giúp bạn, lần này được bạn giúp.'],
    di: ['On the way to …, we met somebody who was in more trouble than we were.', 'Dùng nếu trong chuyến đi bạn có giúp ai, dù chỉ là chỉ đường.'],
    hoc: ['After I’d learned to …, my … asked me for help.', 'Bạn dạy lại hoặc làm giúp. Kể lúc người đó làm được.'] }],

  ['ranh', 'Hoạt động', 'an activity you do in your free time that is good for you', ['what the activity is', 'how often you do it', 'who you do it with'], 'why you think it is good for you', {
    hoc: ['In my free time, I …, although a few years ago I couldn’t do it at all.', 'Hiện tại đơn là chính. Quá khứ chỉ một đoạn ngắn để có chuyện.'],
    noi: ['Nearly every …, I go for a walk around …', 'Nơi quen thành hoạt động: đi bộ, câu cá, chạy ở đó.'],
    vat: ['I spend a lot of my free time with an old …', 'Hoạt động là dùng món đồ: chụp ảnh, sửa xe, chơi đàn.'] }],
  ['ky-nang', 'Hoạt động', 'a skill that took you a long time to learn', ['what the skill is', 'how you learned it', 'what was difficult about it'], 'how useful this skill is to you now', {
    hoc: ['It took me almost … to learn how to …, and I nearly gave up twice.', 'Đây là đề trúng tủ. Chia ba mốc: tệ, suýt bỏ, làm được.'],
    kho: ['The skill I’m still learning is asking for help, and I learned it the hard way.', 'Kỹ năng mềm cũng là skill. Rút từ bài học trong chuyện khó khăn của bạn.'] }],
  ['day-lai', 'Hoạt động', 'a time when you taught something to someone', ['who you taught', 'what you taught them', 'how you taught them'], 'how you felt about teaching', {
    hoc: ['Last year, I tried to teach my … how to …', 'Kể cái khó khi giải thích điều mình đã làm thành quen.'],
    nguoi: ['… has taught me so much, so I was nervous when I had to teach them something.', 'Đảo vai. Hay gặp nhất: dạy người lớn trong nhà dùng điện thoại.'] }],
  ['ngoai-troi', 'Hoạt động', 'an outdoor activity you enjoyed', ['what the activity was', 'where you did it', 'who you were with'], 'why you enjoyed it', {
    di: ['The best outdoor activity I’ve done was …, during a trip to …', 'Rút chuyến đi còn một buổi, một hoạt động: leo núi, chèo thuyền.'],
    noi: ['When I was younger, we used to … at …, and I’ve never enjoyed anything as much.', 'Nơi thành chỗ chơi. Tả động tác, đừng tả cảnh.'],
    hoc: ['I love …, and the day I enjoyed it most was when I first did it outdoors.', 'Hợp nếu kỹ năng làm ngoài trời được: bơi, chạy, đạp xe, chụp ảnh.'] }],
  ['tuong-lai', 'Hoạt động', 'something you would like to do in the future', ['what it is', 'when you would like to do it', 'what you need to do first'], 'why you would like to do it', {
    hoc: ['I can already …, but what I’d really like to do one day is …', 'Bậc tiếp theo của kỹ năng. Nửa bài dùng would like, I’m planning to.'],
    di: ['One day, I want to go back to … and do the trip properly.', 'Chuyến cũ là lý do, chuyến mới là chủ đề. Đừng kể lại toàn bộ chuyến cũ.'],
    nguoi: ['Because of …, I’d love to … one day.', 'Người đó là nguồn cảm hứng, tối đa 30 giây. Còn lại là kế hoạch của bạn.'] }],
  ['thoi-quen', 'Hoạt động', 'a change you made to your daily life', ['what the change was', 'when you made it', 'how easy or difficult it was'], 'how the change has affected you', {
    kho: ['After what happened in …, I changed one thing about the way I work.', 'Sự cố là nguyên nhân, 20 giây thôi. Kể một ngày trước và một ngày sau.'],
    hoc: ['Two years ago, I started getting up at … to …', 'Kỹ năng thành lịch sinh hoạt: dậy sớm, bớt điện thoại.'],
    vat: ['Buying … changed my mornings completely.', 'Món đồ kéo theo thói quen. Nhấn thói quen, không quảng cáo món đồ.'] }],
];
const deCua = l => DE_P2.filter(d => d[5][l]);

const chuyenCua = l => NK.chuyen.filter(c => c.loai === l);
const hopDe = d => NK.chuyen.filter(c => d[5][c.loai]);
const deRieng = () => NK.de.map(x => [x.i, 'Đề của bạn', x.t, null, '', {}]);
const timDe = m => DE_P2.find(d => d[0] === m) || deRieng().find(d => d[0] === m);
const theDe = d => d[3] ? `<b>Describe ${d[2]}.</b> You should say:<ul>${d[3].map(g => `<li>${g}</li>`).join('')}</ul>and explain ${d[4]}.` : `<b>${sach(d[2]).replace(/\n/g, '<br>')}</b>`;
const nhanChuyen = c => `<span class="chip ${LOAI_CHUYEN[c.loai][1]}">${sach(c.ten)}</span>`;
/* Đề nên tập kế: chưa nói lần nào, rồi tới đề còn vấp, cuối cùng là đề nói lâu nhất rồi */
function bocDe(tru) {
  const ds = [...DE_P2.filter(d => hopDe(d).length), ...deRieng()].filter(d => d[0] !== tru), bac = d => { const n = NK.noi[d[0]]; return !n ? 0 : n.ok ? 2 : 1; };
  if (!ds.length) return null;
  const thap = Math.min(...ds.map(bac)); let nhom = ds.filter(d => bac(d) === thap);
  if (thap) { const cu = nhom.map(d => NK.noi[d[0]].d).sort()[0]; nhom = nhom.filter(d => NK.noi[d[0]].d === cu); }
  return nhom[Math.floor(Math.random() * nhom.length)][0];
}

function nkChuyen(id) {
  if (id.startsWith('soan-') && LOAI_CHUYEN[id.slice(5)]) return soanChuyen({ loai: id.slice(5) });
  if (id.startsWith('sua-')) { const c = NK.chuyen.find(x => 'sua-' + x.i === id); if (c) return soanChuyen(c); }
  if (id.startsWith('de-')) { const d = timDe(id.slice(3)); if (d) return tapDe(d); }
  const co = DE_P2.filter(d => hopDe(d).length), noi = Object.values(NK.noi).filter(n => n.ok).length, them = Object.keys(LOAI_CHUYEN).filter(l => !chuyenCua(l).length).map(l => [l, deCua(l).filter(d => !hopDe(d).length).length]).sort((a, b) => b[1] - a[1] || deCua(b[0]).length - deCua(a[0]).length)[0];
  khungNK('chuyen', 'Kho chuyện Part 2', 'Soạn 3–6 chuyện thật bằng từ khóa, rồi tập kể mỗi chuyện cho nhiều đề khác nhau.', `
  <p class="rut">${NK.chuyen.length ? `Bạn có ${NK.chuyen.length} chuyện, có thể dùng cho <b>${co.length}/${DE_P2.length} đề</b> bên dưới. ${noi ? `Đã nói trôi ${noi} đề. ` : ''}${them ? (them[1] ? `Soạn thêm “${LOAI_CHUYEN[them[0]][0]}” là có chuyện cho ${them[1]} đề nữa.` : `Có thêm “${LOAI_CHUYEN[them[0]][0]}” thì bạn được chọn chuyện dễ kể hơn cho từng đề.`) : 'Đủ cả 6 loại rồi, giờ chỉ cần tập nói.'}` : `Bắt đầu với “${LOAI_CHUYEN.hoc[0]}”, loại này dùng được cho nhiều đề nhất (${deCua('hoc').length}/${DE_P2.length}). Mỗi chuyện soạn khoảng 5 phút.`}</p>
  ${NK.chuyen.length || NK.de.length ? `<p class="nut-nhom"><button class="nut" id="boc">Bốc một đề để nói</button></p>` : ''}
  <h2><span class="son hong">Chuyện của bạn</span></h2>
  <ul class="loai">${Object.entries(LOAI_CHUYEN).map(([l, [t, m, goi]]) => `<li><h3><span class="chip ${m}">${t}</span></h3><p>${goi}</p>${chuyenCua(l).map(c => `<p class="mot-chuyen"><b>${sach(c.ten)}</b> <a href="#/nhat-ky/chuyen/sua-${c.i}" aria-label="Sửa chuyện ${sach(c.ten)}">Sửa</a></p>`).join('')}<p><a class="nut trang nut-lien-ket" href="#/nhat-ky/chuyen/soan-${l}" aria-label="Soạn chuyện: ${t}">${chuyenCua(l).length ? 'Thêm chuyện' : 'Soạn'}</a><span class="ghi-chu"> ${deCua(l).length} đề</span></p></li>`).join('')}</ul>
  <details class="the kem vi-du"><summary>Ví dụ: một chuyện, ba đề</summary>
  <p>Chuyện gốc (người làm trang soạn để minh họa), ghi bằng từ khóa: <span lang="en">grandmother, learn to cook phở, age 19, before leaving home; first pot too salty; she never measured anything; wrote the recipe on a calendar page; now cook it for flatmates.</span></p>
  ${[['an older person you enjoy talking to', '“The older person I love talking to most is my grandmother. We usually talk in the kitchen, because that’s where she’s happiest. When she was teaching me to make phở, she told me stories about running a food stall in the seventies, and I’d forget to watch the pot.”', 'Nhấn vào những gì bà kể. Nồi phở chỉ là bối cảnh.'], ['a skill that took you a long time to learn', '“It took me almost a year to learn how to make a decent bowl of phở. My first pot was so salty that nobody could finish it. The hard part was that my grandmother never measured anything. She just said, ‘Add enough,’ and I had no idea what ‘enough’ meant.”', 'Nhấn vào cái khó và tiến bộ. Bà lùi lại, chỉ còn vai người dạy.'], ['something old that your family has kept', '“My family still keeps a page from an old calendar with a phở recipe on the back. My grandmother wrote it for me the week before I left home. The paper’s yellow now and there’s a big soup stain in one corner, but nobody would dream of throwing it away.”', 'Phóng to một chi tiết nhỏ của chuyện gốc thành chủ đề chính.']].map(([d, m, v]) => `<div class="mau-noi"><b lang="en">Describe ${d}</b><p lang="en">${m}</p></div><p>${v}</p>`).join('')}
  </details>
  <h2><span class="son xanh">Các đề</span></h2><p>Đề tự soạn theo các chủ đề quen thuộc. Bấm vào đề để xem cách bẻ chuyện của bạn sang và tập nói.</p>
  ${[...new Set(DE_P2.map(d => d[1]))].map(g => [g, DE_P2.filter(d => d[1] === g)]).concat(NK.de.length ? [['Đề của bạn', deRieng()]] : []).map(([g, ds]) => `<h3 class="nhom-de">${g}</h3><ul class="cac-de">${ds.map(d => { const n = NK.noi[d[0]], h = hopDe(d); return `<li><a href="#/nhat-ky/chuyen/de-${d[0]}" lang="en">${sach(d[2]).slice(0, 110)}</a><span>${h.slice(0, 3).map(nhanChuyen).join('')}${n ? `<b class="${n.ok ? 'troi' : 'vap'}">${n.ok ? '✓ Đã trôi' : 'Còn vấp'}</b>` : ''}</span>${d[3] ? '' : `<button type="button" class="bo" data-de="${d[0]}" aria-label="Xóa đề này">✕</button>`}</li>`; }).join('')}</ul>`).join('')}
  <form id="them-de"><label>Gặp đề lạ khi luyện ở ielmate? Dán vào đây để tập bẻ chuyện<textarea name="t" rows="3" maxlength="500" lang="en" placeholder="Describe …"></textarea></label><p class="nut-nhom"><button class="nut trang">Thêm đề</button></p></form>
  <p class="ghi-chu">Chuyện của bạn chỉ lưu trên trình duyệt này, nên nhớ <a href="#/nhat-ky/so-lieu">tải bản sao</a>. Chỉ soạn từ khóa, đừng viết rồi học thuộc: giám khảo nhận ra bài học thuộc, và bài đó khó khớp với đề.</p>`);
  if ($('#boc')) $('#boc').onclick = () => { location.hash = '#/nhat-ky/chuyen/de-' + bocDe(); };
  document.querySelectorAll('[data-de]').forEach(b => b.onclick = () => { if (!b.dataset.chac) { b.dataset.chac = 1; b.textContent = 'Xóa?'; return; } NK.de = NK.de.filter(x => x.i !== b.dataset.de); delete NK.noi[b.dataset.de]; NK.xoa.push(b.dataset.de); luuNK(); nkChuyen(''); });
  $('#them-de').onsubmit = e => { e.preventDefault(); const t = e.target.elements.t.value.trim(); if (!t) return e.target.elements.t.focus(); const i = 'r' + Date.now(); NK.de.push({ i, t }); luuNK(); location.hash = '#/nhat-ky/chuyen/de-' + i; };
}

function soanChuyen(c) {
  const [t, m, goi, ph] = LOAI_CHUYEN[c.loai], khoa = 'ielts-nhap-chuyen-' + (c.i || c.loai);
  let nhap = {}; try { nhap = JSON.parse(localStorage.getItem(khoa)) || {}; } catch {}
  khungNK('chuyen', c.i ? 'Sửa chuyện' : `Soạn: ${t.toLowerCase()}`, goi, `<form id="soan" autocomplete="off">
  <p class="rut">Ghi <b>từ khóa</b> như trên giấy nháp, tiếng Anh hay tiếng Việt đều được. Chữ mờ là ví dụ của một người khác, hãy thay bằng chuyện thật của bạn.</p>
  ${O_CHUYEN.map(([k, l, g], i) => { const v = sach(nhap[k] ?? c[k] ?? ''); return `<label class="o-chuyen">${i && i < 6 ? `<span class="stt ${MAU[i - 1]}">${i}</span>` : ''}<span>${l}</span>${k === 'ten' ? `<input name="ten" maxlength="40" value="${v}" placeholder="${g}">` : `<textarea name="${k}" rows="${k === 'db' ? 5 : 2}" maxlength="600" placeholder="${ph[i - 1]}">${v}</textarea>`}<small role="status"></small></label>`; }).join('')}
  <p class="bao" role="status"></p><p class="nut-nhom"><button class="nut">Lưu chuyện</button><a class="nut trang nut-lien-ket" href="#/nhat-ky/chuyen">Quay lại</a>${c.i ? '<button type="button" class="nut trang" id="xoa-chuyen">Xóa chuyện này</button>' : ''}</p></form>`);
  const f = $('#soan'), doc = () => Object.fromEntries(O_CHUYEN.map(([k]) => [k, f.elements[k].value.trim()]));
  const nhac = () => f.querySelectorAll('textarea').forEach(a => { const n = Math.max(0, ...a.value.split('\n').map(d => d.trim().split(/\s+/).filter(Boolean).length)); a.parentNode.querySelector('small').textContent = n > 18 && a.name !== 'tu' ? 'Dòng này dài rồi. Rút còn vài từ khóa để lúc nói bạn không đọc theo chữ.' : ''; });
  nhac(); f.oninput = () => { nhac(); try { localStorage.setItem(khoa, JSON.stringify(doc())); } catch {} };
  f.onsubmit = e => {
    e.preventDefault(); const v = doc();
    if (!v.ten || !v.db) { $('.bao', f).textContent = !v.ten ? 'Đặt cho chuyện một tên ngắn đã nhé.' : 'Phần diễn biến đang trống. Ghi ít nhất 3 mốc, đây là phần giúp bạn nói đủ giờ.'; return f.elements[v.ten ? 'db' : 'ten'].focus(); }
    const moi = { i: c.i || Date.now(), loai: c.loai, ...v, luc: Date.now() };
    NK.chuyen = c.i ? NK.chuyen.map(x => x.i === c.i ? moi : x) : [...NK.chuyen, moi];
    if (!luuNK()) return $('.bao', f).textContent = 'Trình duyệt không cho lưu (có thể bạn đang ở chế độ ẩn danh).';
    localStorage.removeItem(khoa); xongChuyen(moi);
  };
  if (c.i) $('#xoa-chuyen').onclick = e => { const b = e.target; if (!b.dataset.chac) { b.dataset.chac = 1; b.textContent = 'Bấm lần nữa để xóa hẳn'; return; } NK.chuyen = NK.chuyen.filter(x => x.i !== c.i); NK.xoa.push(String(c.i)); luuNK(); localStorage.removeItem(khoa); location.hash = '#/nhat-ky/chuyen'; };
}

function xongChuyen(c) {
  const ds = deCua(c.loai);
  khungNK('chuyen', 'Đã lưu chuyện!', `“${sach(c.ten)}” có thể dùng cho ${ds.length} đề. Đề nào không khớp với chi tiết thật của bạn thì bỏ qua.`, `<ul class="cac-de">${ds.map(d => `<li><a href="#/nhat-ky/chuyen/de-${d[0]}" lang="en">${d[2]}</a><span>${d[5][c.loai][1]}</span></li>`).join('')}</ul><p class="nut-nhom"><a class="nut nut-lien-ket" href="#/nhat-ky/chuyen">Về kho chuyện</a></p>`);
  scrollTo(0, 0); main.focus({ preventScroll: true });
}

function tapDe(d) {
  const hop = hopDe(d), khac = NK.chuyen.filter(c => !hop.includes(c)), goiY = Object.keys(d[5]).filter(l => !chuyenCua(l).length), cu = NK.noi[d[0]];
  khungNK('chuyen', 'Bẻ chuyện sang đề này', 'Tự nghĩ câu mở trước, rồi mới mở gợi ý.', `
  <blockquote class="de-p2" lang="en">${theDe(d)}</blockquote>
  ${NK.chuyen.length ? `<h2><span class="son vang">1. Chọn chuyện</span></h2><div class="lua" role="radiogroup" aria-label="Chọn chuyện">${[...hop, ...khac].map(c => `<label><input type="radio" name="ch" value="${c.i}"><span><b>${sach(c.ten)}</b> · ${LOAI_CHUYEN[c.loai][0].toLowerCase()}${hop.includes(c) || !d[3] ? '' : ' · khó khớp với đề này'}</span></label>`).join('')}</div>` : `<p class="rut">Bạn chưa có chuyện nào. Đề này hợp với: ${(goiY.length ? goiY : Object.keys(LOAI_CHUYEN)).map(l => `<a href="#/nhat-ky/chuyen/soan-${l}">${LOAI_CHUYEN[l][0].toLowerCase()}</a>`).join(', ')}.</p>`}
  <div id="be"></div>`);
  document.querySelectorAll('[name=ch]').forEach(r => r.onchange = () => { clearInterval(dongHo); mic.dong(); veBe(NK.chuyen.find(c => String(c.i) === r.value)); });
  const chon = cu && NK.chuyen.find(c => c.i === cu.s) || (hop.length === 1 && hop[0]);
  if (chon) { $(`[name=ch][value="${chon.i}"]`).checked = true; veBe(chon); }

  function veBe(c) {
    const g = d[5][c.loai];
    $('#be').innerHTML = `<h2><span class="son hong">2. Bẻ lái</span></h2><p>Câu mở phải gọi đúng tên thứ đề hỏi. Chi tiết nào không trả lời thẻ đề thì bỏ.</p>
    <details class="the xem-be"><summary>Xem gợi ý bẻ lái</summary>${g ? `<div class="mau-noi" lang="en"><b>Câu mở</b><p>${g[0]}</p></div><p>${g[1]}</p>` : `<ol class="ba-buoc"><li><b>Đề hỏi thứ gì?</b> Người, nơi, món đồ, một lần hay một hoạt động. Tìm đúng thứ đó trong chuyện của bạn, dù chỉ là chi tiết nhỏ, và mở bài bằng nó.</li><li><b>Gạch cuối hỏi gì?</b> Thường là why hoặc how you felt. Chừa cho nó ít nhất 25 giây.</li><li><b>Có gạch nào chuyện không trả lời được?</b> Có hai gạch trở lên thì đổi chuyện khác, đừng ép.</li></ol>`}</details>
    <details class="the giay-nhap" open><summary>Từ khóa của chuyện “${sach(c.ten)}”</summary><dl>${O_CHUYEN.slice(1).filter(([k]) => c[k]).map(([k, l]) => `<div><dt>${l.split(':')[0]}</dt><dd>${sach(c[k]).replace(/\n/g, '<br>')}</dd></div>`).join('')}</dl><p><a href="#/nhat-ky/chuyen/sua-${c.i}">Sửa từ khóa</a></p></details>
    <h2><span class="son la">3. Nói thử</span></h2><div class="dong-ho"><p class="pha" role="status">1 phút chuẩn bị, rồi tối đa 2 phút nói. Lúc nói, từ khóa sẽ được cất đi.</p><p class="gio" role="timer">1:00</p><p class="nut-nhom"><button class="nut" id="nc">Bắt đầu</button></p><p class="ghi-chu">Trình duyệt sẽ xin dùng micro. Bản ghi được giữ trong máy này để sau nghe lại. Không có micro vẫn luyện được.</p></div><div id="sau-noi" tabindex="-1"></div>`;
    const o = $('#be .dong-ho'), pha = $('.pha', o), gio = $('.gio', o), nut = $('#nc'), nhap = [$('.xem-be'), $('.giay-nhap')];
    let bd = 0, url = '', am = null;
    const dem = (s, xong) => { const het = Date.now() + s * 1000; clearInterval(dongHo); gio.textContent = phutGiay(s); dongHo = setInterval(() => { const con = Math.max(0, Math.ceil((het - Date.now()) / 1000)); gio.textContent = phutGiay(con); if (!con) { clearInterval(dongHo); xong(); } }, 250); };
    const ket = () => {
      clearInterval(dongHo); const giay = Math.min(120, Math.round((Date.now() - bd) / 1000)); mic.dung(); nhanChu.thoi(); setTimeout(() => mic.dong(), 300); nhap.forEach(x => x.hidden = false); nhap[0].open = true;
      setTimeout(() => {
        if (!o.isConnected) return;
        o.hidden = true;
        $('#sau-noi').innerHTML = `<section class="the tu-cham"><h3><span class="icon" aria-hidden="true">✅</span><span class="son la">Bạn nói được ${phutGiay(giay)}</span></h3>${url ? `<audio controls src="${url}"></audio>` : '<p class="ghi-chu">Không có bản ghi cho lần này.</p>'}<p class="ghi-chu" id="da-giu" role="status"></p><p>${giay < 60 ? 'Dưới 1 phút là quá ngắn. Thêm chi tiết cho phần diễn biến: ai nói gì, bạn làm gì tiếp.' : giay < 90 ? 'Gần đủ rồi. Kéo dài phần cảm xúc và ý nghĩa thêm 20–30 giây.' : 'Độ dài tốt. Giờ nghe lại xem có bám đúng đề không.'}</p>${['Câu mở gọi đúng tên thứ đề hỏi.', 'Mỗi gợi ý trên thẻ đều được trả lời.', 'Gạch cuối (why / how) có ít nhất 2–3 câu.', 'Tôi bỏ được chi tiết không liên quan tới đề.'].map(x => `<label><input type="checkbox"><span>${x}</span></label>`).join('')}<p><b>Kể chuyện này cho đề này có trôi không?</b></p><p class="nut-nhom"><button class="nut" data-ok="1">Trôi</button><button class="nut trang" data-ok="">Còn vấp</button></p></section>`;
        if (am) luuGhi({ k: 'p2', de: d[0], q: d[3] ? `Describe ${d[2]}` : d[2].slice(0, 160), giay, chu: nhanChu.chu.trim() }, am).then(x => { const o = $('#da-giu'); if (o) o.innerHTML = x ? `${x.lang === undefined ? '' : `${chuDo(x)} `}Đã giữ trong <a href="#/tap/ban-ghi">Nghe lại chính mình</a>${x.nhai ? ', có bản cũ để so' : ''}.` : 'Máy không cho lưu bản ghi này, nghe ngay ở trên nhé.'; });
        $('#sau-noi').querySelectorAll('[data-ok]').forEach(b => b.onclick = () => {
          NK.noi[d[0]] = { d: ngay(), s: c.i, ok: !!b.dataset.ok }; luuNK(); const ke = bocDe(d[0]);
          $('#sau-noi').querySelector('.nut-nhom').outerHTML = `<p class="rut">${b.dataset.ok ? 'Đã ghi là trôi. Thử kể chính chuyện này cho một đề khác xem.' : 'Đã ghi. Đề này sẽ được bốc lại sau khi bạn thử hết các đề mới.'}</p><p class="nut-nhom">${ke ? `<a class="nut nut-lien-ket" href="#/nhat-ky/chuyen/de-${ke}">Đề khác</a>` : ''}<button class="nut trang" id="noi-lai">Nói lại đề này</button>${PV_NOI[d[0]] ? `<a class="nut trang nut-lien-ket" href="#/tap/phong-van/p3-${d[0]}">Hỏi luôn Part 3 cùng chủ đề</a>` : ''}<a class="nut trang nut-lien-ket" href="${linkIm('speaking-part-2')}" target="_blank" rel="noopener">Nói ở ielmate để AI chấm ↗</a></p>`;
          $('#noi-lai').onclick = () => { veBe(c); $('#be').scrollIntoView(); };
        });
        $('#sau-noi').focus({ preventScroll: true }); $('#sau-noi').scrollIntoView({ block: 'center' });
      }, 400);
    };
    const noi = () => { bd = Date.now(); nhap.forEach(x => x.hidden = true); pha.textContent = 'Nói đi nào!'; nut.textContent = 'Xong'; nut.onclick = ket; nhanChu.mo(); mic.ghi((u, b) => { url = u; am = b; }); dem(120, ket); };
    nut.onclick = async () => { nut.disabled = true; const co = await mic.mo(); if (!o.isConnected) return mic.dong(); nut.disabled = false; if (!co) $('.ghi-chu', o).textContent = 'Không dùng được micro, bạn vẫn luyện nói theo đồng hồ bình thường.'; pha.textContent = 'Chuẩn bị: ghi 4–5 từ khóa ra giấy'; nut.textContent = 'Nói luôn'; nut.onclick = noi; dem(60, noi); };
  }
}
/* Dùng khi nhập bản sao: chỉ giữ các trường mình biết */
function kiemChuyen(nk) {
  const cat = (s, n) => String(s == null ? '' : s).slice(0, n), ma = s => /^[a-z0-9-]{1,30}$/.test(s);
  const chuyen = (Array.isArray(nk.chuyen) ? nk.chuyen : []).filter(c => c && LOAI_CHUYEN[c.loai] && Number.isFinite(c.i)).map(c => ({ i: c.i, loai: c.loai, ...Object.fromEntries(O_CHUYEN.map(([k]) => [k, cat(c[k], k === 'ten' ? 40 : 600)])), ...(Number.isFinite(c.luc) ? { luc: c.luc } : {}) }));
  const de = (Array.isArray(nk.de) ? nk.de : []).filter(x => x && ma(x.i) && x.t).map(x => ({ i: x.i, t: cat(x.t, 500) })), noi = {};
  Object.entries(nk.noi || {}).forEach(([k, n]) => { if (ma(k) && n && /^\d{4}-\d\d-\d\d$/.test(n.d)) noi[k] = { d: n.d, s: Number(n.s) || 0, ok: !!n.ok }; });
  return { chuyen, de, noi };
}
