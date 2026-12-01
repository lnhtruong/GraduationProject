# user_service

Quản lý người dùng (NestJS): hồ sơ, vai trò, đặt lại mật khẩu, yêu cầu nâng cấp giảng viên, theo dõi giảng viên, nhật ký kiểm toán.

## Chạy

```bash
cp .env.example .env
yarn install
yarn start:dev
yarn test
```

Cổng: `8002`. Cần MySQL. Gọi qua gateway với tiền tố `/api/users` hoặc `/api/instructors`.

## Endpoint (đường dẫn trong service)

| Nhóm | Endpoint |
|---|---|
| Hồ sơ | `GET /users/me`, `GET /users/profile`, `GET /users/stats`, `GET /users`, `GET /users/:id`, `PATCH /users/:id`, `PATCH /users/reset/:id` |
| Nâng cấp giảng viên | `POST /users/lecturer-requests`, `GET /users/lecturer-requests`, `GET .../mine`, `GET .../:id`, `PATCH .../:id/review` |
| Theo dõi | `POST` và `DELETE /instructors/:id/follow`, `GET /instructors/:id/stats`, `GET /users/following` |
| Kiểm toán | `GET /users/audit-logs` |

## Biến môi trường

Xem `.env.example`: kết nối MySQL, `JWT_*`, `DEFAULT_RESET_PASSWORD`. Code còn đọc `MEDIA_SERVICE_URL` và `INTERNAL_SERVICE_SECRET`.
