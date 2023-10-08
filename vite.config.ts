import { defineConfig } from "vite";
import { resolve } from "path";
import preact from "@preact/preset-vite";

// https://vitejs.dev/config/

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
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
      react: "preact/compat",
      "react-dom": "preact/compat",
    },
  },
});
