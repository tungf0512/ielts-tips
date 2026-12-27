/* Toàn bộ nội dung các tờ note nằm ở đây. Muốn sửa chữ hay thêm bài thì sửa file này.
   Màu dùng được: tim, hong, vang, xanh, la */
const ul = (...a) => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const ok = (...a) => `<ul class="tick">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const khong = (...a) => ok(...a).replace('tick', 'tick x');
const so = (...a) => `<ol class="so">${a.map(x => `<li><span>${x}</span></li>`).join('')}</ol>`;
const bang = (...r) => `<dl class="bang">${r.map(([m, a, ...b]) => `<div><dt class="${m}">${a}</dt><dd>${b.map(x => `<p>${x}</p>`).join('')}</dd></div>`).join('')}</dl>`;
const chuoi = (...a) => `<ol class="chuoi">${a.map(([m, x]) => `<li class="${m}">${x}</li>`).join('')}</ol>`;
const hinh = (f, alt = '', w = '') => `<img class="hinh" src="img/ve/${f}.webp" alt="${alt}"${w ? ` style="width:${w}px"` : ''}>`;
const the = (icon, mau, t, html, nen = '') => ({ icon, mau, t, html, nen });
const en = x => `<span lang="en">${x}</span>`;

const BAI = [
{
  id: 'listening-section-2', nhom: 'listening', goc: 4, mau: 'xanh', anh: 'hdv',
  ten: 'Listening Section 2', phu: 'Kịch bản & cách nghe',
  tom: 'Khoảng 80% bài nghe đi theo cùng một kịch bản 5 phần.',
  trai: [
    the('📣', 'vang', 'Tưởng tượng thế này', `<p>Section 2 là một <b>bài giới thiệu / hướng dẫn</b> cho một nhóm người: tour, sự kiện, địa điểm, dịch vụ…</p>${hinh('baotang', 'Nhóm khách đứng trước bảo tàng')}`),
    the('🎯', 'tim', 'Đặc điểm', ul('Là bài nói của <b>1 người</b> (thường là hướng dẫn viên, nhân viên, người tổ chức sự kiện…).', 'Nội dung mang tính thông tin, hướng dẫn, giới thiệu.', 'Cấu trúc khá ổn định, giúp ta dự đoán trước nội dung.')),
    the('💡', 'tim', 'Lợi ích khi nắm kịch bản', ok('Biết trước người nói sắp nói gì.', 'Dễ nhận ra bẫy thông tin cũ – mới, đối tượng, ngoại lệ.', 'Chuẩn bị tâm thế cho các dạng câu hỏi (Map, Matching, MCQ…).')),
  ],
  giua: { t: 'Kịch bản thường gặp', phu: 'Khoảng 80% bài nghe', nhan: 'Câu hỏi thường gặp', buoc: [
    { t: 'Thiết lập bối cảnh', en: 'Background', anh: 'tour1', y: ['Đây là đâu?', 'Tại sao mọi người có mặt ở đây?', 'Hôm nay sẽ làm gì?', 'Giới thiệu chung về sự kiện / địa điểm.'], q: ['The talk is about … ?', 'The purpose is to … ?', 'Today’s activity is … ?'] },
    { t: 'Quá khứ vs hiện tại', en: 'Past vs. Present', anh: 'tour2', y: ['Lịch sử, nguồn gốc.', 'Những thay đổi, cải tiến.', 'So sánh trước đây và hiện tại.', 'Cập nhật thông tin mới (thời gian, phí, quy định…).'], q: ['It used to be … ?', 'What has changed … ?', 'When will it open … ?'] },
    { t: 'Phân chia đối tượng', en: 'Different Groups', anh: 'tour3', y: ['Giới thiệu các khu vực / hoạt động / dịch vụ.', 'Phân theo từng nhóm đối tượng (trẻ em, người lớn, thành viên, khách đặc biệt…).'], q: ['Which activity is for … ?', 'Who can take part in … ?', 'Match each group with … ?'] },
    { t: 'Hướng dẫn thực hiện', en: 'Instructions / How to do', anh: 'tour4', y: ['Chỉ đường, vị trí, cách di chuyển.', 'Trình tự tham gia.', 'Đăng ký ở đâu, như thế nào?', 'Cần chuẩn bị gì?'], q: ['Where is … ?', 'How do you get to … ?', 'What is the first step … ?'] },
    { t: 'Quy định và ngoại lệ', en: 'Rules & Exceptions', anh: 'tour5', y: ['Các quy định chung (được / nên / không được).', 'Những lưu ý quan trọng.', 'Các ngoại lệ (trường hợp đặc biệt).', 'Nhắc lại thông tin chính.'], q: ['What are visitors allowed to … ?', 'When is it not possible to … ?', 'Which of the following is true … ?'] },
  ] },
  phai: [
    the('📣', 'tim', 'Cụm từ tín hiệu (signposts)', bang(['tim', 'Chuyển ý / qua phần mới', en('Now, I’d like to …'), en('Let me move on to …')], ['hong', 'Thông tin cũ – mới', en('It used to … / In the past, …'), en('Now / Currently / These days …')], ['vang', 'Phân nhóm đối tượng', en('For children / adults / members …'), en('There are different options for …')], ['la', 'Hướng dẫn / trình tự', en('First / Next / Then / Finally …'), en('Go straight ahead / Turn left …')], ['xanh', 'Quy định / ngoại lệ', en('You can …, but …'), en('Except / However / Unless / Only …')])),
    the('🎯', 'tim', 'Dạng câu hỏi hay gặp', ok('<b>Multiple Choice:</b> chọn thông tin đúng.', '<b>Matching:</b> ghép hoạt động / khu vực với mô tả.', '<b>Map / Plan:</b> xác định vị trí, hướng đi.', '<b>Completion:</b> điền thông tin (thời gian, phí, tên…).')),
    the('⭐', 'tim', 'Tóm tắt “kịch bản chuẩn”', chuoi(['tim', 'Bối cảnh'], ['hong', 'Thay đổi'], ['vang', 'Giới thiệu'], ['xanh', 'Hướng dẫn'], ['la', 'Lưu ý']) + ok('Không phải đề nào cũng đủ 5 phần hoặc đúng thứ tự, nhưng khoảng 80% bài sẽ theo flow này.', 'Nhận diện đúng giai đoạn giúp dự đoán nội dung tiếp theo.', 'Đặc biệt tỉnh táo ở phần <b>thay đổi</b> (cũ – mới) và <b>ngoại lệ</b> (but, however, except, unless, only).')),
  ],
},
{
  id: 'listening-section-3', nhom: 'listening', goc: 3, mau: 'hong', anh: 'nghe',
  ten: 'Listening Section 3', phu: 'Format & cách nghe',
  tom: 'Theo dõi quan điểm từng người, đừng chỉ bắt keywords.',
  trai: [
    the('🎯', 'tim', 'Section 3 là gì?', ul('Cuộc thảo luận trong môi trường học thuật (thường 2–3 người).', 'Thường là một buổi họp nhóm làm bài tập / dự án.', 'Nhiệm vụ: theo dõi <mark>QUAN ĐIỂM</mark> của từng nhân vật, không chỉ bắt keywords.')),
    the('🎧', 'tim', 'Cách tiếp cận', so('Nhận diện mình đang ở phần nào của cuộc thảo luận (Background, Problems…).', 'Theo dõi ý kiến của từng người (đồng ý, phản đối, thay đổi ý…).', 'Ghi chú nhanh các quyết định cuối cùng (thường là đáp án).')),
    the('💡', 'tim', 'Tư duy cốt lõi', '<p>Hãy coi Section 3 như một câu chuyện có đầu – giữa – cuối (buổi họp nhóm), vì vậy bạn có thể:</p>' + ok('Dự đoán nội dung sắp tới.', 'Biết cần chú ý loại thông tin gì.', 'Giảm bị “lừa” bởi các phương án được nhắc thoáng qua.')),
  ],
  giua: { t: '5 phần thường gặp', phu: 'Một buổi họp nhóm điển hình', nhan: 'Câu hỏi thường gặp', buoc: [
    { t: 'Bối cảnh', en: 'Background', anh: 'hop1', y: ['Đang làm bài tập / dự án gì?', 'Tại sao chọn chủ đề này?', 'Mục đích của dự án là gì?', 'Đã hoàn thành những gì?'], q: ['What is the project about?', 'Why was this topic chosen?', 'What has been done so far?'] },
    { t: 'Vấn đề gặp phải', en: 'Problems', anh: 'hop2', y: ['Khó khăn khi tìm tài liệu.', 'Hạn chế về thời gian.', 'Vấn đề khi thu thập dữ liệu.', 'Những sai sót trong bài làm.'], q: ['What is a main difficulty?', 'What problem have they actually experienced?', 'What challenge do they expect?'] },
    { t: 'Thảo luận phương án', en: 'Discussion', anh: 'hop3', y: ['Đề xuất các phương án.', 'So sánh ưu và nhược điểm.', 'Phản đối ý kiến của nhau.', 'Thay đổi quan điểm.', 'Thống nhất lựa chọn.'], q: ['Which option do they decide on?', 'What is an advantage / disadvantage of an option?', 'What is the final agreement?'] },
    { t: 'Đánh giá', en: 'Evaluation', anh: 'hop4', y: ['Phần nào làm tốt?', 'Phần nào chưa đạt?', 'Tài liệu nào hữu ích?', 'Phương pháp nào phù hợp?', 'Nội dung nào cần sửa?'], q: ['Which aspect is considered good?', 'What does the speaker think of … ?', 'Match each item with a comment.'] },
    { t: 'Kế hoạch tiếp theo', en: 'Next steps', anh: 'hop5', y: ['Ai sẽ làm việc gì?', 'Cần bổ sung nội dung nào?', 'Khi nào hoàn thành?', 'Cần chuẩn bị gì cho buổi tiếp theo?'], q: ['What will each person do?', 'What needs to be added?', 'When will it be finished?'] },
  ] },
  phai: [
    the('📣', 'tim', 'Dấu hiệu nhận biết (key signposts)', bang(['tim', 'Bắt đầu / bối cảnh', en('“So, about the project …”'), en('“The aim of this study is …”')], ['hong', 'Vấn đề', en('“The problem is …”'), en('“We’re finding it difficult to …”')], ['vang', 'Thảo luận', en('“One option is …”'), en('“The advantage is …, but …”'), en('“What do you think about … ?”')], ['xanh', 'Đánh giá', en('“I think that part worked well …”'), en('“The main weakness is …”')], ['la', 'Kế hoạch tiếp theo', en('“So, what we need to do next is …”'), en('“I’ll take care of …”'), en('“Before our next meeting …”')])),
    the('🎯', 'tim', 'Dạng câu hỏi hay gặp', ok('<b>Multiple choice:</b> chọn ý / quan điểm đúng.', '<b>Matching:</b> ghép người / ý kiến với nhận xét.', '<b>Completion:</b> điền chi tiết (lí do, vấn đề, kế hoạch…).', '<b>Plan / Process:</b> sắp xếp bước hoặc lựa chọn cuối cùng.')),
    the('📝', 'tim', 'Tóm tắt nhanh', chuoi(['tim', 'Bối cảnh'], ['hong', 'Vấn đề'], ['vang', 'Thảo luận'], ['xanh', 'Đánh giá'], ['la', 'Kế hoạch']) + ok('Nhận diện giai đoạn của hội thoại.', 'Theo dõi quan điểm & quyết định cuối cùng.', 'Chú ý từ nối báo hiệu (signposts).', 'Không vội khoanh khi mới nghe ý đầu tiên.')),
  ],
},
{
  id: 'listening-section-4', nhom: 'listening', goc: 6, mau: 'tim', anh: 'hoc',
  ten: 'Listening Section 4', phu: 'Kịch bản & công thức',
  tom: 'Không cần hiểu 100%, chỉ cần biết mình đang ở phần nào.',
  trai: [
    the('🎧', 'tim', 'Section 4 là gì?', ul('Một bài <b>độc thoại học thuật</b> (như bài giảng ngắn / mini-lecture).', 'Chủ đề thường là một hiện tượng, công nghệ, loài sinh vật, nghiên cứu…', 'Nghe có vẻ nhiều thông tin, nhưng thường đi theo một cấu trúc khá ổn định và có thể dự đoán trước.')),
    the('💡', 'tim', 'Ý tưởng cốt lõi', '<p><mark>Không cần hiểu 100%</mark>, mà hãy nhận diện mình đang ở <mark>phần nào của bài nói</mark>, từ đó đoán nội dung sắp tới và tập trung bắt đúng thông tin cần thiết.</p>', 'kem'),
    the('📋', 'tim', 'Công thức tổng quát', so('<b>Nó là gì?</b> (Giới thiệu, định nghĩa)', '<b>Nó hoạt động thế nào?</b> (Đặc điểm, cơ chế)', '<b>Nó có ích gì?</b> (Giá trị, lợi ích)', '<b>Nó có vấn đề gì?</b> (Hạn chế, rủi ro)', '<b>Giải quyết thế nào?</b> (Giải pháp, tương lai)')),
  ],
  giua: { t: 'Kịch bản thường gặp', phu: 'Một bài nói học thuật điển hình', nhan: 'Từ khóa hay gặp', buoc: [
    { t: 'Giới thiệu đối tượng', en: 'Introduction', anh: 'bai1', nhan: 'Dạng câu hỏi thường gặp', vi: true, y: ['Nó là gì? (định nghĩa, bản chất)', 'Xuất hiện ở đâu? (nguồn gốc, địa điểm)', 'Có từ bao giờ? (lịch sử, mốc thời gian)'], q: ['Tên gọi / thuật ngữ', 'Địa điểm / khu vực', 'Thời gian / mốc sự kiện', 'Đặc điểm nhận diện cơ bản'] },
    { t: 'Đặc điểm & cách hoạt động', en: 'Features & How it works', anh: 'bai2', y: ['Nó có gì đặc biệt?', 'Nó hoạt động như thế nào? (cấu tạo, quy trình, cơ chế, tập tính…)', 'Liên quan đến điều kiện / môi trường nào?'], q: ['work / function / process', 'consist of / be made of', 'operate / generate / produce', 'behaviour / adapt / live in'] },
    { t: 'Giá trị & lợi ích', en: 'Value & Benefits', anh: 'bai3', y: ['Nó mang lại lợi ích gì?', 'Có ích cho ai? (cá nhân, xã hội, môi trường…)', 'Ứng dụng trong lĩnh vực nào?'], q: ['benefit / advantage', 'useful / valuable', 'help / enable / allow', 'improve / increase / enhance'] },
    { t: 'Vấn đề & hạn chế', en: 'Problems & Limitations', anh: 'bai4', y: ['Những khó khăn, hạn chế là gì?', 'Có rủi ro, tác động tiêu cực nào?', 'Điều gì đang gây lo ngại?'], q: ['however / unfortunately', 'the problem / the limitation', 'challenge / difficulty', 'risk / threat / concern', 'negative impact / disadvantage'] },
    { t: 'Giải pháp & tương lai', en: 'Solutions & Future', anh: 'bai5', y: ['Có giải pháp nào cho các vấn đề trên?', 'Nghiên cứu / biện pháp nào đang được triển khai?', 'Triển vọng trong tương lai như thế nào?'], q: ['solution / approach / measure', 'research / study / development', 'in the future / likely to / expected to', 'potential / prospect / improve'] },
  ] },
  phai: [
    the('📣', 'tim', 'Dấu hiệu chuyển phần (signpost words)', bang(['tim', 'Bắt đầu / giới thiệu', en('“Today I’m going to talk about …”'), en('“First, let me define …”')], ['vang', 'Chuyển sang đặc điểm', en('“In terms of its characteristics …”'), en('“It works by …” / “The process involves …”')], ['la', 'Nói về lợi ích', en('“One of the main benefits is …”'), en('“This can help …” / “It enables …”')], ['hong', 'Đề cập vấn đề', en('“However, there are also some problems …”'), en('“A major concern is …”')], ['xanh', 'Giải pháp / tương lai', en('“To address this, …”'), en('“In the future, it is likely that …”')])),
    the('🎯', 'tim', 'Ví dụ: bài nói về năng lượng mặt trời', bang(['hong', '1. Giới thiệu', 'Năng lượng mặt trời là gì, xuất hiện từ khi nào.'], ['xanh', '2. Hoạt động', 'Cách chuyển ánh sáng thành điện.'], ['vang', '3. Lợi ích', 'Nguồn năng lượng sạch, giảm ô nhiễm, tiết kiệm chi phí.'], ['hong', '4. Vấn đề', 'Chi phí lắp đặt cao, phụ thuộc vào thời tiết.'], ['la', '5. Giải pháp', 'Công nghệ mới, hỗ trợ tài chính, triển vọng phát triển rộng rãi hơn.'])),
    the('⭐', 'tim', 'Mẹo làm bài hiệu quả', ok('Nghe để nhận diện <b>đang ở phần nào</b> của bài.', 'Dự đoán trước <b>loại thông tin</b> sẽ xuất hiện (tên, thời gian, quy trình, lợi ích, hạn chế…).', 'Chú ý <b>từ chuyển ý</b> (signposts) để bắt kịp nội dung.', 'Lọc <b>thông tin chính</b>, bỏ qua ví dụ / minh họa dài.', 'Ghi chú ngắn gọn theo 5 phần trên để không bị lạc.')),
  ],
},
{
  id: 'listening-map', nhom: 'listening', goc: 7, mau: 'la', anh: 'nghe2',
  ten: 'Listening Map', phu: 'Công thức & mẹo làm “đúng 100%”',
  tom: 'Đi theo đường người ta chỉ, đừng học thuộc cả bản đồ.',
  trai: [
    the('🎯', 'tim', 'Map trong Listening là gì?', ul('Dạng bài yêu cầu xác định vị trí / đối tượng <b>trên bản đồ</b> dựa vào đoạn hội thoại (thường là hướng dẫn đường đi).', 'Không cần nhớ hết tất cả chi tiết, chỉ cần theo dõi đường đi và các mốc quan trọng.')),
    the('💡', 'tim', 'Tư duy cốt lõi', ok('<b>Đi theo đường</b>, không học thuộc từng vị trí.', 'Luôn đặt mình vào vị trí người đang đi.', 'Chú ý tín hiệu “trước / sau / đối diện”.', 'Phân biệt mốc chỉ đường và đáp án.')),
    the('⭐', 'tim', 'Các mốc thường gặp', `<div class="doi">${hinh('moc', 'Bản đồ nhỏ có lối vào, cầu, hồ và nhà')}${ul('Entrance / You are here', 'Junction (ngã rẽ)', 'Bridge (cầu)', 'Lake (hồ)', 'Garden (vườn)', 'Café, building…')}</div>`),
  ],
  giua: { t: '5 quy tắc làm Map', phu: 'Nhớ đủ 5 điều này là yên tâm', buoc: [
    { t: 'Đừng nhìn cả map, hãy nhìn đường nó đi', anh: 'duong', html: '<p>Chỉ làm 3 việc:</p>' + so('Tìm “You are here” / “Entrance”.', 'Xác định hướng bắt đầu.', 'Dùng bút hoặc chuột dò theo lời nói.'), nhan: '✨ Mẹo', vi: true, q: ['Thi trên máy: dò bằng con trỏ chuột, hoặc phác nhanh đường đi ra giấy nháp được phát.'] },
    { t: 'Left / Right là theo hướng người đang đi', html: `<div class="huong"><div><i aria-hidden="true">⬆️</i><b>Đi lên</b><span class="la">Left = bên trái bản đồ</span><span class="hong">Right = bên phải bản đồ</span></div><div><i aria-hidden="true">⬇️</i><b>Đi xuống</b><span class="la">Left = bên phải bản đồ</span><span class="hong">Right = bên trái bản đồ</span></div></div>`, nhan: '✨ Mẹo', vi: true, q: ['Tưởng tượng mình là người đang đi.', 'Hoặc xoay nghiêng bản đồ theo hướng đi.'] },
    { t: 'Chú ý “before” và “after”: bẫy rất dễ sai', html: hinh('cau', 'Con đường có quán café bên trái và cây cầu bên phải') + `<div class="bon"><p class="hong"><b lang="en">Just before the bridge</b>Chưa qua cầu (ở ngay trước cầu)</p><p class="la"><b lang="en">Just after the bridge</b>Đã qua cầu (ở ngay sau cầu)</p><p class="vang"><b lang="en">Opposite the café</b>Đối diện quán café</p><p class="xanh"><b lang="en">Beyond the café</b>Đi qua quán café rồi</p></div>` },
    { t: 'Nghe thấy địa điểm không có nghĩa là đáp án', html: `<blockquote lang="en">“The <mark>café</mark> is on your left, but keep walking until you reach the <mark>garden</mark>.”</blockquote><p class="sai"><b>❌ Sai: “café”</b> vì chỉ là mốc định hướng.</p><p class="dung"><b>✅ Đúng: “garden”</b> vì là nơi cần tới.</p>` },
    { t: 'Lạc 1 câu thì bỏ đi, đừng tiếc', anh: 'lac', html: ok('Bình tĩnh, đợi người nói nhắc tới mốc lớn tiếp theo (Entrance, bridge, lake, junction…).', 'Định vị lại từ Entrance.', 'Chấp nhận mất 1 câu, tránh mất nhiều câu sau.') },
  ] },
  phai: [
    the('📣', 'tim', 'Từ vựng & cụm từ quan trọng', bang(['tim', 'Hướng đi', en('go straight ahead, continue, walk along, follow the path')], ['hong', 'Rẽ', en('turn left/right, take the first/second left/right')], ['vang', 'Vị trí tương đối', en('on the left/right, next to, beside, opposite, between')], ['la', 'Trước / sau', en('before, after, just before, just after, beyond, past')], ['xanh', 'Ngã rẽ / giao lộ', en('junction, crossroads, at the corner')], ['vang', 'Khác', en('entrance, exit, bridge, gate, lake, garden, building, car park…')])),
    the('🎯', 'tim', 'Quy trình làm bài', so('Đọc nhanh bản đồ, tìm Entrance / You are here.', 'Xác định hướng đi ban đầu.', 'Nghe và vừa dò đường trên bản đồ.', 'Chú ý các từ chỉ hướng, trước / sau, mốc định hướng.', 'Khoanh đáp án đúng, kiểm tra nhanh.')),
    the('⭐', 'tim', 'Takeaway', ok('Theo dõi đường đi, không học thuộc toàn bộ bản đồ.', 'Left / Right luôn theo hướng bạn đang di chuyển.', 'Before / After / Just before / Just after là “bẫy” hay gặp.', 'Địa điểm được nhắc đến có thể chỉ là mốc, không phải đáp án.', 'Lạc 1 câu thì bỏ qua, định vị lại từ Entrance.')),
  ],
},
{
  id: 'reading-matching-headings', nhom: 'reading', goc: 1, mau: 'vang', anh: 'cuoi',
  ten: 'Matching Headings', phu: 'Reverse Engineering trong IELTS Reading',
  tom: 'List headings chính là outline bị xáo trộn. Xếp lại trước rồi mới đọc.',
  trai: [
    the('💡', 'hong', 'Ý tưởng cốt lõi', '<p>Đứa viết bài Reading cũng phải <b>lên outline</b> (bố cục) trước khi viết: Giới thiệu → Triển khai ý → Kết luận.</p><p><mark>List Headings</mark> chính là cái outline đó, nhưng bị xáo trộn thứ tự.</p>', 'kem'),
    the('⚙️', 'tim', 'Reverse Engineering là gì?', `<div class="doi">${hinh('pho', 'Bát phở nóng')}<p>Ví dụ: đi ăn phở thấy ngon, về nhà nhìn bát phở, nếm nước dùng, đoán nguyên liệu → suy ra cách nấu.</p></div><p class="nhan-manh vang">Tức là nhìn vào <b>THÀNH PHẨM</b> để suy ngược lại <b>QUÁ TRÌNH</b> tạo ra nó.</p><div class="doi">${hinh('viet', '', 84)}<p><b>Người viết:</b> lên outline → viết bài → đặt headings.</p></div><div class="doi">${hinh('laptop', '', 84)}<p><b>Bạn (làm bài):</b> nhìn headings → dựng lại outline → đọc bài.</p></div>`),
  ],
  giua: { t: 'Quy trình làm bài', phu: 'Matching Headings kiểu Reverse Engineering', buoc: [
    { t: 'Nhìn list headings', y: ['Đọc nhanh tất cả headings.', 'Nhận diện từ khóa, mối liên hệ, từ nối (“this”, “these”, “such”, “the former”…).'] },
    { t: 'Dự đoán thứ tự (dựng outline)', y: ['Xếp headings theo logic, ưu tiên:', '<b>Thời gian</b> (quá khứ → hiện tại → tương lai).', '<b>Nhân quả</b> (nguyên nhân → hậu quả → giải pháp).', '<b>Quan hệ ý</b> (phải đọc ý A mới hiểu ý B).'] },
    { t: 'Đọc passage để kiểm chứng', y: ['Đọc từng đoạn với heading đã dự đoán.', 'Xem có khớp ý chính không.'] },
    { t: 'Điều chỉnh', y: ['Nếu không khớp → đổi vị trí headings.', 'Heading nào không phù hợp / dư thừa → bỏ.'] },
    { t: 'Hoàn thành đáp án', y: ['Chốt thứ tự headings cuối cùng.', 'Kiểm tra nhanh lần nữa để chắc chắn.'] },
  ] },
  phai: [
    the('⭐', 'tim', '3 quy tắc xếp heading', so('<b>Xếp theo <mark>THỜI GIAN</mark>.</b><br>Phát minh / nguồn gốc → khó khăn ban đầu → ứng dụng hiện tại → triển vọng tương lai.', '<b>Không xếp được theo thời gian thì xếp theo <mark>NHÂN QUẢ</mark>.</b><br>Nguyên nhân → hậu quả → giải pháp.', '<b>Tìm quan hệ ý: đọc ý này xong thì phải <mark>đọc ý kia mới hiểu</mark>.</b><br>Ví dụ: “The difficulties…” → “Solutions to these problems”. Để ý từ nối: this, these, such, the former…')),
    the('🚩', 'hong', 'Kết quả', ok('Bạn đã có sẵn <b>heading</b> dự đoán cho từng đoạn.', 'Đọc để <b>KIỂM CHỨNG</b> (không phải đọc để tìm đáp án) → nhanh và hiệu quả hơn rất nhiều.'), 'hong-nhat'),
  ],
  luyen: true,
},
{
  id: 'writing-task-1-map', nhom: 'writing', goc: 2, mau: 'la', anh: 'bando',
  ten: 'Writing Task 1: Map', phu: 'Công thức “Mất gì – Thêm gì”',
  tom: 'Tóm tắt xu hướng lớn, đừng “kiểm kê tài sản”.',
  trai: [
    the('❌', 'hong', 'Sai lầm phổ biến', `<p>Viết về sự thay đổi (changes), nhưng càng viết chi tiết càng dễ bị <mark>trừ điểm</mark>!</p><div class="doi"><div><p>Thấy gì thay đổi cũng tả hết:</p>${ul('Cây bị chặt.', 'Nhà được xây.', 'Đường được mở rộng.', 'Cửa hàng xuất hiện.')}</div>${hinh('nghi', 'Bạn nữ đang rối não')}</div><p>→ Giống như đang “kiểm kê tài sản”, không phải mô tả ý chính.</p>`),
    the('✅', 'la', 'Cách đúng', `<p>Không nhìn từng thay đổi lẻ tẻ, mà nhìn chúng cùng tạo ra một <mark>xu hướng lớn (big picture)</mark>.</p>${ul('Rừng bị chặt.', 'Ao bị san lấp.', 'Nhà ở được xây.', 'Siêu thị xuất hiện.')}<p class="nhan-manh vang">→ Xu hướng chung: <b>Đô thị hóa (Urbanisation)</b></p>`),
    the('💡', 'hong', 'Kết luận nhanh', '<p>Mục tiêu không phải là tả hết, mà là <mark>tóm tắt các thay đổi chính</mark> và <mark>xu hướng tổng thể</mark>.</p>'),
  ],
  giua: { t: 'Quy trình làm bài Map', phu: 'Từng bước', buoc: [
    { t: 'Quan sát & nhận diện xu hướng', y: ['So sánh 2 (hoặc nhiều) bản đồ.', 'Nhận ra bức tranh lớn: đô thị hóa, công nghiệp hóa, mở rộng, tái phát triển, v.v.'] },
    { t: 'Lập dàn ý nhanh', y: ['<b>Overview:</b> xu hướng chung của toàn khu vực.', '<b>Body 1:</b> Mất gì? (các yếu tố bị loại bỏ / thu hẹp)', '<b>Body 2:</b> Thêm gì? (các yếu tố được xây mới / mở rộng + những yếu tố giữ nguyên)'] },
    { t: 'Xác định thứ tự mô tả', y: ['Chọn cách quét bản đồ nhất quán: trái → phải / trên → dưới (hoặc chia trái–phải, trên–dưới nếu phù hợp).', 'Trong mỗi khu vực, mô tả theo thứ tự ổn định, không nhảy qua lại.'] },
    { t: 'Viết bài theo cấu trúc', y: ['<b>Introduction:</b> paraphrase đề bài.', '<b>Overview:</b> nêu xu hướng tổng thể.', '<b>Body 1:</b> mô tả những gì bị mất / bị thay thế.', '<b>Body 2:</b> mô tả những gì được thêm / mở rộng + các yếu tố giữ nguyên.'] },
    { t: 'Kiểm tra & chỉnh sửa', html: ok('Đã nêu rõ xu hướng chung chưa?', 'Đã gộp các thay đổi cùng nhóm chưa?', 'Có dùng từ vựng miêu tả thay đổi phù hợp chưa?', 'Bài gọn, rõ và có logic không?') },
  ], them: the('🗺️', 'tim', 'Ví dụ minh họa (tư duy)', `<div class="ts"><b class="xanh">Trước</b><b class="hong">Sau</b></div>${hinh('truocsau', 'Trước: cây, ruộng, ao. Sau: nhà ở, cửa hàng, đường')}${ul('<b>Mất:</b> rừng, ao, đất nông nghiệp.', '<b>Thêm:</b> nhà ở, siêu thị, đường.', '<b>Xu hướng:</b> đô thị hóa (urbanisation).')}`) },
  phai: [
    the('📄', 'tim', 'Cấu trúc bài viết', bang(['tim', 'Introduction (1 câu)', 'Paraphrase đề bài.'], ['vang', 'Overview (1–2 câu)', '<b>Tóm tắt xu hướng chung</b> (dùng từ như: urbanisation, development, expansion, transformation, redevelopment…).'], ['xanh', 'Body 1 (~3 câu)', '<b>Mất gì?</b> (các yếu tố bị loại bỏ / thu hẹp)'], ['la', 'Body 2 (~3 câu)', '<b>Thêm gì?</b> (các yếu tố được xây mới / mở rộng) + yếu tố giữ nguyên (nếu có).'])),
    the('🎯', 'tim', 'Công thức: mất gì – thêm gì', '<div class="hai"><div class="hong"><b>🪵 Body 1: MẤT GÌ?</b><p>Các yếu tố tự nhiên, nông nghiệp, công trình cũ bị phá bỏ, san lấp, thu hẹp.</p></div><div class="la"><b>🏙️ Body 2: THÊM GÌ?</b><p>Các công trình mới, khu dân cư, thương mại, hạ tầng được xây dựng / mở rộng + những yếu tố giữ nguyên.</p></div></div>'),
    the('✏️', 'tim', 'Các mẫu câu (điền vào chỗ trống)', bang(['tim', 'Mở đầu body', en('Regarding the [khu vực] part of the area, several changes took place.')], ['tim', 'Bị thay thế', en('The [A] was replaced by [B].')], ['tim', 'Được xây mới', en('A new [A] was constructed to the [hướng] of [B].')], ['tim', 'Được mở rộng', en('The [A] was expanded.')], ['tim', 'Bị phá bỏ', en('The [A] was demolished/removed.')], ['tim', 'Giữ nguyên', en('Meanwhile, the [A] remained unchanged.')])),
    the('❗', 'la', 'Lưu ý quan trọng', ok('Đừng liệt kê tất cả thay đổi.', 'Luôn nêu xu hướng chung ở Overview.', 'Giữ thứ tự mô tả nhất quán (trái → phải / trên → dưới).', 'Dùng từ vựng miêu tả thay đổi phù hợp (replace, construct, expand, demolish, remove, remain unchanged…).')),
  ],
},
{
  id: 'writing-task-2-inversion', nhom: 'writing', goc: 5, mau: 'hong', anh: 'xong',
  ten: 'Inversion Thinking', phu: 'Tư duy đảo ngược cho IELTS Writing Task 2',
  tom: 'Bí ý tưởng? Nghĩ cách làm mọi thứ tệ hơn, rồi lật ngược lại.',
  trai: [
    the('💡', 'hong', 'Inversion Thinking là gì?', `<div class="doi"><p>Là tư duy đảo ngược: tạm thời “lật ngược” câu hỏi, suy nghĩ về cách làm cho vấn đề trở nên tệ hơn.</p>${hinh('nghi2', 'Bạn nữ đang suy nghĩ')}</div><p>Từ đó, đảo ngược lại để tìm ra nguyên nhân, giải pháp, lợi ích, hoặc lý do thuyết phục cho bài viết.</p>`),
    the('🎯', 'hong', 'Vì sao hiệu quả?', ok('Dễ nảy sinh ý tưởng hơn (não thường nghĩ được cách làm hỏng nhanh hơn).', 'Tạo ý tưởng đa chiều, logic và sâu hơn.', 'Tránh ý chung chung, tăng tính thuyết phục.', 'Áp dụng được cho nhiều dạng bài (Causes & Solutions, Discussion, Advantages, Disadvantages, Why…).')),
    the('⭐', 'tim', 'Công thức chung', chuoi(['hong', 'Nghĩ cách làm tệ hơn'], ['vang', 'Đảo ngược lại'], ['la', 'Lấy ý cho thân bài']) + hinh('quy', 'Từ ác quỷ hóa thiên thần')),
  ],
  giua: { t: 'Quy trình áp dụng', phu: '4 bước', gon: true, buoc: [
    { t: 'Xác định vấn đề gốc' }, { t: 'Đảo ngược: nghĩ cách làm tệ hơn' }, { t: 'Đảo ngược lại: chuyển thành nguyên nhân / giải pháp / lợi ích' }, { t: 'Chọn ý mạnh & triển khai thành đoạn viết' },
  ], them: the('✏️', 'tim', 'Ví dụ 1: Causes & Solutions', `<p class="de"><b>Đề:</b> ${en('How can we reduce the problem of childhood obesity?')}</p><table class="dao"><thead><tr><th class="hong" scope="col">😈 Đảo ngược: làm thế nào để trẻ em béo phì nhiều hơn?</th><th class="la" scope="col">😇 Đảo ngược lại: giải pháp để giảm béo phì ở trẻ em</th></tr></thead><tbody><tr><td>🍔 Bán đồ ăn nhanh ngay trong trường học.</td><td>🥗 Kiểm soát thực phẩm bán trong trường.</td></tr><tr><td>🚫 Cắt hết các tiết thể dục.</td><td>🏋️ Tăng cường hoạt động thể chất.</td></tr><tr><td>📣 Cho trẻ tiếp xúc liên tục với quảng cáo đồ ăn vặt.</td><td>📵 Hạn chế quảng cáo đồ ăn không lành mạnh.</td></tr><tr><td>💸 Khiến đồ ăn lành mạnh trở nên đắt đỏ.</td><td>🪙 Hỗ trợ giá thực phẩm có lợi cho sức khỏe.</td></tr></tbody></table><p><b>Dàn ý gợi ý</b></p>${ul('<b>Body 1:</b> Nguyên nhân (đưa từ “cách làm tệ hơn” → nguyên nhân hiện tại).', '<b>Body 2:</b> Giải pháp (đảo ngược lại → giải pháp cụ thể).')}`) },
  phai: [
    the('✏️', 'tim', 'Ví dụ 2: Agree / Disagree', `<p class="de"><b>Đề:</b> ${en('Should the government invest more in education?')}</p><div class="hai"><div class="hong"><b>😟 Nếu KHÔNG đầu tư vào giáo dục, sẽ thế nào?</b>${ul('Người lao động thiếu kỹ năng.', 'Doanh nghiệp khó tuyển nhân sự chất lượng.', 'Người nghèo khó cải thiện thu nhập.')}</div><div class="la"><b>😇 Lợi ích của việc đầu tư vào giáo dục</b>${ul('Nâng cao chất lượng nguồn nhân lực.', 'Tăng năng lực cạnh tranh của doanh nghiệp.', 'Tạo cơ hội thoát nghèo thông qua giáo dục.')}</div></div>`),
    the('✏️', 'tim', 'Ví dụ 3: Why (Reason / Importance)', `<p class="de"><b>Đề:</b> ${en('Why is it important to protect the environment?')}</p><div class="hai"><div class="hong"><b>😟 Nếu môi trường bị phá hủy, điều gì sẽ xảy ra với ngành du lịch?</b>${ul('Cảnh quan xuống cấp.', 'Khách du lịch giảm.', 'Doanh thu khách sạn và nhà hàng giảm.', 'Người dân địa phương mất việc làm.')}</div><div class="la"><b>😇 Lập luận (WHY)</b><p>Bảo vệ môi trường không chỉ có ý nghĩa sinh thái mà còn giúp bảo vệ sinh kế của người dân, duy trì sự phát triển bền vững của ngành du lịch.</p></div></div>`),
    the('⭐', 'hong', 'Tổng kết', ok('Đảo ngược câu hỏi để khai mở ý tưởng.', 'Áp dụng linh hoạt cho nhiều dạng bài.', 'Giúp ý tưởng cụ thể, logic và thuyết phục hơn.', 'Biến Writing thành một quá trình “phá rồi xây” rất cuốn!')),
  ],
},
];

/* Bài luyện xếp heading (trang Matching Headings) */
const HEADINGS = [
  ['i', 'The environmental benefits of electric cars', 'Lợi ích môi trường'],
  ['ii', 'The future of electric transport', 'Triển vọng tương lai'],
  ['iii', 'The origins of electric vehicles', 'Nguồn gốc'],
  ['iv', 'Attempts to overcome existing limitations', 'Cách khắc phục rào cản'],
  ['v', 'Barriers to widespread adoption', 'Rào cản phổ biến'],
  ['vi', 'The revival of electric vehicles', 'Sự hồi sinh'],
  ['vii', 'Reasons for their early decline', 'Lý do suy tàn'],
];
const THU_TU = ['iii', 'vii', 'vi', 'i', 'v', 'iv', 'ii'];
