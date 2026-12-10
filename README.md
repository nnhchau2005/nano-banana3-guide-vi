# Cẩm Nang Toàn Tập Nano Banana 3 — Bản Tiếng Việt Tương Tác

> Bản chuyển thể website tương tác tiếng Việt đầy đủ từ tài liệu gốc **The Ultimate Nano Banana 3 Guide** của tác giả **Tianyu Xu** ([tianyuxu.com](https://tianyuxu.com) · [LinkedIn](https://linkedin.com/in/tianyuxu)).

<p>
  <img src="https://img.shields.io/badge/Trang-75%20trang-F5A623?style=flat-square" alt="Số trang" />
  <img src="https://img.shields.io/badge/Hình%20ảnh-478%20ảnh%20gốc-181B21?style=flat-square" alt="Hình ảnh" />
  <img src="https://img.shields.io/badge/Chạy-100%25%20Offline-22C55E?style=flat-square" alt="Chế độ" />
  <img src="https://img.shields.io/badge/Ngôn%20ngữ-Song%20ngữ%20EN%20%2B%20VI-3B82F6?style=flat-square" alt="Ngôn ngữ" />
</p>

---

## Giới thiệu

**Nano Banana 3** (ra mắt ngày 08/12/2026) là mô hình trước hết được thiết kế cho **chỉnh sửa ảnh chính xác**: thay đổi đúng một vật thể mà giữ nguyên 99,9% phần còn lại, đặt mã màu Hex và phông chữ theo tên, tách chủ thể ra nền PNG trong suốt thực thụ, dịch chữ ngay trong ảnh, và giữ nhất quán nhân vật qua tối đa 14 ảnh tham chiếu.

Dự án này chuyển thể toàn bộ **75 trang** của cuốn cẩm nang gốc thành một **trang web tĩnh tương tác chạy hoàn toàn ngoại tuyến (offline)**, giữ nguyên thẩm mỹ *Dark-Mode Swiss-Editorial*, toàn bộ **478 hình ảnh gốc** (bao gồm **26 ảnh PNG nền trong suốt alpha**), đồng thời giữ nguyên mọi câu lệnh (prompt) tiếng Anh kèm dòng dịch tiếng Việt ngay bên dưới để sao chép nhanh.

---

## Tính năng nổi bật

- **21 Bảng Từ Khóa Tương Tác (189 từ khóa):** Bấm trực tiếp vào bất kỳ ô ảnh hoặc thẻ từ khóa nào để hoán đổi từ khóa ngay trong khung câu lệnh (`Verb + this subject + keyword`) mà không cần gõ lại.
- **Câu Lệnh Song Ngữ Anh – Việt & Sao Chép 1 Cú Bấm:**
  - **Chép EN:** Sao chép câu lệnh tiếng Anh nguyên bản để dán thẳng vào Gemini, Google Flow hoặc API.
  - **EN + VI:** Sao chép cả câu lệnh tiếng Anh và bản dịch tiếng Việt để lưu trữ hoặc chia sẻ.
  - Hoạt động ổn định cả khi mở trực tiếp qua giao thức `file://`.
- **Tìm Kiếm Toàn Văn & Lưu Yêu Thích (`★`):** Nhấn phím `/` để lọc nhanh theo từ khóa, phong cách hoặc kỹ thuật (ví dụ: `bokeh`, `woodcut`, `SVG`, `Gothic`); đánh dấu mục yêu thích lưu vào `localStorage`.
- **Lightbox Xem Ảnh Độ Phân Giải Gốc:** Bấm vào bất kỳ hình ảnh nào (hoặc nút 🔍 trên ô bảng) để phóng to và điều hướng bằng phím `←` / `→` / `Esc`. Các ảnh tách nền PNG hiển thị trên nền ca-rô để kiểm tra viền alpha.
- **Chuyển Đổi Giao Diện Sáng / Tối:** Mặc định giữ nền tối `#0D0E11` chuẩn tài liệu gốc, hỗ trợ nút chuyển sang Light Mode ở góc trên thanh mục lục.

---

## Cấu trúc nội dung (75 trang · 8 phần)

| Phần | Nội dung chính | Điểm nhấn |
| :--- | :--- | :--- |
| **Mở đầu & Ghi chú** *(p.01–08)* | Bìa, Lời mở đầu, 8 tính năng mới, 5 nền tảng, 5 thông số, 18 động từ chỉnh sửa | Quy tắc `Verb + subject + keyword` và mẹo tránh động từ đa nghĩa |
| **01 · Nhiếp ảnh** *(p.09–19)* | 10 bảng · 90 từ khóa (Cỡ cảnh, Góc máy, Ống kính, Máy ảnh, Hiệu ứng, Phim, Ánh sáng, Thời tiết, Thập niên, Thể loại) | Hoán đổi trực tiếp từng từ khóa trên lưới 3×3 |
| **02 · Nghệ thuật & Chất liệu** *(p.20–28)* | 8 bảng · 72 từ khóa (Nghệ thuật lịch sử, Hội họa, Trường phái, In ấn, Truyện tranh, Hoạt hình 3D, Thủ công, Điêu khắc) | So sánh đơn biến trên cùng nhân vật |
| **03 · Chỉnh sửa chính xác** *(p.29–37)* | Đổi 1 vật thể, Mã màu Hex & Phông chữ, Dịch chữ & Tách nền PNG, Tỷ lệ `8:1`–`1:8`, Multi-turn & Mask, Bản đồ 3D, Thinking, Giữ khuôn mặt | Đo đạc thực tế 99,9% giữ nguyên và 9 góc độ từ 1 ảnh LinkedIn |
| **04 · Thương mại điện tử** *(p.38–42)* | Mẫu áo thun trắng, 10 sản phẩm text-to-image, 10 ảnh thử đồ (try-on), in vật phẩm (túi, cốc, ốp) & màn hình Web/App | Quy trình 2 ảnh tham chiếu + lưu ý kiểm tra số liệu giả |
| **05 · Kể chuyện** *(p.43–52)* | Tái dựng Hồi 60 *Tây Du Ký* (*Thiết Phiến Công Chúa*): bảng nhân vật, đạo cụ, 5 bối cảnh, 8 cảnh `21:9` & poster 14 tham chiếu | Bài học giữ đồng nhất nhân vật và bối cảnh thời Đường |
| **06 · Poster & Thumbnail** *(p.53–56)* | Banner sự kiện `16:9`, 6 phong cách poster giữ nguyên mã QR quét được, 7 thumbnail YouTube từ 1 khung hình podcast | Kiểm chứng mã QR sống sót qua mọi phong cách đồ họa |
| **07 · Quảng bá, SVG & UI** *(p.57–65)* | 1 poster 4 kích thước, 6 phong cách poster kèm prompt đầy đủ, poster mã SVG 17 lớp sửa độc lập & 6 giao diện Mobile UI | Câu lệnh `"Write the SVG code..."` tạo tệp vector chỉnh sửa từng lớp |
| **08 · Kiến trúc** *(p.66–70)* | Từ ảnh chụp tổ sâu đo thành 3 công trình thực tế, 9 trường phái kiến trúc, dạo quanh công trình & 9 chất liệu diễn họa | Thêm từ `full-size` và `loose` để kiểm soát tỷ lệ & nét vẽ |
| **Tổng kết** *(p.71–75)* | 10 bài học cốt lõi, đánh giá so sánh Nano Banana Pro / 2 / 3 & GPT Image 2.6, 9 nguồn chính thức từ Google | Danh sách liên kết chính thức đầy đủ |

---

## Hướng dẫn sử dụng

Không cần cài đặt Node.js, Python hay máy chủ web.

1. Tải về hoặc clone repository này:
   ```bash
   git clone [https://github.com/](https://github.com/)<ten-tai-khoan>/<ten-repo>.git
   ```
2. Mở trực tiếp tệp `index.html` bằng bất kỳ trình duyệt hiện đại nào (Chrome, Edge, Safari, Firefox).

---

## Cấu trúc thư mục

```text
nano-banana-3-guide-vi/
├── index.html          # Toàn bộ nội dung 75 trang đã Việt hóa & tương tác
├── README.md           # Tài liệu giới thiệu dự án
├── css/
│   └── styles.css      # Hệ thống giao diện Dark/Light Mode Swiss-Editorial
├── js/
│   ├── data.js         # Dữ liệu song ngữ của 21 bảng từ khóa (189 mục)
│   └── app.js          # Bộ xử lý hoán đổi prompt, sao chép, tìm kiếm, yêu thích & Lightbox
└── images/
    ├── p01/ ... p75/   # 478 hình ảnh gốc trích xuất theo từng trang (gồm 26 PNG alpha)
```

---

## Ghi nhận tác giả & Lưu ý bản quyền

- Nội dung và hình ảnh minh họa gốc thuộc bản quyền của tác giả **Tianyu Xu** ([tianyuxu.com](https://tianyuxu.com) · [LinkedIn](https://linkedin.com/in/tianyuxu) · Instagram `@tianyu_ai` · YouTube `@tianyuAI`).
- Hình ảnh chân dung của **Cindi Wirawan** và **Shamane Tan** trong các phần Podcast/Bootcamp được tác giả gốc sử dụng có sự đồng thuận — vui lòng **không tái sử dụng** các ảnh chân dung cá nhân này cho mục đích khác.
- Bản dịch tiếng Việt và giao diện web tương tác phục vụ mục đích học tập, tra cứu và thực hành kỹ thuật viết câu lệnh (prompting).