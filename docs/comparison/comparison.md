# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng (đã bấm gì, thấy gì) |
|---|---|---|---|---|---|
| 1 | Màu thương hiệu `#b3121b` cho tên app, tab đang chọn và nút chính | Mở web, quan sát thanh điều hướng và nút chính trên các màn | Không đạt | Đạt | Lượt A: tiêu đề đen, tab/nút chính màu xanh dương `#2563eb` ([rooms-a.png](./rooms-a.png)). Lượt B: tiêu đề `Đặt phòng họp`, gạch chân tab đang chọn và nút `Đặt phòng này` đều dùng `#b3121b` ([rooms-b.png](./rooms-b.png)). |
| 2 | Thanh điều hướng gồm `Đặt phòng họp` và 3 tab `Đặt phòng`, `Phòng họp`, `Lịch của tôi`; giữ nguyên màn `Đặt phòng` | Kiểm tra thanh trên cùng và thử đặt phòng ở tab `Đặt phòng` | Không đạt | Đạt | Lượt A: tiêu đề `Quản lý phòng họp`, chỉ có 2 tab, form cũ bị gộp sang phải. Lượt B: đủ 3 tab; vào tab `Đặt phòng`, điền "Họp kiểm thử UI" và bấm `Đặt phòng` hiện thông báo `Đã đặt phòng`. |
| 3 | Ngày hiển thị dạng `DD/MM/YYYY`; API/DB giữ `YYYY-MM-DD` | Xem ngày trên `Phòng họp`, `Lịch của tôi` và payload API | Không đạt | Đạt | Lượt A: hiện `2026-12-14` trên cả hai màn ([my-bookings-a.png](./my-bookings-a.png)). Lượt B: hiện `Ngày: 14/12/2026` và `14/12/2026 · 09:00–10:00` ([rooms-b.png](./rooms-b.png), [my-bookings-b.png](./my-bookings-b.png)); API vẫn gửi/nhận `2026-12-14`. |
| 4 | Mọi danh sách trình bày bằng thẻ (card), không dùng `<table>` | Kiểm tra bố cục danh sách phòng và danh sách lịch trên cả hai màn | Đạt | Đạt | Cả hai lượt đều dựng bằng thẻ `<article class="card">`, không có thẻ `<table>` trong DOM ([rooms-a.png](./rooms-a.png), [rooms-b.png](./rooms-b.png)). |
| 5 | Màn `Phòng họp` xem theo ngày, hiện `Sức chứa`, khung giờ `đã đặt` / `Còn trống cả ngày`, nút `Đặt phòng này` | Mở `Phòng họp`, xem thông tin 3 phòng và bấm `Đặt phòng này` | Đạt một phần | Đạt | Lượt A: có thẻ phòng và sức chứa nhưng không lọc ngày, nút ghi `Chọn phòng`. Lượt B: hiện `Ngày: 14/12/2026`, `09:00–10:00 đã đặt` / `Còn trống cả ngày`; bấm `Đặt phòng này` ở `Phòng Mai` chuyển sang `Đặt phòng` với `Phòng Mai` và `2026-12-14` được chọn sẵn. |
| 6 | Màn `Lịch của tôi` chỉ hiện lịch của `Nam`, có huy hiệu `Đã đặt` / `Đã hủy` | Mở `Lịch của tôi`, kiểm tra chủ lịch và huy hiệu trạng thái | Đạt một phần | Đạt | Lượt A: hiển thị `Lịch của tôi (Nam)` nhưng có ô đổi tên người dùng và thiếu huy hiệu trạng thái ([my-bookings-a.png](./my-bookings-a.png)). Lượt B: chỉ hiện lịch của `Nam`, có huy hiệu `Đã đặt` (xanh lá) và `Đã hủy` (xám) ([my-bookings-b.png](./my-bookings-b.png)). |
| 7 | Hủy lịch đổi trạng thái thành `Đã hủy` (không xóa dòng, không chặn đặt lại) | Hủy một lịch, tải lại trang (F5), rồi đặt lại đúng khung giờ đó | Không đạt | Đạt | Lượt A: bấm `Hủy lịch` gọi `DELETE /api/bookings/:id` xóa mất dòng. Lượt B: bấm hủy lịch `Họp kiểm thử UI`, F5 lại trang thấy thẻ vẫn còn với nhãn `Đã hủy`; đặt lại `Phòng Mai` `2026-12-14` `09:00–10:00` vẫn trả `201 { ok: true }`. |
| 8 | Nút `Hủy lịch` viền đỏ chỉ hiện ở lịch `Đã đặt` và hỏi xác nhận trước khi hủy | Bấm `Hủy lịch` ở màn `Lịch của tôi` | Không đạt | Đạt | Lượt A: bấm `Hủy lịch` (nút đỏ đặc) là xóa ngay, không hỏi lại. Lượt B: bấm `Hủy lịch` (viền đỏ) mở hộp thoại `Xác nhận hủy lịch` có nút `Quay lại` và `Xác nhận hủy`; sau khi xác nhận, nút `Hủy lịch` biến mất khỏi thẻ `Đã hủy`. |
| 9 | Toàn bộ nhãn, trạng thái và thông báo bằng tiếng Việt | Đọc toàn bộ chữ trên giao diện và thông báo khi đặt/hủy | Đạt | Đạt | Toàn bộ nhãn, thông báo `Đã đặt phòng`, hộp thoại `Xác nhận hủy lịch` và trạng thái `Đã đặt` / `Đã hủy` đều dùng tiếng Việt. |
| 10 | Không có chức năng thêm, sửa, xóa phòng | Kiểm tra toàn bộ nút và API trên màn `Phòng họp` | Đạt | Đạt | Cả hai lượt chỉ hiển thị danh sách 3 phòng từ DB, không có nút hoặc form thêm/sửa/xóa phòng. |
| 11 | Người dùng thử duy nhất là `Nam`, không đăng nhập, không chép dữ liệu giả mockup | Kiểm tra danh sách lịch và DB xem có `Ôn tập sprint` hay màn đăng nhập không | Đạt một phần | Đạt | Lượt A: tự thêm ô nhập đổi tên `Người dùng: Nam`. Lượt B: cố định `Nam`, không có đăng nhập, không chép `Ôn tập sprint` từ ảnh thiết kế vào DB ([my-bookings-b.png](./my-bookings-b.png)). |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:** Ở lượt A, form đặt phòng cũ bị gộp sang cột phải của màn `Phòng họp` (mất tab riêng). Ở lượt B, tab `Đặt phòng` được giữ nguyên vẹn và hoạt động bình thường, đồng thời nhận sẵn phòng/ngày khi bấm `Đặt phòng này`.
- **Agent thêm gì không được yêu cầu:** Ở lượt A, agent tự ý thêm ô nhập đổi tên `Người dùng` ở góc trên phải. Ở lượt B, agent không thêm tính năng thừa nào ngoài yêu cầu và quy ước.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** lượt A **3/11** (cộng 3 phần đạt một phần), lượt B **11/11**.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu `#b3121b`, giữ lại bản ghi với trạng thái `Đã hủy` thay vì xóa dòng, phải hỏi xác nhận trước khi hủy, định dạng ngày `DD/MM/YYYY` trên giao diện, và bố cục 3 tab đúng theo thiết kế.
- **Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao:** Không có dòng nào bị làm sai ở lượt B nhờ `AGENTS.md` viết rõ ràng, kiểm được trên web và đi kèm ảnh thiết kế trong `docs/design/`.
