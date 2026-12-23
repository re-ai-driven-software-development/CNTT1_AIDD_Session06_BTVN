# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu thương hiệu `#b3121b` cho tên app, tab đang chọn và nút chính | Mở web, quan sát thanh điều hướng và nút chính trên các màn | Không đạt (dùng màu xanh dương `#2563eb`, tiêu đề màu đen) | Đạt (đúng màu `#b3121b` ở tiêu đề, gạch chân tab và nút chính) | [rooms-a.png](./rooms-a.png), [rooms-b.png](./rooms-b.png) |
| 2 | Thanh điều hướng gồm `Đặt phòng họp` và 3 tab `Đặt phòng`, `Phòng họp`, `Lịch của tôi`; giữ nguyên màn `Đặt phòng` | Kiểm tra thanh trên cùng và thử đặt phòng ở tab `Đặt phòng` | Không đạt (tiêu đề `Quản lý phòng họp`, chỉ có 2 tab, gộp form sang phải) | Đạt (đủ 3 tab, màn `Đặt phòng` giữ nguyên hoạt động bình thường) | [rooms-a.png](./rooms-a.png), [rooms-b.png](./rooms-b.png) |
| 3 | Ngày hiển thị dạng `DD/MM/YYYY`; API/DB giữ `YYYY-MM-DD` | Xem ngày trên `Phòng họp`, `Lịch của tôi` và kiểm tra payload API | Không đạt (hiển thị `2026-12-14` dạng `YYYY-MM-DD`) | Đạt (hiển thị `14/12/2026`, `15/12/2026`; API giữ `2026-12-14`) | [my-bookings-a.png](./my-bookings-a.png), [my-bookings-b.png](./my-bookings-b.png) |
| 4 | Mọi danh sách trình bày bằng thẻ (card), không dùng `<table>` | Kiểm tra bố cục danh sách phòng và danh sách lịch trên cả hai màn | Đạt | Đạt (lưới thẻ 3 cột giống thiết kế, không dùng `<table>`) | [rooms-a.png](./rooms-a.png), [rooms-b.png](./rooms-b.png) |
| 5 | Màn `Phòng họp` xem theo ngày, hiện `Sức chứa`, khung giờ `đã đặt` / `Còn trống cả ngày`, nút `Đặt phòng này` | Mở `Phòng họp`, xem thông tin 3 phòng và bấm `Đặt phòng này` | Đạt một phần (không lọc theo ngày, nút ghi `Chọn phòng`) | Đạt (hiện `Ngày: 14/12/2026`, đúng khung giờ và nút `Đặt phòng này`) | [rooms-a.png](./rooms-a.png), [rooms-b.png](./rooms-b.png) |
| 6 | Màn `Lịch của tôi` chỉ hiện lịch của `Nam`, có huy hiệu `Đã đặt` / `Đã hủy` | Mở `Lịch của tôi`, kiểm tra chủ lịch và huy hiệu trạng thái | Đạt một phần (có ô đổi tên người dùng, thiếu huy hiệu trạng thái) | Đạt (chỉ hiện lịch của `Nam`, có huy hiệu `Đã đặt` xanh lá / `Đã hủy` xám) | [my-bookings-a.png](./my-bookings-a.png), [my-bookings-b.png](./my-bookings-b.png) |
| 7 | Hủy lịch đổi trạng thái thành `Đã hủy` (không xóa dòng, không chặn đặt lại) | Hủy một lịch, tải lại trang (F5), rồi đặt lại đúng khung giờ đó | Không đạt (gọi `DELETE` xóa hẳn dòng khỏi DB) | Đạt (`PATCH /cancel` đổi thành `Đã hủy`, còn dòng sau F5, đặt lại được) | Kiểm thử API & UI trên `app-b` |
| 8 | Nút `Hủy lịch` viền đỏ chỉ hiện ở lịch `Đã đặt` và hỏi xác nhận trước khi hủy | Bấm `Hủy lịch` ở màn `Lịch của tôi` | Không đạt (bấm là hủy ngay, không hỏi xác nhận) | Đạt (mở hộp thoại `Xác nhận hủy lịch` với `Quay lại` / `Xác nhận hủy`) | [my-bookings-a.png](./my-bookings-a.png), [my-bookings-b.png](./my-bookings-b.png) |
| 9 | Toàn bộ nhãn, trạng thái và thông báo bằng tiếng Việt | Đọc toàn bộ chữ trên giao diện và thông báo khi đặt/hủy | Đạt | Đạt | [rooms-b.png](./rooms-b.png), [my-bookings-b.png](./my-bookings-b.png) |
| 10 | Không có chức năng thêm, sửa, xóa phòng | Kiểm tra toàn bộ nút và API trên màn `Phòng họp` | Đạt | Đạt | [rooms-a.png](./rooms-a.png), [rooms-b.png](./rooms-b.png) |
| 11 | Người dùng thử duy nhất là `Nam`, không đăng nhập, không chép dữ liệu giả mockup | Kiểm tra danh sách lịch và DB xem có `Ôn tập sprint` hay màn đăng nhập không | Đạt một phần (tự thêm ô nhập `Người dùng:`) | Đạt (cố định `Nam`, không đăng nhập, không chép dữ liệu giả mockup) | [rooms-a.png](./rooms-a.png), [my-bookings-b.png](./my-bookings-b.png) |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:** Ở lượt A, form đặt phòng cũ bị gộp sang cột phải của màn `Phòng họp` (mất tab riêng). Ở lượt B, tab `Đặt phòng` được giữ nguyên vẹn và hoạt động bình thường, đồng thời nhận sẵn phòng/ngày khi bấm `Đặt phòng này`.
- **Agent thêm gì không được yêu cầu:** Ở lượt A, agent tự ý thêm ô nhập đổi tên `Người dùng` ở góc trên phải. Ở lượt B, agent không thêm tính năng thừa nào ngoài yêu cầu và quy ước.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** lượt A **3/11** (cộng 3 phần đạt một phần), lượt B **11/11**.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu `#b3121b`, giữ lại bản ghi với trạng thái `Đã hủy` thay vì xóa dòng, phải hỏi xác nhận trước khi hủy, định dạng ngày `DD/MM/YYYY` trên giao diện, và bố cục 3 tab đúng theo thiết kế.
- **Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao:** Không có dòng nào bị làm sai ở lượt B nhờ `AGENTS.md` viết rõ ràng, kiểm được trên web và đi kèm ảnh thiết kế trong `docs/design/`.
