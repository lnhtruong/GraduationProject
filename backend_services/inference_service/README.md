# inference_service

Điều phối yêu cầu AI (NestJS) tới nhóm worker FastAPI (Colab hoặc VPS GPU, công bố qua URL công khai):

- Hai nhóm worker riêng cho highlight và Mascot.
- Chọn worker còn hoạt động theo kiểu xoay vòng; kết quả health-check lưu đệm ngắn trong bộ nhớ.
- Lưu ánh xạ `job_id` → worker vào Redis (mặc định 7 ngày) để truy vấn trạng thái và tải kết quả đúng nơi.
- Quản lý quota sử dụng AI theo vai trò.

Nếu gửi job thất bại, quota được hoàn lại và lỗi trả về cho phía gọi.

## Chạy

```bash
cp .env.example .env
yarn install
yarn start:dev
yarn test
```

Cổng: `8007` (theo `.env.example`; mặc định trong code là `3005`). Cần Redis. Gọi qua gateway với tiền tố `/api/mascot_colab`.

## Endpoint (đường dẫn trong service)

| Method | Path | Mô tả |
|---|---|---|
| GET | `/` | Thông tin service |
| GET | `/pool/status` | Tình trạng worker |
| POST | `/transcribe` | Tạo phụ đề |
| POST | `/highlight-reel`, `/highlight-reel-link`, `/highlight-edit-link` | Tạo hoặc chỉnh highlight |
| POST | `/mascot` | Tạo video Mascot |
| POST | `/generate-quiz` | Sinh quiz |
| GET | `/jobs/status/:job_id`, `/download/:job_id` | Trạng thái và kết quả job |
| GET | `/quota` | Quota còn lại |
| POST | `/quota/reserve`, `/quota/job`, `/quota/refund` | Giữ, ghi nhận, hoàn quota |

## Biến môi trường

Xem `.env.example`: `HIGHLIGHT_COLAB_API_URLS`, `MASCOT_COLAB_API_URLS` (nhiều URL cách nhau bằng dấu phẩy), `COLAB_*`, `QUOTA_*`, kết nối Redis, `MEDIA_SERVICE_URL`, `INTERNAL_SERVICE_SECRET`. Các biến `DB_*` trong file mẫu hiện không được dùng.

## Kết nối worker

1. Khởi động backend và mở gateway ra ngoài, ví dụ `bash scripts/deploy_ngrok.sh`.
2. Cấu hình QStash gửi kết quả về `<URL công khai>/api/media/webhooks/ai-model/result`.
3. Chạy worker theo [deploy-model/README.md](../../deploy-model/README.md), lấy URL công khai.
4. Thêm URL vào `.env` của service rồi khởi động lại.
