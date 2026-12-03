# 时者问卦 · 项目说明

「时者问卦」复刻项目：参考 gua.time.actor（TIMEACTOR 出品）的前端界面与起卦演示，自建一个中式占卜 + AI 解读网站。

## 项目资料

- `时者问卦-功能清单.md` — 原站五大起卦工具、积分体系、页面结构一览
- `时者问卦-功能实现分析报告.md` — 五种起卦算法原理、动画步骤、AI 接口、排盘查表的深度分析
- `site/` — 原站抓取镜像（各页面 HTML + Next.js 构建脚本），仅作视觉与交互参考，不含 CSS

## 运行注意

- 本机 3100 端口是 `npm start` 的生产服务器，直接读 `.next/`。每次 `npm run build` 之后都要重启它（`PORT=3100 npm start`）：旧进程仍引用已被覆盖的脚本块，页面能打开但点击无反应。

## Agent skills

### Issue tracker

问题以本地 Markdown 文件形式追踪，放在 `.scratch/<feature-slug>/` 下。详见 `docs/agents/issue-tracker.md`。

### Triage labels

使用默认五个标签：`needs-triage`、`needs-info`、`ready-for-agent`、`ready-for-human`、`wontfix`。详见 `docs/agents/triage-labels.md`。

### Domain docs

单上下文布局：`GLOSSARY.md` 与 `docs/adr/` 均在仓库根目录。详见 `docs/agents/domain.md`。
