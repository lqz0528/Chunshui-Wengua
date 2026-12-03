#!/usr/bin/env node
/**
 * 安全地重启 3100 端口的生产服务器：停旧 → 重新构建 → 以独立进程启动 → 等到能访问为止。
 *
 * 只按「端口监听者」和「命令行里明确写着 next start / npm start」两条特征找进程，
 * 不顺着父进程链往上杀（2026-12-03 曾因多杀了一个父进程把整个会话带崩）。
 *
 *   node scripts/restart-prod.mjs            # 停旧、构建、启动
 *   node scripts/restart-prod.mjs --no-build # 只重启，不重新构建
 *   node scripts/restart-prod.mjs --stop     # 只停
 */
import { spawn, spawnSync } from "node:child_process";
import { existsSync, openSync, readdirSync, readFileSync, readlinkSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const PORT = Number(process.env.PORT ?? 3100);
const HEALTH = `http://localhost:${PORT}/api/ai/status`;
const LOG = process.env.SZ_LOG ?? "/tmp/sz-prod.log"; // 服务器日志（独立进程的标准输出）
const args = new Set(process.argv.slice(2));
const isWindows = process.platform === "win32";

/** 读出某进程的命令行（Linux: /proc/<pid>/cmdline），非 Linux 返回空串 */
function cmdline(pid) {
  try {
    if (isWindows) return "";
    return readFileSync(`/proc/${pid}/cmdline`, "utf8").split("\0").filter(Boolean).join(" ");
  } catch {
    return "";
  }
}

/** 找到监听 PORT 的进程 id（ss -ltnp），找不到返回 null */
function listenerPid() {
  const out = spawnSync("ss", ["-ltnp"], { encoding: "utf8" }).stdout ?? "";
  const m = out.split("\n").find((l) => l.includes(`:${PORT} `));
  const id = m?.match(/pid=(\d+)/)?.[1];
  return id ? Number(id) : null;
}

/** 进程的工作目录（Linux: /proc/<pid>/cwd 符号链接），用来只处理本项目的进程 */
function cwdOf(pid) {
  try {
    return readlinkSync(`/proc/${pid}/cwd`);
  } catch {
    return "";
  }
}

/** 旧服务器 = 端口监听者 + 工作目录在本项目、命令行明确是 next-server / next start / npm start 的进程 */
function findProdProcesses() {
  const pids = [];
  const listener = listenerPid();
  if (listener) pids.push(listener);
  const here = process.cwd();
  if (!isWindows && existsSync("/proc")) {
    for (const name of readdirSync("/proc")) {
      if (!/^\d+$/.test(name) || Number(name) === process.pid) continue;
      const c = cmdline(name);
      if (!(/^next-server \(v16\b/.test(c) || /\bsh -c next start\b/.test(c) || /^npm (run )?start\b/.test(c))) continue;
      if (cwdOf(name) !== here) continue; // 别的项目（比如 3000 端口那个）不碰
      pids.push(Number(name));
    }
  }
  return [...new Set(pids)];
}

function stop() {
  const pids = findProdProcesses();
  if (!pids.length) return console.log(`没有在跑的生产服务器（端口 ${PORT} 空闲）`);
  for (const pid of pids) {
    try {
      process.kill(pid, "SIGTERM");
      console.log(`已停止 ${pid}：${cmdline(pid).slice(0, 60) || "(命令行不可读)"}`);
    } catch (e) {
      console.log(`停止 ${pid} 失败：${e.message}`);
    }
  }
  // 最多等 5 秒让端口释放
  return sleep(1500);
}

async function waitHealthy(timeoutMs = 30_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(HEALTH, { signal: AbortSignal.timeout(2000) });
      if (r.ok) return await r.json().catch(() => null);
    } catch {}
    await sleep(700);
  }
  return null;
}

async function main() {
  await stop();
  if (args.has("--stop")) return;

  if (!args.has("--no-build")) {
    console.log("重新构建（npm run build）…");
    const t0 = Date.now();
    const r = spawnSync("npm", ["run", "build"], { stdio: ["ignore", "pipe", "pipe"], encoding: "utf8", shell: isWindows });
    const tail = (r.stdout ?? "").split("\n").filter((l) => /✓|error|Error|Failed/.test(l)).slice(-6).join("\n");
    if (tail) console.log(tail);
    if (r.status !== 0) {
      console.error((r.stderr ?? "").split("\n").slice(-10).join("\n"));
      process.exit(r.status ?? 1);
    }
    console.log(`构建完成，用时 ${Math.round((Date.now() - t0) / 1000)}s，BUILD_ID=${readFileSync(".next/BUILD_ID", "utf8").trim()}`);
  }

  console.log(`启动生产服务器（PORT=${PORT} npm start，独立进程，日志 ${LOG}）…`);
  // 日志直接写文件，不要用管道：孙进程会继承管道，父进程就退不出去了
  const logFd = openSync(LOG, "w");
  const child = spawn("npm", ["start"], {
    env: { ...process.env, PORT: String(PORT) },
    detached: true,
    stdio: ["ignore", logFd, logFd],
    shell: isWindows,
  });
  child.unref();

  const status = await waitHealthy();
  const log = existsSync(LOG) ? readFileSync(LOG, "utf8") : "";
  if (!status) {
    console.error("启动后 30 秒内没有响应。日志：\n" + log.split("\n").slice(-15).join("\n"));
    process.exit(1);
  }
  const ready = log.split("\n").find((l) => /Ready in/.test(l))?.replace("▲ ", "") ?? "";
  console.log(`✓ 已启动 ${ready}`);
  console.log(`✓ AI：${status.configured ? `已连接 ${status.model}` : "未配置 key（演示回复）"}；积分：${status.unlimitedCredits ? "∞" : "按文案"}`);
  console.log(`  本机 http://localhost:${PORT}/`);
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
