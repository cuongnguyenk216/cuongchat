# CUONGCHAT

Website chat AI tiếng Việt, có giao diện responsive, lịch sử trò chuyện lưu trên trình duyệt và chế độ sáng/tối.

## Chạy trên máy tính Windows

1. Cài Node.js (bản LTS) từ https://nodejs.org/
2. Giải nén thư mục dự án.
3. Mở Terminal/CMD tại thư mục `cuongchat`.
4. Chạy `npm install`.
5. Sao chép `.env.example` thành `.env`.
6. Mở `.env` và điền API key do nhà cung cấp AI cấp. Có thể chỉnh `AI_BASE_URL` và `AI_MODEL` theo nhà cung cấp.
7. Chạy `npm start`.
8. Mở http://localhost:3000

## Bảo mật

- API key chỉ được đặt trong file `.env` trên máy chủ.
- Không đưa API key vào `public/index.html`, GitHub công khai hoặc gửi cho người khác.
- Không chia sẻ file `.env`.
- Khi triển khai lên Internet, hãy dùng HTTPS, giới hạn tần suất gọi API, thêm xác thực người dùng và thiết lập hạn mức chi phí.

## Cấu trúc

- `public/index.html`: giao diện chat.
- `server.js`: máy chủ trung gian gọi API AI.
- `.env.example`: mẫu cấu hình.
