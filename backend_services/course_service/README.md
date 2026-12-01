# course_service

Nghiệp vụ học tập (NestJS): khóa học và kiểm duyệt, bài học, quiz, tiến độ, ghi danh, giỏ hàng, đánh giá, thảo luận, lộ trình, báo cáo vi phạm, doanh thu.

## Chạy

```bash
cp .env.example .env
yarn install
yarn start:dev
yarn test
```

Cổng: `8008`. Cần MySQL. Gọi qua gateway với tiền tố `/api/course`.

## Nhóm endpoint (đường dẫn trong service)

| Đường dẫn gốc | Chức năng |
|---|---|
| `/courses`, `/categories` | Khóa học, tìm kiếm, thống kê, yêu cầu chỉnh sửa |
| `/lessons`, `/lesson-activities`, `/lesson-progress` | Bài học và tiến độ |
| `/quizzes`, `/quiz-submissions` | Quiz thủ công, quiz AI, bài nộp |
| `/lessons/:lessonId/discussions`, `/discussions` | Thảo luận |
| `/enroll`, `/carts`, `/wishlist` | Ghi danh, giỏ hàng, yêu thích |
| `/feedbacks`, `/feedback-reactions` | Đánh giá khóa học |
| `/roadmaps` | Lộ trình học |
| `/reports`, `/audit-logs` | Báo cáo vi phạm, nhật ký |
| `/admin/revenue`, `/instructor/revenue` | Doanh thu |
| `/users` | Thông tin người dùng |

## Biến môi trường

Xem `.env.example`: kết nối MySQL, `JWT_*`, `MEDIA_SERVICE_URL`, `INFERENCE_SERVICE_BASE_URL`, `AI_SERVICE_BASE_URL` (worker sinh quiz), `INTERNAL_SERVICE_SECRET`.

Chi tiết thiết kế: [docs/04-modules/course-service.md](../../docs/04-modules/course-service.md).
