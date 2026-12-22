# Báo cáo Bài 07: Quy ước cho màn Lịch theo phòng

## 1. Lời giao dựng màn (ở hội thoại mới)

```text
Mục tiêu: Thêm màn "Lịch theo phòng" vào ứng dụng Đặt phòng họp để lễ tân chọn một phòng và xem nhanh ai đặt giờ nào.
Bối cảnh: Dự án đã có ba màn Phòng họp, Đặt phòng, Lịch của tôi trong src/main.jsx và API /api/rooms, /api/bookings trong server/index.js.
Ràng buộc: Tuân thủ toàn bộ quy ước trong AGENTS.md. Không sửa server/index.js hay làm hỏng ba màn cũ.
Tiêu chí hoàn thành:
- Có tab "Lịch theo phòng" trên thanh điều hướng ở src/main.jsx.
- Chọn phòng từ danh sách, chỉ hiện lịch chưa hủy của phòng đó, xếp theo ngày rồi giờ bắt đầu.
- Phòng không có lịch hiện "Phòng này chưa có lịch đặt nào.".
- Màn chỉ để xem, không có nút sửa hoặc hủy.
```

## 2. Bảng đối chiếu từng dòng quy ước trong `AGENTS.md`

| STT | Quy ước trong `AGENTS.md` | Đạt / Không | Đã kiểm / bấm gì |
|---|---|---|---|
| 1 | Giữ nguyên ba màn cũ và các API trong `server/index.js` | Đạt | Mở lại 3 tab `Phòng họp`, `Đặt phòng`, `Lịch của tôi` đều hiển thị và hoạt động bình thường |
| 2 | Màn `Lịch theo phòng`: chọn một phòng từ `/api/rooms` | Đạt | Bấm tab `Lịch theo phòng`, chọn từng phòng trong dropdown `#room-select` |
| 3 | Chỉ hiện lịch chưa hủy, xếp theo ngày rồi giờ bắt đầu | Đạt | Kiểm tra danh sách thẻ hiển thị đúng thứ tự ngày tăng dần, giờ tăng dần |
| 4 | Hiển thị bằng thẻ `.booking-card` gồm tiêu đề, người đặt, ngày, giờ | Đạt | Quan sát thẻ trên màn hình có đủ `title`, `Người đặt: <owner>`, `YYYY-MM-DD · HH:MM - HH:MM` |
| 5 | Phòng không có lịch hiện `Phòng này chưa có lịch đặt nào.` | Đạt | Chọn phòng trống, thấy đúng lời nhắn `Phòng này chưa có lịch đặt nào.` |
| 6 | Chỉ để xem, không có nút sửa, đổi giờ hay hủy | Đạt | Quan sát thẻ trong `RoomSchedule.jsx` không có bất kỳ nút thao tác nào |
| 7 | Dùng màu chính `#b3121b` và class CSS sẵn có trong `src/styles.css` | Đạt | Dùng `.booking-card`, `.booking-list`, `.empty-state`, `.form-field` |
