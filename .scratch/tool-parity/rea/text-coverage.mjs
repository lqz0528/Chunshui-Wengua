// 文案覆盖对照：原站 zh-CN 每条文案的中文值，是否能在本项目 src/ 里找到（精确/去标签/首 8 字）。
// 用法：node text-coverage.mjs [前缀过滤...]   输出未命中的键，供人工判断 spec 是否已覆盖。
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../../..");
const raw = JSON.parse(fs.readFileSync(path.join(root, "site/_text/i18n_messages_zhCN.json"), "utf8"));
const filters = process.argv.slice(2);

function walkDir(d, out = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walkDir(p, out);
    else if (/\.(tsx?|json|css)$/.test(e.name)) out.push(p);
  }
  return out;
}
const files = walkDir(path.join(root, "src"));
const corpus = files.map((f) => fs.readFileSync(f, "utf8")).join("\n");
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function norm(s) {
  return s.replace(/<[^>]+>/g, "").replace(/\{\{[^}]+\}\}/g, "").replace(/[\s（）()：:，,。.!！?？·—-]/g, "");
}
const corpusNorm = norm(corpus);

const flat = [];
for (const [k, v] of Object.entries(raw)) {
  if (v && typeof v === "object") for (const [k2, v2] of Object.entries(v)) flat.push([`${k}.${k2}`, v2]);
  else flat.push([k, v]);
}
let total = 0, hit = 0;
const missing = [];
for (const [k, v] of flat) {
  if (filters.length && !filters.some((f) => k.startsWith(f))) continue;
  if (typeof v !== "string") continue;
  total++;
  const plain = v.replace(/<[^>]+>/g, "").replace(/\{\{[^}]+\}\}/g, "").trim();
  const n = norm(v);
  const probe = n.slice(0, 8);
  if (!probe) { hit++; continue; }
  if (corpus.includes(plain) || corpusNorm.includes(n) || corpusNorm.includes(probe)) hit++;
  else missing.push([k, v]);
}
console.log(`total=${total} hit=${hit} missing=${missing.length}`);
for (const [k, v] of missing) console.log(`${k}\t${v.replace(/\n/g, " ")}`);
