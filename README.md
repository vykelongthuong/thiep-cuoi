# Thiệp cưới online

Thiệp cưới tĩnh dành cho Đức Phương và Khánh Huyền. Dự án dùng HTML, CSS và JavaScript thuần; không cần cài thư viện hay chạy bước build.

## Xem thiệp

Mở `index.html` trong trình duyệt để xem nhanh. Khi cần kiểm tra bản triển khai, chia sẻ thiệp, dùng bản đồ hoặc sao chép đường dẫn, hãy chạy qua một máy chủ web tĩnh. Ví dụ, nếu máy đã có Python:

```powershell
py -m http.server 8000
```

Sau đó mở `http://localhost:8000`. Có thể triển khai nguyên thư mục lên GitHub Pages, Netlify hoặc dịch vụ lưu trữ web tĩnh tương đương.

## Chỉnh sửa thông tin

Thông tin sự kiện, gia đình, địa điểm, album, trang phục, nhạc và RSVP nằm trong [`js/config.js`](js/config.js). Ảnh và nhạc nằm trong `assets/`. Bố cục và màu sắc nằm trong `css/style.css`; các tương tác nằm trong `js/main.js`.

Khi đổi ngày cưới, cập nhật `schedule.weddingDateISO`, giờ tiệc, thứ, ngày âm lịch và các mốc lịch trình tương ứng trong cùng file. Ngày, lịch tháng, bộ đếm ngược và tệp lịch được lấy từ cấu hình sự kiện.

## Đường dẫn khách mời

Đường dẫn có thể mang tên khách và giờ tiệc để thiệp tự điền thông tin:

```text
?guest=Anh%20Minh%20%26%20Ch%E1%BB%8B%20Lan&h=11&m=00
```

Tên khách cũng được nhận qua tham số `to`, `khach` hoặc `name`. Thêm `open=1` để bỏ qua màn hình phong bì. Thêm `admin=1` để mở công cụ tạo đường dẫn.

## RSVP và lời chúc

Nếu chưa cấu hình `rsvpEndpoint`, lời chúc chỉ lưu trong trình duyệt của khách và không được gửi về gia đình. Để nhận phản hồi tập trung, cấu hình một endpoint trong `js/config.js`. Trình duyệt gửi JSON dưới dạng `text/plain` để tương thích với yêu cầu cross-origin dạng đơn giản; endpoint cần đọc nội dung request và lưu lại. Với Google Apps Script, phần dữ liệu có trong `e.postData.contents`.

## Ghi chú triển khai

- Bản đồ và Google Fonts cần kết nối Internet.
- Đường dẫn ảnh chia sẻ `og:image` đang là đường dẫn tương đối. Sau khi chọn tên miền chính thức, nên kiểm tra ảnh xem trước trên Zalo, Messenger và các nền tảng chia sẻ.
- Tệp nhạc chỉ được tải khi khách bật nhạc.
