import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["test/**/*.test.ts"],
    setupFiles: ["test/setup.ts"],
    // 只伪造 Date；setTimeout 等保持真实，避免影响 vitest 自身
    fakeTimers: {
      toFake: ["Date"],
    },
  },
});
