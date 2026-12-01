# Triển khai mô hình AI

Hai API FastAPI chạy trên máy có GPU, tách khỏi backend Node.js.

| API | Mã nguồn | Script cài đặt | Cổng mặc định | Service supervisor |
|---|---|---|---|---|
| Highlight, phụ đề, quiz | `main_highlight.py` | `setup_highlight.sh` | 8010 | `highlight-reel-api` |
| Mascot (JoyVASA) | `main.py` | `setup_full.sh`, `setup_api_only.sh` | 1434 | `highlight-api` |

## File

- `setup_highlight.sh`: cài máy mới cho API highlight. Script chứa sẵn một bản sao của `main_highlight.py`, **sửa file Python thì phải cập nhật cả bản sao trong script**.
- `setup_full.sh`: cài từ đầu cho API Mascot (gói hệ thống, môi trường Python, repo và trọng số JoyVASA, supervisor).
- `setup_api_only.sh`: dùng khi máy đã có JoyVASA và trọng số.
- `joyvasa_wrapper.py`: chạy thử JoyVASA từ dòng lệnh.
- `latest_colab.ipynb`: notebook Colab.
- [VPS_DEPLOY_GUIDE.md](VPS_DEPLOY_GUIDE.md): hướng dẫn từng bước cho API Mascot.

## API highlight

```bash
bash setup_highlight.sh
```

Khóa cần thiết được truyền qua biến môi trường (`OPENAI_API_KEY`, `CLOUDINARY_*`, `QSTASH_TOKEN`), xem phần đầu script.

| Method | Path |
|---|---|
| POST | `/transcribe`, `/highlight-reel`, `/highlight-reel-link`, `/highlight-edit-link`, `/generate-quiz` |
| GET | `/`, `/jobs/status/{job_id}` |

## API Mascot

JoyVASA được nạp trong cùng tiến trình FastAPI; `subprocess` chỉ dùng cho `ffmpeg` và `ffprobe`.

| Method | Path |
|---|---|
| POST | `/mascot` |
| GET | `/`, `/jobs/status/{job_id}`, `/download/{job_id}` |

`POST /mascot` nhận `multipart/form-data`: `user_id`, `video_url`, `mascot_image_url`, `origin_file_name`, `audio` (tùy chọn), `position`, `scale`, `animation_mode` (`human` | `animal`), `quality_mode` (`ultrafast` | `fast` | `balanced` | `quality`), `remove_background`, `bg_mode`, `bg_quality_mode`.

## Vận hành

```bash
supervisorctl status <tên service>
supervisorctl restart <tên service>
supervisorctl tail -f <tên service>
nvidia-smi
```

Không ghi khóa thật vào mã nguồn hay notebook. Đặt trong biến môi trường hoặc file `.env` trên máy chạy.

## Đưa worker vào hệ thống

Thêm URL công khai của worker vào `HIGHLIGHT_COLAB_API_URLS` hoặc `MASCOT_COLAB_API_URLS` của [inference_service](../backend_services/inference_service/README.md).
