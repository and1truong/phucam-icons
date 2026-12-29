# Hạt Cải 03 · Đền Thánh trên trời

Mở Den-Thanh-3D.html trong trình duyệt hỗ trợ WebGL. Thư viện đã nhúng Three.js và các ảnh PNG, sử dụng được khi ngoại tuyến. Bấm vào một hình, kéo để xoay hoặc dùng phím mũi tên khi vùng xem được chọn. Bấm Góc gốc để khôi phục góc nhìn và tỉ lệ. Tải PNG xuất góc hiện tại ở 1024 × 1024 px với nền trong suốt. Khi không có WebGL, trang dùng ảnh tĩnh ở góc mặc định.

- png chứa ba mươi sáu ảnh nền trong suốt.
- glb chứa ba mươi sáu mô hình glTF 2.0 để nhập vào Blender hoặc ứng dụng 3D. Đặt môi trường chiếu sáng khi xem vật liệu kim loại. Ánh sáng studio của bản HTML được thiết lập riêng.
- items.json giữ mã và dẫn chiếu Hạt Cải 03. Các mô hình minh họa ý tưởng theo bản văn, màu sắc và hoa văn được cách điệu. Ngôi ơn phước là hình ảnh biểu trưng.
- holy.js, objects.js, court.js và remaining.js dựng hình. studio.js thiết lập vật liệu, ánh sáng, bóng và máy ảnh. viewer.html là mẫu trang trước khi đóng gói.
- Để dựng lại, cần Python, Pillow, Playwright, Google Chrome hoặc Chromium (đặt CHROME_PATH nếu không dùng đường dẫn mặc định) và phông DejaVu. Chạy lần lượt python build.py, python export.py và python pack.py. Tệp HTML cuối cùng và gói ZIP được tạo ở bước cuối.
- Three.js r160 và GLTFExporter theo giấy phép trong THREE-LICENSE.txt.

## Phản biện chéo
Đã chỉnh bề mặt nước và bánh, thay các viên tròn trên bàn thờ bằng than hồng và nhựa hương, làm rõ khói, tách sắc bạc và đồng, chỉnh cao độ lưới đồng và góc nhìn, thêm bóng đổ và căn giữa mô hình theo khung chiếu.
