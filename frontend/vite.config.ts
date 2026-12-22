import { defineConfig } from "vite";
export default defineConfig({
  publicDir: false,
  esbuild: { jsx: "automatic" },
  server: { host: "127.0.0.1", proxy: { "/api": "http://127.0.0.1:8094" } },
  build: {
    outDir: "js",
    emptyOutDir: false,
    lib: {
      entry: "src/App.tsx",
      formats: ["es"],
      fileName: () => "arena.js",
    },
  },
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
});
