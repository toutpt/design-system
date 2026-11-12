import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@toutpt/lumen-baseui-css": resolve(__dirname, "../web-baseui-css/src"),
      "@toutpt/lumen-css-modules": resolve(__dirname, "../web-css-modules/src"),
      "@toutpt/lumen-web-themes": resolve(__dirname, "../web-themes"),
    },
  },
});
