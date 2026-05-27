# MoneyTracker - Website Quản Lý Chi Tiêu

Website quản lý chi tiêu cá nhân với đầy đủ tính năng, giao diện đẹp và responsive.

## Tính Năng

### 1. Đăng Nhập & Đăng Ký
- ✅ Form đăng ký với validation đầy đủ
- ✅ Kiểm tra độ mạnh mật khẩu (Password strength indicator)
- ✅ Xác thực email format
- ✅ Lưu trữ dữ liệu với LocalStorage
- ✅ Toggle hiển thị/ẩn mật khẩu
- ✅ Remember me functionality

### 2. Quên Mật Khẩu
- ✅ Flow 3 bước: Nhập email → Xác thực OTP → Đặt mật khẩu mới
- ✅ OTP 6 số tự động chuyển ô khi nhập
- ✅ Đếm ngược thời gian hiệu lực OTP (5 phút)
- ✅ Gửi lại mã OTP
- ✅ Step indicator hiển thị tiến độ
- ✅ Kiểm tra độ mạnh mật khẩu mới

### 3. Quản Lý Chi Tiêu (Dashboard)
- ✅ Thêm giao dịch thu/chi
- ✅ Phân loại theo danh mục (Ăn uống, Di chuyển, Mua sắm, Khác)
- ✅ Biểu đồ thống kê (Chart.js)
- ✅ Thống kê tổng quan (Thu nhập, Chi tiêu, Tiết kiệm)
- ✅ Lịch sử giao dịch (10 giao dịch gần nhất)
- ✅ Xóa giao dịch
- ✅ Mục tiêu tiết kiệm với progress bar
- ✅ Đặt mục tiêu mới qua Modal (không tạo trang mới)

### 4. Thông Tin Tài Khoản (Profile)
- ✅ Hiển thị thông tin cá nhân
- ✅ Chỉnh sửa thông tin qua Modal (không tạo trang mới)
- ✅ Đổi mật khẩu với xác thực mật khẩu cũ
- ✅ Thống kê nhanh (số giao dịch, tiết kiệm, ngày sử dụng)
- ✅ Hiển thị thành tựu đã đạt được
- ✅ Xuất dữ liệu JSON
- ✅ Xóa tài khoản

### 5. Cài Đặt (Settings)
- ✅ Giao diện: Dark mode, hiệu ứng, ngôn ngữ, đơn vị tiền tệ
- ✅ Thông báo: Nhắc chi tiêu, cảnh báo ngân sách, thành tựu, email hàng tháng
- ✅ Tài chính: Ngân sách hàng tháng, mục tiêu tiết kiệm
- ✅ Bảo mật: 2FA, tự động đăng xuất, ẩn số dư
- ✅ Dữ liệu: Xuất JSON, xuất CSV, xóa dữ liệu
- ✅ Về ứng dụng: Phiên bản, liên hệ, điều khoản

### 6. Mẹo Tiết Kiệm
- ✅ Chia sẻ mẹo tiết kiệm
- ✅ Lọc theo danh mục
- ✅ Hệ thống like
- ✅ Chia sẻ lên mạng xã hội (Modal)
- ✅ Copy link chia sẻ

### 7. Thành Tựu (Achievements)
- ✅ 8 loại thành tựu khác nhau
- ✅ Hệ thống điểm và cấp độ
- ✅ Hiệu ứng confetti khi mở khóa
- ✅ Progress ring animation (SVG)
- ✅ Tự động kiểm tra và mở khóa thành tựu

### 8. Trang Chủ
- ✅ Hero section với gradient background
- ✅ Slideshow tự động
- ✅ Feature cards với hover effect
- ✅ Responsive design

## Dark Mode

- ✅ Mặc định là chế độ **sáng (Light)**
- ✅ Chuyển sang **tối (Dark)** bằng nút toggle trên navbar
- ✅ Không phụ thuộc vào cài đặt hệ thống
- ✅ Lưu lại lựa chọn qua localStorage
- ✅ Override toàn bộ Bootstrap components trong dark mode

