# Website Công ty TNHH MTV CKĐ Lộc Cường

React + Vite. Một trang (cuộn mượt) gồm: Trang chủ · Giới thiệu · Sản phẩm · Năng lực sản xuất · Hình ảnh · Liên hệ, kèm trang quản trị sản phẩm tại `#/admin`.

## 1. Chạy thử trên máy

```bash
npm install
cp .env.example .env     # điền các giá trị (xem mục 3)
npm run dev              # http://localhost:5173
npm run build            # tạo thư mục dist/
```

Cần Node.js 18 trở lên.

## 2. Cấu trúc & nơi chỉnh sửa nội dung

| Việc cần làm | File |
|---|---|
| Số điện thoại, email, link Google Maps, địa chỉ chữ, slogan, menu | `src/data/site.js` |
| Nội dung phần Giới thiệu (6 thẻ, cột mốc lịch sử) | `src/data/about.js` |
| Máy móc, nhà xưởng, quy trình, sản phẩm tiêu biểu | `src/data/capabilities.js` |
| Danh sách sản phẩm | `src/data/products.json` |
| Thư viện ảnh | `src/data/gallery.js` |
| Video chào mừng | thay file `public/video/gioi-thieu.mp4` (nên dưới 20 MB) và ảnh bìa `gioi-thieu-poster.webp` |
| Icon trên tab trình duyệt | `public/favicon-32.png`, `favicon-64.png`, `apple-touch-icon.png` |
| Màu sắc, giao diện | biến `:root` đầu file `src/styles/global.css` |
| Logo | `public/images/logo/logo.png` (Header) và `logo-light.png` (Footer, đặt trên khung trắng) |

> **Nội dung mẫu cần bạn xác nhận:** Phần Giới thiệu, Năng lực sản xuất và mô tả sản phẩm được viết khái quát, **không có số liệu, năm thành lập, công suất hay thông số kỹ thuật cụ thể**. Cột mốc lịch sử đang hiện "Đang cập nhật". Hãy sửa lại đúng thực tế trước khi công khai. Địa chỉ chữ nằm ở `addressText` trong `site.js`.

> **Logo:** đã dùng logo thật (`public/images/logo/logo.png` nền trong suốt, `logo-light.png` bản trắng cho Footer). Muốn đổi, thay hai file này.

## 3. Cấu hình EmailJS (form gửi về Gmail)

> **Đã cấu hình sẵn:** Service ID, Template ID và Public Key đã được điền mặc định trong `src/data/site.js`, nên form hoạt động ngay sau khi triển khai. Các biến `VITE_EMAILJS_*` (nếu có) sẽ ghi đè giá trị này. Phần dưới đây dùng khi cần tạo lại tài khoản/mẫu thư.

Form gọi EmailJS trực tiếp từ trình duyệt; **không cần mật khẩu Gmail**.

1. Đăng ký tại <https://www.emailjs.com> (gói miễn phí có giới hạn số email/tháng).
2. **Email Services → Add New Service → Gmail**, đăng nhập tài khoản Gmail dùng để gửi (đăng nhập bằng Google, không cần mật khẩu) → lấy **Service ID**.
3. **Email Templates → Create New Template**. Thiết lập:
   - **To Email:** `{{to_email}}` (hoặc nhập thẳng `nguyenducphat686@gmail.com`). Email nhận được đặt trong `formEmail` ở `src/data/site.js`
   - **Reply To:** `{{reply_to}}`
   - **Subject:** `Yêu cầu mới từ website – {{from_name}}`
   - **Nội dung:**
     ```
     Họ tên: {{from_name}}
     Số điện thoại: {{phone}}
     Email: {{from_email}}
     Sản phẩm quan tâm: {{product}}
     Thời gian: {{sent_at}}

     Nội dung:
     {{message}}
     ```
   → lấy **Template ID**.
4. **Account → General → Public Key**.
5. Điền vào `.env` (local) hoặc Vercel → Settings → Environment Variables:
   ```
   VITE_EMAILJS_SERVICE_ID=...
   VITE_EMAILJS_TEMPLATE_ID=...
   VITE_EMAILJS_PUBLIC_KEY=...
   ```
6. Build lại / Redeploy (biến môi trường Vite được nhúng lúc build). Gửi thử một yêu cầu để kiểm tra.

Public Key của EmailJS được thiết kế để công khai trong trình duyệt. Nên vào EmailJS → Account → Security để giới hạn theo tên miền website. Form có kiểm tra dữ liệu, ô chống spam ẩn, giãn cách 30 giây giữa 2 lần gửi, thông báo thành công/lỗi. Nếu chưa cấu hình hoặc gửi lỗi, form hiện thêm liên kết "Gửi bằng ứng dụng email" và số hotline.

## 4. Quản lý sản phẩm

