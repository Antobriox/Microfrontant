import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "shell",
      remotes: {
        usuarios: "http://localhost:4173/assets/remoteEntry.js",
        productos: "http://localhost:4174/assets/remoteEntry.js",
      },
      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
        "styled-components": { singleton: true },
      },
    }),
  ],
  server: {
    port: 5170,
  },
  build: {
    target: "esnext",
  },
});
