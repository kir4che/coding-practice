import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    // https://github.com/vitest-dev/vitest/blob/main/examples/react/vitest.config.ts
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    // 代表測試時會處理 import 的 CSS 檔案
    // css: true,
  },
  server: {
    // 對應 sundae-server 的 port
    port: 3000,
    // 允許跨域請求，這樣 MSW 就能攔截 API 請求並回傳 mock 資料。
    strict: true,
  },
});
