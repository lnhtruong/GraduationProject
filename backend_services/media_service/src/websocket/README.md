# WebSocket của media_service

Socket.IO, namespace `/media`. Kết nối qua gateway (`/socket.io`) hoặc trực tiếp tới cổng `8003`.

| Chiều | Sự kiện | Mô tả |
|---|---|---|
| Client gửi | `subscribe:user` `{ userId }` | Vào phòng `user:<userId>` |
| Client gửi | `ping` | Kiểm tra kết nối |
| Server gửi | `subscribed`, `pong` | Phản hồi hai sự kiện trên |
| Server gửi | `video:progress`, `video:completed`, `video:error` | Trạng thái xử lý video |

Khi kết nối kèm `query.userId`, client được đưa vào phòng của người dùng đó.

```ts
import { io } from "socket.io-client";

const socket = io("http://localhost:8003/media", { query: { userId } });
socket.on("video:completed", (data) => console.log(data));
```
