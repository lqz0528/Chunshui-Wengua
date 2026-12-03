#!/usr/bin/env node
/**
 * 在三个时区下各跑一遍 vitest，并汇总失败清单。
 *
 *   node scripts/test-tz.mjs                   # 三时区各跑一遍，打印汇总
 *   node scripts/test-tz.mjs --baseline        # 同上，并把失败清单写到 .scratch/parity/baseline.md
 *   node scripts/test-tz.mjs test/foo.test.ts   # 只跑指定文件（可透传任意 vitest 参数）
 *
 * 时区通过子进程的 TZ 环境变量注入（进程启动即生效，worker 线程也会继承），
 * "当前时间"由 test/setup.ts 用假定时器固定。
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ZONES = ["Asia/Shanghai", "UTC", "America/New_York"];
const SHORT_ZONE = { "Asia/Shanghai": "沪", UTC: "UTC", "America/New_York": "纽约" };
/** 表头用的短名 */
function zoneCell(z) {
  return SHORT_ZONE[z] ?? z;
}
const CACHE_DIR = join(ROOT, "node_modules", ".cache", "parity");
const BASELINE = join(ROOT, ".scratch", "parity", "baseline.md");
const VITEST = join(ROOT, "node_modules", "vitest", "vitest.mjs");

const argv = process.argv.slice(2);
const writeBaseline = argv.includes("--baseline");
const extraArgs = argv.filter((a) => a !== "--baseline");

mkdirSync(CACHE_DIR, { recursive: true });

const rows = [];
let anyFailed = false;

for (const zone of ZONES) {
  const jsonPath = join(CACHE_DIR, `${zone.replace(/\//g, "_")}.json`);
  const t0 = Date.now();
  const r = spawnSync(process.execPath, [VITEST, "run", "--reporter=default", "--reporter=json", `--outputFile.json=${jsonPath}`, ...extraArgs], {
    cwd: ROOT,
    stdio: "inherit",
    env: { ...process.env, TZ: zone },
  });
  const secs = ((Date.now() - t0) / 1000).toFixed(1);
  const report = readJson(jsonPath);
  const failed = r.status !== 0 || !report?.success;
  if (failed) anyFailed = true;
  const line = report
    ? `${failed ? "✘" : "✔"} TZ=${zone}  tests ${report.numTotalTests}  passed ${report.numPassedTests}  failed ${report.numFailedTests}  suites failed ${report.numFailedTestSuites}  (${secs}s)`
    : `✘ TZ=${zone}  vitest 进程退出码 ${r.status}，无报告 (${secs}s)`;
  console.log(`\n${line}\n`);
  rows.push({ zone, failed, line, report });
}

if (writeBaseline) {
  mkdirSync(dirname(BASELINE), { recursive: true });
  writeFileSync(BASELINE, renderBaseline(rows), "utf8");
  console.log(`失败清单已写入 ${relative(ROOT, BASELINE)}`);
}

process.exit(anyFailed ? 1 : 0);

/* ---------------- helpers ---------------- */

function readJson(p) {
  try {
    return JSON.parse(readFileSync(p, "utf8"));
  } catch {
    return null;
  }
}

function firstLine(s) {
  const line = String(s ?? "").split("\n").find((l) => l.trim());
  return (line ?? "").trim().slice(0, 300);
}

