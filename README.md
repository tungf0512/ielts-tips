# Sổ tay mẹo IELTS

25 tờ note tổng hợp mẹo làm bài IELTS đủ 4 kỹ năng, kèm 48 bài luyện tập có hướng dẫn áp dụng từng bước của note.

- Nội dung 7 tờ từ ảnh gốc: `noi-dung.js`
- Nội dung các tờ soạn thêm, nguồn và thứ tự bài: `noi-dung-them.js`
- Khung bài luyện (chấm, đọc bài nghe, ghi âm, hướng dẫn): `luyen.js`
- Đề và lời giải: `bai-luyen/nghe.js`, `doc.js`, `viet.js`, `noi.js`
- Giao diện: `style.css`
- Ảnh gốc: `img/goc/`, hình minh họa: `img/ve/`

Xem thử trên máy: `python3 -m http.server` rồi mở http://localhost:8000

Trang web chạy từ nhánh `gh-pages`. Khi sửa file `.js` hoặc `.css`, tăng số `?v=` trong `index.html` để máy người xem lấy bản mới. Sau khi commit trên `main`, đẩy cả hai nhánh để trang tự cập nhật:

```bash
git push origin main main:gh-pages
```

7 tờ có ảnh gốc tổng hợp từ các bài chia sẻ của [@dumbgirl1235](https://www.threads.com/@dumbgirl1235) trên Threads. Các bài luyện là bài tự soạn, không phải đề thi IELTS chính thức.
