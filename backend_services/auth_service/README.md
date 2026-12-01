# auth_service

Xác thực người dùng (NestJS): đăng ký, đăng nhập, đăng nhập qua Google, GitHub, Facebook, cấp và làm mới token, đăng xuất, quên mật khẩu bằng OTP.

## Chạy

```bash
cp .env.example .env
yarn install
yarn start:dev
yarn test
```

Cổng: `8001`. Cần MySQL, Redis và `mail_service` (gửi OTP).

## Endpoint

Gọi qua gateway với tiền tố `/api/auth`.

| Method | Path | Mô tả |
|---|---|---|
| POST | `/register`, `/login` | Đăng ký, đăng nhập bằng email |
| POST | `/google` | Đăng nhập Google |
| GET | `/github`, `/github/callback` | OAuth GitHub |
| GET | `/facebook`, `/facebook/callback` | OAuth Facebook |
| GET | `/oauth-session` | Lấy phiên sau khi OAuth |
| POST | `/refresh`, `/logout` | Làm mới và thu hồi phiên |
| POST | `/validate`, `/issue-token` | Kiểm tra và cấp token |
| POST | `/forgot-password`, `/check-otp` | Khôi phục mật khẩu |

## Biến môi trường

Xem `.env.example`: kết nối MySQL và Redis, `JWT_*`, `CORS_ORIGINS`, `MAIL_SERVICE_URL`, `FRONTEND_URL`, khóa OAuth (`GOOGLE_*`, `GITHUB_*`, `FACEBOOK_*`).

Chi tiết thiết kế: [docs/04-modules/auth-service.md](../../docs/04-modules/auth-service.md).