## Công Nghệ Sử Dụng

### CSS
- **External CSS**: Toàn bộ style tập trung tại `css/styles.css`
- **CSS Variables**: Quản lý màu sắc light/dark mode qua `:root` và `body.dark-mode`
- **Bootstrap 5**: Framework CSS responsive
- **Custom animations**: `fadeInUp`, `fadeIn`, `slideInDown`, `spin`, `pulse`, `bounce`
- **Flexbox & Grid**: Layout modern
- **Media queries**: Responsive breakpoints

### JavaScript
- **External JS**: File `js/main.js` dùng chung toàn bộ trang
- **ThemeManager**: Quản lý dark mode thủ công (mặc định light)
- **NotificationSystem**: Hiển thị thông báo toast
- **StorageManager**: Wrapper cho localStorage
- **FormValidator**: Validate form tái sử dụng
- **LocalStorage API**: Lưu trữ toàn bộ dữ liệu phía client

### Thư Viện
- **Bootstrap 5.3.2**: UI Framework + Modal
- **Font Awesome 6.5.1**: Icon fonts
- **Chart.js 4.4.0**: Biểu đồ thống kê
- **Canvas Confetti**: Hiệu ứng chúc mừng khi mở khóa thành tựu

## Cấu Trúc File

```
MoneyTracker/
├── index.html              # Trang chủ
├── login.html              # Đăng nhập
├── register.html           # Đăng ký
├── forgot-password.html    # Quên mật khẩu (3 bước)
├── dashboard.html          # Quản lý chi tiêu
├── profile.html            # Thông tin tài khoản
├── settings.html           # Cài đặt ứng dụng
├── tips.html               # Mẹo tiết kiệm
├── achievements.html       # Thành tựu
├── css/
│   └── styles.css          # Toàn bộ CSS (không có inline style)
├── js/
│   └── main.js             # JavaScript dùng chung
└── README.md               # Tài liệu
```

## Hướng Dẫn Sử Dụng

1. **Mở website**: Mở file `index.html` trong trình duyệt
2. **Đăng ký tài khoản**: Click "Đăng Ký" và điền thông tin
3. **Đăng nhập**: Sử dụng email và mật khẩu vừa đăng ký
4. **Quên mật khẩu**: Click "Quên mật khẩu?" → nhập email → nhập OTP (xem console) → đặt mật khẩu mới
5. **Thêm giao dịch**: Vào Dashboard và thêm thu/chi
6. **Đặt mục tiêu**: Nhấn "Đặt Mục Tiêu Mới" → popup Modal
7. **Cập nhật thông tin**: Vào Profile → nhấn "Chỉnh Sửa" → popup Modal
8. **Đổi giao diện**: Nhấn nút 🌙 Tối / ☀️ Sáng trên navbar
9. **Cài đặt**: Vào Settings để tuỳ chỉnh ngân sách, thông báo...
10. **Xem thành tựu**: Tự động mở khóa khi đủ điều kiện

## Lưu Ý Kỹ Thuật

- **Trùng ID**: Khi dùng Modal + form inline cùng trang, cần đặt id khác nhau (prefix `m_` cho input trong modal) để tránh `getElementById` lấy nhầm phần tử
- **OTP demo**: Mã OTP hiển thị trong `console.log` (thực tế cần gửi qua email/SMS)
- **Dark mode**: Dùng `body.dark-mode` class thay vì `prefers-color-scheme` media query để không bị ảnh hưởng bởi hệ thống

## Lưu Ý Chung

- Dữ liệu được lưu trong LocalStorage của trình duyệt
- Xóa cache/cookies sẽ mất dữ liệu
- Không có backend thật, chỉ demo frontend
- Các tính năng social login/share là demo

## Browser Support

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile browsers

## License

MIT License - Free to use for educational purposes
