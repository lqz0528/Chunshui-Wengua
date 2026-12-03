// 003_148-f21cdf4527c85fa1.js :: module 9714 (3777 chars)
e,t,n)=>{
n.d(t,{
A:()=>o
});
var a=n(95155),s=n(89762),l=n(26497),i=n(12115),r=n(35299),c=n(42529);
function o(e){
let{
steps:t,isVisible:n,onComplete:o,title:d,dict:m,color:x="pink",minDuration:u=3e3
}=e,[h,p]=(0,i.useState)(!1),[g,f]=(0,i.useState)([]),b=(0,i.useRef)(null),y={
pink:{
bg:"bg-pink-900/90",text:"text-pink-100",accent:"text-pink-300",loader:"text-pink-400",check:"text-green-400",gradientFrom:"from-pink-900/90",gradientTo:"to-transparent"
},stone:{
bg:"bg-stone-900/90",text:"text-stone-100",accent:"text-stone-300",loader:"text-stone-400",check:"text-green-400",gradientFrom:"from-stone-900/90",gradientTo:"to-transparent"
}
}[x];
return((0,i.useEffect)(()=>{
if(!n||0===t.length){
p(!1),f([]);
return
}let e=null,a=null,s=null,l=t.length,i=[...t];
if(l<8){
let e=[{
description:m.calc_thinking_1||"\uD83E\uDD14 分析数据模式...",value:m.calc_thinking_1_value||"处理中"
},{
description:m.calc_thinking_2||"\uD83D\uDD0D 验证计算结果...",value:m.calc_thinking_2_value||"校验中"
},{
description:m.calc_thinking_3||"⚡ 优化计算路径...",value:m.calc_thinking_3_value||"优化中"
},{
description:m.calc_thinking_4||"\uD83C\uDFAF 准备输出结果...",value:m.calc_thinking_4_value||"准备中"
}],t=Math.min(4,8-l);
Array.from({
length:t
},(e,n)=>Math.floor(l*(n+1)/(t+1))).forEach((t,n)=>{
i.splice(t+n,0,e[n])
})
}let r=Math.max(150,Math.min(600,(u-1500)/i.length)),c=0;
f([]),p(!1);
let d=()=>{
if(c<i.length){
let t=i[c];
t&&f(e=>[...e,t]),c++,setTimeout(()=>{
b.current&&b.current.scrollTo({
top:b.current.scrollHeight,behavior:"smooth"
})
},100),e=setTimeout(d,r+80*Math.random()-40)
}else a=setTimeout(()=>{
p(!0),s=setTimeout(()=>{
o()
},1e3)
},500)
};
return d(),()=>{
e&&clearTimeout(e),a&&clearTimeout(a),s&&clearTimeout(s)
}
},[n,t,o,u,m]),n)?(0,a.jsx)(s.P.div,{
initial:{
opacity:0
},animate:{
opacity:1
},exit:{
opacity:0
},className:"fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm",children:(0,a.jsxs)(s.P.div,{
initial:{
scale:.8,opacity:0
},animate:{
scale:1,opacity:1
},exit:{
scale:.8,opacity:0
},className:"".concat(y.bg," backdrop-blur-lg rounded-2xl p-6 mx-4 max-w-lg w-full max-h-96 overflow-hidden shadow-2xl border-0 border-white/20"),children:[(0,a.jsxs)("div",{
className:"flex items-center gap-3 mb-4",children:[h?(0,a.jsx)(c.A,{
className:"h-5 w-5 ".concat(y.check)
}):(0,a.jsx)(r.A,{
className:"h-5 w-5 ".concat(y.loader," animate-spin")
}),(0,a.jsx)("h3",{
className:"text-lg font-semibold ".concat(y.text),children:h?m.calc_completed||"计算完成":m.calc_in_progress||"正在计算..."
})]
}),(0,a.jsxs)("div",{
className:"relative h-64 overflow-hidden",children:[(0,a.jsxs)("div",{
ref:b,className:"absolute inset-0 overflow-y-auto scrollbar-hide",style:{
scrollBehavior:"smooth"
},children:[g.filter(Boolean).map((e,t)=>(0,a.jsx)("div",{
className:"mb-2 p-3 rounded-lg bg-white/10 border border-white/20 transition-all duration-300\n                  ".concat(t===g.length-1?"bg-white/15":""),children:(0,a.jsxs)("div",{
className:"flex items-center justify-between",children:[(0,a.jsx)("span",{
className:"text-sm ".concat(y.text," flex-1"),children:m[e.description]||e.description
}),(0,a.jsx)("span",{
className:"text-xs ".concat(y.accent," font-mono ml-2 bg-white/20 px-2 py-1 rounded"),children:e.value
})]
})
},"step-".concat(t))),(0,a.jsx)("div",{
className:"h-4"
})]
}),(0,a.jsx)("div",{
className:"absolute top-0 left-0 right-0 h-12 bg-gradient-to-b ".concat(y.gradientFrom," ").concat(y.gradientTo," pointer-events-none")
}),(0,a.jsx)("div",{
className:"absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t ".concat(y.gradientFrom," ").concat(y.gradientTo," pointer-events-none")
})]
}),(0,a.jsx)(l.N,{
children:h&&(0,a.jsx)(s.P.div,{
initial:{
opacity:0,y:20
},animate:{
opacity:1,y:0
},className:"mt-4 text-center",children:(0,a.jsx)("div",{
className:"text-sm ".concat(y.accent),children:m.calc_finalizing||"✨ 卦象计算完成，正在生成结果..."
})
})
})]
})
}):null
}
}
