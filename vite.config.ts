import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import mkcert from "vite-plugin-mkcert";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), mkcert()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
      },
    },
  },
  server: {
    https: true as unknown as undefined, // 修复类型错误
    host: "0.0.0.0",
    port: 5173,
    open: true,
    proxy: {
      "/i/": {
        target: "https://opss.lexun100.com:7090",
        changeOrigin: true,
        secure: false,
        // 关键：本地请求 /api 等价于后端接口，无需跨域
        rewrite: (path) => path.replace(/^\/i\//, "/i/"),
      },
    },
  },
});
