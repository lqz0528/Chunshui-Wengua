import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* 起卦页表单默认值依赖浏览器当前时间，不启用 cacheComponents（禁止预渲染期读 Date） */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