### Cách A – Trang quản trị (khuyên dùng để soạn)
1. Đặt `VITE_ADMIN_PASSWORD` trong `.env` / Vercel, build lại.
2. Mở `https://tên-miền/#/admin`, đăng nhập.
3. Thêm / sửa / xóa / đổi thứ tự sản phẩm; đổi ảnh bằng cách **tải ảnh lên**, **chọn từ thư viện** hoặc **dán đường dẫn**.
4. **Quan trọng:** website không có máy chủ/cơ sở dữ liệu, nên thay đổi trong trang quản trị chỉ lưu **trong trình duyệt của bạn**. Để khách truy cập nhìn thấy:
   - Bấm **Xuất products.json**
   - Chép đè vào `src/data/products.json`
   - Commit/đẩy lên Git (Vercel tự triển khai lại) hoặc chạy `vercel --prod`.
5. Mật khẩu quản trị chạy phía trình duyệt, chỉ có tác dụng ngăn truy cập nhầm, không phải bảo mật thật. Dữ liệu công khai chỉ thay đổi khi bạn thay file và triển khai lại.

### Cách B – Sửa file trực tiếp
Mở `src/data/products.json`, sửa/thêm một khối như sau:
```json
{
  "id": "ten-khong-dau",
  "name": "Tên sản phẩm",
  "category": "Một trong các mục trong \"categories\"",
  "image": "/images/products/anh.webp",
  "summary": "Mô tả ngắn",
  "description": "Mô tả chi tiết",
  "specs": [{ "label": "Vật liệu", "value": "..." }]
}
```
Ảnh sản phẩm: bỏ file vào `public/images/products/` rồi ghi đường dẫn `/images/products/ten-anh.webp`. Nên dùng WebP/JPG, chiều dài cạnh lớn nhất khoảng 1200px, dưới 300 KB.

## 5. Quản lý hình ảnh (Gallery)

1. Bỏ ảnh vào `public/images/gallery/`: bản lớn `ten.webp` (~1400px) và bản nhỏ `ten-sm.webp` (~640px).
2. Thêm một dòng vào `src/data/gallery.js`:
   ```js
   { id: 10, ...g('ten'), category: 'Sản phẩm', caption: 'Chú thích ảnh' },
   ```
Muốn thay ảnh banner trang chủ: sửa đường dẫn trong `src/components/Hero.jsx` (và dòng `preload` trong `index.html`).

## 6. Triển khai lên Vercel

1. Đưa mã nguồn lên GitHub (không đưa `.env` và `node_modules`; đã có `.gitignore`).
2. Vào <https://vercel.com> → **Add New → Project** → chọn repo. Vercel tự nhận Vite (Build: `npm run build`, Output: `dist`).
3. Mở **Environment Variables**, thêm: `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, `VITE_ADMIN_PASSWORD`.
4. Bấm **Deploy**. Mỗi lần đẩy code mới lên nhánh chính, Vercel tự triển khai lại.
   Cách khác không dùng GitHub: `npm i -g vercel` → `vercel` → `vercel --prod`.

## 7. Kết nối tên miền riêng

1. Vercel → Project → **Settings → Domains → Add** → nhập tên miền (vd `loccuong.vn`).
2. Vercel hiển thị bản ghi DNS cần tạo tại nơi bạn mua tên miền:
   - Tên miền gốc: bản ghi **A** `@` → `76.76.21.21` (hoặc đúng giá trị Vercel hiển thị)
   - `www`: bản ghi **CNAME** `www` → `cname.vercel-dns.com` (hoặc đúng giá trị Vercel hiển thị)
3. Chờ DNS cập nhật (vài phút đến vài giờ). Vercel tự cấp HTTPS.
4. **Cập nhật SEO sau khi có tên miền:** đổi `https://example.com` thành tên miền thật trong `index.html` (thẻ `canonical`), `public/robots.txt` và `public/sitemap.xml`. Sau đó đăng ký website với Google Search Console và nộp `sitemap.xml`.

## 8. SEO & tốc độ đã có sẵn
Thẻ title/description/Open Graph, dữ liệu có cấu trúc (Organization), `robots.txt`, `sitemap.xml`, ảnh WebP tối ưu + tải lười (lazy loading), tách mã (trang quản trị và EmailJS chỉ tải khi cần), cache dài hạn qua `vercel.json`, hỗ trợ `prefers-reduced-motion`, điều hướng bàn phím.

## 9. Mở rộng trong tương lai
- Thêm mục mới: tạo component trong `src/components/`, thêm vào `src/App.jsx` và `NAV` trong `src/data/site.js`.
- Cần quản trị sản phẩm trực tuyến thật sự (khách thấy ngay, nhiều người quản trị): thay `src/hooks/useProducts.js` bằng lời gọi API/CMS (Supabase, Firebase, Sanity…); giao diện không phải sửa.
- Trang chi tiết riêng cho từng sản phẩm, đa ngôn ngữ, blog tin tức: có thể thêm `react-router` khi cần.
