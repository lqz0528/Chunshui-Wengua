// 行为清单：用 acorn 把原站每个 webpack 模块拆开，提取定时器、文案键、硬编码中文、接口地址、
// 本地存储、事件监听、动效数值、JSX 组件等事实，供 spec.md 做覆盖核对。
// 用法：node module-inventory.mjs <chunk-prefix> [module-id-filter]
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.resolve(import.meta.dirname, "../../..");
const require = createRequire(path.join(root, "package.json"));
const acorn = require("acorn");

const jsDir = path.join(root, "site/js");
const raw = JSON.parse(fs.readFileSync(path.join(root, "site/_text/i18n_messages_zhCN.json"), "utf8"));
const keySet = new Set();
for (const [k, v] of Object.entries(raw)) {
  if (v && typeof v === "object") for (const k2 of Object.keys(v)) keySet.add(`${k}.${k2}`);
  else keySet.add(k);
}

const [prefix, idFilter] = process.argv.slice(2);
const file = fs.readdirSync(jsDir).find((f) => f.startsWith(prefix));
if (!file) throw new Error("chunk not found: " + prefix);
const src = fs.readFileSync(path.join(jsDir, file), "utf8");
const ast = acorn.parse(src, { ecmaVersion: "latest", sourceType: "script" });

function walk(node, cb) {
  if (!node || typeof node.type !== "string") return;
  cb(node);
  for (const k of Object.keys(node)) {
    if (k === "type" || k === "start" || k === "end") continue;
    const v = node[k];
    if (Array.isArray(v)) { for (const c of v) if (c && typeof c.type === "string") walk(c, cb); }
    else if (v && typeof v.type === "string") walk(v, cb);
  }
}
function srcOf(n) { return src.slice(n.start, n.end); }
function isDictLiteral(n) { return n.type === "Literal" && n.value && typeof n.value === "object" && n.value.raw; }

// 找 webpack push 的第二个参数（模块表对象）
let moduleObj = null;
walk(ast, (n) => {
  if (n.type === "CallExpression" && n.callee.type === "MemberExpression" && n.callee.property.name === "push" && n.arguments[0]?.type === "ArrayExpression") {
    const el = n.arguments[0].elements[1];
    if (el?.type === "ObjectExpression") moduleObj = el;
  }
});
if (!moduleObj) throw new Error("module table not found");

