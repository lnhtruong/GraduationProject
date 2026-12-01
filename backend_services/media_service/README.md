# media_service

Phương tiện và tương tác (NestJS): tải video lên Bunny Stream, ảnh lên Cloudinary, bảng tin video ngắn và đề xuất, dự án chỉnh sửa, Mascot, thông báo, webhook.

## Chạy

```bash
cp .env.example .env
yarn install
yarn start:dev
yarn test
```

Cổng: `8003`. Cần MySQL, Redis và tài khoản Bunny Stream, Cloudinary. Gọi qua gateway với tiền tố `/api/media`.

## Nhóm endpoint (đường dẫn trong service)

| Đường dẫn gốc | Chức năng |
|---|---|
| `/videos`, `/bunny` | Dữ liệu video, tạo phiên tải lên và phát |
| `/cloudinary` | Ký và tải ảnh |
| `/feed` | Bảng tin, tương tác, lượt xem, bình luận, thống kê |
| `/projects`, `/mascot_images`, `/mascot_overlays` | Trình biên tập và Mascot |
| `/notifications`, `/sse` | Thông báo và Server-Sent Events |
| `/webhooks` | Nhận kết quả từ Bunny, Cloudinary và worker AI (qua QStash) |

WebSocket: xem [src/websocket/README.md](src/websocket/README.md).

## Biến môi trường

Xem `.env.example`: kết nối MySQL và Redis, `JWT_*`, khóa Cloudinary (`CLOUD_NAME`, `API_KEY`, `API_SECRET`), `BUNNY_STREAM_*`, `QSTASH_*_SIGNING_KEY`, `PUBLIC_WEBHOOK_URL`, `APP_BASE_URL`, `COURSE_SERVICE_URL`, `INTERNAL_SERVICE_SECRET`.

`QSTASH_SKIP_VERIFY=true` bỏ qua kiểm chữ ký webhook, chỉ dùng khi phát triển.

Chi tiết thiết kế: [docs/04-modules/media-service.md](../../docs/04-modules/media-service.md).
