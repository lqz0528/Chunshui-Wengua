# 春水问卦 · 前端复刻

参考 [gua.time.actor](https://gua.time.actor)（TIMEACTOR 出品）复刻的中式占卜 + AI 解读网站前端。Next.js App Router + Tailwind CSS v4 + Framer Motion（`motion`）+ tyme4ts 农历库。

## 运行

```bash
npm install        # 已安装可跳过
cp .env.example .env.local   # 填入自己的 AI key（不填则使用演示回复）
npm run dev        # 开发模式 http://localhost:3000
npm run build && npm run start   # 正式构建 + 启动
```

## 对照测试

`test/reference/` 是从原站（gua.time.actor）逐函数移植的**参考答案**：农历/干支、梅花步骤、大衍步骤、小六壬、六爻排盘与时间口径、AI 上下文行与建议问题。`test/*.test.ts` 用它们对照本地算法层 `src/lib/*`，规格与工单在 `.scratch/tool-parity/`，差距清单（基线）在 `.scratch/parity/baseline.md`。

```bash
npm test               # vitest 在 Asia/Shanghai、UTC、America/New_York 三个时区各跑一遍（当前时间固定为 2026-12-02 12:00 上海）
npm run test:baseline  # 同上，并把失败清单写到 .scratch/parity/baseline.md（后续工单逐条清零）
npx vitest run test/meihua.steps.test.ts        # 单跑一个文件
npx vitest run test/parity.boundary.test.ts -u  # 参考答案有修正时更新快照（三时区各跑一次）
npm run typecheck
```

应用层尚未按规格修正的函数会在测试里以「尚未实现（工单 NN）」失败，这是预期状态；见 `.scratch/tool-parity/issues/01-*.md`。

## 已复刻的页面

| 路由 | 内容 |
| --- | --- |
| `/` | 首页：主视觉、六张工具卡、功能特色（含介绍视频）、AI 解读案例瀑布流、会员与积分、常见问题、CTA |
| `/dayan` | 大衍筮法：真·揲蓍算法 + 分二/挂一/揲四/归奇 逐步演示动画（可跳过），本卦·之卦 |
| `/meihua` | 梅花易数：时间起卦（年月日时分表单，默认现在）→ 本卦·互卦·变卦 + 计算过程动画 |
| `/xiaoliuren` | 道家小六壬：时间 / 数字 / 随机 三种起课，天地人三宫、生克、体用、落宫详解 |
| `/liuyao` | 六爻起卦：逐爻摇卦 / 一键摇卦 / 手动报卦，完整排盘（纳甲、世应、六亲、六神、旬空、月破、伏神…） |
| `/custom` | 自定义起卦：点爻切换阴阳 / 动爻（梅花、大衍两种模式） |
| `/64`、`/64/[1-64]` | 六十四卦资料库：搜索、卦卡、详情（卦辞、六爻辞、上下卦、互/综/错卦） |
| 全站 | 右上角语言 / 账户、移动端底部导航、引导悬浮按钮、页脚、AI 解读抽屉（界面壳子 + 假回复） |

登录、扣积分、真实 AI 后端均未实现（本轮范围之外），AI 抽屉里是本地生成的演示回复。

## 目录结构

```
src/
  app/                 页面路由（layout.tsx 内含全局字体、元信息、站点骨架）
  components/
    site/              站点骨架、页脚、工具页通用布局、首页价格区
    tools/             五个起卦页的客户端交互组件
    hexagram/          卦象绘制、结果卡、六十四卦网格与详情
    ai/                AI 解读抽屉（Context + Provider）
    ui/                Button / Card / Badge / Input / Tabs / Reveal
  lib/
    trigrams.ts        八卦定义与五行生克
    hexagrams.ts       六十四卦（编码、卦名、动爻、互卦）
    dayan.ts           大衍揲蓍算法
    meihua.ts          梅花易数（含体用关系）
    xiaoliuren.ts      小六壬（时间 / 数字 / 随机）
    liuyao.ts          六爻排盘（八宫、纳甲、六亲、六神、爻标记）
    calendar.ts        tyme4ts 封装：农历、干支、时辰
    ai-mock.ts         AI 抽屉的演示回复
  data/hexagrams.json  六十四卦卦辞与爻辞（简体中文）
public/gua/            原站图标、主视觉背景、介绍视频
test/
  reference/          原站算法的参考答案（只被测试引用，应用代码不依赖）
  *.test.ts           对照测试：边界时刻、大衍随机源与步骤、梅花步骤、六爻手动循环、AI 上下文
  __snapshots__/      33 个边界时刻的参考答案快照（与时区无关 + 三时区六爻日历）
scripts/test-tz.mjs   三时区测试运行器，生成 baseline.md
site/                  原站抓取镜像与研究资料（仅作参考，不参与构建）
.scratch/tool-parity/  算法对照规格、工单、原站脚本证据（.scratch/parity/baseline.md 为失败基线）
```

## 设计令牌

颜色、字体、圆角等变量集中在前端全局样式文件 `src/app/globals.css`，取值与原站 CSS 一致（`bg-100` 米色页面底、`text-100…500`、Noto Serif SC 标题字、Inter 正文字、琥珀色主按钮的「实体按压」阴影）。

## 研究资料

- `时者问卦-功能清单.md`、`时者问卦-功能实现分析报告.md`：原站功能与算法分析
- `site/_text/`：从原站提取的文案、卦象数据、主题 CSS
- `AGENTS.md`、`docs/agents/`：给 AI 助手的项目说明与约定
