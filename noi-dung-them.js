/* Các tờ note soạn thêm từ tài liệu chính thức của IELTS, British Council và IDP, riêng reading-chua-bai gom từ chia sẻ trên Threads.
   Mỗi bài có mục `nguon` để người đọc kiểm tra lại. */
const NGUON = {
  l: ['IELTS.org: format Listening', 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening'],
  r: ['IELTS.org: format Reading', 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading'],
  w: ['IELTS.org: format Writing', 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing'],
  s: ['IELTS.org: format Speaking', 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-speaking'],
  gt: ['IELTS.org: Writing General Training', 'https://ielts.org/take-a-test/test-types/ielts-general-training-test/ielts-general-training-format-writing'],
  faq: ['Cambridge: IELTS Academic FAQs', 'https://www.cambridgeenglish.org/Images/269898-ielts-academic-faqs.pdf'],
  wb: ['IELTS.org: Writing Band Descriptors', 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf'],
  wk: ['IELTS.org: Writing Key Assessment Criteria', 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-key-assessment-criteria.pdf'],
  sb: ['IELTS.org: Speaking Band Descriptors', 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-speaking-band-descriptors.pdf'],
  t1: ['IELTS.org: dạy Writing Task 1', 'https://ielts.org/news-and-insights/preparing-learners-for-task-1-on-the-ielts-academic-writing-test'],
  t2: ['IELTS.org: hiểu đề Writing Task 2', 'https://ielts.org/news-and-insights/ielts-writing-task-2-how-to-understand-ielts-question-prompts'],
  sp: ['IELTS.org: lời khuyên Speaking', 'https://ielts.org/news-and-insights/dont-overdo-it-how-to-ace-your-ielts-speaking-test'],
  bcl: ['British Council: Listening', 'https://takeielts.britishcouncil.org/prepare/listening'],
  bcr: ['British Council: Reading', 'https://takeielts.britishcouncil.org/prepare/reading'],
  bcw: ['British Council: Writing', 'https://takeielts.britishcouncil.org/prepare/writing'],
  bcs: ['British Council: Speaking', 'https://takeielts.britishcouncil.org/prepare/speaking'],
  bcd: ['British Council: cách chấm điểm', 'https://takeielts.britishcouncil.org/results/how-is-ielts-assessed'],
  idl: ['IDP: IELTS Focus Listening', 'https://info.ielts.idp.com/rs/561-EIU-022/images/IELTS%20Focus%20-%20Listening%20-%20Student%20Updated.pdf'],
  idr: ['IDP: IELTS Focus Reading', 'https://info.ielts.idp.com/rs/561-EIU-022/images/IELTSFocus-AcademicReading-StudentBook.pdf'],
  vn: ['British Council Việt Nam: chuyển hẳn sang thi máy', 'https://www.britishcouncil.vn/en/about/press/all-ielts-tests-viet-nam-will-be-delivered-computer-after-29-march-2025'],
  may: ['IDP Việt Nam: thi trên máy', 'https://ielts.idp.com/vietnam/about/news-and-articles/article-get-familiar-ielts-on-computer/en-gb'],
  /* Kinh nghiệm người học chia sẻ, không phải tài liệu chính thức */
  th0: ['Threads @okkme4: câu hỏi và các trả lời (kinh nghiệm cá nhân)', 'https://www.threads.com/@okkme4/post/DhdGxLNE0Hh'],
  th1: ['Threads @metro.ielts', 'https://www.threads.com/@metro.ielts/post/Dhdbh5kmCgH'],
  th2: ['Threads @huongxukivn', 'https://www.threads.com/@huongxukivn/post/DhdLRMuElfw'],
  th3: ['Threads @trueieltsmocktest', 'https://www.threads.com/@trueieltsmocktest/post/DheiomYGW8J'],
  th4: ['Threads @app.lofi.study', 'https://www.threads.com/@app.lofi.study/post/DhelzTRkemh'],
};

BAI.push(
/* ───────────── TỔNG QUAN ───────────── */
{
  id: 'toan-canh', nhom: 'tong-quan', mau: 'tim', anh: 'baotang',
  ten: 'Toàn cảnh bài thi', phu: 'Format, cách tính điểm và những luật nên biết',
  tom: 'Bốn kỹ năng, thời gian, cách tính band và các luật dễ mất điểm oan.',
  nguon: ['l', 'r', 'w', 's', 'bcd', 'faq', 'idl', 'vn', 'may'],
  trai: [
    the('🧮', 'tim', 'Overall tính thế nào?', '<p>Lấy trung bình 4 kỹ năng rồi làm tròn tới <mark>nửa band gần nhất</mark>.</p>' + bang(['xanh', '6.125', 'Overall 6.0'], ['la', '6.25', 'Overall 6.5'], ['vang', '3.875', 'Overall 4.0'])),
    the('💻', 'tim', 'Thi trên máy', ul('Tại Việt Nam, IELTS chuyển hẳn sang thi máy sau ngày 29/03/2025.', 'Có công cụ highlight và ghi chú trên màn hình, và được phát giấy bút nháp.', 'Listening trên máy có <b>2 phút</b> cuối để kiểm tra, không có 10 phút chép đáp án như thi giấy.', 'Lịch và hình thức thi có thể đổi, nên hỏi lại nơi bạn đăng ký.')),
  ],
  giua: { t: '4 kỹ năng', phu: 'Academic. Listening và Speaking giống hệt bản General Training', nhan: 'Nhớ nhanh', buoc: [
    { t: 'Listening', en: 'khoảng 30 phút', y: ['4 phần, mỗi phần 10 câu, tổng 40 câu.', 'Phần 1–2 là đời sống, phần 3–4 là học thuật.', 'Câu hỏi theo đúng thứ tự băng.'], vi: true, q: ['Chỉ nghe <b>1 lần</b>.', 'Có giọng Anh, Úc, New Zealand, Bắc Mỹ.'] },
    { t: 'Reading', en: '60 phút', y: ['3 bài đọc, 40 câu.', 'Tổng độ dài khoảng 2.150–2.750 từ.', '11 dạng câu hỏi.'], vi: true, q: ['<b>Không có</b> thêm giờ để chép đáp án.'] },
    { t: 'Writing', en: '60 phút', y: ['Task 1: ít nhất 150 từ, khoảng 20 phút.', 'Task 2: ít nhất 250 từ, khoảng 40 phút.'], vi: true, q: ['Task 2 nặng điểm <b>gấp đôi</b> Task 1.'] },
    { t: 'Speaking', en: '11–14 phút', y: ['Part 1: hỏi đáp về bản thân, 4–5 phút.', 'Part 2: nói một mình, 3–4 phút gồm 1 phút chuẩn bị.', 'Part 3: thảo luận sâu, 4–5 phút.'], vi: true, q: ['Nói trực tiếp với giám khảo và có ghi âm.'] },
  ] },
  phai: [
    the('📊', 'tim', 'Đúng bao nhiêu câu thì được mấy?', '<table class="diem"><thead><tr><th scope="col">Band</th><th scope="col">Listening</th><th scope="col">Reading (Academic)</th></tr></thead><tbody><tr><td>5.0</td><td>16–17</td><td>15–18</td></tr><tr><td>6.0</td><td>23–25</td><td>23–26</td></tr><tr><td>7.0</td><td>30–31</td><td>30–32</td></tr><tr><td>8.0</td><td>35–36</td><td>35–36</td></tr><tr><td>9.0</td><td>39–40</td><td>39–40</td></tr></tbody></table><p>Đây là mức tham khảo của British Council, từng đề có thể xê dịch một chút.</p>'),
    the('❗', 'hong', 'Mất điểm oan', khong('Viết quá số từ cho phép: <b>sai luôn</b>, dù ý đúng.', 'Sai chính tả hoặc ngữ pháp ở Listening, Reading: mất điểm câu đó.', 'Đề cần 1 đáp án mà ghi 2: không được điểm, dù một cái đúng.', 'Bỏ trống: phí. Tài liệu chính thức khuyên luôn đoán.'), 'hong-nhat'),
  ],
},

/* ───────────── LISTENING ───────────── */
{
  id: 'listening-section-1', nhom: 'listening', mau: 'vang', anh: 'hop4',
  ten: 'Listening Section 1', phu: 'Điền form: tên, số, ngày, giá',
  tom: 'Phần dễ ăn điểm nhất. Thua ở đây thường vì chính tả và vì người nói đổi ý.',
  nguon: ['l', 'faq', 'idl', 'bcl'],
  trai: [
    the('🎯', 'tim', 'Section 1 là gì?', ul('Hội thoại <b>2 người</b> về chuyện đời thường: đặt chỗ, thuê đồ, hỏi thông tin.', '10 câu, hay gặp dạng điền form / note.', 'IDP gọi đây là phần dễ nhất vì chỉ cần nghe thông tin cụ thể.')),
    the('💡', 'tim', 'Tư duy cốt lõi', '<p>Đừng nghe rồi mới nghĩ. Nhìn ô trống và <mark>đoán trước loại thông tin</mark>: tên riêng, số, ngày, giá hay một danh từ.</p>', 'kem'),
    the('🔡', 'tim', 'Chữ cái hay nghe nhầm', bang(['hong', 'A – E – I', 'Người Việt rất hay lẫn, nên luyện riêng.'], ['vang', 'G – J', 'G đọc /dʒiː/, J đọc /dʒeɪ/.'], ['xanh', 'M – N', 'Khác nhau ở âm cuối, nghe kỹ.'], ['la', 'double', '“double N” là NN. Còn “double-u” là chữ W.'])),
  ],
  giua: { t: 'Quy trình làm bài', phu: 'Từ lúc đọc đề tới lúc soát lại', nhan: 'Nghe thấy thì cảnh giác', buoc: [
    { t: 'Đọc form trước khi băng chạy', y: ['Xem giới hạn từ trong đề (ONE WORD, TWO WORDS AND/OR A NUMBER…).', 'Ghi nhanh loại thông tin cạnh mỗi ô trống.', 'Nhìn chữ ngay trước và sau ô trống để đoán từ loại.'] },
    { t: 'Tên riêng thì chờ đánh vần', y: ['Tên người, tên đường thường được đánh vần.', 'Viết từng chữ theo băng, đừng tự đoán cả tên.'], q: ['Is that with a double L?', 'That’s S-M-Y-T-H.', 'as in …'] },
    { t: 'Số, ngày, giá: viết bằng chữ số', y: ['Viết số thay cho chữ để đỡ sai chính tả.', '0 có thể đọc là “oh” hoặc “zero”.', '<b>thirTEEN</b> nhấn cuối, <b>THIRty</b> nhấn đầu.'], q: ['24th April / April 24', 'a quarter to eight (7:45)', '$ khác £, đừng ghi nhầm'] },
    { t: 'Bẫy đổi ý', y: ['Người nói đưa ra đáp án rồi sửa lại. <b>Thông tin chốt cuối cùng</b> mới là đáp án.', 'Vì vậy nghe được số đầu tiên đừng vội yên tâm.'], q: ['Actually, …', 'Sorry, that’s my old number.', 'No, wait …', 'On second thoughts, …'] },
    { t: 'Soát lại', html: ok('Có vượt giới hạn từ không?', 'Danh từ cần số ít hay số nhiều?', 'Có chép lại từ đã in sẵn trong form không?', 'Chính tả đúng chưa? Anh–Anh hay Anh–Mỹ đều được chấp nhận.') },
  ] },
  phai: [
    the('📣', 'tim', 'Ví dụ bẫy', '<blockquote lang="en">“Can I book Tuesday? Oh, actually, I’m working then. Let’s say <mark>Wednesday</mark>.”</blockquote><p class="sai"><b>❌ Tuesday</b>: nghe trước nhưng đã bị bác.</p><p class="dung"><b>✅ Wednesday</b>: ý chốt cuối cùng.</p>'),
    the('✏️', 'tim', 'Viết tắt để an toàn', bang(['xanh', 'Đơn vị', 'km, m, cm, kg, g'], ['vang', 'Ký hiệu', '%, $, £'], ['la', 'Ngày', '24 April, April 24 hoặc 24th April'])),
    the('⭐', 'tim', 'Takeaway', ok('Đoán loại thông tin trước khi nghe.', 'Chờ ý chốt, không lấy ý đầu tiên.', 'Viết hoa hay thường không bị trừ điểm, nhưng sai chính tả thì có.', 'Lỡ một câu thì bỏ, nghe tiếp câu sau.')),
  ],
},
{
  id: 'listening-multiple-choice-matching', nhom: 'listening', mau: 'la', anh: 'hop3',
  ten: 'Multiple Choice & Matching', phu: 'Listening: chọn đáp án và ghép thông tin',
  tom: 'Cả 3 đáp án đều được nhắc tới. Nhiệm vụ của bạn là loại hai cái.',
  nguon: ['l', 'faq', 'idl', 'bcl'],
  trai: [
    the('🎯', 'tim', 'Hai dạng này là gì?', ul('<b>Multiple choice:</b> chọn 1 trong 3 (A, B, C). Có khi chọn nhiều đáp án từ danh sách dài hơn.', '<b>Matching:</b> ghép các mục trong băng với danh sách lựa chọn.', 'Câu hỏi luôn theo thứ tự băng.')),
    the('💡', 'tim', 'Tư duy cốt lõi', '<p>Nghe thấy đúng từ trong đáp án <mark>chưa chắc là đáp án đúng</mark>. Băng thường nói lại ý bằng từ khác, còn từ giống hệt có thể chỉ là mồi nhử.</p>', 'kem'),
    the('🔁', 'tim', 'Đổi cách nói (paraphrase)', bang(['xanh', 'Đề ghi', en('She is an active person.')], ['la', 'Băng nói', en('She likes going to the gym and playing tennis.')])),
  ],
  giua: { t: 'Quy trình làm bài', phu: 'Dùng chung cho cả hai dạng', nhan: '✨ Mẹo', buoc: [
    { t: 'Đọc kỹ yêu cầu', y: ['Chọn mấy đáp án?', 'Matching: có được dùng một chữ cái nhiều lần không? Có thừa đáp án không?'], vi: true, q: ['Cần 1 mà chọn 2 là mất điểm câu đó.'] },
    { t: 'Tìm điểm khác nhau', y: ['Gạch chân từ khóa trong câu hỏi.', 'So A, B, C xem chúng khác nhau ở đâu: thời gian, lý do hay người làm?', 'Nghĩ sẵn 1–2 từ đồng nghĩa.'] },
    { t: 'Nghe và loại trừ', y: ['Nghe ý nào bị bác thì gạch luôn.', 'Chú ý từ phủ định và từ đổi hướng.'], vi: true, q: [en('but / however / although'), en('not … any more'), en('I used to … / I was going to …')] },
    { t: 'Matching: mắt để ở danh sách lựa chọn', y: ['Các mục 1, 2, 3… sẽ đến lần lượt theo băng.', 'Thứ phải tìm là đáp án A, B, C…, nên mắt để ở đó.', 'Mục nào chưa chắc thì ghi 2 khả năng rồi quay lại.'] },
    { t: 'Chốt', y: ['Phân vân thì chọn cái hợp ý nhất, không bỏ trống.', 'Chuyển ngay sang câu sau khi băng chuyển ý.'] },
  ] },
  phai: [
    the('🪤', 'hong', '4 kiểu mồi nhử', so('<b>Nhắc rồi bác:</b> “We thought about the train, but it was too expensive.”', '<b>Đúng nhưng sai người:</b> ý kiến của bạn học, không phải của người được hỏi.', '<b>Đúng nhưng sai thời điểm:</b> trước đây chứ không phải bây giờ.', '<b>Đúng một nửa:</b> chỉ khớp nửa đầu của đáp án.')),
    the('📣', 'tim', 'Từ báo hiệu', bang(['la', 'Đồng ý', en('Exactly. / That’s what I thought. / Good point.')], ['hong', 'Không đồng ý', en('I’m not so sure. / Actually, … / Do you think so?')], ['vang', 'Chốt', en('Let’s go with … / So we’ve decided … / In the end, …')])),
    the('⭐', 'tim', 'Takeaway', ok('So các đáp án với nhau trước khi nghe.', 'Nghe ý, không săn từ giống hệt.', 'Đợi người nói nói xong ý rồi mới chốt.')),
  ],
},
{
  id: 'listening-dien-tu', nhom: 'listening', mau: 'hong', anh: 'hop5',
  ten: 'Listening điền từ', phu: 'Note, table, flow-chart, summary, sentence, short answer',
  tom: 'Viết đúng từ nghe được, đúng số từ, đúng ngữ pháp.',
  nguon: ['l', 'faq', 'idl'],
  trai: [
    the('🎯', 'tim', 'Gồm những dạng nào?', ul('<b>Form / note / table / flow-chart / summary:</b> điền ô trống trong bản tóm tắt.', '<b>Sentence completion:</b> điền vào câu.', '<b>Short answer:</b> trả lời ngắn cho câu hỏi.', 'Có đề cho sẵn danh sách từ, khi đó chỉ cần ghi chữ cái.')),
    the('📏', 'hong', 'Luật đếm từ', bang(['hong', 'Vượt số từ', 'Mất điểm câu đó.'], ['xanh', 'check-in', 'Từ có gạch nối tính là <b>1 từ</b>.'], ['vang', 'they’re', 'Dạng viết tắt không được đưa ra kiểm tra.'], ['la', 'TWO WORDS AND/OR A NUMBER', 'Tối đa 2 từ, có thể kèm 1 con số.'])),
  ],
  giua: { t: 'Quy trình làm bài', phu: '5 bước', nhan: 'Ví dụ', buoc: [
    { t: 'Khoanh giới hạn từ', y: ['Làm việc này đầu tiên, vì mỗi nhóm câu có thể khác nhau.'] },
    { t: 'Đoán từ loại', y: ['Sau <b>a / an / the</b> hoặc tính từ: danh từ.', 'Sau <b>to</b> hoặc trợ động từ: động từ nguyên mẫu.', 'Trước danh từ: tính từ hoặc danh từ bổ nghĩa.'], q: ['improved her ___ skills', '→ adjective / noun'] },
    { t: 'Bám từ khóa quanh ô trống', y: ['Tìm tên riêng, con số, thuật ngữ vì chúng ít bị đổi.', 'Các từ còn lại thường được nói bằng từ đồng nghĩa.', 'Mắt nhìn trước 1–2 câu.'] },
    { t: 'Viết đúng từ nghe được', y: ['Không cần đổi dạng từ, không diễn đạt lại.', 'Nghe “<span lang="en">tourists</span>” thì viết “<span lang="en">tourists</span>”.'] },
    { t: 'Soát ngữ pháp', y: ['Đọc lại cả câu với đáp án.', 'Danh từ đếm được số ít mà không có a / an / the thì xem lại, nhiều khả năng cần <b>-s</b>.'], q: ['attract ___ to the area', '→ tourists, not tourist'] },
  ] },
  phai: [
    the('🔀', 'tim', 'Mẹo theo từng dạng', bang(['xanh', 'Table', 'Đọc tiêu đề cột và hàng để biết đang nói tới ô nào.'], ['vang', 'Flow-chart', 'Nghe từ chỉ thứ tự: <span lang="en">first, then, after that, finally</span>.'], ['la', 'Note', 'Bám các tiêu đề nhỏ, băng chuyển ý là sang mục mới.'], ['hong', 'Short answer', 'Xem từ hỏi: Who, Where, When, What kind.'])),
    the('❌', 'hong', 'Lỗi hay gặp', khong('Thêm mạo từ làm vượt giới hạn: đề ONE WORD mà ghi “a student”.', 'Lặp lại từ đã in: “the the street”.', 'Quên -s hoặc -ed vì nghe lướt âm cuối.', 'Tiếc một câu rồi mất ba câu sau.'), 'hong-nhat'),
    the('⭐', 'tim', 'Takeaway', ok('Giới hạn từ → từ loại → từ khóa → viết → soát.', 'Từ cần điền thường là từ thông dụng, nên chính tả là phần phải chắc.')),
  ],
},

/* ───────────── READING ───────────── */
{
  id: 'reading-chien-thuat', nhom: 'reading', mau: 'xanh', anh: 'bai1',
  ten: 'Chiến thuật 60 phút', phu: 'Chia giờ, skim, scan và chọn thứ tự làm',
  tom: 'Không phải một bài 60 phút, mà là ba bài 20 phút.',
  nguon: ['r', 'faq', 'idr', 'bcr'],
  trai: [
    the('⏰', 'tim', 'Chia thời gian', bang(['la', 'Passage 1', '16–18 phút. Dễ nhất, cố ăn trọn.'], ['vang', 'Passage 2', '18–20 phút. Bắt đầu có lập luận, quan điểm.'], ['hong', 'Passage 3', '20–24 phút. Trừu tượng, khó nhất.']) + '<p>Đơn giản hơn: mỗi bài 20 phút. Hết giờ là chuyển bài. Tổng phải nằm trong 60 phút.</p>'),
    the('🔍', 'tim', 'Skim và scan', bang(['xanh', 'Skim', 'Đọc lướt để biết <b>ý chính</b> và bố cục.'], ['vang', 'Scan', 'Quét mắt để tìm <b>vị trí</b>: tên, năm, số, thuật ngữ.'], ['la', 'Đọc kỹ', 'Chỉ đọc kỹ vài câu quanh chỗ tìm được.'])),
  ],
  giua: { t: 'Quy trình cho mỗi bài', phu: 'Lặp lại 3 lần', nhan: '✨ Mẹo', buoc: [
    { t: 'Nhìn tổng thể', y: ['Đọc tiêu đề, phụ đề, hình và chú thích.', 'Lướt câu đầu mỗi đoạn để nắm bố cục.'] },
    { t: 'Xem các dạng câu hỏi', y: ['Dạng nào theo thứ tự bài thì làm lần lượt từ trên xuống.', 'Matching Information nên để sau, khi đã quen bài.'], vi: true, q: ['Đọc câu hỏi trước để có mục đích đọc.'] },
    { t: 'Scan tìm vị trí', y: ['Chọn từ khóa khó đổi: tên riêng, năm, con số.', 'Nhớ rằng phần còn lại thường bị paraphrase.'] },
    { t: 'Đọc kỹ rồi trả lời', y: ['Đọc câu trước và câu sau, không chỉ câu có từ khóa.', 'Trả lời theo bài, không theo kiến thức của mình.'] },
    { t: 'Kẹt thì bỏ qua', y: ['Trung bình 1,5 phút mỗi câu. Quá giờ thì đánh dấu rồi đi tiếp.', 'Cuối 20 phút, câu nào còn trống thì đoán.'], vi: true, q: ['Mỗi câu đều 1 điểm, câu khó không đáng giá hơn câu dễ.'] },
  ] },
  phai: [
    the('🧭', 'tim', 'Dạng nào theo thứ tự bài?', bang(['la', 'Có', 'Multiple choice, Sentence endings, Sentence completion, Short answer. IDP cho biết True / False / Not Given cũng vậy.'], ['vang', 'Gom một chỗ', 'Summary, note, table, flow-chart, diagram: có thể lộn thứ tự nhưng thường nằm trong một phần bài.'], ['hong', 'Đừng trông chờ', 'Matching information, Matching features.'])),
    the('❗', 'hong', 'Đừng quên', ok('Không có thêm giờ chép đáp án.', 'Chép sai chính tả là mất điểm.', 'Không cần hiểu hết mọi từ. Thuật ngữ khó thường được giải thích ngay trong bài.'), 'hong-nhat'),
    the('⭐', 'tim', 'Takeaway', ok('Tìm vị trí trước, đọc kỹ sau.', 'Không đọc lại cả bài cho từng nhóm câu hỏi.', 'Không bỏ trống câu nào.')),
  ],
},
{
  id: 'reading-true-false-not-given', nhom: 'reading', mau: 'hong', anh: 'nghi2',
  ten: 'True / False / Not Given', phu: 'Và cả Yes / No / Not Given',
  tom: 'False là bài nói ngược lại. Not Given là bài không nói đủ để kết luận.',
  nguon: ['r', 'idr'],
  trai: [
    the('🎯', 'tim', 'Phân biệt 3 đáp án', bang(['la', 'TRUE / YES', 'Bài nói <b>cùng ý</b> với câu hỏi.'], ['hong', 'FALSE / NO', 'Bài nói điều <b>trái ngược</b> với câu hỏi.'], ['vang', 'NOT GIVEN', 'Bài <b>không xác nhận cũng không phủ nhận</b>.'])),
    the('⚖️', 'tim', 'T/F/NG khác Y/N/NG?', ul('<b>True / False:</b> hỏi về <b>thông tin</b> trong bài.', '<b>Yes / No:</b> hỏi về <b>quan điểm hoặc khẳng định của người viết</b>.', 'Đề ghi TRUE thì đừng trả lời YES.')),
    the('💡', 'tim', 'Câu hỏi thần chú', '<p>“Câu nào trong bài chứng minh điều này <b>sai</b>?” <mark>Chỉ ra được thì là False. Không chỉ ra được thì là Not Given.</mark></p>', 'kem'),
  ],
  giua: { t: 'Quy trình làm bài', phu: 'Mỗi câu không quá 1,5 phút', nhan: 'Từ dễ gài bẫy', buoc: [
    { t: 'Tìm ý bị kiểm tra trong câu', y: ['Tách câu hỏi thành: ai, làm gì, khi nào, bao nhiêu.', 'Khoanh từ giới hạn nghĩa.'], q: ['all / most / some / only', 'always / often / never', 'first / main / more than'] },
    { t: 'Scan tìm vị trí', y: ['Các câu thường theo thứ tự bài, nên đáp án câu 2 thường nằm sau câu 1.'] },
    { t: 'So từng mảnh nghĩa', y: ['So cả câu, không chỉ so từ khóa.', 'Từ khác nhau nhưng nghĩa giống vẫn là True.'] },
    { t: 'Quyết định', y: ['Khớp hết: True.', 'Có mảnh trái ngược: False.', 'Thiếu mảnh thông tin: Not Given.'] },
    { t: 'Không tìm ra thì đừng sa lầy', y: ['Tìm đúng khu vực rồi mà vẫn không thấy ý đó, Not Given là ứng viên mạnh.', 'Chọn rồi đi tiếp.'] },
  ] },
  phai: [
    the('🪤', 'hong', 'Bẫy hay gặp', so('<b>Dùng kiến thức riêng.</b> Ngoài đời đúng nhưng bài không nói thì vẫn là Not Given.', '<b>So sánh tự chế.</b> Bài nói A tốt, câu hỏi nói A tốt hơn B.', '<b>Nhân quả tự chế.</b> Bài nói hai việc cùng xảy ra, câu hỏi nói việc này gây ra việc kia.', '<b>Nhảy mức độ.</b> Bài nói “some”, câu hỏi nói “all”.')),
    the('⭐', 'tim', 'Takeaway', ok('False cần bằng chứng trái ngược.', 'Not Given là thiếu bằng chứng, không phải “hơi sai”.', 'Chỉ tin vào những gì viết trong bài.')),
  ],
  quiz: {
    t: 'Thử 5 câu True / False / Not Given',
    doan: 'The Halden Library opened in 1962 and was extended twenty years later. Today it lends around 40,000 books a year, fewer than it did in the 1990s, although the number of visitors has risen steadily since a free study area was added in 2015.',
    chon: ['True', 'False', 'Not Given'],
    cau: [
      ['The library was made larger in the 1980s.', 0, 'Mở năm 1962, mở rộng sau 20 năm, tức 1982. “Extended” = “made larger”.'],
      ['The library lends more books now than it did in the 1990s.', 1, 'Bài nói “fewer than it did in the 1990s”, trái ngược hoàn toàn.'],
      ['Most of the library’s visitors are students.', 2, 'Có khu tự học, nhưng bài không nói khách là ai.'],
      ['Visitor numbers have fallen since 2015.', 1, 'Bài nói “has risen steadily”.'],
      ['The study area is the most popular part of the library.', 2, 'Bài không so sánh khu tự học với khu nào khác.'],
    ],
  },
},
{
  id: 'reading-matching-information', nhom: 'reading', mau: 'la', anh: 'laptop',
  ten: 'Matching Information & Features', phu: 'Tìm đoạn chứa thông tin và ghép tên với ý',
  tom: 'Hai dạng dễ ngốn giờ nhất. Làm sau cùng và làm gộp.',
  nguon: ['r', 'idr'],
  trai: [
    the('🎯', 'tim', 'Hai dạng này khác gì nhau?', bang(['xanh', 'Matching information', 'Thông tin này nằm ở <b>đoạn nào</b> (A, B, C…)?'], ['vang', 'Matching features', 'Ý này thuộc về <b>ai / cái gì</b> (nhà khoa học, năm, phát minh…)?'])),
    the('⚖️', 'tim', 'Khác Matching Headings', ul('<b>Headings:</b> ý chính của cả đoạn.', '<b>Information:</b> một chi tiết cụ thể, có thể nằm ở giữa đoạn.', 'Vì vậy đọc mỗi câu đầu đoạn là không đủ.')),
    the('📌', 'hong', 'Luật cần nhớ', ok('Chỉ được dùng lại một chữ cái khi đề ghi <span lang="en">“You may use any letter more than once”</span>.', 'Có đoạn hoặc có lựa chọn có thể không dùng tới.', 'Câu hỏi không chắc theo thứ tự bài.'), 'hong-nhat'),
  ],
  giua: { t: 'Quy trình làm bài', phu: 'Đọc bài một lần, dò nhiều câu', nhan: 'Loại thông tin hay hỏi', buoc: [
    { t: 'Để dạng này làm sau', y: ['Làm các dạng theo thứ tự trước, lúc đó bạn đã nhớ sơ sơ đoạn nào nói gì.'] },
    { t: 'Đọc hết các câu hỏi', y: ['Gạch danh từ đứng đầu, nó cho biết phải tìm loại thông tin gì.'], q: ['a reason for …', 'an example of …', 'a comparison of …', 'a description of how …', 'a prediction about …'] },
    { t: 'Đi lần lượt từng đoạn', y: ['Đọc đoạn A rồi hỏi: đoạn này trả lời được câu nào?', 'Cách này đỡ hơn là cầm từng câu đi quét cả bài.'] },
    { t: 'Features: khoanh mọi tên riêng', y: ['Quét tên trong bài và khoanh lại hết, một tên có thể xuất hiện nhiều chỗ.', 'Đọc kỹ câu quanh mỗi tên rồi tìm ý khớp.', 'Lần sau có thể chỉ gọi bằng họ, <b>he</b>, <b>she</b> hoặc <b>the researcher</b>.'] },
    { t: 'Kiểm lại câu còn trống', y: ['Ưu tiên những đoạn, những tên chưa được chọn.', 'Hết giờ thì đoán.'] },
  ] },
  phai: [
    the('🔁', 'tim', 'Dấu hiệu nhận ra', bang(['xanh', 'Lý do', en('because, due to, as a result of')], ['vang', 'Ví dụ', en('for instance, such as, one case is')], ['la', 'So sánh', en('whereas, unlike, more than, similar to')], ['hong', 'Ý kiến', en('argues, claims, believes, according to')], ['tim', 'Dự đoán', en('will, is likely to, is expected to')])),
    the('⭐', 'tim', 'Takeaway', ok('Biết mình tìm <b>loại</b> thông tin gì trước khi tìm từ.', 'Đi theo đoạn, không đi theo câu hỏi.', 'Không để dạng này ăn mất giờ của câu dễ.')),
  ],
},
{
  id: 'reading-multiple-choice-sentence-endings', nhom: 'reading', mau: 'tim', anh: 'nghi',
  ten: 'Multiple Choice & Sentence Endings', phu: 'Reading: chọn đáp án và nối nửa câu',
  tom: 'Đọc bài trước, nhìn đáp án sau. Đáp án sai được viết để nghe rất hợp lý.',
  nguon: ['r', 'faq', 'idr'],
  trai: [
    the('🎯', 'tim', 'Hai dạng này là gì?', ul('<b>Multiple choice:</b> chọn 1 trong 4. Có khi chọn nhiều đáp án từ danh sách dài hơn.', '<b>Sentence endings:</b> nối nửa đầu câu với nửa sau. Luôn <b>thừa</b> nửa sau.', 'Cả hai đều đi <b>theo thứ tự bài</b>.')),
    the('💡', 'tim', 'Tư duy cốt lõi', '<p>Tự trả lời bằng lời của mình <mark>trước</mark>, rồi mới tìm đáp án giống nhất. Nhìn đáp án trước rất dễ bị dắt mũi.</p>', 'kem'),
  ],
  giua: { t: 'Quy trình làm bài', phu: '5 bước', nhan: '✨ Mẹo', buoc: [
    { t: 'Đọc câu hỏi hoặc nửa đầu câu', y: ['Gạch từ khóa, chưa đọc kỹ các đáp án.', 'Xem đề yêu cầu chọn mấy đáp án.'] },
    { t: 'Tìm vị trí trong bài', y: ['Bắt đầu từ chỗ câu trước vừa kết thúc, không quay lại đầu bài.'] },
    { t: 'Đọc kỹ cả cụm câu', y: ['Đọc tới khi hết ý, chú ý chỗ có <b>but, however, although</b>.', 'Tự tóm lại câu trả lời.'] },
    { t: 'Loại dần đáp án', y: ['Mỗi đáp án bị loại phải có lý do.', 'Còn 2 cái thì so chúng khác nhau ở từ nào, rồi kiểm tra đúng từ đó trong bài.'] },
    { t: 'Endings: lọc bằng ngữ pháp', y: ['Nửa sau phải ghép được về ngữ pháp với nửa đầu.', 'Ngữ pháp chỉ để loại bớt, nghĩa mới là cái quyết định.'], vi: true, q: ['Ghép xong đọc lại cả câu: bài có nói đúng ý này không?'] },
  ] },
  phai: [
    the('🪤', 'hong', 'Đáp án sai thường là', so('<b>Đúng từ, sai ý:</b> chép từ trong bài nhưng đổi quan hệ.', '<b>Đúng sự thật nhưng không trả lời câu hỏi.</b>', '<b>Quá tuyệt đối:</b> all, never, the only.', '<b>Nghe hợp lý nhưng bài không nói.</b>')),
    the('📚', 'tim', 'Câu hỏi về cả bài', ul('Dạng “<span lang="en">What is the writer’s main purpose?</span>” nên làm cuối cùng.', 'Đáp án đúng bao được cả bài, không chỉ một đoạn.')),
    the('⭐', 'tim', 'Takeaway', ok('Tự trả lời trước, chọn sau.', 'Đi theo thứ tự bài.', 'Loại đáp án phải có bằng chứng.')),
  ],
},
{
  id: 'reading-dien-tu', nhom: 'reading', mau: 'vang', anh: 'tour5',
  ten: 'Reading điền từ', phu: 'Summary, note, table, flow-chart, diagram, sentence, short answer',
  tom: 'Đáp án nằm sẵn trong bài. Chép đúng nguyên văn là có điểm.',
  nguon: ['r', 'faq', 'idr'],
  trai: [
    the('🎯', 'tim', 'Có 2 kiểu', bang(['la', 'Lấy từ trong bài', 'Chép <b>nguyên văn</b>, không đổi dạng từ.'], ['xanh', 'Chọn từ danh sách', 'Ghi chữ cái. Từ trong danh sách thường là từ đồng nghĩa với bài.'])),
    the('📏', 'hong', 'Luật đếm từ', ok('Vượt giới hạn là mất điểm.', 'Từ có gạch nối (<span lang="en">check-in</span>) tính là 1 từ.', 'Số viết bằng chữ số hay bằng chữ đều được.', 'Chép sai chính tả là mất điểm.')),
    the('🧭', 'tim', 'Tìm ở đâu?', bang(['la', 'Sentence, short answer', 'Theo thứ tự bài.'], ['vang', 'Summary, note, table, flow-chart, diagram', 'Có thể lộn thứ tự, nhưng thường gom ở một phần bài.'])),
  ],
  giua: { t: 'Quy trình làm bài', phu: '5 bước', nhan: 'Ví dụ', buoc: [
    { t: 'Đọc yêu cầu', y: ['Khoanh giới hạn từ.', 'Xem lấy từ trong bài hay từ danh sách.'] },
    { t: 'Đọc hết phần cần điền', y: ['Summary thường có tiêu đề, dùng nó để tìm đúng khu vực trong bài.', 'Hiểu ý chung trước khi điền ô đầu tiên.'] },
    { t: 'Đoán từ loại và nghĩa', y: ['Nhìn chữ trước và sau ô trống.', 'Cần danh từ, động từ hay tính từ? Số ít hay số nhiều?'], q: ['a range of ___', '→ plural noun'] },
    { t: 'Tìm câu tương ứng', y: ['Câu trong đề là bản paraphrase của câu trong bài.', 'Từ cần điền giữ nguyên, các từ xung quanh bị đổi.'] },
    { t: 'Điền rồi đọc lại', y: ['Câu có đúng ngữ pháp không?', 'Có lặp lại từ đã in sẵn không?', 'So lại chính tả với bài từng chữ một.'] },
  ] },
  phai: [
    the('🔁', 'tim', 'Ví dụ tìm từ', `<p><b>Trong bài:</b> ${en('Engineers cooled the turbines with seawater to stop them overheating.')}</p><p><b>Đề (ONE WORD):</b> ${en('To prevent damage from heat, ___ was used on the turbines.')}</p><p class="dung"><b>✅ seawater</b>: “stop overheating” đã đổi thành “prevent damage from heat”, còn đáp án giữ nguyên.</p>`),
    the('🧩', 'tim', 'Mẹo theo từng dạng', bang(['xanh', 'Diagram', 'Xem tiêu đề và mũi tên, rồi bám từ chỉ vị trí: <span lang="en">above, beneath, attached to</span>.'], ['vang', 'Flow-chart', 'Bám từ chỉ trình tự: <span lang="en">then, once, after, finally</span>.'], ['la', 'Table', 'Tiêu đề cột cho biết loại thông tin.'], ['hong', 'Short answer', 'Trả lời ngắn, không viết cả câu.'])),
    the('⭐', 'tim', 'Takeaway', ok('Tìm khu vực → đoán từ loại → tìm paraphrase → chép nguyên văn.', 'Phải tự đổi dạng từ thì có thể bạn đang tìm sai từ.')),
  ],
},
{
  id: 'reading-chua-bai', nhom: 'reading', mau: 'xanh', anh: 'viet',
  ten: 'Vắt kiệt một bài Reading', phu: 'Chữa bài sau khi làm xong, không chỉ tra từ mới',
  tom: 'Làm xong mới là một nửa. Nửa còn lại là chữa bài.',
  nguon: ['th0', 'th1', 'th2', 'th3', 'th4'],
  trai: [
    the('🤔', 'tim', 'Sao chỉ tra từ mới thì chậm?', '<p>Tra từ cho bạn biết nghĩa. Nó không cho biết <mark>vì sao bạn chọn sai</mark>, nên bài sau vẫn sai kiểu đó.</p>'),
    the('🧩', 'hong', 'Sai vì đâu?', bang(['hong', 'Không hiểu câu', 'Câu dài, nhiều mệnh đề. Tìm chủ ngữ và động từ chính trước.'], ['vang', 'Dính bẫy', 'Thấy chữ giống đề là chọn. Đáp án thường nói cùng ý bằng chữ khác.'], ['xanh', 'Đọc lướt', 'Tìm đúng chỗ rồi nhưng bỏ sót một chữ như <span lang="en">only, some, not</span>.'], ['la', 'Hết giờ', 'Ghi lại câu nào đã ngốn giờ. Xem note <a href="#/reading-chien-thuat">Chiến thuật 60 phút</a>.'])),
    the('📒', 'tim', 'Ghi vào đâu?', ul('Câu sai: <a href="#/nhat-ky/on/cau">Sổ câu sai</a>', 'Cặp chữ: <a href="#/nhat-ky/on/pp">Sổ paraphrase</a>', 'Lỗi của cả buổi: <a href="#/nhat-ky/ghi">Ghi kết quả</a>') + '<p>Ghi rồi thì trang tự nhắc lại trong Ôn 10 phút.</p>'),
  ],
  giua: { t: '6 bước chữa một bài', phu: 'Làm ngay khi còn nhớ mình đã nghĩ gì', nhan: '✨ Mẹo', buoc: [
    { t: 'Mổ từng câu sai', y: ['Tìm đúng câu trong bài chứa đáp án.', 'Viết một dòng: mình sai vì đâu?'], vi: true, q: ['Chưa chỉ ra được câu chứa đáp án thì chưa chữa xong.'] },
    { t: 'Chữa cả câu đoán đúng', y: ['Câu đúng nhờ đoán thì chữa y như câu sai.'], vi: true, q: ['Lúc làm bài, chấm một dấu cạnh câu mình đoán.'] },
    { t: 'Gom cặp paraphrase', y: ['Chữ trong đề đi với chữ nào trong bài?', 'Lấy 5–10 cặp mỗi bài, chép cả câu chứ không chép từ lẻ.'], vi: true, q: ['Từ mới chỉ lấy trong câu chứa đáp án. Các từ khác bỏ qua được.'] },
    { t: 'Dùng lại ngay', y: ['Tóm tắt một đoạn bằng tiếng Anh, dùng vài cụm vừa gom.', 'Giữ lại vài cụm hợp với bài Writing.'], vi: true, q: ['2–3 câu là đủ.'] },
    { t: 'Làm lại bài cũ', y: ['3 ngày sau làm lại, không nhìn đáp án.', 'Còn sai thì 1–2 tuần sau làm thêm lần nữa.'], vi: true, q: ['Câu vẫn sai ở lần hai mới là chỗ yếu thật.'] },
    { t: 'Cuối tuần gom lỗi', y: ['Bạn hay mất điểm ở dạng nào: T/F/NG, Matching hay Multiple choice?', 'Tuần sau luyện riêng dạng đó.'], vi: true, q: ['<a href="#/nhat-ky/tong-ket">Tổng kết tuần</a> đếm giúp bạn, nếu bạn có ghi kết quả.'] },
  ] },
  phai: [
    the('🔬', 'tim', 'Ví dụ: mổ một câu', bang(['xanh', 'Bài đọc', en('Although early trials went well, the device was never sold outside Japan.')], ['vang', 'Đề', en('The device was available in several countries.')], ['hong', 'Bạn chọn', 'NOT GIVEN'], ['la', 'Đáp án', 'FALSE']) + '<p><b>Sai vì:</b> không thấy chữ <span lang="en">countries</span> trong bài nên tưởng bài không nhắc tới.</p><p><b>Cặp cần ghi:</b> ' + en('available') + ' ↔ ' + en('sold') + '. Còn ' + en('never outside Japan') + ' nói ngược lại ' + en('several countries') + '.</p>'),
    the('❗', 'hong', 'Đừng làm', khong('Chép hết từ mới trong bài.', 'Đọc lời giải, gật đầu rồi sang bài khác.', 'Làm thêm đề mới khi bài cũ chưa chữa.'), 'hong-nhat'),
    the('⭐', 'tim', 'Takeaway', ok('Một bài chữa kỹ đáng hơn vài bài làm rồi bỏ.', 'Thấy nhiều việc quá thì tối nay chữa kỹ đúng 1 passage.')),
  ],
},

/* ───────────── WRITING ───────────── */
{
  id: 'writing-task-1-bieu-do', nhom: 'writing', mau: 'xanh', anh: 'bai3',
  ten: 'Writing Task 1: Biểu đồ', phu: 'Line graph, bar chart, pie chart, table',
  tom: 'Overview rõ xu hướng, body gom nhóm và so sánh bằng số liệu.',
  nguon: ['w', 'wk', 'wb', 't1', 'bcw', 'faq'],
  trai: [
    the('🎯', 'tim', 'Đề muốn gì?', ul('Viết ít nhất <b>150 từ</b>, khoảng 20 phút.', 'Chọn đặc điểm chính, báo cáo số liệu chính xác và <b>so sánh</b>.', '<b>Không</b> nêu ý kiến, <b>không</b> đoán nguyên nhân ngoài số liệu.')),
    the('👑', 'hong', 'Overview là bắt buộc', '<p>British Council nói rõ: <mark>không có overview thì Task Achievement không vượt quá band 5</mark>.</p>' + ul('1–2 câu, nêu xu hướng hoặc điểm nổi bật nhất.', 'Không đưa số liệu cụ thể vào overview.', 'Nên đặt ngay sau mở bài để không bị quên.'), 'hong-nhat'),
  ],
  giua: { t: 'Quy trình 20 phút', phu: 'Mốc giờ là gợi ý, chỉnh theo tốc độ của bạn', nhan: 'Mẫu câu', buoc: [
    { t: 'Phân tích', en: '3 phút', y: ['Biểu đồ đo cái gì, đơn vị gì, thời gian nào?', 'Có thay đổi theo thời gian không, hay chỉ so sánh một thời điểm?', 'Tìm cao nhất, thấp nhất, tăng hoặc giảm mạnh nhất, điểm giao nhau.'] },
    { t: 'Mở bài', en: '2 phút', y: ['1 câu paraphrase đề bài. Đừng chép nguyên câu của đề.'], q: ['The line graph compares … in three countries between 2000 and 2020.'] },
    { t: 'Overview', en: '3 phút', y: ['Nêu 2 ý lớn nhất.', 'Tự hỏi: chỉ được nói 1 câu về biểu đồ này thì nói gì?'], q: ['Overall, … rose, while … fell.', 'It is also clear that … remained the highest throughout.'] },
    { t: '2 đoạn body', en: '9 phút', y: ['Gom nhóm có lý do: nhóm tăng và nhóm giảm, hoặc nhóm cao và nhóm thấp.', 'Mỗi ý kèm số liệu, và so sánh các nhóm với nhau.', 'Không tả hết từng con số.'], q: ['… rose from 20% to 45%.', '… was twice as high as …', '…, whereas … stood at only 10%.'] },
    { t: 'Soát lại', en: '3 phút', html: ok('Số liệu và đơn vị đúng chưa?', 'Thì động từ khớp với mốc thời gian chưa?', 'Đủ 150 từ chưa?', 'Có câu nào lỡ giải thích nguyên nhân không?') },
  ] },
  phai: [
    the('📈', 'tim', 'Từ vựng xu hướng', bang(['la', 'Tăng', en('rise, increase, grow, climb')], ['hong', 'Giảm', en('fall, decrease, decline, drop')], ['vang', 'Đứng yên', en('remain stable, level off')], ['xanh', 'Dao động', en('fluctuate')], ['tim', 'Mức độ', en('slightly, gradually, steadily, sharply, dramatically')])),
    the('🧩', 'tim', 'Nhìn gì ở từng loại?', bang(['xanh', 'Line graph', 'Điểm đầu, điểm cuối, xu hướng, chỗ cắt nhau.'], ['vang', 'Bar chart', 'So độ lớn giữa các nhóm.'], ['hong', 'Pie chart', 'Phần lớn nhất, nhỏ nhất, thay đổi tỉ trọng.'], ['la', 'Table', 'Chọn số nổi bật, tuyệt đối không tả hết.'], ['tim', '2 biểu đồ', 'Overview nhắc cả hai, và nối chúng nếu có liên hệ.'])),
    the('❌', 'hong', 'Lỗi hay gặp', khong('<b>the number of</b> + danh từ đếm được, <b>the amount of</b> + không đếm được.', 'Từ 20% lên 45% là tăng <b>25 <span lang="en">percentage points</span></b>, không phải “tăng 25%”.', '“The graph increased” là sai. Thứ tăng là số liệu, không phải biểu đồ.')),
  ],
},
{
  id: 'writing-task-1-process', nhom: 'writing', mau: 'tim', anh: 'bai2',
  ten: 'Writing Task 1: Process', phu: 'Quy trình sản xuất và vòng đời tự nhiên',
  tom: 'Đếm số bước, tìm điểm đầu và điểm cuối, rồi kể đủ các bước.',
  nguon: ['w', 't1', 'bcw', 'wk'],
  trai: [
    the('🎯', 'tim', 'Process là gì?', ul('Sơ đồ mô tả cách làm ra một thứ, cách một thứ hoạt động, hoặc một chu trình tự nhiên.', 'Thường không có số liệu để so sánh.', 'Mọi thông tin cần thiết đều có trong hình. Không cần kiến thức chuyên môn.')),
    the('🔄', 'tim', 'Xác định loại trước', bang(['xanh', 'Thẳng', 'Có điểm đầu và điểm cuối. Ví dụ: làm giấy.'], ['la', 'Vòng tròn', 'Bước cuối nối về bước đầu. Ví dụ: vòng tuần hoàn nước.'])),
    the('🗣️', 'tim', 'Chủ động hay bị động?', ul('Do con người làm: thường dùng <b>bị động</b>. <span lang="en">The clay is heated.</span>', 'Tự nhiên: thường dùng <b>chủ động</b>. <span lang="en">The water evaporates.</span>', 'Đây là thói quen viết phổ biến, không phải luật chấm điểm.')),
  ],
  giua: { t: 'Quy trình viết', phu: '5 bước', nhan: 'Mẫu câu', buoc: [
    { t: 'Đọc sơ đồ', y: ['Tìm bước đầu tiên, có khi không nằm ở góc trái.', 'Đếm số bước, xem có nhánh rẽ hay vòng lặp không.'] },
    { t: 'Mở bài', y: ['1 câu paraphrase đề.'], q: ['The diagram illustrates how … is produced.'] },
    { t: 'Overview', y: ['Nêu số bước, bắt đầu từ đâu, kết thúc ở đâu.', 'Hoặc gom thành 3–4 giai đoạn lớn.'], q: ['Overall, the process consists of six stages, beginning with … and ending with …'] },
    { t: '2 đoạn body', y: ['Chia đôi tại chỗ hợp lý, ví dụ chuẩn bị và hoàn thiện.', 'Kể đủ các bước chính theo thứ tự.', 'Đổi cách nối câu, không dùng “then” mãi.'], q: ['First, … is collected.', 'Once this has been done, …', '…, after which it is …', 'In the final stage, …'] },
    { t: 'Soát lại', html: ok('Có sót bước chính nào không?', 'Đã dùng hiện tại đơn chưa?', 'Danh từ có mạo từ hoặc số nhiều chưa?', 'Đủ 150 từ chưa?') },
  ] },
  phai: [
    the('🔗', 'tim', 'Từ nối trình tự', bang(['tim', 'Bắt đầu', en('First, / To begin with, / The process begins with …')], ['xanh', 'Tiếp theo', en('Next, / After that, / Subsequently,')], ['vang', 'Cùng lúc', en('Meanwhile, / At the same time,')], ['hong', 'Điều kiện', en('Once … / After being heated, …')], ['la', 'Kết thúc', en('Finally, / In the final stage, …')], ['tim', 'Lặp lại', en('The cycle then begins again.')])),
    the('✏️', 'tim', 'Viết lại từ trên hình', bang(['xanh', 'Danh từ → động từ', '<span lang="en">storage → is stored, delivery → is delivered</span>'], ['vang', 'Thêm mục đích', '<span lang="en">to remove water, so that it hardens</span>'], ['la', 'Mệnh đề quan hệ', '<span lang="en">…, which is then cut into bricks</span>'])),
    the('⭐', 'tim', 'Takeaway', ok('Overview của process là số bước, điểm đầu và điểm cuối.', 'Không thêm bước hay lý do không có trong hình.', 'Hiện tại đơn là thì chính.')),
  ],
},
{
  id: 'writing-task-1-letter', nhom: 'writing', mau: 'vang', anh: 'viet',
  ten: 'Writing Task 1: Letter', phu: 'Dành cho General Training',
  tom: 'Đủ 3 gạch đầu dòng, đúng giọng với người nhận.',
  nguon: ['gt', 'wk', 'wb', 'bcw'],
  trai: [
    the('🎯', 'tim', 'Đề muốn gì?', ul('Viết thư ít nhất <b>150 từ</b>, khoảng 20 phút.', 'Đề cho một tình huống và <b>3 gạch đầu dòng</b>.', 'Giọng thư: thân mật, bán trang trọng hoặc trang trọng.', 'Không cần ghi địa chỉ ở đầu thư.')),
    the('💡', 'tim', 'Tư duy cốt lõi', '<p>Trước khi viết, trả lời 2 câu: <mark>Viết cho ai?</mark> và <mark>Viết để làm gì?</mark> Hai câu này quyết định toàn bộ giọng văn.</p>', 'kem'),
  ],
  giua: { t: 'Quy trình viết', phu: '5 bước', nhan: 'Mẫu câu', buoc: [
    { t: 'Chọn giọng', y: ['Bạn bè: thân mật.', 'Người quen biết trong công việc: bán trang trọng.', 'Người lạ, công ty, cơ quan: trang trọng.'] },
    { t: 'Nêu mục đích ngay câu đầu', y: ['Người đọc phải hiểu vì sao bạn viết trong 1–2 câu đầu.'], q: ['I am writing to complain about …', 'I am writing to enquire about …', 'Just a quick note to say …'] },
    { t: 'Mỗi gạch đầu dòng một đoạn', y: ['Trả lời đủ cả 3 ý, thiếu một ý là mất điểm nặng.', 'Mỗi ý thêm 1–2 chi tiết tự nghĩ ra cho hợp tình huống.', 'Viết thành câu hoàn chỉnh, không gạch đầu dòng.'] },
    { t: 'Kết thư', y: ['Nói rõ bạn mong điều gì tiếp theo.'], q: ['I look forward to hearing from you.', 'Let me know what you think!'] },
    { t: 'Soát lại', html: ok('Đủ 3 ý chưa?', 'Giọng có nhất quán từ đầu đến cuối không?', 'Lời chào và lời kết có khớp nhau không?', 'Đủ 150 từ chưa?') },
  ] },
  phai: [
    the('💌', 'tim', 'Chào và kết cho khớp', bang(['hong', 'Không biết tên', en('Dear Sir or Madam, … Yours faithfully,')], ['xanh', 'Biết tên, trang trọng', en('Dear Ms Brown, … Yours sincerely,')], ['la', 'Bạn bè', en('Dear John, … Best wishes,')])),
    the('🔀', 'tim', 'Đổi giọng', bang(['xanh', 'Trang trọng', en('I would be grateful if you could …')], ['la', 'Thân mật', en('Could you … ?')], ['xanh', 'Trang trọng', en('I apologise for the inconvenience.')], ['la', 'Thân mật', en('Sorry about the mess!')])),
    the('❌', 'hong', 'Lỗi hay gặp', khong('Đang trang trọng lại chen <span lang="en">“gonna”</span>, <span lang="en">“wanna”</span>.', 'Viết một ý rất dài, hai ý còn lại một câu.', 'Không nói rõ mục đích thư.'), 'hong-nhat'),
  ],
},
{
  id: 'writing-task-2-dang-de', nhom: 'writing', mau: 'la', anh: 'tour4',
  ten: 'Writing Task 2: Dạng đề & bố cục', phu: 'Đọc đúng câu hỏi rồi mới viết',
  tom: 'Trả lời đúng và đủ câu hỏi quan trọng hơn mọi template.',
  nguon: ['w', 't2', 'wk', 'wb', 'bcw', 'faq'],
  trai: [
    the('🎯', 'tim', 'Đề muốn gì?', ul('Ít nhất <b>250 từ</b>, khoảng 40 phút, điểm nặng gấp đôi Task 1.', 'Có <b>quan điểm rõ</b>, có lý do và ví dụ.', 'Ví dụ lấy từ trải nghiệm của bạn vẫn được.')),
    the('🚫', 'hong', 'Đừng học thuộc bài mẫu', '<p>IELTS cảnh báo bài viết rập khuôn sẽ không trả lời đúng đề. Bài bị chứng minh là <mark>học thuộc hoàn toàn</mark> có thể nhận band 0.</p><p>Học cách phân tích đề và cách phát triển ý thì được, thuộc lòng cả bài thì không.</p>', 'hong-nhat'),
    the('📏', 'tim', 'Viết thiếu từ có sao không?', '<p>FAQ của IELTS nói không trừ điểm trực tiếp, còn British Council nói có phạt. Dù theo nguồn nào, bài ngắn cũng thiếu ý và khó lên band. <b>Nhắm 260–290 từ.</b></p>'),
  ],
  giua: { t: 'Quy trình 40 phút', phu: 'Mốc giờ là gợi ý, chỉnh theo tốc độ của bạn', nhan: 'Mẫu câu', buoc: [
    { t: 'Mổ đề', en: '3 phút', y: ['Đề có mấy câu hỏi? Phải trả lời <b>hết</b>.', 'Gạch chủ đề, phạm vi và từ hỏi (extent, why, outweigh…).'] },
    { t: 'Chọn phe và lập dàn ý', en: '5 phút', y: ['Chốt quan điểm trước khi viết.', 'Mỗi đoạn body một ý chính, kèm lý do và ví dụ.', 'Bí ý thì dùng tờ Inversion Thinking.'] },
    { t: 'Mở bài', en: '4 phút', y: ['1 câu paraphrase đề, 1 câu nêu quan điểm.', 'Khoảng 40–50 từ là đủ.'], q: ['While some people believe that …, I would argue that …'] },
    { t: '2 đoạn body', en: '20 phút', y: ['Câu chủ đề → giải thích → ví dụ → hệ quả.', 'Mỗi đoạn khoảng 80–90 từ.', 'Một ý phát triển sâu tốt hơn ba ý liệt kê.'], q: ['The main reason is that …', 'This means that …', 'For example, …', 'As a result, …'] },
    { t: 'Kết bài và soát lại', en: '8 phút', y: ['Nhắc lại quan điểm và ý chính, không thêm ý mới.', 'Soát: chia động từ, số ít số nhiều, mạo từ, chính tả.'], q: ['In conclusion, although …, I believe …'] },
  ] },
  phai: [
    the('🧩', 'tim', 'Dạng đề và việc phải làm', bang(['xanh', 'Agree / disagree', 'Nói rõ đồng ý tới mức nào và giữ một lập trường.'], ['vang', 'Discuss both views', 'Bàn <b>cả hai</b> phía <b>và</b> nêu ý kiến của mình.'], ['la', 'Do advantages outweigh?', 'Nêu cả hai mặt rồi <b>kết luận bên nào nặng hơn</b>.'], ['hong', 'Causes / solutions', 'Mỗi giải pháp nên khớp với một nguyên nhân.'], ['tim', 'Two-part question', 'Mỗi câu hỏi một đoạn body.'], ['xanh', 'Positive or negative?', 'Chọn một phía và giải thích vì sao.'])),
    the('🪤', 'hong', 'Lạc đề kiểu này', khong('Đề hỏi <b>outweigh</b> mà chỉ liệt kê ưu và nhược, không kết luận.', 'Đề hỏi ai nên trả tiền mà đi kể vấn đề của viện dưỡng lão.', 'Đề hai câu hỏi mà chỉ trả lời một.', 'Mở bài đồng ý, kết bài lại trung lập.')),
    the('⭐', 'tim', 'Takeaway', ok('Đếm số câu hỏi trong đề trước tiên.', 'Quan điểm nhất quán từ mở bài đến kết bài.', 'Mỗi đoạn một ý chính, phát triển tới nơi.')),
  ],
},
{
  id: 'writing-tieu-chi', nhom: 'writing', mau: 'hong', anh: 'bai5',
  ten: '4 tiêu chí chấm Writing', phu: 'Band 6 khác band 7 ở đâu?',
  tom: 'Giám khảo chấm theo 4 cột bằng nhau. Biết cột nào yếu thì sửa cột đó.',
  nguon: ['wb', 'wk', 'bcd', 'faq'],
  trai: [
    the('🎯', 'tim', 'Chấm thế nào?', ul('4 tiêu chí, mỗi tiêu chí <b>25%</b> trong từng task.', 'Task 2 nặng gấp đôi Task 1.', 'Muốn đạt band nào thì phải khớp <b>trọn vẹn</b> các điểm tốt của band đó.')),
    the('🚨', 'hong', 'Bị phạt khi', khong('Lạc đề.', 'Viết gạch đầu dòng hoặc viết kiểu ghi chú.', 'Đạo văn.', 'Học thuộc bài mẫu.', 'Chép lại đề: phần chép không được tính.'), 'hong-nhat'),
    the('💡', 'tim', 'Từ vựng “xịn” không cứu bài', '<p>Dùng từ hiếm mà sai thì vẫn bị tính lỗi. <mark>Đúng và tự nhiên</mark> quan trọng hơn lạ.</p>', 'kem'),
  ],
  giua: { t: 'Từ band 6 lên band 7', phu: 'Tóm tắt từ bảng mô tả band chính thức', nhan: 'Làm gì để lên 7', buoc: [
    { t: 'Trả lời đề', en: 'Task Achievement / Response', y: ['<b>Band 6:</b> có trả lời các phần chính, nhưng có ý chưa phát triển đủ hoặc kết luận chưa rõ.', '<b>Band 7:</b> quan điểm rõ và được phát triển, ý chính được mở rộng và có dẫn chứng.', '<b>Task 1:</b> band 6 mới “cố gắng” viết overview, band 7 overview rõ và số liệu được phân nhóm.'], vi: true, q: ['Với mỗi ý, tự hỏi “vì sao?” và “ví dụ?”.', 'Tránh nói chung chung.'] },
    { t: 'Mạch lạc', en: 'Coherence & Cohesion', y: ['<b>Band 6:</b> có mạch chung, nhưng từ nối máy móc, đoạn văn đôi khi chưa rõ ý chính.', '<b>Band 7:</b> ý đi tiếp hợp lý từ đầu đến cuối, từ nối đa dạng và linh hoạt.'], vi: true, q: ['Mỗi đoạn một ý chính.', 'Nối bằng <b>this, such, these</b>, không chỉ Firstly, Moreover.'] },
    { t: 'Từ vựng', en: 'Lexical Resource', y: ['<b>Band 6:</b> đủ dùng, nghĩa rõ, nhưng hạn chế hoặc chưa chính xác.', '<b>Band 7:</b> có một số từ ít gặp, để ý collocation, ít lỗi chính tả.'], vi: true, q: ['Học theo cụm: <span lang="en">pose a threat, raise awareness</span>.'] },
    { t: 'Ngữ pháp', en: 'Grammatical Range & Accuracy', y: ['<b>Band 6:</b> có câu đơn và câu phức, nhưng câu phức hay sai.', '<b>Band 7:</b> nhiều kiểu câu phức, <b>câu không lỗi xuất hiện thường xuyên</b>.'], vi: true, q: ['Viết câu phức mình kiểm soát được.', 'Dành 3–5 phút cuối để soát lỗi.'] },
  ] },
  phai: [
    the('🔎', 'tim', 'Dấu hiệu đang ở band 5', khong('Task 1 tả chi tiết máy móc, không có số liệu hoặc không thấy bức tranh chung.', 'Task 2 trả lời thiếu một phần đề.', 'Thiếu chia đoạn hoặc chia không hợp lý.', 'Lặp từ nhiều, câu phức hay hỏng.', 'Lỗi làm người đọc phải dừng lại đoán.')),
    the('✅', 'la', 'Checklist trước khi nộp', ok('Trả lời hết các câu hỏi trong đề.', 'Task 1 có overview, Task 2 có quan điểm.', 'Chia đoạn rõ.', 'Động từ khớp chủ ngữ và đúng thì.', 'Danh từ có a / an / the hoặc -s khi cần.', 'Đủ 150 và 250 từ.')),
  ],
},

/* ───────────── SPEAKING ───────────── */
{
  id: 'speaking-part-1', nhom: 'speaking', mau: 'vang', anh: 'hop1',
  ten: 'Speaking Part 1', phu: 'Hỏi đáp về bản thân, 4–5 phút',
  tom: 'Trả lời thẳng, thêm lý do hoặc chi tiết. Hai tới ba câu là đẹp.',
  nguon: ['s', 'bcs', 'faq', 'sp'],
  trai: [
    the('🎯', 'tim', 'Part 1 là gì?', ul('Giám khảo giới thiệu, kiểm tra giấy tờ, rồi hỏi chuyện quen thuộc.', 'Chủ đề: quê quán, công việc, học tập, sở thích, thói quen.', 'Đây là phần khởi động để bạn quen giọng và bớt run.')),
    the('💡', 'tim', 'Tư duy cốt lõi', '<p>Giám khảo chấm <mark>tiếng Anh của bạn</mark>, không chấm cuộc đời bạn. Câu trả lời đơn giản mà tự nhiên là được.</p>', 'kem'),
    the('🚫', 'hong', 'Đừng học thuộc', '<p>Giám khảo được đào tạo để nhận ra câu học thuộc, và nó có thể kéo điểm xuống. Học <b>ý và cụm từ</b>, không học cả đoạn.</p>', 'hong-nhat'),
  ],
  giua: { t: 'Công thức trả lời', phu: '2–3 câu cho mỗi câu hỏi', nhan: 'Ví dụ', buoc: [
    { t: 'Trả lời thẳng', y: ['Câu đầu phải trả lời đúng câu hỏi.', 'Dùng lại thì của câu hỏi: hỏi quá khứ thì đáp quá khứ.'], q: ['Do you like cooking?', '→ Yes, I do, although I’m not very good at it.'] },
    { t: 'Thêm lý do hoặc chi tiết', y: ['Chọn một: vì sao, khi nào, với ai, bao lâu một lần.'], q: ['→ I usually cook at weekends because I get home late during the week.'] },
    { t: 'Thêm ví dụ hoặc so sánh', y: ['Một ví dụ nhỏ, hoặc so trước đây với bây giờ.'], q: ['→ Last Sunday I tried making pho, and it took me five hours!'] },
    { t: 'Dừng lại', y: ['Đủ ý thì dừng, để giám khảo hỏi tiếp.', 'Bị ngắt lời là chuyện bình thường vì phải giữ giờ.'] },
  ] },
  phai: [
    the('🗣️', 'tim', 'Cụm từ hữu ích', bang(['la', 'Thích', en('I’m really into … / I’m quite keen on …')], ['hong', 'Không thích', en('I’m not a big fan of …')], ['vang', 'Tần suất', en('every now and then / once in a while')], ['xanh', 'Trước và nay', en('I used to …, but these days …')], ['tim', 'Chưa nghĩ tới', en('I’ve never really thought about it, but …')])),
    the('🙋', 'tim', 'Không hiểu câu hỏi?', '<p>Cứ hỏi lại. Ở Part 1, giám khảo có thể <b>nhắc lại câu hỏi</b>. Chỉ đừng hỏi lại mọi câu.</p>' + ok(en('Sorry, could you repeat that, please?'), en('Sorry, what does … mean?'))),
    the('❌', 'hong', 'Lỗi hay gặp', khong('Chỉ đáp “Yes” hoặc “No”.', 'Nói quá dài như Part 2.', 'Nói đều đều như đang đọc bài.', 'Hỏi giám khảo “Tôi nói đúng không?”.')),
  ],
},
{
  id: 'speaking-part-2', nhom: 'speaking', mau: 'xanh', anh: 'lac',
  ten: 'Speaking Part 2', phu: 'Nói một mình tối đa 2 phút theo cue card',
  tom: 'Một phút chuẩn bị ghi từ khóa, hai phút kể một câu chuyện có thật.',
  nguon: ['s', 'bcs', 'faq', 'sp'],
  trai: [
    the('🎯', 'tim', 'Part 2 là gì?', ul('Bạn nhận một thẻ đề có vài gợi ý.', '<b>1 phút</b> chuẩn bị, có giấy và bút chì.', 'Nói tối đa <b>2 phút</b>. Giám khảo ngắt lời nghĩa là hết giờ, không phải bạn nói dở.', 'Sau đó có thể có 1–2 câu hỏi ngắn, trả lời ngắn là được.')),
    the('📝', 'tim', 'Ghi chú thế nào?', ul('Chỉ ghi <b>từ khóa</b>, không viết câu.', 'Ghi trên giấy nháp, không viết lên thẻ đề.', 'Không bắt buộc ghi, nhưng nên dùng hết 1 phút.') + chuoi(['tim', 'Who'], ['hong', 'When'], ['vang', 'Where'], ['xanh', 'What'], ['la', 'Why'])),
    the('💡', 'tim', 'Kể chuyện thật', '<p>Chuyện thật dễ kể trôi chảy hơn chuyện bịa, vì bạn không phải vừa nói vừa nghĩ ra tình tiết. Chuyện hay hay dở <mark>không ảnh hưởng điểm</mark>.</p>', 'kem'),
  ],
  giua: { t: 'Khung bài nói 2 phút', phu: 'Dùng các gợi ý trên thẻ làm dàn ý', nhan: 'Mẫu câu', buoc: [
    { t: 'Mở', en: '10–15 giây', y: ['Nói luôn bạn sẽ kể về ai hoặc cái gì.'], q: ['I’d like to talk about …', 'The person I’ve chosen is …'] },
    { t: 'Bối cảnh', en: '25–30 giây', y: ['Khi nào, ở đâu, với ai.', 'Cho giám khảo một hình ảnh cụ thể.'], q: ['This was about three years ago, when I was …'] },
    { t: 'Diễn biến', en: '40–50 giây', y: ['Kể theo thứ tự thời gian.', 'Đây là chỗ khoe các thì quá khứ.'], q: ['At first, …', 'While I was …, I noticed …', 'It turned out that …'] },
    { t: 'Cảm xúc và ý nghĩa', en: '25–30 giây', y: ['Gợi ý cuối trên thẻ thường hỏi “vì sao”. Đừng để thiếu giờ cho phần này.'], q: ['What I remember most is …', 'The reason it means so much to me is …'] },
    { t: 'Còn giờ thì nối thêm', y: ['So với hiện tại, nói về tương lai, hoặc thêm một chi tiết nhỏ.', 'Nói đúng nội dung trên thẻ, không lái sang đề khác.'], q: ['Looking back, …', 'If I had the chance, I would …'] },
  ] },
  phai: [
    the('🆘', 'tim', 'Bí giữa chừng', bang(['vang', 'Câu giờ', en('Let me think for a second …')], ['xanh', 'Quên từ', en('I can’t remember the exact word, but it’s a kind of …')], ['la', 'Quay lại', en('Going back to what I was saying, …')], ['hong', 'Nói sai', 'Sửa nhanh một lần rồi đi tiếp. Tự sửa là chuyện bình thường.'])),
    the('🗂️', 'tim', 'Một chuyện, nhiều đề', '<p>Chuẩn bị 5–6 chuyện thật rồi xoay theo đề:</p>' + ul('Một người bạn ngưỡng mộ.', 'Một chuyến đi.', 'Một món đồ bạn quý.', 'Một lần khó khăn hoặc thất bại.', 'Một nơi bạn thích.') + '<p>Chuẩn bị <b>ý và từ vựng</b>, không học thuộc lời.</p>'),
    the('❌', 'hong', 'Lỗi hay gặp', khong('Viết cả câu trong 1 phút chuẩn bị rồi ngồi đọc.', 'Trả lời từng gợi ý một câu, 40 giây là hết.', 'Dừng hẳn khi quên từ.')),
  ],
  dongho: [
    'Describe a journey you remember well. You should say: where you went, how you travelled, who you were with, and explain why you remember it so well.',
    'Describe an object that is important to you. You should say: what it is, how you got it, how often you use it, and explain why it is important to you.',
    'Describe a person who taught you something useful. You should say: who the person is, what they taught you, how they taught you, and explain why it was useful.',
    'Describe a time when you had to wait for something. You should say: what you were waiting for, where you were, what you did while waiting, and explain how you felt.',
  ],
},
{
  id: 'speaking-part-3', nhom: 'speaking', mau: 'la', anh: 'hop2',
  ten: 'Speaking Part 3', phu: 'Thảo luận sâu, 4–5 phút',
  tom: 'Nói về xã hội, không chỉ về bản thân. Ý kiến phải có lý do.',
  nguon: ['s', 'bcs', 'faq', 'sp'],
  trai: [
    the('🎯', 'tim', 'Part 3 là gì?', ul('Câu hỏi liên quan tới đề Part 2 nhưng rộng và trừu tượng hơn.', 'Kiểm tra khả năng giải thích ý kiến, phân tích, so sánh và dự đoán.', 'Giám khảo hỏi xoáy thêm là bình thường.')),
    the('🔭', 'tim', 'Zoom từ “tôi” ra “mọi người”', bang(['vang', 'Part 1, 2', en('I like reading because …')], ['la', 'Part 3', en('People tend to read less these days because …')]) + '<p>British Council khuyên dùng lập luận thay vì chỉ kể chuyện cá nhân.</p>'),
    the('💡', 'tim', 'Không có đáp án đúng', '<p>Bạn <mark>không cần đồng ý</mark> với giám khảo. Điểm nằm ở cách bạn diễn đạt và bảo vệ ý kiến.</p>', 'kem'),
  ],
  giua: { t: 'Công thức 4 bước', phu: 'Ý kiến → lý do → ví dụ → mặt khác', nhan: 'Mẫu câu', buoc: [
    { t: 'Nêu ý kiến', y: ['Trả lời thẳng trong câu đầu.', 'Có thể nói “tùy”, miễn là nói rõ tùy vào đâu.'], q: ['I’d say that …', 'I tend to think …', 'It depends on …'] },
    { t: 'Giải thích lý do', y: ['Hỏi mình “vì sao?” hai lần để ý sâu hơn.'], q: ['mainly because …', 'The thing is, …', 'This is partly due to …'] },
    { t: 'Ví dụ ở tầm xã hội', y: ['Lấy ví dụ từ thành phố, thế hệ, ngành nghề, đất nước bạn.', 'Không cần số liệu, và đừng bịa số liệu.'], q: ['In Vietnam, for instance, …', 'Take young people in big cities …'] },
    { t: 'Nhìn mặt kia hoặc kết lại', y: ['Thừa nhận ý ngược rồi quay về ý mình.'], q: ['That said, …', 'While many argue that …, I still believe …'] },
  ] },
  phai: [
    the('🧩', 'tim', 'Loại câu hỏi và cách đáp', bang(['xanh', 'So sánh', en('whereas / far more … than / in the past …, but now …')], ['vang', 'Dự đoán', en('is likely to / might well / I doubt that …')], ['la', 'Nguyên nhân', en('stems from / leads to / as a result')], ['hong', 'Giải pháp', en('One way would be to … / The government could …')], ['tim', 'Giả định', en('If more people …, there would be …')])),
    the('⏳', 'tim', 'Câu giờ hợp lệ', ok(en('That’s an interesting question. I suppose …'), en('I’m not really sure, but if I had to say, …'), en('Do you mean … or … ?')) + '<p>Ở Part 3, giám khảo có thể <b>nhắc lại hoặc hỏi theo cách khác</b> nếu bạn không hiểu.</p>'),
    the('❌', 'hong', 'Lỗi hay gặp', khong('Trả lời ngắn như Part 1.', 'Chỉ kể chuyện của mình.', 'Khẳng định tuyệt đối: <span lang="en">everyone, always</span>. Thử <span lang="en">tend to, generally</span>.')),
  ],
},
{
  id: 'speaking-tieu-chi', nhom: 'speaking', mau: 'hong', anh: 'quy',
  ten: '4 tiêu chí chấm Speaking', phu: 'Band 6 khác band 7 ở đâu?',
  tom: 'Giọng địa phương không bị trừ điểm. Nói khó hiểu mới bị trừ.',
  nguon: ['sb', 'bcd', 's', 'sp'],
  trai: [
    the('🎯', 'tim', 'Chấm thế nào?', ul('4 tiêu chí, mỗi tiêu chí <b>25%</b>.', 'Điểm tính theo <b>mức trung bình cả 3 phần</b>, hỏng một câu chưa sao.', 'Muốn đạt band nào thì phải khớp trọn các điểm tốt của band đó.')),
    the('🌏', 'tim', 'Chuyện accent', '<p>IELTS nói rõ giọng địa phương nặng <mark>không bị trừ điểm</mark>, và khuyên đừng giả giọng bản xứ. Thứ được chấm là người nghe có hiểu dễ dàng không.</p>', 'kem'),
  ],
  giua: { t: 'Từ band 6 lên band 7', phu: 'Tóm tắt từ bảng mô tả band chính thức', nhan: 'Luyện gì để lên 7', buoc: [
    { t: 'Trôi chảy và mạch lạc', en: 'Fluency & Coherence', y: ['<b>Band 6:</b> chịu nói dài, nhưng đôi lúc mất mạch vì ngập ngừng, lặp hoặc tự sửa.', '<b>Band 7:</b> nói dài không thấy gắng sức. Vẫn có thể ngập ngừng, nhưng không làm đứt mạch.'], vi: true, q: ['Ghi âm 2 phút mỗi ngày, nói lại cùng đề 3 lần.', 'Đổi từ nối, đừng “so… so… so”.'] },
    { t: 'Từ vựng', en: 'Lexical Resource', y: ['<b>Band 6:</b> đủ từ để nói dài, có lúc dùng chưa hợp nhưng vẫn rõ nghĩa.', '<b>Band 7:</b> linh hoạt, có một số từ ít gặp hoặc thành ngữ, biết diễn đạt vòng khi thiếu từ.'], vi: true, q: ['Tập tả một vật mà không gọi tên nó.', 'Học theo cụm, không học từ lẻ.'] },
    { t: 'Ngữ pháp', en: 'Grammatical Range & Accuracy', y: ['<b>Band 6:</b> có câu ngắn và câu phức, câu phức hay sai nhưng vẫn hiểu được.', '<b>Band 7:</b> nhiều cấu trúc, <b>câu không lỗi xuất hiện thường xuyên</b>.'], vi: true, q: ['Nghe lại bản ghi, chỉ săn một loại lỗi mỗi lần.', 'Ưu tiên thì quá khứ và -s ngôi thứ ba.'] },
    { t: 'Phát âm', en: 'Pronunciation', y: ['<b>Band 6:</b> nhìn chung hiểu được, nhưng nhịp và ngữ điệu chưa đều, có từ đọc sai.', '<b>Band 7:</b> có đủ điểm tốt của band 6 và một phần của band 8.', '<b>Band 8:</b> dễ hiểu suốt bài, nhấn và ngữ điệu linh hoạt.'], vi: true, q: ['Rõ âm cuối: -s, -t, -d, -k.', 'Nhấn trọng âm từ và từ quan trọng trong câu.', 'Ngắt theo cụm, đừng nói quá nhanh.'] },
  ] },
  phai: [
    the('🔎', 'tim', 'Dấu hiệu đang ở band 5', khong('Phải nói chậm, lặp hoặc tự sửa nhiều để giữ mạch.', 'Dừng giữa câu để tìm từ đơn giản.', 'Lạm dụng vài từ nối quen thuộc.', 'Câu phức gần như luôn có lỗi.')),
    the('🏠', 'la', 'Tự luyện mỗi ngày 15 phút', so('Chọn 1 đề Part 2, chuẩn bị 1 phút.', 'Nói 2 phút và ghi âm.', 'Nghe lại, ghi 3 lỗi.', 'Nói lại lần nữa, sửa 3 lỗi đó.')),
    the('⭐', 'tim', 'Takeaway', ok('Nói rõ và liền mạch hơn là nói nhanh.', 'Tự nhiên hơn là học thuộc.', 'Sai thì sửa nhanh rồi đi tiếp.')),
  ],
});

/* Thứ tự hiện trên trang và khi bấm bài trước / bài sau */
const XEP = ['toan-canh',
  'listening-section-1', 'listening-section-2', 'listening-section-3', 'listening-section-4', 'listening-map', 'listening-multiple-choice-matching', 'listening-dien-tu',
  'reading-chien-thuat', 'reading-matching-headings', 'reading-true-false-not-given', 'reading-matching-information', 'reading-multiple-choice-sentence-endings', 'reading-dien-tu', 'reading-chua-bai',
  'writing-task-1-bieu-do', 'writing-task-1-map', 'writing-task-1-process', 'writing-task-1-letter', 'writing-task-2-dang-de', 'writing-task-2-inversion', 'writing-tieu-chi',
  'speaking-part-1', 'speaking-part-2', 'speaking-part-3', 'speaking-tieu-chi'];
BAI.sort((a, b) => XEP.indexOf(a.id) - XEP.indexOf(b.id));
