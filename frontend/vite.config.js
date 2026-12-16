import { defineConfig } from "vite";

export default defineConfig({
    server: {
        port: 5173,
        proxy: {
            "/games": {
                target: "http://localhost:7000",
                changeOrigin: true
            },
            "/players": {
                target: "http://localhost:7000",
                changeOrigin: true
            }
        }
    }
});