const out = [];
for (const prop of moduleObj.properties) {
  const id = prop.key.type === "Identifier" ? prop.key.name : String(prop.key.value);
  if (idFilter && id !== idFilter) continue;
  const fn = prop.value;
  const facts = { id, size: fn.end - fn.start, exports: [], timers: [], keys: [], dynKeys: [], zh: [], urls: [], storage: [], events: [], motion: [], fetches: [], components: new Set(), hooks: new Set(), numbers: {} };
  walk(fn, (n) => {
    switch (n.type) {
      case "Literal": {
        const v = n.value;
        if (typeof v === "string") {
          if (keySet.has(v)) facts.keys.push(v);
          if (/[\u4e00-\u9fff]/.test(v) && v.length < 160) facts.zh.push(v);
          if (/^https?:\/\//.test(v) || /^\/api\//.test(v) || /^\/[a-z0-9/-]*\{/.test(v) || /^\/\//.test(v)) facts.urls.push(v);
          if (/^(gua-|clerk|pricing_|next|__|_\w+$)/.test(v)) facts.storage.push(v);
        }
        break;
      }
      case "TemplateLiteral": {
        const q = n.quasis.map((q) => q.value.raw).join("${}");
        if (q.includes("${}")) {
          const pre = q.split("${}")[0];
          if (/[a-z]+_$/.test(pre)) facts.dynKeys.push(q);
          if (/[\u4e00-\u9fff]/.test(q)) facts.zh.push("`" + q + "`");
          if (/^https?:\/\//.test(pre) || /^\/api\//.test(pre)) facts.urls.push("`" + q + "`");
        } else if (keySet.has(q)) facts.keys.push(q);
        break;
      }
      case "CallExpression": {
        const c = n.callee;
        const name = c.type === "Identifier" ? c.name : c.type === "MemberExpression" ? (c.property.name || c.property.value) : null;
        // (0,i.jsx)(Comp, props) / (0,r.jsxs)(...)
        if (c.type === "SequenceExpression" && c.expressions[1]?.property?.name && /^jsx/.test(c.expressions[1].property.name)) {
          const comp = n.arguments[0];
          if (comp) facts.components.add(srcOf(comp).slice(0, 40));
        }
        if (name === "setTimeout" || name === "setInterval" || name === "requestAnimationFrame" || name === "clearTimeout" || name === "clearInterval") {
          facts.timers.push(name + "(" + n.arguments.slice(0, 2).map(srcOf).join(", ").slice(0, 120) + ")");
        }
        if (name === "fetch") facts.fetches.push(n.arguments.map(srcOf).join(", ").slice(0, 200));
        if (name === "getItem" || name === "setItem" || name === "removeItem") facts.storage.push(name + "(" + n.arguments.map(srcOf).join(", ").slice(0, 100) + ")");
        if (name === "addEventListener" || name === "removeEventListener") facts.events.push(n.arguments[0] ? srcOf(n.arguments[0]) : "?");
        if (/^(useState|useEffect|useRef|useMemo|useCallback|useReducer|useLayoutEffect|useContext|useTransition)$/.test(name || "")) facts.hooks.add(name);
        // React.createElement 形式
        if (name === "createElement" && n.arguments[0]) facts.components.add(srcOf(n.arguments[0]).slice(0, 40));
        break;
      }
      case "Property": {
        const k = n.key.type === "Identifier" ? n.key.name : String(n.key.value);
        const v = n.value;
        if (/^(duration|delay|rotateY|rotateX|rotate|repeat|stiffness|damping|mass|type|ease|times|width|height|minWidth|maxWidth|size|step|color|opacity|scale|y|x)$/.test(k) && (v.type === "Literal" || v.type === "UnaryExpression")) {
          const val = v.type === "Literal" ? JSON.stringify(v.value) : srcOf(v);
          if (typeof v.value === "number" || v.type === "UnaryExpression") { facts.motion.push(k + ":" + val); }
        }
        if (k === "translate" || k === "transition" || k === "initial" || k === "animate" || k === "exit") facts.motion.push(k + "=" + srcOf(v).slice(0, 80));
        break;
      }
      case "AssignmentExpression": {
        // _.d(e,{default:()=>s,...}) 导出名
        if (n.left.type === "MemberExpression" && n.left.property.name === "d" && n.right.type === "SequenceExpression") {
          const obj = n.right.expressions[n.right.expressions.length - 1];
          if (obj.type === "ObjectExpression") for (const p of obj.properties) facts.exports.push(p.key.name || String(p.key.value));
        }
        break;
      }
    }
  });
  const uniq = (a) => [...new Set(a)];
  out.push({ ...facts, keys: uniq(facts.keys), zh: uniq(facts.zh), urls: uniq(facts.urls), storage: uniq(facts.storage), events: uniq(facts.events), motion: uniq(facts.motion), dynKeys: uniq(facts.dynKeys), components: [...facts.components], hooks: [...facts.hooks] });
}

const summary = process.env.SUMMARY === "1";
for (const m of out) {
  if (summary) { console.log(`${m.id}\t${m.size}B\texports=${m.exports.join(",")}\tkeys=${m.keys.length}\tzh=${m.zh.length}\ttimers=${m.timers.length}\thooks=${m.hooks.length}\tcomps=${m.components.length}`); continue; }
  console.log(`\n######## module ${m.id}  (${m.size} bytes)  exports: ${m.exports.join(", ") || "-"}`);
  console.log("hooks:", m.hooks.join(",") || "-");
  if (m.timers.length) console.log("timers:\n  " + m.timers.join("\n  "));
  if (m.motion.length) console.log("motion/layout:\n  " + m.motion.join("  "));
  if (m.fetches.length) console.log("fetch:\n  " + m.fetches.join("\n  "));
  if (m.urls.length) console.log("urls:", m.urls.join(" | "));
  if (m.storage.length) console.log("storage:", m.storage.join(" | "));
  if (m.events.length) console.log("events:", m.events.join(" | "));
  if (m.keys.length) console.log(`i18n keys (${m.keys.length}):\n  ` + m.keys.join("\n  "));
  if (m.dynKeys.length) console.log("dynamic keys:\n  " + m.dynKeys.join("\n  "));
  if (m.zh.length) console.log(`hardcoded zh (${m.zh.length}):\n  ` + m.zh.join("\n  "));
  if (m.components.length) console.log("jsx components:", m.components.map((c) => c.replace(/\s+/g, " ")).join(" | "));
}
