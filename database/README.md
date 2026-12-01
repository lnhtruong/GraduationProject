# Database

Schema MySQL 8 dùng chung cho các service, quản lý phiên bản bằng Knex.

| Thành phần | Vai trò |
|---|---|
| `knex_migrations/` | Nguồn schema chính. Chạy theo thứ tự tên file |
| `migrations/` | File SQL: `initial_schema.sql` (được migration `001` dùng), `seed_data.sql` (được seed dùng) và SQL cũ |
| `seeds/` | Nạp dữ liệu mẫu |
| `db_dump.sql`, `db_dump.dbml` | Bản xuất để tham khảo, không dùng để dựng DB |

## Lệnh

```bash
yarn install
yarn migrate             # áp dụng migration còn thiếu
yarn migrate:status
yarn migrate:list
yarn migrate:rollback
yarn seed                # XÓA dữ liệu cũ trong các bảng trước khi nạp
```

`migrate:railway` và `seed:railway` chạy trên môi trường `railway`.

## Cấu hình

Mặc định trong `knexfile.js` khớp với `docker-compose.yml`. Khi cần đổi, `knexfile.js` đọc `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`.

> Lưu ý: `.env.example` hiện ghi `DB_USERNAME` và `DB_DATABASE`, là tên Knex không đọc.

## Thêm migration

Tạo file mới trong `knex_migrations/` với số thứ tự kế tiếp, có cả `up` và `down`. Không sửa hay đổi tên file đã chạy, vì Knex ghi nhận theo tên file. Một số số thứ tự cũ bị trùng, giữ nguyên.
