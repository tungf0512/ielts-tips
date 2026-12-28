/* Nhật ký luyện đề: phần đi kèm khi luyện đề ở ielmate.
   Trước khi làm: thẻ nhắc chiến thuật. Làm xong: ghi kết quả và chỗ vướng. Phần ôn lại nằm ở on-tap.js và cac-so.js.
   Mọi thứ lưu trong localStorage của máy người dùng, không gửi đi đâu. */
const KHOA_NK = 'ielts-nhat-ky';
/* phien: các buổi làm đề. loi: lỗi theo khóa `note:bước`, n là số câu sai khi làm đề, lt là số câu sai trong bài luyện, luc là lần sửa cuối.
   bl: số câu sai cao nhất ở từng bước của từng bài luyện (để làm lại không cộng trùng). xoa: mã các mục đã xóa (để gộp bản sao không làm chúng sống lại).
   cau, pp, sua: câu sai, cặp paraphrase, câu sửa Writing tự lưu. on: lịch ôn của các thẻ đó, của cặp có sẵn và của note. tatKho: không trộn cặp có sẵn.
   cd, kh: lựa chọn mục tiêu và lịch học, xem ke-hoach.js. ngayOn: { ngày: [số thẻ đã ôn, số thẻ nhớ] }. tap, nham, px, y: phòng tập, xem phong-tap.js. diem, mo, cb: ngày thi, xem ngay-thi.js */
const docNK = () => { let x = {}; try { x = JSON.parse(localStorage.getItem(KHOA_NK)) || {}; } catch {} return { phien: [], loi: {}, thi: '', bl: {}, xoa: [], chuyen: [], de: [], noi: {}, cau: [], pp: [], sua: [], on: {}, tatKho: false, cd: { mt: {}, gt: false, ngay: [], gio: '20:00', phut: 60, luc: 0 }, kh: null, ngayOn: {}, tap: [], nham: {}, px: {}, y: [], diem: null, mo: {}, cb: { thi: '', da: [] }, ...x }; };
let NK = docNK();
const luuNK = () => { try { localStorage.setItem(KHOA_NK, JSON.stringify(NK)); } catch { return false; } giuDuLieu(); return true; };

