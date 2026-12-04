# 春水问卦 · 项目说明

「春水问卦」项目（站名已由原站名「时者问卦」改为「春水问卦」）：参考 gua.time.actor（TIMEACTOR 出品）的前端界面与起卦演示，自建一个中式占卜 + AI 解读网站。

## 项目资料

- `时者问卦-功能清单.md` — 原站五大起卦工具、积分体系、页面结构一览
- `时者问卦-功能实现分析报告.md` — 五种起卦算法原理、动画步骤、AI 接口、排盘查表的深度分析
- `site/` — 原站抓取镜像（各页面 HTML + Next.js 构建脚本），仅作视觉与交互参考，不含 CSS

## 运行注意

- 本机 3100 端口是 `npm start` 的生产服务器，直接读 `.next/`。每次 `npm run build` 之后都要重启它：旧进程仍引用已被覆盖的脚本块，页面能打开但点击无反应。
- 重启一律用 `npm run restart`（停旧 → 重新构建 → 以独立进程启动 → 等到 `/api/ai/status` 能访问），只改配置不重建用 `npm run restart:nobuild`，只停用 `node scripts/restart-prod.mjs --stop`。不要手工顺着父进程链 kill：2026-12-03 曾因此把整个会话带崩。
- AI 解读的 key 在 `.env.local`（`AI_API_KEY` / `AI_BASE_URL` / `AI_MODEL`），没有 key 时自动退回演示回复。

## Agent skills

### Issue tracker

问题以本地 Markdown 文件形式追踪，放在 `.scratch/<feature-slug>/` 下。详见 `docs/agents/issue-tracker.md`。

### Triage labels

使用默认五个标签：`needs-triage`、`needs-info`、`ready-for-agent`、`ready-for-human`、`wontfix`。详见 `docs/agents/triage-labels.md`。

### Domain docs

单上下文布局：`GLOSSARY.md` 与 `docs/adr/` 均在仓库根目录。详见 `docs/agents/domain.md`。
