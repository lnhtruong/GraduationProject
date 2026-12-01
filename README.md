# StudyLoop

**Nền tảng cá nhân hóa học tập và tự động hóa giảng dạy**

Đồ án tốt nghiệp cử nhân, Khoa Công nghệ thông tin, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM (2026).

StudyLoop là nền tảng học trực tuyến kết hợp khóa học có cấu trúc với bảng tin video ngắn. Giảng viên tải lên bài giảng dài, hệ thống hỗ trợ rút gọn thành video highlight, tạo nhân vật ảo dẫn chuyện (Mascot) và sinh câu hỏi trắc nghiệm. Người học khám phá nội dung qua bảng tin được cá nhân hóa rồi đi tiếp vào khóa học đầy đủ.

## Tính năng chính

| Đối tượng | Tính năng |
|---|---|
| Học viên | Bảng tin video ngắn (cá nhân hóa, thịnh hành), tìm và ghi danh khóa học, giỏ hàng và thanh toán PayOS, theo dõi tiến độ, làm quiz, thảo luận, đánh giá, lộ trình học, theo dõi giảng viên |
| Giảng viên | Tải lên video, tạo highlight, Mascot và phụ đề, chỉnh sửa video, sinh quiz bằng AI, quản lý khóa học, xem thống kê và doanh thu |
| Quản trị viên | Duyệt khóa học và yêu cầu nâng cấp giảng viên, xử lý báo cáo vi phạm, quản lý người dùng, doanh thu, nhật ký kiểm toán |

## Kiến trúc

```mermaid
graph LR
    FE[Next.js] --> GW[API Gateway]
    GW --> AUTH[auth_service]
    GW --> USER[user_service]
    GW --> COURSE[course_service]
    GW --> MEDIA[media_service]
    GW --> PAY[payment_service]
    GW --> INF[inference_service]
    AUTH --> MAIL[mail_service]
    INF --> AI[AI worker: FastAPI trên GPU hoặc Colab]
    COURSE -- sinh quiz --> AI
    AI -- QStash webhook --> MEDIA
    AUTH & USER & COURSE & MEDIA & PAY --> DB[(MySQL)]
    AUTH & MAIL & MEDIA & PAY & INF --> REDIS[(Redis)]
```

Tác vụ AI chạy bất đồng bộ: `inference_service` chọn một worker còn hoạt động, worker nhận job và xử lý nền, kết quả được gửi về `media_service` qua QStash.

## Công nghệ

| Tầng | Công nghệ |
|---|---|
| Frontend | Next.js 16, React 19, TanStack Query, Zustand, Tailwind CSS, Radix UI |
| Backend | Node.js, NestJS (auth, user, course, media, inference), Express (gateway, payment, mail) |
| Dữ liệu | MySQL 8, Sequelize, Knex, Redis 7 |
| AI | faster-whisper, paraphrase-multilingual-mpnet-base-v2, Qwen2.5-1.5B-Instruct, gpt-4o-mini, JoyVASA, FFmpeg |
| Dịch vụ ngoài | Bunny Stream, Cloudinary, PayOS, Upstash QStash, SMTP, OpenAI |

## Cấu trúc thư mục

```
backend_services/   8 service Node.js
database/           Migration Knex và dữ liệu mẫu
deploy-model/       Mã triển khai mô hình AI (Python)
docs/               Tài liệu kỹ thuật và sơ đồ
frontend-nextjs/    Ứng dụng web
scripts/            Script triển khai và kiểm thử
```

| Service | Cổng local | Mô tả |
|---|---|---|
| [api_gateway](backend_services/api_gateway/README.md) | 8000 | Điểm vào duy nhất: xác thực, phân quyền, giới hạn tần suất |
| [auth_service](backend_services/auth_service/README.md) | 8001 | Đăng ký, đăng nhập, token, OTP |
| [user_service](backend_services/user_service/README.md) | 8002 | Hồ sơ, nâng cấp giảng viên, theo dõi |
| [media_service](backend_services/media_service/README.md) | 8003 | Video, bảng tin, trình biên tập, thông báo |
| [payment_service](backend_services/payment_service/README.md) | 8006 | Thanh toán PayOS |
| [inference_service](backend_services/inference_service/README.md) | 8007 | Điều phối worker AI và quota |
| [course_service](backend_services/course_service/README.md) | 8008 | Khóa học, quiz, ghi danh, kiểm duyệt |
| [mail_service](backend_services/mail_service/README.md) | 8009 | Gửi email |

## Chạy trên máy cục bộ

**Yêu cầu:** Node.js 20 trở lên (frontend dùng Node 24 theo `frontend-nextjs/.nvmrc`), Yarn, Docker.

### 1. MySQL và Redis

```bash
docker-compose up -d
```

### 2. Database

```bash
cd database
yarn install
yarn migrate
yarn seed      # tùy chọn; XÓA dữ liệu cũ trong các bảng trước khi nạp dữ liệu mẫu
```

Giá trị mặc định trong `knexfile.js` đã khớp với `docker-compose.yml`. Xem thêm [database/README.md](database/README.md).

### 3. Backend

Mở mỗi service trong một terminal:

```bash
cd backend_services/<tên_service>
cp .env.example .env     # điền khóa của bạn
yarn install
yarn start:dev           # service NestJS
yarn dev                 # api_gateway, payment_service, mail_service
```

Các service phải dùng cùng `JWT_SECRET` và `INTERNAL_SERVICE_SECRET`.

### 4. Frontend

```bash
cd frontend-nextjs
cp .env.example .env     # NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
yarn install
yarn dev                 # http://localhost:3000
```

### 5. Worker AI

Tính năng highlight, Mascot và quiz cần một worker GPU. Xem [deploy-model/README.md](deploy-model/README.md).

## Triển khai

| Công cụ | Dùng để |
|---|---|
| `Makefile` | Build backend, chạy migration (`make help`) |
| `scripts/deploy_ngrok.sh` | Build và chạy backend bằng PM2, mở gateway qua ngrok |
| `scripts/deploy_be.sh` | Cài đặt VPS Ubuntu và chạy backend bằng PM2 |
| `ecosystem.config.js` | Cấu hình PM2 |
| `render.yaml` | Blueprint Render cho gateway, auth, user, mail, payment (chưa có course, media, inference) |

Script `scripts/test_forgot_password_limits.sh` kiểm tra giới hạn tần suất của luồng quên mật khẩu trên hệ thống đang chạy cục bộ.

## Tài liệu

- [Mục lục tài liệu kỹ thuật](docs/INDEX.md)
- [Sơ đồ hệ thống](docs/diagrams/README.md)
- [Thuật ngữ tạo highlight](docs/highlight-generation-glossary.md)
- [API frontend đề xuất](docs/api-requirements.md)

## Nhóm thực hiện

Phan Văn Tài, Võ Duy Tân, Tô Quốc Thanh, Lê Nguyễn Hữu Trường, Phùng Anh Tuấn, Nguyễn Thị Thùy Uyên.

**Giảng viên hướng dẫn:** ThS. Trần Duy Quang.