const IM = 'https://www.ielmate.com/vi';
/* Mỗi note: [tên dạng, đường dẫn lọc sẵn ở ielmate, [[vướng ở bước i, lần sau làm gì]…] theo đúng thứ tự các bước của note] */
const DANG = {
  'listening-section-1': ['Section 1: form, tên, số', '?skill=listening&sections=1', [
    ['Chưa kịp đọc form, không biết đang chờ loại thông tin gì', 'Trước khi băng chạy, ghi cạnh mỗi ô một chữ: tên, số, ngày, đồ vật.'],
    ['Viết sai tên riêng hoặc nghe nhầm chữ cái', 'Chờ người nói đánh vần rồi mới viết. Tự luyện các cặp A/E/I, G/J, M/N.'],
    ['Sai số, ngày, giờ hoặc giá tiền', 'Viết bằng chữ số. Nghe trọng âm để tách 13 với 30, 15 với 50.'],
    ['Ghi đáp án đầu, không nghe ra người nói đổi ý', 'Nghe thấy actually, no wait, sorry, instead thì gạch đáp án cũ, chờ đáp án mới.'],
    ['Thiếu -s, sai chính tả hoặc quá số từ', 'Dành 20 giây cuối soát ba thứ: số nhiều, chính tả, giới hạn từ.']]],
  'listening-section-2': ['Section 2: một người giới thiệu', '?skill=listening&sections=2', [
    ['Không nắm bối cảnh: ai nói, nói với ai', 'Đọc tiêu đề và câu hỏi đầu để biết đây là tour, sự kiện hay dịch vụ.'],
    ['Nhầm chuyện cũ với hiện tại', 'Nghe used to, before, now, from this year. Đề hầu như luôn hỏi hiện tại.'],
    ['Nhầm thông tin của nhóm người này với nhóm khác', 'Ghi hai cột cho hai nhóm: trẻ em / người lớn, thành viên / khách.'],
    ['Lạc khi người nói hướng dẫn từng việc', 'Bám các từ first, then, once you’ve, after that để biết đang ở việc nào.'],
    ['Bỏ sót quy định hoặc ngoại lệ', 'Nghe except, unless, only if, apart from. Đáp án thường nằm ngay sau.']]],
  'listening-section-3': ['Section 3: thảo luận học thuật', '?skill=listening&sections=3', [
    ['Lẫn giọng, không biết ai nói ý nào', 'Nghe tên và giọng ngay từ 2 câu đầu, ghi chữ cái đầu của tên lên nháp.'],
    ['Không bắt được vấn đề họ đang gặp', 'Nghe the problem is, I’m worried that, the trouble with.'],
    ['Chọn phương án đã bị bác', 'Mỗi phương án nghe tới phản hồi của người kia rồi mới chọn.'],
    ['Không nghe ra họ đồng ý hay không', 'Nghe sau yes, but… Ý thật nằm sau but.'],
    ['Nhầm việc sẽ làm với việc chỉ mới bàn', 'Nghe let’s, I’ll, we’d better ở cuối. Đó mới là quyết định.']]],
  'listening-section-4': ['Section 4: bài giảng', '?skill=listening&sections=4', [
    ['Bị tốc độ cuốn đi ngay từ đầu', 'Dùng thời gian đọc đề để khoanh từ khóa của 3 câu đầu.'],
    ['Lạc ở phần đặc điểm, cách hoạt động', 'Nhìn tiêu đề phụ trong đề. Người nói luôn đi theo đúng thứ tự đó.'],
    ['Không nhận ra paraphrase của lợi ích', 'Đoán trước 2 cách nói khác cho từ khóa trong đề trước khi nghe.'],
    ['Bỏ lỡ đoạn chuyển sang vấn đề', 'Nghe however, unfortunately, one drawback để biết đã sang phần mới.'],
    ['Đuối ở phần cuối', 'Lỡ một câu thì bỏ, nhìn ngay câu kế tiếp. Đừng nhớ lại câu cũ.']]],
  'listening-map': ['Map', '?skill=listening&qt=MAP_DIAGRAM_LABEL', [
    ['Nhìn cả bản đồ, không bám đường đi', 'Đặt chuột ở điểm xuất phát, di theo từng câu nói.'],
    ['Nhầm trái với phải', 'Tưởng tượng mình đang đi. Đi xuống dưới bản đồ thì trái phải bị đảo.'],
    ['Nhầm before, after, opposite, next to', 'Nghe giới từ xong mới nhìn chữ cái. Before the bridge là chưa qua cầu.'],
    ['Nghe tên địa điểm là chọn luôn', 'Địa điểm được nhắc trước thường chỉ là mốc. Chờ hết câu.'],
    ['Lạc một câu rồi mất các câu sau', 'Bỏ câu đó, chờ tên địa điểm kế tiếp trong đề để nhập lại.']]],
  'listening-multiple-choice-matching': ['Multiple Choice, Matching', '?skill=listening&qt=MULTIPLE_CHOICE_ONE,MULTIPLE_CHOICE_MANY,MATCHING_NAME,MATCHING_FEATURES', [
    ['Đọc sót yêu cầu: chọn mấy đáp án, hỏi về ai', 'Khoanh TWO, NOT, main, first trong câu hỏi.'],
    ['Đọc không kịp các lựa chọn', 'Mỗi lựa chọn chỉ gạch 1–2 chữ làm nó khác các câu còn lại.'],
    ['Nghe thấy từ trong lựa chọn là chọn', 'Từ nghe y hệt thường là bẫy. Chọn ý, đừng chọn từ.'],
    ['Matching: mắt ở sai chỗ nên không kịp', 'Mắt để ở danh sách lựa chọn, tai nghe tên theo thứ tự câu hỏi.'],
    ['Phân vân rồi mất câu sau', 'Chốt đáp án nghiêng về nhất, chấm một dấu, đi tiếp.']]],
  'listening-dien-tu': ['Điền từ', '?skill=listening&qt=NOTE_COMPLETION,SENTENCE_COMPLETION,TABLE_COMPLETION,FLOW_CHART_COMPLETION', [
    ['Viết quá số từ cho phép', 'Khoanh giới hạn từ trước khi nghe. Dư a, the cũng là dư.'],
    ['Không đoán được loại từ cần điền', 'Nhìn chữ trước và sau ô trống: danh từ, động từ hay số?'],
    ['Lạc, không biết băng đang ở câu nào', 'Gạch một từ khó paraphrase (tên, số, thuật ngữ) cạnh mỗi ô để làm mốc.'],
    ['Viết từ cùng nghĩa thay vì từ nghe được', 'Chép đúng từ trong băng. Không diễn đạt lại.'],
    ['Sai số ít / số nhiều hoặc dạng từ', 'Đọc lại cả câu với từ vừa điền. Nghe không thuận thì sửa.']]],
  'reading-chien-thuat': ['Cả bài: thời gian, thứ tự làm', '?skill=reading', [
    ['Đọc từ đầu tới cuối, hết giờ', '1–2 phút đầu chỉ đọc tiêu đề và câu đầu mỗi đoạn.'],
    ['Làm sai thứ tự các dạng câu', 'Làm dạng theo thứ tự bài trước, để matching information sau.'],
    ['Scan mãi không thấy chỗ cần đọc', 'Scan tên, số, thuật ngữ. Không có thì scan ý, theo thứ tự câu hỏi.'],
    ['Đọc lướt đoạn chứa đáp án rồi chọn vội', 'Tìm ra chỗ rồi thì chậm lại, đọc trọn 2–3 câu quanh đó.'],
    ['Sa lầy ở một câu khó', 'Quá 1,5 phút thì đoán, đánh dấu, đi tiếp.']]],
  'reading-true-false-not-given': ['True/False/Not Given, Yes/No', '?skill=reading&qt=TRUE_FALSE_NOT_GIVEN,YES_NO_NOT_GIVEN', [
    ['Không thấy chữ quyết định: all, only, some, first', 'Khoanh chữ giới hạn trong câu trước khi đọc bài.'],
    ['Scan nhầm chỗ', 'Câu hỏi đi theo thứ tự bài. Đáp án nằm giữa chỗ của câu trước và câu sau.'],
    ['So chung chung, bỏ sót một mảnh nghĩa', 'Cắt câu thành từng mảnh: ai, làm gì, khi nào, bao nhiêu. Tick từng mảnh.'],
    ['Nhầm FALSE với NOT GIVEN', 'Hỏi: bài có câu nào nói ngược lại không? Có là FALSE. Không có là NOT GIVEN.'],
    ['Tìm quá lâu một câu NOT GIVEN', 'Đọc hết khoảng giữa hai câu bên cạnh mà không thấy thì chọn NOT GIVEN.']]],
  'reading-matching-headings': ['Matching Headings', '?skill=reading&qt=MATCHING_HEADINGS', [
    ['Không phân biệt được các heading na ná nhau', 'Gạch chữ khác nhau giữa hai heading gần giống trước khi đọc.'],
    ['Không dựng được thứ tự dự đoán', 'Hỏi: heading nào là giới thiệu, vấn đề, cách giải, tương lai?'],
    ['Bị một chi tiết trong đoạn đánh lừa', 'Heading phải ôm cả đoạn. Nó chỉ khớp một câu thì là bẫy.'],
    ['Giữ đáp án cũ dù đoạn sau không khớp', 'Thấy vênh thì sửa ngay. Sai một cặp thường kéo theo cặp khác.'],
    ['Để sót hoặc dùng trùng heading', 'Cuối cùng đếm lại: mỗi đoạn một heading, heading thừa là bẫy.']]],
  'reading-matching-information': ['Matching Information, Names, Features', '?skill=reading&qt=MATCHING_INFORMATION,MATCHING_NAME,MATCHING_FEATURES', [
    ['Làm dạng này trước nên mất nhiều thời gian', 'Để cuối. Làm xong các dạng khác là bạn đã thuộc bài.'],
    ['Đọc từng câu hỏi rồi đi tìm cả bài', 'Đọc hết các câu hỏi một lượt, rồi mới đi từng đoạn.'],
    ['Không nhận ra ý được nói khác đi', 'Đổi câu hỏi thành loại ý: ví dụ, lý do, so sánh, cảnh báo. Tìm loại ý đó.'],
    ['Nhầm người nói với người khác', 'Khoanh mọi tên. Theo he, she, they ngược lên xem là ai.'],
    ['Bỏ trống hoặc không dùng lại chữ cái', 'Đọc NB: có câu này thì một chữ được dùng nhiều lần.']]],
  'reading-multiple-choice-sentence-endings': ['Multiple Choice, Sentence Endings', '?skill=reading&qt=MULTIPLE_CHOICE_ONE,MULTIPLE_CHOICE_MANY,MATCHING_SENTENCE_ENDINGS', [
    ['Đọc lựa chọn trước nên bị dẫn dắt', 'Che lựa chọn, đọc câu hỏi, tự trả lời rồi mới mở ra so.'],
    ['Tìm nhầm vị trí', 'Dùng thứ tự câu hỏi và từ khóa trong câu dẫn để khoanh vùng.'],
    ['Đọc thiếu câu sau nên hiểu ngược', 'Đọc thêm một câu trước và một câu sau. Chữ but hay đổi hết ý.'],
    ['Kẹt giữa hai đáp án', 'Tìm chữ sai trong từng đáp án: quá rộng, quá mạnh, đúng nhưng không trả lời câu hỏi.'],
    ['Nối endings không khớp ngữ pháp', 'Lọc theo số ít, số nhiều, thì trước. Rồi mới xét nghĩa.']]],
  'reading-dien-tu': ['Điền từ, Short Answer', '?skill=reading&qt=SUMMARY_COMPLETION,SENTENCE_COMPLETION,SHORT_ANSWER,DIAGRAM_LABEL_COMPLETION', [
    ['Quá số từ hoặc không lấy từ trong bài', 'Khoanh giới hạn từ. Chép nguyên chữ, không đổi dạng.'],
    ['Điền từng ô mà không hiểu cả đoạn tóm tắt', 'Đọc hết đoạn tóm tắt trước để biết nó nằm ở phần nào của bài.'],
    ['Đoán sai loại từ', 'Ghi N, V, Adj hoặc số cạnh ô trống trước khi tìm.'],
    ['Không nhận ra câu tương ứng', 'Tìm phần không trống của câu, vì phần đó cũng được paraphrase.'],
    ['Điền xong câu không xuôi', 'Đọc lại cả câu. Sai ngữ pháp thì gần như chắc là sai từ.']]],
  'writing-task-1-bieu-do': ['Task 1: Biểu đồ', '?skill=writing&wt=task1', [
    ['Không biết chọn số liệu nào', 'Tìm trước: cao nhất, thấp nhất, thay đổi lớn nhất, chỗ cắt nhau.'],
    ['Mở bài chép lại đề', 'Đổi ít nhất hai cụm: shows → compares, percentage → proportion.'],
    ['Overview thiếu, hoặc có số cụ thể', 'Viết 2 ý lớn, không số. Che biểu đồ mà vẫn hình dung được là đạt.'],
    ['Liệt kê số, không so sánh', 'Mỗi đoạn có ít nhất một while, twice as, whereas.'],
    ['Sai số liệu, sai thì hoặc sai đơn vị', '3 phút cuối: đối chiếu từng con số, rồi soát thì và đơn vị.']]],
  'writing-task-1-map': ['Task 1: Map', '?skill=writing&writingTypes=map', [
    ['Không gọi được tên xu hướng chung', 'Trả lời một câu: nơi này từ là gì thành là gì?'],
    ['Viết luôn không dàn ý, bị sót', 'Ghi 3 dòng: Mất, Thêm, Giữ. 1 phút thôi.'],
    ['Tả lộn xộn, người đọc không hình dung được', 'Chọn một hướng quét (bắc xuống nam, trái sang phải) và giữ nguyên.'],
    ['Lặp mãi there is, was built', 'Đổi: made way for, was converted into, was relocated to.'],
    ['Sai bị động hoặc quên cái giữ nguyên', 'Soát was / were + V3, và một câu cho thứ không đổi.']]],
  'writing-task-1-process': ['Task 1: Process', '?skill=writing&writingTypes=process', [
    ['Đọc sơ đồ sót bước hoặc sai hướng', 'Đánh số các bước lên nháp, xem có vòng lại hay rẽ nhánh không.'],
    ['Mở bài chép tiêu đề', 'Đổi how X is made thành the process by which X is produced.'],
    ['Overview không có số bước, điểm đầu, điểm cuối', 'Một câu: … stages, beginning with … and ending with …'],
    ['Lặp then, after that', 'Xoay vòng: once, before, after being + V3, at which point.'],
    ['Sai chủ động / bị động', 'Người làm thì bị động. Tự nhiên xảy ra thì chủ động.']]],
  'writing-task-1-letter': ['Task 1: Letter (General)', '', [
    ['Sai giọng hoặc trộn giọng', 'Xác định người nhận trước. Trang trọng thì không viết tắt.'],
    ['Mở thư vòng vo', 'Câu đầu nói luôn lý do viết: I am writing to…'],
    ['Thiếu hoặc lép một gạch đầu dòng', 'Mỗi gạch một đoạn, mỗi đoạn ít nhất 2 câu có chi tiết.'],
    ['Lời kết không khớp lời chào', 'Dear Sir or Madam đi với Yours faithfully. Dear Mr Lee đi với Yours sincerely.'],
    ['Lỗi nhỏ do không soát', 'Đọc nhẩm một lượt, chỉ tìm giọng, động từ và dấu câu.']]],
  'writing-task-2-dang-de': ['Task 2: trả lời đề, bố cục', '?skill=writing&wt=task2', [
    ['Lạc đề hoặc trả lời thiếu một vế', 'Đánh số từng việc đề bảo làm. Viết xong tick lại.'],
    ['Lập trường mờ hoặc đổi giữa chừng', 'Viết một câu quan điểm ra nháp trước, mọi đoạn phải phục vụ câu đó.'],
    ['Mở bài dài, chung chung', '2 câu: paraphrase tranh luận và nêu quan điểm.'],
    ['Đoạn thân bài liệt kê, không phát triển', 'Một ý mỗi đoạn: ý → vì sao → ví dụ → hệ quả.'],
    ['Hết giờ, kết bài vội hoặc không soát', 'Phút 35 phải bắt đầu kết bài. Chừa 3 phút soát lỗi quen.']]],
  'writing-task-2-inversion': ['Task 2: bí ý', '?skill=writing&writingTypes=problem_solution', [
    ['Hiểu vấn đề quá rộng', 'Viết vấn đề gốc thành một câu có chủ ngữ cụ thể.'],
    ['Không nghĩ ra ý nào', 'Hỏi ngược: làm sao cho nó tệ hơn? Viết nhanh 4 cách.'],
    ['Giải pháp không khớp nguyên nhân', 'Lật từng nguyên nhân thành đúng một giải pháp.'],
    ['Ý chung chung kiểu nâng cao ý thức', 'Hỏi thêm: ai làm, làm ở đâu, bằng cách nào?']]],
  'writing-tieu-chi': ['Lỗi ngôn ngữ trong bài viết', '?skill=writing', [
    ['Bị trừ ở Task Response / Achievement', 'Đọc lại đề sau mỗi đoạn. Đoạn này trả lời phần nào của đề?'],
    ['Bị trừ ở Coherence: từ nối máy móc, đoạn rời', 'Bớt Moreover, Furthermore. Nối bằng this + danh từ.'],
    ['Bị trừ ở từ vựng: lặp từ, sai cụm', 'Ghi 3 cụm AI sửa cho bạn vào nhật ký, bài sau dùng lại.'],
    ['Bị trừ ở ngữ pháp: lỗi lặp lại', 'Chọn đúng một loại lỗi (thì, -s, mạo từ) để săn ở bài sau.']]],
  'speaking-part-1': ['Part 1', '?skill=speaking&part=1', [
    ['Vòng vo, chưa trả lời câu hỏi', 'Chữ đầu tiên phải là câu trả lời.'],
    ['Trả lời cụt lủn', 'Thêm đúng một because hoặc một chi tiết.'],
    ['Nói chung chung, không có ví dụ riêng', 'Kể một lần gần nhất: last week, the other day.'],
    ['Nói quá dài, lan man', '2–4 câu rồi dừng. Im lặng một nhịp là bình thường.']]],
  'speaking-part-2': ['Part 2', '?skill=speaking&part=2', [
    ['Mất 15 giây đầu để vào bài', 'Chuẩn bị sẵn một câu mở: I’d like to talk about…'],
    ['Thiếu bối cảnh, người nghe không hiểu', 'Trả lời nhanh: khi nào, ở đâu, với ai.'],
    ['Hết ý trước 1 phút 30', 'Kể một khoảnh khắc cụ thể: ai nói gì, mình làm gì, rồi sao.'],
    ['Phần vì sao chỉ một câu', 'Nói cảm giác lúc đó, rồi ý nghĩa với bạn bây giờ.'],
    ['Còn giờ mà im', 'Dùng: Looking back… hoặc If I had the chance again…']]],
  'speaking-part-3': ['Part 3', '?skill=speaking&part=3', [
    ['Không nêu được ý kiến ngay', 'Câu giờ bằng That’s an interesting one, rồi nói I’d say…'],
    ['Có ý nhưng không giải thích', 'Tự hỏi vì sao hai lần liên tiếp.'],
    ['Lấy chuyện bản thân làm ví dụ', 'Đổi chủ ngữ: people, students, in big cities.'],
    ['Nói một chiều, kết đột ngột', 'Thêm một câu That said… hoặc It depends on…']]],
  'speaking-tieu-chi': ['Lỗi phát âm, từ, ngữ pháp khi nói', '?skill=speaking&part=1', [
    ['Ngập ngừng, lặp một từ nối', 'Nói lại cùng câu đó lần hai. Đổi so, because sang which means, that’s why.'],
    ['Bí từ hoặc lặp từ', 'Nói vòng: the thing you use to… Đừng dừng lại tìm từ.'],
    ['Sai thì, thiếu -s', 'Nghe lại bản ghi, chỉ đếm lỗi động từ quá khứ.'],
    ['Phát âm không rõ, nuốt âm cuối', 'Nói chậm 10%, bật rõ âm cuối: t, d, s, k.']]],
};
const CHUNG_LY = {
  tu: ['Không biết từ đó', 'Lưu từ kèm cả câu vào Kho từ vựng của ielmate, rồi tự đặt một câu của bạn.'],
  gio: ['Hết giờ hoặc mất tập trung', 'Lần sau chia mốc giờ trước khi làm, và tắt thông báo điện thoại.'],
};
const KN = { listening: ['Listening', 'xanh'], reading: ['Reading', 'vang'], writing: ['Writing', 'hong'], speaking: ['Speaking', 'la'] };
const TIEU_CHI = { writing: ['Task', 'Coherence', 'Lexical', 'Grammar'], speaking: ['Fluency', 'Lexical', 'Grammar', 'Pronunciation'] };
const KHOANG = [1, 3, 7, 14, 30];

