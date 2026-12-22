# Quy ước dự án Đặt phòng họp

- Giữ nguyên ba màn cũ (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`) và các API trong `server/index.js`.
- Màn `Lịch theo phòng`: cho chọn một phòng từ danh sách `/api/rooms` (mặc định phòng đầu tiên).
- Chỉ hiển thị lịch chưa hủy của phòng đang chọn, xếp theo ngày tăng dần rồi giờ bắt đầu tăng dần.
- Mỗi lịch hiển thị bằng thẻ (`.booking-card`), gồm tiêu đề, người đặt (`owner`), ngày `YYYY-MM-DD`, giờ `HH:MM - HH:MM`.
- Phòng không có lịch thì hiển thị lời nhắn `Phòng này chưa có lịch đặt nào.`.
- Màn `Lịch theo phòng` chỉ để xem: không có nút sửa, đổi giờ hay hủy lịch.
- Dùng màu chính `#b3121b` và các class CSS sẵn có trong `src/styles.css`.
