# 01 · 对照测试与参考答案

Status: resolved
Spec: .scratch/tool-parity/spec.md（Testing Decisions；Implementation Decisions › 测试接缝与框架、参考答案）；.scratch/tool-parity/spec-review-rea.md（第二节：两个期望值已更正）
Blocked by: —

## What it delivers

开发者运行一条命令，算法层测试在三个时区各跑一遍，输出一份「当前与原站不一致」的失败清单。此时失败是预期；02 做完后同一套测试全部通过。同时把后续工单要用的四个纯函数接口先定下来，让页面工单和 AI 抽屉工单可以并行开工。

## Scope

- 引入 vitest（唯一测试框架）与路径别名支持；新增 `test` 脚本，按 Asia/Shanghai、UTC、America/New_York 三个时区各跑一遍，时刻用假系统时间固定。
- 参考答案：从原站四个模块逐函数移植（大衍与梅花公式、农历与节气、小六壬算法、六爻起卦时间解析与排盘），放在测试目录下，应用代码不得引用。原样调用原站调用的 tyme4ts API，不做「更合理」的改写。复算脚本 `.scratch/tool-parity/rea/probe/orig-algo.mjs` 已按原站调用方式写好，可直接作为起点。
- 下沉为纯函数并固定接口（此时只要求测试存在，允许失败）：
  - 大衍步骤生成器：输入六爻的演算记录，输出原站格式的扁平步骤数组（描述键 + 静态值文案，约 36–40 行；真实数字不进入文案，见核对报告 E1）。
  - 梅花步骤生成器：输出含「年支→数」「月→数」「日→数」「上卦和」「上卦」「时支→数」「下卦和」「下卦」「动爻」「本卦」「变卦」「互卦」的步骤序列，值格式照原站（如 `{{sum}} % 8 = {{mod}} → {{trigram}}`）。
  - 六爻手动循环：7→9→8→6→7。
  - AI 上下文输入形状（上卦、下卦、动爻位、动爻位列表、互卦、变卦、三宫）与上下文句生成、建议问题列表（中文 17 条，固定顺序）。
- 边界日期集不少于 30 个时刻（类别见 spec），必含按原站算法复算过的六个期望值：2026-02-10 12:00 上海 → 梅花泽天夬第 1 爻动；2025-01-30 12:00 上海 → 梅花地山谦第 3 爻动；2025-08-01 10:00 上海（闰六月）→ 梅花地水师第 2 爻动；2026-12-02 12:00 上海 → 小六壬赤口→速喜→速喜；2026-12-02 17:00 上海 → 赤口→速喜→空亡；2025-08-01 10:00 上海 → 小六壬空亡→大安→空亡，人宫大凶（按偏差 10 加 6 兜底后）。
- 大衍随机数通过替换加密随机源注入固定序列，参考答案与本项目消费同一序列；另加不少于两万次的宽松分布测试（老阴 5–7%、少阳 29–31%、少阴 43–46%、老阳 18–21%）。
- 删除 `.scratch` 下旧的冒烟脚本（spec 先例）。

## Done when

- [x] 三个时区下 `npm test` 都能跑完，失败清单保存到 `.scratch/parity/baseline.md`
- [x] 参考答案对六个期望值的输出与复算脚本一致
- [x] 四个下沉纯函数各有一组测试（此时允许失败）
- [x] 旧冒烟脚本已删除

## Answer

提交 `5b611b2`（其前一个提交 `8b8df10` 是工单之前的项目原状快照；仓库在此之前没有 git 历史）。

**运行方式**：`npm test`（三时区各跑一遍，任一时区有失败即退出码 1）、`npm run test:baseline`（重写 `.scratch/parity/baseline.md`）、`npm run typecheck`。单文件：`TZ=UTC npx vitest run test/<file>`。

**当前结果（预期失败）**：每时区 248 个用例。上海 100 通过 / 148 失败，UTC 58 / 190，纽约 56 / 192。按后续工单归因（见基线「失败归因」表）：02 农历时间口径 33；02/05 梅花 9–33；02/07 小六壬 13–33；04 大衍步骤 5；05 梅花步骤 33；06 六爻手动循环 2 + 排盘新字段 33；09 AI 上下文 18。上海时区下六爻排盘现有字段与原站 33/33 一致，只差 06 要补的六合/六冲/月日关系/伏神关系字段。

**参考答案**（`test/reference/`，应用代码不得引用）：`shared.ts`（共用模块 68378：大衍单爻、梅花上下卦步骤、互卦、变爻）、`lunar.ts`（716）、`dayan.ts`（页面 25188 的 37/40 行步骤）、`meihua.ts`（页面 38350 的 17 行步骤）、`xiaoliuren.ts`（25182，含偏差 10 兜底前后两个版本）、`liuyao.ts`（48065：时间解析、京房宫表、纳甲六亲六神世应、标记、伏神）、`ai-context.ts`（32762：上下文行 + 2632 的 17 条建议问题）。六个期望值由 `test/reference.selfcheck.test.ts` 对照 `rea/probe/orig-algo.mjs` 的输出逐一核对。

**四个纯函数接口**（`test/contract.ts` 的 `contract()`，缺失时按「工单 NN」报错）：`@/lib/dayan.buildDayanSteps(lines)`（04）、`@/lib/meihua.buildMeihuaSteps(date)`（05）、`@/lib/liuyao.cycleLineValue(v)`（06）、`@/lib/ai-mock.contextLine(ctx) / suggestedQuestions()`（09）。大衍随机源已改为参数注入：`castDayan(random?)`、`castDayanLine(random?)`，默认仍为 crypto。

**快照**：与时区无关的部分在 `test/__snapshots__/parity.boundary.test.ts.snap`（33 个时刻各一行 + 1 个「同一瞬时三时区」用例）；六爻日历按时区各一个文件 `test/__snapshots__/parity.boundary.liuyao-calendar/<时区>.json`（每时刻一行）。更新快照用 `npm test -- -u`。

## Comments

**2026-12-03 · 实现说明（agent）**
- 旧冒烟脚本（`.scratch/build1.log`、`probe_tyme*.cjs/.mjs`、`test_libs.ts`、`probe-lib/`）在 `git init` 之前删除，所以提交 diff 里看不到删除记录。`.scratch/tool-parity/rea/*.mjs` 是逆向证据（模块导出、i18n 用法、探针），不是冒烟脚本，保留。
- 梅花步骤里「年支→数」「月→数」「日→数」「上卦和」「时支→数」「下卦和」六个内部步骤行，原站的中文标签在服务端字典（`I` 映射）里，客户端包中拿不到，本工单按 Scope 里的叫法写成 `MEIHUA_STEP_LABELS`，键名保留原站 `upper_step_*` / `lower_step_*`。05 实现显示文案时如有原站字典可再核对。
- 大衍随机源采用参数注入（`castDayan(random)`）而非替换 crypto 模块：效果等价（参考答案与应用消费同一序列），且不需要模块 mock。分布实测（60000 爻）老阴 5.9% / 少阳 30.3% / 少阴 44.1% / 老阳 19.8%，均匀分二奇偶挂一的算法本就不等于经典的 1/16·5/16·7/16·3/16。
- 两处有意偏差（ADR 0001）在测试里按本项目期望写：梅花闰月显示「闰六月8日」（求和仍用 -6）；小六壬闰月月宫 +6 兜底。
- 顺手补的小件：`typecheck` 脚本、`.gitignore` 加 `.scratch/**/*.log` 与 215MB 的 `rea/site-js.evidence.json`（抓取证据，不入库）、README「对照测试」小节。
