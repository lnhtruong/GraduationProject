/**
 * PM2 cho toàn bộ backend, gồm cả api_gateway.
 * - scripts/deploy_ngrok.sh: chạy tất cả trên một máy, mở gateway qua ngrok.
 * - scripts/deploy_be.sh: cho mô hình VPS + Render (gateway chạy trên Render). Script này
 *   không build api_gateway, nhưng `pm2 start` với file này vẫn khai báo nó.
 * Mỗi app đọc file .env trong thư mục của service.
 *
 * Port: 8000 gateway | 8001 auth | 8002 user | 8003 media | 8006 payment
 *       8007 inference | 8008 course | 8009 mail
 */
module.exports = {
  apps: [
    {
      name: "auth_service",
      cwd: "./backend_services/auth_service",
      script: "dist/main.js",
      interpreter: "node",
      env_file: "./backend_services/auth_service/.env",
    },
    {
      name: "user_service",
      cwd: "./backend_services/user_service",
      script: "dist/main.js",
      interpreter: "node",
      env_file: "./backend_services/user_service/.env",
    },
    {
      name: "media_service",
      cwd: "./backend_services/media_service",
      script: "dist/main.js",
      interpreter: "node",
      env_file: "./backend_services/media_service/.env",
    },
    {
      name: "payment_service",
      cwd: "./backend_services/payment_service",
      script: "src/server.js",
      interpreter: "node",
      env_file: "./backend_services/payment_service/.env",
    },
    {
      name: "inference_service",
      cwd: "./backend_services/inference_service",
      script: "dist/main.js",
      interpreter: "node",
      env_file: "./backend_services/inference_service/.env",
    },
    {
      name: "course_service",
      cwd: "./backend_services/course_service",
      script: "dist/main.js",
      interpreter: "node",
      env_file: "./backend_services/course_service/.env",
    },
    {
      name: "mail_service",
      cwd: "./backend_services/mail_service",
      script: "src/server.js",
      interpreter: "node",
      env_file: "./backend_services/mail_service/.env",
    },
    {
      name: "api_gateway",
      cwd: "./backend_services/api_gateway",
      script: "dist/index.js",
      interpreter: "node",
      env_file: "./backend_services/api_gateway/.env",
    },
  ],
};
