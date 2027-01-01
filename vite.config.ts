import { defineConfig } from "vite";
import { resolve } from "path";
import preact from "@preact/preset-vite";

// https://vitejs.dev/config/

// The video engine is used as source code: clone the core repository next to this one
const core = resolve(__dirname, "../core/src");

export default defineConfig({
  esbuild: {
    jsxFactory: "h",
    jsxFragment: "Fragment",
    jsxInject: `import { h, Fragment } from 'preact'`,
  },
  plugins: [preact()],
  build: {
    outDir: "docs",
  },
  server: {
    fs: {
      allow: [__dirname, core],
    },
  },
  resolve: {
    alias: {
      "@client": resolve(__dirname, "src"),
      "@core": resolve(core, "core"),
      "@": core,
      react: "preact/compat",
      "react-dom": "preact/compat",
    },
  },
});
