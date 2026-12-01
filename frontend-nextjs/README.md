# Frontend StudyLoop

Ứng dụng web của StudyLoop, dùng Next.js 16 (App Router), React 19, TanStack Query, Zustand, Tailwind CSS và Radix UI.

## Chạy

Cần Node theo `.nvmrc` và backend đang chạy.

```bash
cp .env.example .env     # NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
yarn install
yarn dev                 # http://localhost:3000
yarn build && yarn start
yarn lint
```

## Cấu trúc

| Thư mục | Nội dung |
|---|---|
| `app/` | Route. Nhóm `(auth)`, `(app)` (học viên), `(instructor)`, `(admin)`, cùng `editor` và `newsfeed` |
| `features/` | Mã theo tính năng: `api/`, `components/`, `hooks/` |
| `components/` | Thành phần dùng chung |
| `lib/`, `hooks/`, `store/`, `types/` | Tiện ích, hook, trạng thái, kiểu dữ liệu |
| `public/` | Tài nguyên tĩnh |

## Biến môi trường

Xem `.env.example`: URL API và website, Google Client ID, giới hạn dung lượng tải lên, các tỉ lệ phí và thuế hiển thị cho giảng viên.
