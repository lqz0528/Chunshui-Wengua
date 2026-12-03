// 列出原站各分包实际引用了哪些文案键（i18n key），用于和 spec.md 做覆盖对照。
// 用法：node i18n-usage.mjs [chunk-prefix ...]
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../..");
const jsDir = path.join(root, "site/js");
const msgPath = path.join(root, "site/_text/i18n_messages_zhCN.json");

const raw = JSON.parse(fs.readFileSync(msgPath, "utf8"));
// 扁平键 + 嵌套 xiaoliuren / liuyao 子对象 → 全部拍平成 "ns.key"
const allKeys = new Set();
for (const [k, v] of Object.entries(raw)) {
  if (v && typeof v === "object") for (const k2 of Object.keys(v)) allKeys.add(`${k}.${k2}`);
  else allKeys.add(k);
}

const files = fs.readdirSync(jsDir).filter((f) => f.endsWith(".js"));
const wanted = process.argv.slice(2);
const targets = wanted.length ? files.filter((f) => wanted.some((w) => f.startsWith(w))) : files;

// 按长度降序，避免短键先匹配
const keysSorted = [...allKeys].sort((a, b) => b.length - a.length);
const keySet = new Set(allKeys);

const report = {};
for (const f of targets) {
  const src = fs.readFileSync(path.join(jsDir, f), "utf8");
  const found = new Map(); // key -> count
  // 1) 直接字面量 "key"
  const re = /["'`]([A-Za-z_][A-Za-z0-9_.]*)["'`]/g;
  let m;
  while ((m = re.exec(src))) {
    const s = m[1];
    if (keySet.has(s)) found.set(s, (found.get(s) || 0) + 1);
  }
  // 2) 动态拼接：`dayan_yao_label_${n}` 这类模板前缀，记录前缀供人工判断
  const dyn = new Set();
  const reT = new RegExp("`([A-Za-z_]+_)\\$\\{[^}]+\\}`", "g");
  while ((m = reT.exec(src))) dyn.add(m[1]);
  const dyn2 = new Set();
  const reC = /["'`]([A-Za-z]+_[A-Za-z_]*_)["'`]\s*\+/g;
  while ((m = reC.exec(src))) dyn2.add(m[1]);
  report[f] = { keys: Object.fromEntries([...found].sort()), dynamicPrefixes: [...dyn, ...dyn2] };
}
for (const [f, r] of Object.entries(report)) {
  const ks = Object.keys(r.keys);
  console.log(`\n=== ${f}  (${ks.length} keys)`);
  console.log(ks.map((k) => `${k}${r.keys[k] > 1 ? "×" + r.keys[k] : ""}`).join("\n"));
  if (r.dynamicPrefixes.length) console.log("  [dynamic prefixes] " + r.dynamicPrefixes.join(", "));
}
