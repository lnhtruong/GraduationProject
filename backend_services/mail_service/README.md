# mail_service

Gửi email giao dịch (Express, Nodemailer): OTP, quên mật khẩu, email tùy chỉnh. Service nội bộ, được `auth_service` gọi, không đi qua gateway.

## Chạy

```bash
cp .env.example .env
yarn install
yarn dev          # phát triển
yarn start
```

Cổng: `8009` (theo `.env.example`; mặc định trong code là `3000`). Cần Redis và tài khoản SMTP (Gmail cần App Password).

## Endpoint

| Method | Path | Mô tả |
|---|---|---|
| POST | `/mail/otp` | Gửi OTP, có giới hạn tần suất theo email |
| POST | `/mail/forgot-password` | Gửi email quên mật khẩu |
| POST | `/mail/custom` | Gửi email tùy chỉnh |

## Biến môi trường

Xem `.env.example`: `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASS`, `MAIL_FROM`, `PORT`, `REDIS_*`.
