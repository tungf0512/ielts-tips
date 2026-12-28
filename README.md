# Sổ tay mẹo IELTS

26 tờ note tổng hợp mẹo làm bài IELTS đủ 4 kỹ năng, kèm 120 bài luyện tập có hướng dẫn áp dụng từng bước của note, và nhật ký luyện đề để ghi lỗi sai, ôn lại giãn cách.

- Nội dung 7 tờ từ ảnh gốc: `noi-dung.js`
- Nội dung các tờ soạn thêm, nguồn và thứ tự bài: `noi-dung-them.js`
- Khung bài luyện (chấm, đọc bài nghe, ghi âm, hướng dẫn): `luyen.js`
- Đề và lời giải: `bai-luyen/nghe.js`, `doc.js`, `viet.js`, `noi.js` và đợt 2 trong các file `*2.js`
- Nhật ký luyện đề (thẻ nhắc, ghi kết quả, tiến bộ, link lọc sẵn sang ielmate): `dong-hanh.js`. Dữ liệu chỉ lưu trên trình duyệt người dùng.
- Kho chuyện Speaking Part 2 (soạn chuyện bằng từ khóa, 31 đề kèm cách bẻ lái, nói thử có ghi âm): `kho-chuyen.js`
- Phòng làm đề (đồng hồ chia mốc, đánh dấu câu phân vân, điền sẵn form ghi kết quả): `phong-de.js`
- Ôn 10 phút, khuôn thẻ và lịch ôn giãn cách: `on-tap.js`. Các sổ (câu sai, paraphrase, câu sửa Writing, nhớ lại note): `cac-so.js`. Cặp paraphrase có sẵn: `cap-paraphrase.js`
- Mục tiêu band, band ước tính (mốc từ trang chính thức của IELTS), tổng kết tuần: `muc-tieu.js`. Kế hoạch 4 tuần và file lịch: `ke-hoach.js`
- Phòng tập 3–5 phút, khung chung và cách chọn câu: `phong-tap.js`. Nghe số và đi trên bản đồ (câu tự sinh): `tap-nghe.js`. Phản xạ Reading, 120 câu: `tap-doc.js`. Săn lỗi ngữ pháp, 60 đoạn: `san-loi.js`. Dàn ý 5 phút, 40 đề và kho ý: `dan-y.js`
- Phỏng vấn thử Part 1, 2, 3 (trang hỏi, tự biết bạn nói xong): `phong-van.js`, câu hỏi ở `cau-phong-van.js`. Nghe lại chính mình (bản ghi giữ trong IndexedDB, đo khoảng im): `ghi-am.js`
- 14 ngày cuối, trang xem trước giờ thi, việc sau khi có điểm: `ngay-thi.js`
- Bản sao, gộp dữ liệu hai máy, nhắc sao lưu, cài như app: `sao-luu.js`. Chạy khi mất mạng: `sw.js`, `manifest.webmanifest`
- Giao diện: `style.css`
- Đóng gói phiên bản: `cong-cu/dong-goi.js`. Kiểm tra tự động: `kiem-tra/chay.js`
- Ảnh gốc: `img/goc/`, hình minh họa: `img/ve/`

Xem thử trên máy: `python3 -m http.server` rồi mở http://localhost:8000

Trang web chạy từ nhánh `gh-pages`. Trước khi commit, chạy hai lệnh này. Lệnh đầu ghi mã phiên bản vào `index.html` và `sw.js` để máy người xem tự lấy bản mới, lệnh sau kiểm tra cả trang trong Chrome ẩn (khoảng 20 giây, cần Node 22 trở lên và Google Chrome):

```bash
node cong-cu/dong-goi.js
```

```bash
node kiem-tra/chay.js
```

Muốn thử phần chạy khi mất mạng trên máy mình thì thêm `?sw` vào địa chỉ. Sau khi commit trên `main`, đẩy cả hai nhánh để trang tự cập nhật:

```bash
git push origin main main:gh-pages
```

7 tờ có ảnh gốc tổng hợp từ các bài chia sẻ của [@dumbgirl1235](https://www.threads.com/@dumbgirl1235) trên Threads. Các bài luyện là bài tự soạn, không phải đề thi IELTS chính thức.
