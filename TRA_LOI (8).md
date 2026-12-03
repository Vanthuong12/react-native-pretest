# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CĐ-CNTT18B29
- Mã lớp: CNTT K18
- Ngày thực hiện: 2026-12-03
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Dữ liệu đầu vào:
Nội dung người dùng nhập vào ô TextInput.
Các thao tác nhấn nút Lưu và Xóa.
Kết quả giao diện:

Hiển thị tiêu đề GHI NHỚ NHANH.
Hiển thị ô nhập nội dung.
Hiển thị hai nút XÓA và LƯU.
Hiển thị nội dung sau khi nhấn Lưu.
Khi nhấn Xóa, xóa nội dung trong ô nhập và kết quả hiển thị.

### 1.2. Các state và vai trò

Có hai state:
text: Lưu nội dung người dùng đang nhập trong ô TextInput.
result: Lưu nội dung được hiển thị sau khi nhấn nút Lưu.

### 1.3. Luồng nhập / Lưu / Xóa

Khi nhập: Nội dung được cập nhật vào biến text thông qua setText.
Khi nhấn Lưu: Nội dung trong text được cập nhật vào result bằng setResult(text).
Khi nhấn Xóa: setText('') xóa nội dung nhập và setResult('') xóa kết quả hiển thị.

### 1.4. Đầu vào không hợp lệ và cách xử lý

Tình huống không hợp lệ: Người dùng không nhập nội dung nhưng nhấn Lưu.
Cách xử lý: Kiểm tra nội dung trước khi lưu, chỉ lưu khi ô nhập có nội dung. Nếu nội dung rỗng thì không cập nhật kết quả.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@vanthuong/baiktralan1

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Dấu ngoặc () khiến hàm increase được gọi ngay.
Trong khi đó, onPress cần nhận hàm để thực hiện khi người dùng nhấn nút.
Vì vậy, có thể xảy ra lỗi cập nhật state liên tục khi render.

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả Chưa lưu nội dung.

**Hành động:**

Xin chào, nhấn nút Lưu.

**Kết quả mong đợi:**

Hiển thị Nội dung đã lưu: Xin chào.

**Kết quả quan sát:**

Hiển thị đúng nội dung đã lưu.

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả Chưa lưu nội dung.

**Hành động:**

Không nhập nội dung, nhấn nút Lưu.

**Kết quả mong đợi:**

Kết quả vẫn là Chưa lưu nội dung.

**Kết quả quan sát:**

Không ghi đè kết quả.

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả Chưa lưu nội dung.

**Hành động:**

Nhập vài dấu cách, nhấn nút Lưu.

**Kết quả mong đợi:**

Không lưu nội dung, kết quả vẫn là Chưa lưu nội dung.

**Kết quả quan sát:**

Không ghi đè kết quả.

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập có Xin chào, kết quả Nội dung đã lưu: Xin chào.

**Hành động:**

Nhấn nút Xóa.

**Kết quả mong đợi:**

Ô nhập trống và kết quả trở về Chưa lưu nội dung.

**Kết quả quan sát:**

Xóa ô nhập và đưa kết quả về ban đầu.

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/Vanthuong12/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
