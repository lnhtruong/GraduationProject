# api_gateway

Điểm vào duy nhất của backend (Express, TypeScript): proxy HTTP và WebSocket, kiểm tra JWT, phân quyền theo vai trò, giới hạn tần suất, ghi log.

## Chạy

```bash
cp .env.example .env
yarn install
yarn dev          # phát triển
yarn build && yarn start
```

Cổng: `8000` (theo `.env.example`; mặc định trong code là `3000`).

## Định tuyến

| Tiền tố | Chuyển đến |
|---|---|
| `/api/auth` | auth_service |
| `/api/users`, `/api/instructors` | user_service |
| `/api/course`, `/api/instructor` | course_service |
| `/api/media`, `/api/feed`, `/socket.io` | media_service |
| `/api/payment` | payment_service |
| `/api/mascot_colab` | inference_service |
| `/health` | gateway tự trả lời |

Quyền của từng endpoint khai báo trong `src/middleware/access-policy.ts`. Endpoint mới phải thêm rule ở đó.

## Biến môi trường

Xem `.env.example`: `PORT`, `JWT_SECRET` (trùng với auth_service), `*_SERVICE_URL`, `RATE_LIMIT_WINDOW_MS`, `RATE_LIMIT_MAX`.

Tùy chọn: `RATE_LIMIT_AUTH_MUTATING_MAX`, `RATE_LIMIT_MEDIA_MUTATING_MAX`. Giới hạn tần suất áp dụng cho các thao tác ghi của nhóm auth và media.
