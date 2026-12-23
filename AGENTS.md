# Quy ước dự án Đặt phòng họp

Tham chiếu thiết kế giao diện tại `docs/design/rooms.png` và `docs/design/my-bookings.png`.

1. **Màu thương hiệu (`#b3121b`)**: Dùng màu đỏ `#b3121b` cho tên ứng dụng trên thanh điều hướng, tab đang chọn (chữ và gạch chân), và nút hành động chính (nền `#b3121b`, chữ trắng).
2. **Thanh điều hướng**: Thanh trên cùng gồm tiêu đề `Đặt phòng họp` và 3 mục: `Đặt phòng`, `Phòng họp`, `Lịch của tôi`. Màn `Đặt phòng` hiện có phải giữ nguyên hoạt động bình thường.
3. **Định dạng ngày**: Mọi ngày hiển thị trên giao diện dùng định dạng `DD/MM/YYYY` (ví dụ `14/12/2026`). Dữ liệu gửi/lưu qua API và SQLite vẫn giữ `YYYY-MM-DD`.
4. **Trình bày dạng thẻ**: Mọi danh sách (danh sách phòng, danh sách lịch đặt) phải trình bày bằng thẻ (card) đáp ứng tốt trên màn hình nhỏ, tuyệt đối không dùng `<table>`.
5. **Màn "Phòng họp"**: Cho phép chọn/xem theo ngày; mỗi thẻ phòng hiển thị tên phòng, `Sức chứa: <n> người`, tình trạng giờ trong ngày (`HH:MM–HH:MM đã đặt` theo từng khung giờ đã đặt, hoặc `Còn trống cả ngày`), và nút `Đặt phòng này` để chuyển sang đặt phòng với phòng đó được chọn sẵn.
6. **Màn "Lịch của tôi"**: Chỉ hiển thị lịch của người dùng hiện tại (`Nam`). Mỗi thẻ hiển thị tiêu đề cuộc họp, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, và huy hiệu trạng thái (`Đã đặt` màu xanh lá nhạt hoặc `Đã hủy` màu xám nhạt).
7. **Hủy lịch bằng đổi trạng thái**: Khi hủy lịch, cập nhật trạng thái bản ghi thành `Đã hủy` trong cơ sở dữ liệu (không xóa dòng). Các lịch `Đã hủy` không được tính là trùng giờ khi đặt phòng mới.
8. **Xác nhận trước khi hủy**: Nút `Hủy lịch` (viền đỏ, chữ đỏ) chỉ hiển thị trên lịch có trạng thái `Đã đặt`. Khi bấm `Hủy lịch`, phải hỏi xác nhận lại người dùng trước khi thực hiện hủy.
9. **Ngôn ngữ tiếng Việt**: Toàn bộ nhãn giao diện, trạng thái, hộp thoại xác nhận và thông báo thành công/lỗi cho người dùng phải dùng tiếng Việt.
10. **Không quản lý phòng**: Phòng họp do hành chính quản lý; ứng dụng không có chức năng thêm, sửa hoặc xóa phòng.
11. **Người dùng thử & dữ liệu thật**: Mặc định người dùng duy nhất là `Nam` (không làm màn đăng nhập). Toàn bộ dữ liệu lấy từ API/SQLite, không chép dữ liệu giả trong ảnh mockup (ví dụ "Ôn tập sprint") vào ứng dụng hay database.
