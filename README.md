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

### 2. Quản Lý Chi Tiêu (Dashboard)
- ✅ Thêm giao dịch thu/chi
- ✅ Phân loại theo danh mục (Ăn uống, Di chuyển, Mua sắm, Khác)
- ✅ Biểu đồ thống kê (Chart.js)
- ✅ Thống kê tổng quan (Thu nhập, Chi tiêu, Tiết kiệm)
- ✅ Lịch sử giao dịch
- ✅ Mục tiêu tiết kiệm với progress bar

### 3. Mẹo Tiết Kiệm
- ✅ Chia sẻ mẹo tiết kiệm
- ✅ Lọc theo danh mục
- ✅ Hệ thống like
- ✅ Chia sẻ lên mạng xã hội
- ✅ Hiển thị số lượt thích

### 4. Thành Tựu (Achievements)
- ✅ 8 loại thành tựu khác nhau
- ✅ Hệ thống điểm và cấp độ
- ✅ Hiệu ứng confetti khi mở khóa
- ✅ Progress ring animation
- ✅ Gamification elements

### 5. Trang Chủ
- ✅ Hero section với gradient background
- ✅ Slideshow tự động
- ✅ Counter animation
- ✅ Feature cards
- ✅ Responsive design

## Công Nghệ Sử Dụng

### CSS
- **Inline CSS**: Styling trực tiếp trong HTML tags
- **Internal CSS**: Style tags trong `<head>`
- **External CSS**: File `css/styles.css` riêng biệt
- **Bootstrap 5**: Framework CSS responsive
- **Custom animations**: Keyframes, transitions, transforms
- **Flexbox & Grid**: Layout modern
- **Media queries**: Responsive breakpoints

### JavaScript
- **Inline JS**: Script trong HTML
- **External JS**: File `js/main.js`
- **Event Handling**: Click, submit, input events
- **Form Validation**: Real-time validation
- **LocalStorage API**: Lưu trữ dữ liệu
- **Chart.js**: Biểu đồ thống kê
- **Canvas Confetti**: Hiệu ứng chúc mừng

### Thư Viện
- **Bootstrap 5.3.2**: UI Framework
- **Font Awesome 6.5.1**: Icon fonts
- **Chart.js 4.4.0**: Charts and graphs
- **Canvas Confetti**: Celebration effects

### Kỹ Thuật Mới
- **CSS Variables**: Custom properties
- **CSS Gradients**: Linear gradients
- **CSS Animations**: Keyframe animations
- **Intersection Observer API**: Lazy loading, scroll animations
- **LocalStorage**: Client-side storage
- **ES6+ Features**: Arrow functions, template literals, destructuring
- **Responsive Design**: Mobile-first approach
- **SVG Graphics**: Scalable vector graphics

## Cấu Trúc File

```
html-website/
├── index.html              # Trang chủ
├── login.html             # Đăng nhập
├── register.html          # Đăng ký
├── dashboard.html         # Quản lý chi tiêu
├── tips.html              # Mẹo tiết kiệm
├── achievements.html      # Thành tựu
├── css/
│   └── styles.css        # External CSS
├── js/
│   └── main.js           # External JavaScript
└── README.md             # Tài liệu

```

## Hướng Dẫn Sử Dụng

1. **Mở website**: Mở file `index.html` trong trình duyệt
2. **Đăng ký tài khoản**: Click "Đăng Ký" và điền thông tin
3. **Đăng nhập**: Sử dụng email và mật khẩu vừa đăng ký
4. **Thêm giao dịch**: Vào Dashboard và thêm thu/chi
5. **Xem thống kê**: Biểu đồ tự động cập nhật
6. **Chia sẻ mẹo**: Vào trang "Mẹo Tiết Kiệm"
7. **Kiểm tra thành tựu**: Xem các huy hiệu đã đạt được

## Tính Năng Nổi Bật

### Validation Data
- Email format validation
- Password strength checking
- Required fields validation
- Pattern matching (số điện thoại)
- Real-time validation feedback

### Slideshow
- Auto-play slideshow
- Manual navigation với dots
- Fade in/out transitions
- Responsive images

### Event Handling
- Form submit events
- Button click events
- Input change events
- Toggle password visibility
- Filter và search functionality

### Responsive Design
- Mobile-first approach
- Bootstrap grid system
- Custom media queries
- Flexible images
- Collapsible navigation

### Icon Fonts
- Font Awesome icons
- Scalable vector icons
- Multiple icon styles
- Brand icons (social media)

## Browser Support

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile browsers

## Demo Accounts

Để test, bạn có thể đăng ký tài khoản mới hoặc sử dụng:
- Tự đăng ký với email bất kỳ
- Mật khẩu: Tối thiểu 8 ký tự, có chữ hoa, chữ thường, số

## Lưu Ý

- Dữ liệu được lưu trong LocalStorage của trình duyệt
- Xóa cache/cookies sẽ mất dữ liệu
- Không có backend thật, chỉ demo frontend
- Các tính năng social login là demo

## License

MIT License - Free to use for educational purposes