function escapeCell(s) {
  return String(s ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

/** 收集所有时区的失败用例：key = 文件 › 用例全名 → { zones, msg } */
function collectFailures(rows) {
  const byTest = new Map();
  const push = (key, zone, msg) => {
    let e = byTest.get(key);
    if (!e) byTest.set(key, (e = { zones: [], msg: "" }));
    if (!e.zones.includes(zone)) e.zones.push(zone);
    if (!e.msg) e.msg = msg;
  };
  for (const { zone, report } of rows) {
    if (!report) continue;
    for (const file of report.testResults ?? []) {
      const rel = relative(ROOT, file.name).replace(/\\/g, "/");
      const assertions = file.assertionResults ?? [];
      if (file.status === "failed" && assertions.length === 0) {
        push(`${rel}（文件加载失败）`, zone, firstLine(file.message));
        continue;
      }
      for (const a of assertions) {
        if (a.status !== "failed") continue;
        push(`${rel} › ${a.ancestorTitles.concat(a.title).join(" › ")}`, zone, firstLine((a.failureMessages ?? []).join("\n")));
      }
    }
  }
  return byTest;
}

/** 按工单归因：用例标题或错误信息里的「工单 NN」（测试文件里 contract() 与 describe 标题都带） */
function attribute(key, msg) {
  const tickets = [...(`${key} ` + msg).matchAll(/工单 (\d\d(?:\/\d\d)?)/g)].map((m) => m[1]);
  return tickets.length ? [...new Set(tickets)].sort().join("+") : "未归因";
}


function renderAttribution(keys, byTest) {
  const groups = new Map();
  for (const k of keys) {
    const e = byTest.get(k);
    const ticket = attribute(k, e.msg);
    const g = groups.get(ticket) ?? { tests: 0, zones: {} };
    g.tests++;
    for (const z of e.zones) g.zones[z] = (g.zones[z] ?? 0) + 1;
    groups.set(ticket, g);
  }
  const out = [
    "## 失败归因（按后续工单）",
    "",
    `| 工单 | 失败用例 | ${ZONES.map(zoneCell).join(" | ")} |`,
    `| --- | ---: | ${ZONES.map(() => "---:").join(" | ")} |`,
  ];
  for (const t of [...groups.keys()].sort()) {
    const g = groups.get(t);
    out.push(`| ${t} | ${g.tests} | ${ZONES.map((z) => g.zones[z] ?? 0).join(" | ")} |`);
  }
  return out;
}

function renderBaseline(rows) {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const out = [];
  out.push("# 对照测试基线（工单 01）", "");
  out.push(`生成时间：${stamp}；命令：\`npm run test:baseline\`（三时区各跑一遍 \`vitest run\`）。`, "");
  out.push(
    "此清单记录**当前算法层**与原站参考答案（test/reference）的差距。后续工单（02/04/05/06/07/09）以把这里的失败逐条清零为目标；已通过的用例是回归护栏，不能再变红。",
    "",
    "参考答案照原站脚本移植，本项目只有两处有意的显示偏差（ADR 0001）：闰月在梅花弹层显示为「闰六月」而非原站的「-6月」（偏差 11，求和仍用带符号的月数）；小六壬闰月月宫为负时 +6 兜底（偏差 10，参考答案同时提供兜底前后的两个版本）。对照这两处时以测试内的期望为准，不要把快照里的原站值当成缺陷。",
    "",
  );
  out.push("## 汇总", "", "| 时区 | 用例 | 通过 | 失败 | 失败套件 |", "| --- | ---: | ---: | ---: | ---: |");
  for (const r of rows) {
    const s = r.report;
    out.push(s ? `| ${r.zone} | ${s.numTotalTests} | ${s.numPassedTests} | ${s.numFailedTests} | ${s.numFailedTestSuites} |` : `| ${r.zone} | – | – | – | 无报告 |`);
  }
  out.push("");

  const byTest = collectFailures(rows);
  const keys = [...byTest.keys()].sort();
  out.push(...renderAttribution(keys, byTest));
  out.push("", "## 失败清单", "", "| 用例 | 失败时区 | 首条错误 |", "| --- | --- | --- |");
  if (keys.length === 0) out.push("| （无失败） | | |");
  for (const k of keys) {
    const e = byTest.get(k);
    out.push(`| ${escapeCell(k)} | ${e.zones.join("、")} | ${escapeCell(e.msg)} |`);
  }
  out.push("");
  out.push("错误信息只保留首行；完整输出见 `node_modules/.cache/parity/*.json`，或直接运行 `npm test`。", "");
  return out.join("\n");
}
