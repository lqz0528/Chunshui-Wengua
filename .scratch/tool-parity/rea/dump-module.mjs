// 把 webpack 分包里的某个模块源码抽出来并粗略换行，便于阅读。
// 用法：node dump-module.mjs <chunk前缀> <模块id> [输出文件]
import fs from "node:fs";
import path from "node:path";
const [chunkPrefix, modId, outArg] = process.argv.slice(2);
const dir = path.resolve(import.meta.dirname, "../../../site/js");
const file = fs.readdirSync(dir).find((f) => f.startsWith(chunkPrefix + "_"));
if (!file) throw new Error("chunk not found: " + chunkPrefix);
const s = fs.readFileSync(path.join(dir, file), "utf8");
const start = s.indexOf(modId + ":(");
if (start < 0) throw new Error("module not found: " + modId);
// 找模块结束：下一个 ",<digits>:(e,t,r)=>" 或分包末尾
const rest = s.slice(start + modId.length + 2);
const m = rest.search(/,[0-9]+:\(?[a-z,]*\)?=>/);
const body = m > 0 ? rest.slice(0, m) : rest;
const pretty = body
  .replace(/;(?=(?:[^"'`]|"[^"]*"|'[^']*'|`[^`]*`)*$)/g, ";\n")
  .replace(/\{(?=(?:[^"'`]|"[^"]*"|'[^']*'|`[^`]*`)*$)/g, "{\n")
  .replace(/\}(?=(?:[^"'`]|"[^"]*"|'[^']*'|`[^`]*`)*$)/g, "\n}")
  .split("\n").map((l) => l.trim()).filter(Boolean).join("\n");
const out = outArg || path.join(import.meta.dirname, "mod", `${chunkPrefix}-${modId}.js`);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, `// ${file} :: module ${modId} (${body.length} chars)\n` + pretty + "\n");
console.log(out, body.length, "chars →", pretty.split("\n").length, "lines");