const sach = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ngay = (them = 0, goc) => { const d = goc ? new Date(goc + 'T12:00') : new Date(); d.setDate(d.getDate() + them); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const cachNgay = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const ngayDep = d => d.split('-').reverse().slice(0, 2).join('/');
const cuaNote = id => BAI.find(b => b.id === id);
const linkIm = id => IM + DANG[id][1];
const moIm = (id, chu, phu) => !DANG[id][1] ? '' : `<a class="nut${phu ? ' trang' : ''} nut-lien-ket" href="${linkIm(id)}" target="_blank" rel="noopener">${chu} ↗</a>`;
const nutPhong = (id, chu = 'Vào phòng làm đề') => `<a class="nut nut-lien-ket" href="#/nhat-ky/phong/${id}">${chu}</a>`;
const layLy = (id, ly) => CHUNG_LY[ly] || DANG[id][2][ly] || ['', ''];
const tachKhoa = k => { const i = k.lastIndexOf(':'); return [k.slice(0, i), k.slice(i + 1)]; };

const tongSai = c => c.n + (c.lt || 0);
const nguonSai = (id, c) => [c.n && `${c.n} ${/^(writing|speaking)/.test(id) ? 'lần' : 'câu'} khi làm đề`, c.lt && `${c.lt} câu trong bài luyện`].filter(Boolean).join(' và ');
function themLoi(k, { n = 0, lt = 0, de = '', ghi = '' }) {
  const c = NK.loi[k] || { n: 0, ghi: [] };
  NK.loi[k] = { n: c.n + n, lt: (c.lt || 0) + lt, bac: 0, han: ngay(1), de: de.slice(0, 80), ghi: (ghi ? [ghi, ...c.ghi] : c.ghi).slice(0, 3), luc: Date.now() };
}
/* Bài luyện trên trang gọi hàm này khi nộp. sai = { bước (đếm từ 0): số câu sai }. Trả về hàm hoàn tác, hoặc null nếu không có gì để ghi */
function ghiLoiLuyen(x, sai) {
  const ds = Object.keys(sai); if (!DANG[x.bai] || !ds.length) return null;
  const khoa = l => `${x.bai}:${l}`, cuLoi = ds.map(l => [khoa(l), NK.loi[khoa(l)]]), cuBl = NK.bl[x.id];
  ds.forEach(l => themLoi(khoa(l), { lt: Math.max(0, sai[l] - ((cuBl || {})[l] || 0)), de: `bài luyện “${x.t}”` }));
  NK.bl[x.id] = { ...cuBl, ...Object.fromEntries(ds.map(l => [l, Math.max(sai[l], (cuBl || {})[l] || 0)])) };
  luuNK();
  return () => { cuLoi.forEach(([k, c]) => { if (c) NK.loi[k] = c; else delete NK.loi[k]; }); if (cuBl) NK.bl[x.id] = cuBl; else delete NK.bl[x.id]; luuNK(); };
}

/* Số câu sai của từng dạng trong n ngày gần đây, nhiều nhất đứng trước */
function yeuNhat(n = 21) {
  const m = {}, tu = ngay(-n);
  NK.phien.forEach(p => p.d >= tu && p.loi.forEach(([id, , c]) => { m[id] = (m[id] || 0) + c; }));
  return Object.entries(m).sort((a, b) => b[1] - a[1]);
}
/* Bài ngắn chưa làm của note này, hết bài mới thì lấy bài điểm thấp nhất */
function baiNen(id) {
  const ds = LUYEN.filter(x => x.bai === id), moi = ds.filter(x => !daLam[x.id]), tl = x => { const d = daLam[x.id]; return d[1] ? d[0] / d[1] : 1; };
  return moi.find(x => x.muc === 'ngan') || moi[0] || [...ds].sort((a, b) => tl(a) - tl(b))[0];
}

/* Ô nhỏ đặt trong từng tờ note */
const ganIelmate = b => { const d = DANG[b.id]; if (!d) return ''; const c = yeuNhat(60).find(x => x[0] === b.id);
  return `<section class="the kem gan-im"><h3><span class="icon" aria-hidden="true">🔗</span><span class="son vang">Mang note này đi luyện đề</span></h3><p>${c ? `60 ngày qua bạn ghi ${c[1]} câu sai ở dạng này. ` : ''}${d[1] ? 'Xem thẻ nhắc 1 phút, làm đề ở ielmate, rồi quay lại ghi kết quả.' : 'ielmate chưa có đề viết thư, nên hãy dùng các bài luyện ở trên hoặc đề của bạn, rồi ghi lỗi vào nhật ký.'}</p><p class="nut-nhom"><a class="nut trang nut-lien-ket" href="#/nhat-ky/the/${b.id}">Xem thẻ nhắc</a>${moIm(b.id, 'Mở đề dạng này')}${linkTap(b.id)}${b.id === 'speaking-part-2' ? '<a class="nut trang nut-lien-ket" href="#/nhat-ky/chuyen">Kho chuyện của bạn</a>' : ''}</p></section>`; };

/* ───── Các trang ───── */
const TAB = [['', 'Hôm nay'], ['the', 'Làm đề'], ['ghi', 'Ghi kết quả'], ['on', 'Ôn tập'], ['chuyen', 'Kho chuyện'], ['so-lieu', 'Tiến bộ']];
function khungNK(tab, tua, phu, ruot) {
  const o = docOn(), n = o && o.het ? 0 : vuaGio(theToiHan()).n;
  main.innerHTML = `<div class="bl nk"><nav class="tab" aria-label="Nhật ký luyện đề">${TAB.map(([k, t]) => `<a href="#/nhat-ky${k ? '/' + k : ''}"${k === tab ? ' aria-current="page"' : ''}>${t}${k === 'on' && n ? ` <b>${n}</b>` : ''}</a>`).join('')}</nav>${daiPhong()}
  <header class="tua-luyen"><h1><span class="son la">${tua}</span></h1><p>${phu}</p></header>${ruot}</div>`;
}
const chonDang = (ten, chon, kn) => `<select name="${ten}"><option value="">Chọn dạng</option>${Object.keys(KN).filter(k => !kn || k === kn).map(k => `<optgroup label="${KN[k][0]}">${Object.keys(DANG).filter(id => id.startsWith(k)).map(id => `<option value="${id}"${id === chon ? ' selected' : ''}>${DANG[id][0]}</option>`).join('')}</optgroup>`).join('')}</select>`;

function trangNhatKy(k = '', id = '', id2 = '') {
  ({ the: () => nkThe(id), phong: () => nkPhong(id), ghi: () => nkGhi(id), on: () => nkOn(id, id2), chuyen: () => nkChuyen(id), 'so-lieu': nkSoLieu, 'muc-tieu': nkMucTieu, tuan: () => nkTuan(id), 'tong-ket': () => nkTongKet(id), 'truoc-gio-thi': nkTruocGio, 'sau-thi': nkSauThi }[k] || nkHomNay)();
}

function nkHomNay() {
  const cuoi14 = conThi(); if (cuoi14 !== null && cuoi14 >= 0 && cuoi14 <= 14) { nkCuoi(cuoi14); veNhacGhi(); return; }
  const on = onHomNay(), yeu = yeuNhat(), nay = NK.phien.filter(p => p.d === ngay());
  const cuoi = {}; NK.phien.forEach(p => { if (!cuoi[p.kn] || p.d > cuoi[p.kn]) cuoi[p.kn] = p.d; });
  const lau = Object.keys(KN).sort((a, b) => (cuoi[a] || '').localeCompare(cuoi[b] || ''))[0];
  const con = NK.thi && NK.thi >= ngay() ? cachNgay(ngay(), NK.thi) : -1;
  // Xen kẽ: vừa luyện dạng yếu hôm nay hoặc hôm qua rồi thì chuyển sang kỹ năng bỏ lâu nhất
  const y = yeu[0] && yeu[0][1] >= 2 ? yeu[0][0] : '';
  const vuaLam = y && NK.phien.some(p => p.d >= ngay(-1) && p.loi.some(l => l[0] === y));
  // Có kế hoạch tuần thì đi theo phần đầu tiên chưa ghi của hôm nay
  const buoi = buoiNgay(ngay()), phan = buoi && phanCon(buoi, nay);
  const muc = phan ? phan.dang : y && !vuaLam ? y : { listening: 'listening-section-1', reading: 'reading-true-false-not-given', writing: 'writing-task-2-dang-de', speaking: 'speaking-part-1' }[lau];
  const vi = phan ? `Theo kế hoạch hôm nay: ${buoi.phan.map(p => `${tenPhan(p)} (${p.phut} phút)`).join(', rồi ')}.` : !NK.phien.length ? 'Chưa có dữ liệu, nên bắt đầu từ một dạng dễ. Ghi vài buổi là phần này sẽ chọn theo chỗ bạn yếu.' : muc === y ? `Dạng bạn sai nhiều nhất 3 tuần qua (${yeu[0][1]} câu).` : cuoi[lau] ? `Lâu rồi bạn chưa luyện ${KN[lau][0]} (lần cuối ${ngayDep(cuoi[lau])}).` : `Bạn chưa ghi buổi ${KN[lau][0]} nào.`;
  const bai = baiNen(muc), viec = (i, xong, t, p, nut) => `<li class="${xong ? 'xong' : ''}"><span class="stt ${MAU[i]}">${xong ? '✓' : i + 1}</span><div><h3>${t}</h3><p>${p}</p>${nut ? `<p class="nut-nhom">${nut}</p>` : ''}</div></li>`;
  khungNK('', 'Hôm nay làm gì?', 'Luyện đề ở ielmate, còn ở đây giữ chiến thuật và lỗi sai của bạn.', `
  ${con >= 0 ? `<p class="rut">Còn <b>${con} ngày</b> tới ngày thi. ${con <= 45 ? 'Xen kẽ một bài full test mỗi tuần với luyện từng dạng.' : 'Còn đủ thời gian để luyện từng dạng cho chắc.'}</p>` : ''}
  ${loiSauThi()}${nhacSao()}${moiTongKet()}<div id="nhac-ghi"></div>
  ${buoi && buoi.xl ? '<p class="rut">Theo kế hoạch, hôm nay là buổi xem lại: Ôn 10 phút, làm lại vài <a href="#/nhat-ky/on/cau">câu sai</a>, rồi xem <a href="#/nhat-ky/tong-ket">tổng kết tuần</a>. Không cần làm đề mới.</p>' : buoi && !phan ? '<p class="rut">Bạn đã làm đủ các phần của kế hoạch hôm nay. Bên dưới là gợi ý nếu muốn học thêm.</p>' : NK.kh && !buoi && buoiKe() ? `<p class="rut">Hôm nay không có buổi trong kế hoạch, Ôn 10 phút là đủ. Buổi kế tiếp: ${tenNgay(buoiKe().d)}.</p>` : ''}
  <ol class="viec">
  ${viec(0, !on.n, on.n || !on.xong ? 'Ôn 10 phút' : 'Ôn xong rồi', loiOn10(on), nutOn10(on))}
  ${viec(1, false, `Khởi động: ${DANG[muc][0]}`, `${vi}${bai ? ` Làm nóng bằng bài “${bai.t}”, khoảng ${bai.phut} phút.` : ''}`, `${bai ? `<a class="nut trang nut-lien-ket" href="#/luyen/${bai.id}">Làm bài khởi động</a>` : ''}<a class="nut trang nut-lien-ket" href="#/nhat-ky/the/${muc}">Thẻ nhắc</a>${linkTap(muc)}`)}
  ${DANG[muc][1] ? viec(2, false, phan && phan.k === 'y' ? 'Lập dàn ý Task 2' : 'Làm đề trên ielmate', phan && phan.k === 'y' ? 'Mỗi đề 5 phút, chỉ lập dàn ý: quan điểm một câu, hai ý chính, mỗi ý một ví dụ. Đủ ba dàn ý thì chọn cái tốt nhất để viết.' : 'Mở phòng làm đề bên cạnh để có mốc giờ và chỗ đánh dấu câu phân vân. Link ielmate đã lọc sẵn dạng này.', (phan && phan.k === 'y' ? '<a class="nut nut-lien-ket" href="#/tap/dan-y">Lập dàn ý 5 phút</a>' : nutPhong(phan ? phongPhan(phan) : muc)) + (phan && phan.k === 'ca' ? `<a class="nut trang nut-lien-ket" href="${dePhan(phan)}" target="_blank" rel="noopener">Mở ielmate ↗</a>` : moIm(muc, 'Mở ielmate', 1))) : viec(2, false, 'Viết một lá thư', 'ielmate chưa có đề viết thư, nên dùng đề của bạn hoặc bài luyện ở đây. Bấm giờ 20 phút.', nutPhong(muc))}
  ${viec(3, nay.length > 0, nay.length ? `Đã ghi ${nay.length} buổi hôm nay` : 'Ghi kết quả', 'Mỗi câu sai chỉ cần chọn dạng và chỗ vướng. Khoảng 2 phút.', `<a class="nut${nay.length ? ' trang' : ''} nut-lien-ket" href="#/nhat-ky/ghi/${muc}">${nay.length ? 'Ghi thêm' : 'Ghi kết quả'}</a>`)}
  </ol>
  <p><a href="#/nhat-ky/tuan">${NK.kh ? 'Xem kế hoạch tuần' : 'Lập kế hoạch tuần, có nhắc qua lịch điện thoại'}</a></p>
  <p class="ngay-thi"><label>Ngày thi của bạn (nếu có) <input type="date" id="thi" value="${sach(NK.thi)}"></label></p>
  <div id="cai"></div>
  <p class="ghi-chu">Nhật ký chỉ lưu trên trình duyệt này. Muốn chuyển sang máy khác thì vào <a href="#/nhat-ky/so-lieu">Tiến bộ</a> để gửi bản sao. Trang này làm riêng, không thuộc và không liên kết với ielmate.</p>`);
  $('#thi').onchange = e => { NK.thi = e.target.value; luuNK(); nkHomNay(); };
  veCai(); ganNhacSao(); veNhacGhi();
}

function nkThe(id) {
  if (!DANG[id]) id = (yeuNhat()[0] || ['reading-true-false-not-given'])[0];
  const n = cuaNote(id), d = DANG[id];
  const loi = Object.keys(NK.loi).map(k => [...tachKhoa(k), NK.loi[k]]).filter(x => x[0] === id && !x[2].xong).sort((a, b) => tongSai(b[2]) - tongSai(a[2]));
  khungNK('the', 'Thẻ nhắc trước khi làm', 'Đọc 1 phút, tick từng dòng, rồi mở đề.', `
  <p><label>Bạn sắp làm dạng nào? ${chonDang('dang', id)}</label></p>
  ${loi.length ? `<section class="the hong-nen"><h3><span class="icon" aria-hidden="true">⚠️</span><span class="son hong">Lỗi quen của bạn ở dạng này</span></h3><ul class="loi-quen">${loi.slice(0, 3).map(x => { const [l, s] = layLy(id, x[1]); return `<li><b>${l}</b> (${nguonSai(id, x[2])}). ${s}${x[2].ghi[0] ? `<br><i>Bạn từng ghi: ${sach(x[2].ghi[0])}</i>` : ''}</li>`; }).join('')}</ul></section>` : ''}
  ${id.startsWith('writing') ? nhacViet() : ''}
  <section class="the tu-cham"><h3><span class="icon" aria-hidden="true">📌</span><span class="son ${n.mau}">${d[0]}</span></h3>${n.giua.buoc.map((b, i) => `<label><input type="checkbox"><span><b>${b.t}.</b> ${d[2][i][1]}</span></label>`).join('')}</section>
  <p class="nut-nhom">${nutPhong(id)}${moIm(id, 'Mở đề ở ielmate', 1)}<a class="nut trang nut-lien-ket" href="#/nhat-ky/ghi/${id}">Làm xong, ghi kết quả</a>${linkTap(id)}</p>
  <p><a href="#/${id}">Đọc lại cả note ${n.ten}</a>${id === 'speaking-part-2' ? ' hoặc <a href="#/nhat-ky/chuyen">mở kho chuyện</a>' : ''}</p>`);
  $('[name=dang]').onchange = e => { if (e.target.value) location.hash = '#/nhat-ky/the/' + e.target.value; };
}

function nkGhi(id) {
  const ph = PH && PH.xong ? PH : null; if (ph) id = ph.dang;
  let kn = ph ? ph.kn : DANG[id] ? id.split('-')[0] : 'reading';
  khungNK('ghi', 'Ghi kết quả', 'Vừa làm xong đề ở ielmate? Ghi lại khi còn nhớ vì sao mình chọn sai.', `<form id="ghi" autocomplete="off">${ph ? `<p class="rut" id="tu-phong">Lấy từ phòng làm đề: ${phutGiay(Math.round(daQua(ph)))} làm bài${ph.pv.length ? `, ${ph.pv.length} câu phân vân` : ''}. <button type="button" class="nut-chu" id="bo-phong">Không dùng</button></p>` : ''}
  <div class="lua ngang" role="radiogroup" aria-label="Kỹ năng">${Object.keys(KN).map(k => `<label><input type="radio" name="kn" value="${k}"${k === kn ? ' checked' : ''}><span>${KN[k][0]}</span></label>`).join('')}</div>
  <div class="hang-o"><label class="rong">Tên đề <input name="de" maxlength="80" placeholder="VOL 9 Test 10 Passage 2"></label><span id="diem"></span><label>Số phút <input name="phut" type="number" min="1" max="200" inputmode="numeric"></label></div>
  <div id="o-sai"></div>
  <h2><span class="son hong">Sai ở đâu?</span></h2><p id="goi-y"></p><ul id="cac-loi"></ul>
  <p><button type="button" class="nut trang" id="them-loi">Thêm một chỗ sai</button></p>
  <p class="bao" role="status"></p><p class="nut-nhom"><button class="nut">Lưu và xem gợi ý</button></p></form>`);
  const f = $('#ghi'), ds = $('#cac-loi');
  const lyCua = v => v ? `<option value="">Vướng ở đâu?</option>${DANG[v][2].map(([t], i) => `<option value="${i}">${t}</option>`).join('')}<optgroup label="Khác">${Object.keys(CHUNG_LY).map(c => `<option value="${c}">${CHUNG_LY[c][0]}</option>`).join('')}</optgroup>` : '<option value="">Chọn dạng trước</option>';
  const them = v => {
    const li = document.createElement('li');
    li.innerHTML = `<label>Dạng ${chonDang('dang', v, kn)}</label><label class="rong">Vì sao sai <select name="ly">${lyCua(v)}</select></label><label>${kn === 'writing' || kn === 'speaking' ? 'Số lần' : 'Số câu'} <input name="n" type="number" min="1" max="40" value="1" inputmode="numeric"></label><label class="rong">Ghi thêm <input name="ghi" maxlength="160" placeholder="Bẫy là gì? Từ nào đánh lừa bạn?"></label><button type="button" class="bo" aria-label="Bỏ dòng này">✕</button>`;
    $('[name=dang]', li).onchange = e => { $('[name=ly]', li).innerHTML = lyCua(e.target.value); };
    $('.bo', li).onclick = () => li.remove();
    ds.append(li);
  };
  const doi = v => {
    const tc = TIEU_CHI[kn];
    $('#diem').innerHTML = tc ? tc.map((t, i) => `<label>${t} <input name="b${i}" type="number" min="0" max="9" step="0.5" inputmode="decimal"></label>`).join('') : '<label>Đúng <input name="dung" type="number" min="0" max="40" inputmode="numeric"></label><label>trên <input name="tong" type="number" min="1" max="40" inputmode="numeric"></label>';
    $('#goi-y').textContent = tc ? 'Nhập điểm 4 tiêu chí AI chấm (nếu có), rồi chọn 1–2 lỗi được nhắc nhiều nhất trong nhận xét.' : 'Gộp các câu sai cùng lý do vào một dòng. Không sai câu nào thì cứ lưu luôn.';
    ds.innerHTML = ''; them(v); $('#o-sai').innerHTML = '';
  };
  doi(DANG[id] ? id : '');
  const cs = new Set(); let cham = false; // các câu sai, bấm trên ô số
  if (ph) {
    f.elements.de.value = ph.de; const m = Math.max(1, Math.round(daQua(ph) / 60)); if (m <= 200) f.elements.phut.value = m;
    if (ph.so) veOSai(ph, cs, () => {
      cham = true; f.elements.tong.value = ph.so; f.elements.dung.value = ph.so - cs.size;
      if (ds.children.length === 1) $('[name=n]', ds).value = Math.max(1, cs.size);
    });
    $('#bo-phong').onclick = () => { boPhong(); nkGhi(id); };
  } $('#them-loi').onclick = () => them('');
  f.querySelectorAll('[name=kn]').forEach(r => r.onchange = () => { kn = r.value; doi(''); });
  f.onsubmit = e => {
    e.preventDefault();
    const so = t => { const o = f.elements[t]; return o && o.value !== '' ? +o.value : null; }, bao = t => { $('.bao', f).textContent = t; };
    const loi = [...ds.children].map(li => [$('[name=dang]', li).value, $('[name=ly]', li).value, Math.max(1, Math.round(+$('[name=n]', li).value) || 1), $('[name=ghi]', li).value.trim()]);
    if (so('dung') !== null && so('dung') === so('tong')) loi.forEach(l => { if (l[1] === '' && !l[3]) l[0] = ''; }); // đúng hết thì dòng để sẵn không tính
    if (loi.some(l => l[0] && l[1] === '')) return bao('Còn dòng chưa chọn lý do sai. Chọn cái gần đúng nhất cũng được, hoặc bấm ✕ để bỏ dòng đó.');
    if (loi.some(l => !l[0] && l[3])) return bao('Có dòng đã ghi chú nhưng chưa chọn dạng.');
    const dung = so('dung'), tong = so('tong'), sai = loi.filter(l => l[0]), band = TIEU_CHI[kn] ? [0, 1, 2, 3].map(i => so('b' + i)) : null;
    if ((dung === null) !== (tong === null)) return bao('Nhập cả số câu đúng và tổng số câu, hoặc để trống cả hai.');
    if (dung !== null && dung > tong) return bao('Số câu đúng đang lớn hơn tổng số câu.');
    if (!sai.length && dung === null && !(band && band.some(b => b !== null)) && !f.elements.de.value.trim()) return bao('Chưa có gì để lưu. Nhập tên đề, điểm hoặc một chỗ sai.');
    const p = { i: Date.now(), d: ngay(), kn, de: f.elements.de.value.trim(), dung, tong, phut: so('phut'), band: band && band.every(b => b !== null) ? band : null, loi: sai, ...(DANG[id] && id.startsWith(kn) ? { dang: id } : {}) };
    if (ph && kn === ph.kn && ph.so && tong === ph.so && dung === ph.so - cs.size && (cham || dung === tong)) Object.assign(p, { pv: ph.pv, cs: [...cs].sort((a, b) => a - b) });
    NK.phien.push(p);
    sai.forEach(([d, l, n, g]) => themLoi(`${d}:${l}`, { n, de: p.de, ghi: g }));
    if (luuNK()) { if (ph) boPhong(); nkXong(p); } else bao('Trình duyệt không cho lưu (có thể bạn đang ở chế độ ẩn danh).');
  };
}

function nkXong(p) {
  const ds = [...p.loi].sort((a, b) => b[2] - a[2]), tl = p.tong ? ` Bạn đúng ${p.dung}/${p.tong}.` : p.band ? ` Trung bình 4 tiêu chí: ${(p.band.reduce((a, b) => a + b) / 4).toFixed(2).replace('.', ',')}.` : '';
  khungNK('ghi', 'Đã lưu!', `${sach(p.de) || KN[p.kn][0]}.${tl}`, `${soPhanVan(p)}
  ${ds.length ? `<h2><span class="son vang">Sửa gì cho lần sau</span></h2><ol class="viec">${ds.map(([id, l, n], i) => { const [t, s] = layLy(id, l), b = cuaNote(id).giua.buoc[l], bai = baiNen(id); return `<li><span class="stt ${MAU[i % 5]}">${n}</span><div><h3>${t}</h3><p>${s}</p><p class="ghi-chu">${DANG[id][0]}${b ? `, bước ${+l + 1}: ${b.t}` : ''}</p><p class="nut-nhom">${bai ? `<a class="nut trang nut-lien-ket" href="#/luyen/${bai.id}">Luyện: ${bai.t}</a>` : ''}<a class="nut trang nut-lien-ket" href="#/${id}">Mở note</a></p></div></li>`; }).join('')}</ol><p class="rut">Các lỗi này sẽ quay lại trong Ôn 10 phút từ ngày mai.</p>` : '<p class="rut">Không có lỗi nào để ôn. Lần tới thử đề khó hơn, hoặc rút bớt thời gian.</p>'}
  ${giuCau(p)}
  <p class="nut-nhom"><a class="nut nut-lien-ket" href="#/nhat-ky">Về Hôm nay</a><a class="nut trang nut-lien-ket" href="#/nhat-ky/so-lieu">Xem tiến bộ</a></p>`);
  scrollTo(0, 0); main.focus({ preventScroll: true });
}

/* Mời giữ lại vài câu của buổi vừa làm, vì lúc này đáp án còn mở trước mặt */
const giuCau = p => p.kn === 'speaking' ? '' : `<section class="the kem"><h3><span class="icon" aria-hidden="true">📎</span><span class="son tim">Giữ lại vài câu đáng nhất</span></h3><p>${p.kn === 'writing' ? 'Chọn 3 câu đã được sửa. Vài hôm sau bạn tự sửa lại câu gốc.' : 'Chọn 2–3 câu sai để hôm khác làm lại, và cặp chữ đã đánh lừa bạn.'}${p.kn === 'reading' ? ' Muốn chữa kỹ cả bài thì theo <a href="#/reading-chua-bai">6 bước này</a>.' : ''}</p><p class="nut-nhom">${p.kn === 'writing' ? '<a class="nut trang nut-lien-ket" href="#/nhat-ky/on/sua">Lưu câu đã sửa</a>' : `<a class="nut trang nut-lien-ket" href="#/nhat-ky/on/cau${p.loi[0] ? '/' + p.loi[0][0] : ''}">Lưu câu sai</a><a class="nut trang nut-lien-ket" href="#/nhat-ky/on/pp">Thêm cặp paraphrase</a>`}</p></section>`;

function nkSoLieu() {
  const ds = [...NK.phien].sort((a, b) => a.i - b.i), tb = p => p.tong ? Math.round(p.dung / p.tong * 100) : p.band ? p.band.reduce((a, b) => a + b) / 4 : null;
  const hinh = Object.keys(KN).map(k => { const c = ds.filter(p => p.kn === k && tb(p) !== null).slice(-8), v = TIEU_CHI[k]; return c.length > 1 ? (v ? veDuong(`${KN[k][0]}: trung bình 4 tiêu chí`, c.map(p => ngayDep(p.d)), [['Band', c.map(tb)]], 9, 1) : veDuong(`${KN[k][0]}: % câu đúng`, c.map(p => ngayDep(p.d)), [['% đúng', c.map(tb)]], 100, 20, '%')).replace('<figcaption lang="en">', '<figcaption>') : ''; }).join('');
  const top = Object.entries(NK.loi).sort((a, b) => tongSai(b[1]) - tongSai(a[1])).slice(0, 6), max = top.length ? tongSai(top[0][1]) : 1;
  khungNK('so-lieu', 'Tiến bộ', ds.length ? `${ds.length} buổi đã ghi, ${Object.values(NK.loi).filter(l => l.xong).length} lỗi đã nhớ chắc.` : 'Ghi buổi đầu tiên là phần này bắt đầu có số liệu.', `${baLoi()}
  ${top.length ? `<h2><span class="son hong">Chỗ bạn vướng nhiều nhất</span></h2><ul class="thanh">${top.map(([k, c]) => { const [id, l] = tachKhoa(k); return `<li><p><b>${layLy(id, l)[0]}</b> <a href="#/${id}">${DANG[id][0]}</a>${c.lt ? `<small>${c.n ? `trong đó ${c.lt} câu` : 'Đều'} từ bài luyện trên trang</small>` : ''}</p><span><i style="width:${tongSai(c) / max * 100}%"></i></span><b>${tongSai(c)}${c.xong ? ' ✓' : ''}</b></li>`; }).join('')}</ul>` : ''}
  ${thongKePhanVan(ds)}
  ${hinh ? `<h2><span class="son xanh">Điểm qua từng buổi</span></h2><div class="hinh-de luoi-hinh">${hinh}</div>` : ds.length ? '<p class="ghi-chu">Biểu đồ điểm hiện ra khi một kỹ năng có từ 2 buổi có điểm.</p>' : ''}
  ${ds.length ? `<h2><span class="son vang">Các buổi đã ghi</span></h2><ul class="cac-phien">${[...ds].reverse().slice(0, 40).map(p => `<li><b>${ngayDep(p.d)}</b><span>${KN[p.kn][0]}${p.de ? `, ${sach(p.de)}` : ''}</span><span>${p.tong ? `${p.dung}/${p.tong}` : p.band ? `band ${tb(p).toFixed(2).replace('.', ',')}` : ''}${p.phut ? ` · ${p.phut} phút` : ''}</span><button type="button" class="bo" data-i="${p.i}" aria-label="Xóa buổi ngày ${ngayDep(p.d)}">✕</button></li>`).join('')}</ul>` : ''}
  ${khungBanSao()}`);
  document.querySelectorAll('.cac-phien .bo').forEach(b => b.onclick = () => {
    if (!b.dataset.chac) { b.dataset.chac = 1; b.textContent = 'Xóa?'; return; }
    const p = NK.phien.find(x => x.i === +b.dataset.i);
    NK.phien = NK.phien.filter(x => x !== p);
    p.loi.forEach(([d, l, n]) => { const k = `${d}:${l}`, c = NK.loi[k]; if (!c) return; c.n = Math.max(0, c.n - n); c.luc = Date.now(); if (!tongSai(c)) delete NK.loi[k]; });
    NK.xoa.push(String(p.i)); luuNK(); nkSoLieu();
  });
  ganBanSao();
}
