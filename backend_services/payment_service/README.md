# payment_service

Thanh toán qua PayOS (Express, CommonJS, SDK `@payos/node`): tạo link và mã QR, nhận webhook, lưu giao dịch, phát sự kiện qua Redis. Đơn chưa thanh toán bị hủy sau 5 phút.

## Chạy

```bash
cp .env.example .env
yarn install
yarn dev          # phát triển
yarn start
```

Cổng: `8006`. Cần MySQL, Redis và thông tin kênh thanh toán PayOS. Gọi qua gateway với tiền tố `/api/payment`.

## Endpoint (đường dẫn trong service)

| Method | Path | Mô tả |
|---|---|---|
| POST | `/create-payment` | Tạo link thanh toán cho giỏ hàng |
| POST | `/buy-now` | Mua ngay một khóa học |
| POST | `/payos-callback` | Webhook từ PayOS |
| GET | `/order-status/:orderCode` | Trạng thái đơn |
| GET | `/transactions`, `/transactions/:id` | Lịch sử giao dịch |
| GET | `/return`, `/cancel` | Trang kết quả thanh toán |

## Webhook khi phát triển cục bộ

PayOS cần URL công khai. Chạy `ngrok http 8000` để mở gateway, rồi:

1. Đặt `PAYOS_WEBHOOK_URL=https://<domain-ngrok>/api/payment/payos-callback` trong `.env`.
2. Khai báo cùng URL đó trong kênh thanh toán trên [PayOS Dashboard](https://my.payos.vn/).

## Biến môi trường

Xem `.env.example`: `PAYOS_*`, kết nối MySQL và Redis, `PORT`. Code còn đọc `COURSE_SERVICE_URL` (mặc định `http://localhost:8008`) và `REDIS_PASSWORD`.

Sự kiện Redis: [REDIS_EVENTS.md](REDIS_EVENTS.md).
