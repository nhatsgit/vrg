# vrg

Giao diện web vrg-crck.com: trang tĩnh trên GitHub Pages, bố cục giữ như web cũ. Nội dung lấy từ repo `vrg.crck.api`.

- `tao/tao.mjs` dựng toàn bộ trang vào `ra/`; `tao/khuon.mjs` khuôn từng loại trang; `mau/` đầu trang, chân trang, trang chủ, giới thiệu, liên hệ.
- `quan-tri/` trang đăng bài (đăng nhập Google).
- `.github/workflows/dang.yml` 15 phút một lần xem có bài mới không, có thì dựng lại và đăng.
- `cau-hinh.json`: `goc`, `web` đổi khi gắn tên miền; `an_google: true` là chưa cho Google tìm thấy, đổi `false` khi chạy thật.

Trên máy: `node tao/tao.mjs`, `node tao/kiem.mjs` (kiểm liên kết), `node tao/xem.mjs` (xem thử).
Biểu tượng dùng Font Awesome Free 6.7.2 (xem `tai-san/fonts/LICENSE-fontawesome-free.txt`).
