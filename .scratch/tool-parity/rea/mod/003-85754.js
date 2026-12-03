// 003_148-f21cdf4527c85fa1.js :: module 85754 (8634 chars)
e,t,n)=>{
n.d(t,{
A:()=>m
});
var a=n(95155),s=n(12115),l=n(89762),i=n(25745),r=n(68378);
async function*c(e,t){
let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];
try{
var a;
let t=await fetch("/api/ai",{
method:"POST",headers:{
"Content-Type":"application/json"
},body:JSON.stringify({
prompt:e,history:n
})
});
if(!t.ok){
let e=await t.json().catch(()=>({
}));
throw Error(e.error||"API request failed")
}let s=null==(a=t.body)?void 0:a.getReader(),l=new TextDecoder,i="",r="";
if(!s)throw Error("Failed to get response reader");
for(;
;
){
let{
done:e,value:t
}=await s.read();
if(e)break;
let n=(i+=l.decode(t,{
stream:!0
})).split("\n");
for(let e of(i=n.pop()||"",n)){
let t=e.trim();
if(t&&t.startsWith("data: "))try{
let e=JSON.parse(t.replace(/^data: /,""));
e.content&&(r+=e.content,yield r)
}catch(e){
}
}
}r&&""!==r&&(yield r)
}catch(e){
e instanceof Error?yield"解析出现错误: ".concat(e.message):yield"解析出现错误，请稍后重试。"
}
}var o=n(26497);
function d(e){
var t;
let n,{
isOpen:i,onClose:r,initialPrompt:d,onMessage:m
}=e,[x,u]=(0,s.useState)([]),[h,p]=(0,s.useState)(!1),[g,f]=(0,s.useState)(""),[b,y]=(0,s.useState)(!1),j=(0,s.useRef)(null),v=(0,s.useRef)(null),N=(0,s.useRef)(""),w=(0,s.useRef)((t=()=>{
if(v.current){
let{
scrollHeight:e,clientHeight:t
}=v.current;
v.current.scrollTo({
top:e-t,behavior:"smooth"
})
}
},function(){
for(var e=arguments.length,a=Array(e),s=0;
s<e;
s++)a[s]=arguments[s];
clearTimeout(n),n=setTimeout(()=>{
clearTimeout(n),t(...a)
},100)
})).current;
(0,s.useEffect)(()=>{
i&&(u([]),N.current="",d&&k(d))
},[i,d]),(0,s.useEffect)(()=>{
x.length>0&&w()
},[x]);
let k=async e=>{
if(!e.trim())return;
let t=[...x,{
role:"user",content:e,isComplete:!0
}];
u(t),f(""),p(!0),y(!0),N.current="",m&&m({
role:"user",content:e
});
try{
for await(let n of(u([...t,{
role:"assistant",content:"正在思考...",isComplete:!1,isCollapsed:!0
}]),await new Promise(e=>setTimeout(e,1500)),y(!1),u(e=>[...e.slice(0,-1),{
role:"assistant",content:"正在输出...",isComplete:!1,isCollapsed:!0
}]),c(e,void 0,x.slice(0,-1))))N.current=n,u(e=>[...e.slice(0,-1),{
role:"assistant",content:N.current,isComplete:!1,isCollapsed:!0
}]);
let n={
role:"assistant",content:N.current,isComplete:!0,isCollapsed:!0
};
u(e=>[...e.slice(0,-1),n]),m&&m({
role:"assistant",content:N.current
})
}catch(e){
u(e=>[...e.slice(0,-1),{
role:"assistant",content:"抱歉，解析过程出现错误，请稍后重试。",isComplete:!0,isCollapsed:!1
}])
}finally{
p(!1),y(!1)
}
};
return i?(0,a.jsx)(l.P.div,{
initial:{
opacity:0
},animate:{
opacity:1
},exit:{
opacity:0
},className:"fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50",children:(0,a.jsxs)(l.P.div,{
initial:{
scale:.9,opacity:0
},animate:{
scale:1,opacity:1
},exit:{
scale:.9,opacity:0
},className:"bg-white rounded-lg shadow-xl w-full max-w-2xl h-[80vh] flex flex-col",children:[(0,a.jsxs)("div",{
className:"p-4 border-b flex justify-between items-center",children:[(0,a.jsx)("h2",{
className:"text-xl font-semibold",children:"AI 解析"
}),(0,a.jsx)("button",{
onClick:r,className:"text-gray-500 hover:text-gray-700",children:"关闭"
})]
}),(0,a.jsxs)("div",{
ref:v,className:"flex-1 overflow-y-auto p-4 scroll-smooth",children:[(0,a.jsx)(o.N,{
mode:"wait",children:x.map((e,t)=>(0,a.jsx)(l.P.div,{
initial:{
opacity:0,y:20
},animate:{
opacity:1,y:0
},exit:{
opacity:0,y:-20
},transition:{
duration:.2
},className:"mb-4 ".concat("user"===e.role?"text-right":"text-left"),children:(0,a.jsx)("div",{
onClick:()=>{
"assistant"===e.role&&e.isComplete&&u(e=>e.map((e,n)=>n===t?{
...e,isCollapsed:!e.isCollapsed
}:e))
},className:"inline-block max-w-[80%] p-3 rounded-lg transition-colors ".concat("user"===e.role?"bg-green-500 text-white":e.isComplete?"bg-green-100 hover:bg-green-200 cursor-pointer":"bg-gray-100"," ").concat("assistant"===e.role&&e.isComplete?"cursor-pointer":""),children:"assistant"===e.role&&e.isComplete&&e.isCollapsed?(0,a.jsxs)("div",{
className:"flex items-center",children:[(0,a.jsx)("span",{
children:"点击展开查看回复内容"
}),(0,a.jsx)(l.P.span,{
animate:{
rotate:180*!e.isCollapsed
},className:"ml-2",children:"▼"
})]
}):(0,a.jsxs)(a.Fragment,{
children:[e.content,"assistant"===e.role&&!e.isComplete&&(0,a.jsx)(l.P.span,{
initial:{
opacity:0
},animate:{
opacity:[0,1,0]
},transition:{
repeat:1/0,duration:1.5
},className:"inline-block ml-1",children:"▋"
})]
})
})
},t))
}),(0,a.jsx)("div",{
ref:j
})]
}),(0,a.jsx)("form",{
onSubmit:e=>{
e.preventDefault(),g.trim()&&k(g)
},className:"p-4 border-t",children:(0,a.jsxs)("div",{
className:"flex gap-2",children:[(0,a.jsx)("input",{
type:"text",value:g,onChange:e=>f(e.target.value),placeholder:"输入您的问题...",className:"flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500",disabled:h
}),(0,a.jsx)("button",{
type:"submit",disabled:h||!g.trim(),className:"px-6 py-2 rounded-lg transition-colors ".concat(h||!g.trim()?"bg-gray-300 cursor-not-allowed":"bg-green-500 hover:bg-green-600 text-white"),children:"发送"
})]
})
})]
})
}):null
}function m(e){
var t;
let{
upperTrigram:n,lowerTrigram:c,changingLine:o,isChangedHexagram:m=!1,isMutualHexagram:x=!1
}=e,[u,h]=(0,s.useState)(null),[p,g]=(0,s.useState)(!1),[f,b]=(0,s.useState)(!1),[y,j]=(0,s.useState)([]);
if(!n||!c)return null;
let v=(0,r.Fh)(n,c),N=i.mB[v];
if(!N)return null;
let w=(0,s.useCallback)(e=>{
h(e),b(!0)
},[]),k=(0,s.useCallback)(e=>{
j(t=>[...t,e])
},[]),_=(0,s.useCallback)(e=>N.yao[e-1],[N]);
return(0,a.jsxs)(l.P.div,{
initial:{
opacity:0,height:0
},animate:{
opacity:1,height:"auto"
},className:"mt-8 p-4",children:[(0,a.jsxs)("div",{
className:"flex justify-between items-start mb-4",children:[(0,a.jsxs)("h3",{
className:"text-xl font-bold",children:[N.name," - ",N.nature,m&&o&&(0,a.jsxs)("span",{
className:"text-yellow-600 text-base ml-2",children:["(由第",o,"爻变来)"]
}),x&&(0,a.jsx)("span",{
className:"text-purple-600 text-base ml-2",children:"(互卦)"
})]
}),(0,a.jsx)("div",{
className:"flex gap-2",children:(0,a.jsx)("button",{
onClick:()=>g(!0),className:"bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg transition-colors text-white",children:"AI总体解析"
})
})]
}),(0,a.jsxs)("div",{
className:"mb-6",children:[(0,a.jsx)("h4",{
className:"text-lg font-semibold mb-2",children:"卦辞"
}),(0,a.jsx)("p",{
className:"text-gray-700",children:N.description
})]
}),o&&!m&&!x&&(0,a.jsxs)("div",{
className:"mb-6",children:[(0,a.jsx)("h4",{
className:"text-lg font-semibold mb-2",children:"动爻"
}),(0,a.jsxs)("div",{
className:"bg-yellow-50 p-4 rounded",children:[(0,a.jsx)("p",{
className:"font-medium text-gray-900",children:_(o).original
}),(0,a.jsx)("p",{
className:"text-gray-600 mt-2",children:_(o).modern
})]
})]
}),(0,a.jsxs)("div",{
children:[(0,a.jsx)("h4",{
className:"text-lg font-semibold mb-2",children:"爻辞"
}),(0,a.jsx)("div",{
className:"space-y-4",children:N.yao.map((e,t)=>(0,a.jsxs)(l.P.div,{
initial:{
opacity:0,y:10,scale:.98
},animate:{
opacity:1,y:0,scale:1
},transition:{
delay:.08*t,duration:.4,ease:"easeOut"
},onClick:()=>w(t),className:"p-3 rounded-2xl cursor-pointer transition-colors hover:bg-gray-50 ".concat(o!==t+1||x?"bg-gray-50":"bg-yellow-50"),children:[(0,a.jsxs)("p",{
className:"font-medium text-gray-900",children:[e.original,o===t+1&&!x&&(0,a.jsx)("span",{
className:"text-yellow-600 ml-2",children:"(动爻)"
})]
}),(0,a.jsx)("p",{
className:"text-gray-600 mt-1",children:e.modern
})]
},t))
})]
}),(0,a.jsx)(d,{
isOpen:p,onClose:()=>g(!1),initialPrompt:x?"请对以下梅花易数中的互卦进行深度解析：\n\n卦名：".concat(N.name,"\n性质：").concat(N.nature,"\n卦辞：").concat(N.description,"\n\n互卦说明：互卦是梅花易数中的重要概念，由本卦的第2、3、4爻组成下卦，第3、4、5爻组成上卦。互卦反映事物发展的内在机理和隐含的变化趋势，是理解事物本质和内在联系的重要途径。\n\n请从以下几个方面进行分析：\n1. 互卦的内在含义\n   - 互卦在梅花易数中的特殊作用\n   - 该互卦揭示的内在规律\n   - 与本卦和变卦的内在联系\n\n2. 潜在趋势分析\n   - 事物发展的内在动力\n   - 隐藏的影响因素\n   - 可能的发展方向\n\n3. 深层机理解读\n   - 事物运行的本质规律\n   - 内在矛盾和协调关系\n   - 发展过程中的关键节点\n\n4. 实际指导意义\n   - 对当前形势的深层理解\n   - 需要关注的潜在因素\n   - 如何顺应内在规律\n\n5. 与主卦变卦的综合分析\n   - 本卦、互卦、变卦三者的关系\n   - 互卦对主要变化的补充说明\n   - 完整的发展趋势判断\n\n请直接输出解析内容，不要使用任何特殊标记或标签。请用深入浅出的语言解释互卦的深层含义，帮助理解事物发展的内在逻辑和规律。"):"请对以下易经卦象进行全面解析：\n\n卦名：".concat(N.name,"\n性质：").concat(N.nature,"\n卦辞：").concat(N.description,"\n\n请从以下几个方面进行详细分析：\n1. 整体卦象的核心寓意\n   - 本卦的基本含义\n   - 卦辞的核心思想\n   - 卦象所反映的基本情势\n\n2. 各爻之间的关系和变化\n   - 六爻的相互关系\n   - 爻位的变化规律\n   - 关键爻位的特殊意义\n\n3. 对当前情况的指导意义\n   - 对所处形势的判断\n   - 当前应该注意的要点\n   - 可能遇到的机遇和挑战\n\n4. 未来发展的建议\n   - 行动的指导原则\n   - 具体的应对策略\n   - 需要避免的问题\n\n5. 现代生活中的具体应用\n   - 在事业方面的启示\n   - 在人际关系中的运用\n   - 在个人修养上的指导\n\n请直接输出解析内容，不要使用任何特殊标记或标签。请用现代人易于理解的语言来解释，并结合具体的例子说明如何在实际生活中运用这些智慧。"),onMessage:k
}),null!==u&&(0,a.jsx)(d,{
isOpen:f,onClose:()=>b(!1),initialPrompt:(t=N.yao[u],"请详细解释以下易经爻辞的含义，包括其象征意义和现代启示：\n\n原文：".concat(t.original,"\n译文：").concat(t.modern,"\n\n请从以下几个方面进行分析：\n1. 具体寓意：详细解释这条爻辞的具体含义\n2. 象征含义：分析其象征和隐喻的深层意义\n3. 现代生活的启示：如何将这条爻辞的智慧应用到现代生活中\n4. 对个人发展的建议：基于这条爻辞，对个人成长和发展的具体建议\n\n请直接输出解析内容，不要使用任何特殊标记或标签。请用清晰的语言和具体的例子来解释，让现代人能够理解和应用这些古老的智慧。")),onMessage:k
})]
})
}
}
}]);
