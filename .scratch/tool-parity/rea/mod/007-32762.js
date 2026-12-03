// 007_2762-b615e330be2cd623.js :: module 32762 (14728 chars)
e,t,n)=>{
n.d(t,{
A:()=>F
});
var a=n(95155),r=n(88661),i=n.n(r),s=n(12115),o=n(67909),l=n(20063),c=n(35299),u=n(94018),d=n(39594),h=n(56781),g=n(15239),m=n(75426),x=n(59e3),p=n(20562);
class f extends Error{
constructor(e,t,n=!1){
super(t),this.status=e,this.usageAuthorized=n,this.name="GuaAgentClientError"
}
}async function b(e){
let t=await fetch("/api/agent/gua/bootstrap",{
method:"POST",headers:{
"Content-Type":"application/json"
},body:JSON.stringify(e)
});
if(!t.ok)throw new f(t.status,"Gua bootstrap failed (".concat(t.status,")"));
return t.json()
}async function y(e){
let t=await fetch("/api/agent/gua/authorize",{
method:"POST",headers:{
"Content-Type":"application/json"
},body:JSON.stringify(e)
});
if(!t.ok)throw new f(t.status,"Gua authorization failed (".concat(t.status,")"),"true"===t.headers.get("X-Timeactor-Usage-Authorized"));
return t.json()
}var v=n(3998),j=n(21630),w=n(87273),_=n(58271),N=n(40209),k=n(21242),C=n(2632),z=n(79905),S=n(8731),L=n(76581),I=n(62220),E=n(35511),A=n(78770),G=n(11713),P=n(15390),M=n(25182),U=n(88298);
function W(e){
return e.parts.filter(e=>"text"===e.type).map(e=>e.text).join("")
}async function H(e,t){
let n=JSON.stringify({
messages:t.map(e=>({
id:e.id,role:e.role,content:W(e),timestamp:new Date().toISOString()
}))
});
for(let t of[0,400,1200]){
t&&await new Promise(e=>setTimeout(e,t));
try{
if((await fetch("/api/agent/gua/session/".concat(encodeURIComponent(e)),{
method:"POST",headers:{
"Content-Type":"application/json"
},body:n
})).ok)return
}catch(e){
}
}
}function D(e){
var t,n;
let{
isOpen:r,sessionId:i,contract:o,dict:c,hexagramContext:D
}=e,{
user:T,isSignedIn:O
}=(0,u.Jd)(),R=(0,l.usePathname)(),[X,F]=(0,s.useState)(""),[B,Z]=(0,s.useState)("ready"),[K,V]=(0,s.useState)([]),$=(0,s.useRef)(o.connectionTicket),J=(0,s.useRef)(null),Q=(0,s.useRef)(null),q=(0,s.useRef)([]),Y=(0,d.fJ)({
agent:"gua",name:i,host:"agent.time.actor",protocol:"wss",basePath:"v1/agents/gua/".concat(i),query:async()=>{
let e=$.current;
if(e)return $.current="",{
ticket:e
};
let t=await b({
sessionId:i,bootstrapIdempotencyKey:crypto.randomUUID(),operation:"continue",uiLocale:o.languagePolicy.responseLocale,timeZone:o.timeZone
});
if("agent"!==t.runtime)throw Error("Agent runtime changed unexpectedly");
return{
ticket:t.connectionTicket
}
},queryDeps:[o.connectionTicket],cacheTtl:864e5,onClose:e=>{
}
}),{
messages:ee,sendMessage:et,status:en,stop:ea,clearError:er,error:ei,connectionError:es,isStreaming:eo,isRecovering:el,regenerate:ec
}=(0,h.l9)({
agent:Y,id:i,experimental_throttle:50,body:async()=>{
var e,t;
let n=null!=(e=Q.current)?e:{
content:"",grantId:crypto.randomUUID(),turnId:crypto.randomUUID()
};
Q.current=n;
let a=null!=(t=J.current)?t:y({
sessionId:i,grantId:n.grantId,turnIdempotencyKey:n.turnId,timeZone:o.timeZone
});
J.current=a;
try{
let e=await a;
return e.usageAuthorized&&window.dispatchEvent(new CustomEvent("credits-changed")),{
usageGrant:e.usageGrant
}
}catch(e){
throw e instanceof f&&e.usageAuthorized&&window.dispatchEvent(new CustomEvent("credits-changed")),e
}finally{
J.current=null,Z("ready")
}
},onFinish:e=>{
let{
messages:t,isDisconnect:n,isError:a
}=e;
Z("ready"),n||a||(J.current=null,Q.current=null,H(i,t))
},onError:e=>{
if(Z("ready"),e.message.includes("(402)")){
let e=q.current.findLast(e=>"user"===e.role);
e&&V(t=>t.includes(e.id)?t:[...t,e.id])
}
}
});
q.current=ee;
let eu=function(e){
let t=new Map;
for(let n of e)t.set(n.id,n);
return Array.from(t.values())
}(ee),ed="authorizing"===B||"submitted"===en||"streaming"===en||eo||el,eh=el&&null!=(n=null==(t=ee.findLast(e=>"assistant"===e.role))?void 0:t.id)?n:null,eg=R.startsWith("/ar")?G.y:R.startsWith("/fr")?A.y:R.startsWith("/ru")?E.y:R.startsWith("/ko")?I.y:R.startsWith("/de")?L.y:R.startsWith("/ja")?S.y:R.startsWith("/zh-Hant")?P.y:R.startsWith("/en")?z.y:C.y,em=(0,s.useMemo)(()=>(0,U.M)(R,null==T?void 0:T.id),[R,null==T?void 0:T.id]),ex=eu.at(-1),ep=(null==ex?void 0:ex.role)==="assistant"&&W(ex).trim().length>0,ef=(null==ex?void 0:ex.role)==="user"&&ed,eb=!!(null==ei?void 0:ei.message.includes("(402)")),ey=!!(ei&&!es&&!eb&&!el&&!ep),ev=(0,s.useCallback)(async()=>{
let e=X.trim();
if(!e||!O||ed)return;
F(""),er();
let t=Q.current;
if((null==t?void 0:t.content)===e){
Z("authorizing");
try{
await ec()
}catch(e){
Z("ready")
}return
}Q.current={
content:e,grantId:crypto.randomUUID(),turnId:crypto.randomUUID()
},J.current=null,Z("authorizing");
try{
await et({
text:e
})
}catch(e){
Z("ready")
}
},[er,X,ed,O,ec,et]),ej=(0,s.useCallback)(()=>{
ea(),J.current=null,Z("ready")
},[ea]);
return(0,s.useEffect)(()=>{
},[es,ei,ee,en]),(0,a.jsxs)(a.Fragment,{
children:[(0,a.jsx)("div",{
className:"relative mb-10 flex-1 overflow-hidden",children:(0,a.jsxs)(j.Ac,{
className:"absolute inset-0",children:[(0,a.jsxs)(j.FX,{
className:"space-y-6 px-4 py-10 pb-24",children:[0===ee.length&&r&&!ed&&(0,a.jsxs)("div",{
children:[(0,a.jsxs)("div",{
className:"mb-10 pt-16 text-center",children:[(0,a.jsx)("div",{
className:"mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-bg-500",children:(0,a.jsx)(g.default,{
src:"https://img.time.actor/gua/gualogo-512x512.png",alt:c.ai_title||"时者问卦",width:80,height:80,className:"rounded-2xl"
})
}),(0,a.jsx)("h2",{
className:"font-serif text-xl font-bold text-text-100",children:c.ai_title||"时者问卦"
}),(0,a.jsx)("p",{
className:"text-sm text-text-500",children:c.ai_subtitle||"深度解读卦象并提供建议"
})]
}),(0,a.jsxs)("div",{
className:"mb-3 space-y-2",children:[(0,a.jsx)("h3",{
className:"text-xs text-text-400",children:c.hexagram_interpretation||"卦象解读："
}),(0,a.jsx)("p",{
className:"text-sm text-text-300",children:function(e,t){
var n,a,r;
if(!e)return t.general_iching_interpretation||"通用易经解读";
if("meihua"===e.type){
let n=e.hexagramName||t.unknown_hexagram||"未知卦",a=e.changingLine?"（".concat(e.changingLine).concat(t.changing_line||"爻变","）"):"",r=e.mutualHexagramName?"，".concat(t.mutual_hexagram||"互卦").concat(e.mutualHexagramName):"",i=e.changedHexagramName?"，".concat(t.changed_hexagram||"变卦").concat(e.changedHexagramName):"";
return"".concat(t.plum_blossom_numerology_main_hexagram||"梅花易数本卦").concat(n).concat(a).concat(r).concat(i)
}if("dayan"===e.type){
let a=e.hexagramName||t.unknown_hexagram||"未知卦",r=(null==(n=e.changingLines)?void 0:n.length)?"（".concat(e.changingLines.join("")).concat(t.changing_lines||"爻动","）"):"",i=e.changedHexagramName?"，".concat(t.zhi_hexagram||"之卦").concat(e.changedHexagramName):"";
return"".concat(t.dayan_divination_main_hexagram||"大衍筮法本卦").concat(a).concat(r).concat(i)
}if("liuyao"===e.type){
let n=e.hexagramName||t.unknown_hexagram||"未知卦",i=(null==(a=e.changingLines)?void 0:a.length)?"（".concat(e.changingLines.join("、")).concat(t.changing_lines||"爻动","）"):"",s=e.changedHexagramName?"，".concat(t.changed_hexagram||"变卦").concat(e.changedHexagramName):"";
return"".concat((null==t||null==(r=t.liuyao)?void 0:r.title)||"六爻","：").concat(n).concat(i).concat(s)
}if("iching"===e.type)return e.hexagramName||t.unknown_hexagram||"未知卦";
if("xiaoliuren"===e.type&&e.xiaoliurenResult){
let{
sanGong:n
}=e.xiaoliurenResult,a=[n.tianGong,n.diGong,n.renGong].map(e=>{
var n,a;
let r=M.mr[e];
return(null==t||null==(a=t.xiaoliuren)||null==(n=a.liuren)?void 0:n[r])||r
});
return"小六壬：".concat(a.join("→"))
}return t.general_iching_interpretation||"通用易经解读"
}(D,c)
})]
}),(0,a.jsxs)("div",{
children:[(0,a.jsx)("h3",{
className:"mb-3 text-xs text-text-400",children:c.suggested_questions||"建议问题："
}),(0,a.jsx)("div",{
className:"mx-auto flex max-w-md flex-wrap gap-2",children:eg.map((e,t)=>(0,a.jsx)(N.t,{
onClick:()=>F(e),variant:"outline",size:"sm",className:"min-w-[110px] flex-shrink-0 rounded-xl border-[0.5px] bg-bg-000 px-3 py-2 text-xs text-text-400 transition-all duration-200 hover:border-border-500 hover:bg-bg-000 hover:text-text-200 hover:shadow-xs",children:e
},t))
})]
})]
}),eu.map(e=>{
let t=W(e);
return"assistant"!==e.role||t||ed?(0,a.jsxs)("div",{
children:[(0,a.jsx)(w.QB,{
className:"user"===e.role?"flex-row-reverse":"",children:(0,a.jsxs)("div",{
className:"group relative max-w-full rounded-2xl p-4 shadow-sm ".concat("user"===e.role?"rounded-tr-none bg-gradient-to-r from-blue-600 to-blue-700 text-white":"rounded-tl-none border-[0.5px] border-border-400/15 bg-bg-000 text-text-100"),children:["assistant"===e.role?t?(0,a.jsx)(w.PV,{
markdown:!0,className:"prose prose-base prose-stone max-w-none bg-transparent p-0 leading-relaxed dark:prose-invert",children:t
}):(0,a.jsx)("span",{
children:c.thinking||"正在思考..."
}):(0,a.jsx)("p",{
className:"whitespace-pre-wrap text-md/8 leading-relaxed",children:t
}),"assistant"===e.role&&t&&(0,a.jsx)("div",{
className:"absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100",children:(0,a.jsx)(v.$,{
variant:"ghost",size:"sm",className:"h-7 w-7 p-0 hover:bg-bg-200",onClick:()=>navigator.clipboard.writeText(t),"aria-label":"复制回答",children:(0,a.jsx)(m.A,{
className:"h-3 w-3"
})
})
}),e.id===eh&&(0,a.jsx)("p",{
className:"mt-3 text-xs text-text-400",children:"正在恢复未完成的回答…"
})]
})
}),K.includes(e.id)&&(0,a.jsx)(w.QB,{
children:(0,a.jsx)("div",{
className:"mt-6 max-w-full rounded-2xl rounded-tl-none border-[0.5px] border-border-400/15 bg-bg-000 p-4 text-text-100 shadow-sm",children:(0,a.jsx)(w.PV,{
markdown:!0,className:"prose prose-base prose-stone max-w-none bg-transparent p-0 leading-relaxed dark:prose-invert",children:em
})
})
})]
},e.id):null
}),ef&&(0,a.jsx)(w.QB,{
children:(0,a.jsx)("div",{
className:"max-w-full rounded-2xl rounded-tl-none border-[0.5px] border-border-400/15 bg-bg-000 p-4 text-text-400 shadow-sm",children:c.thinking||"正在思考..."
})
}),ey&&(0,a.jsx)(w.QB,{
children:(0,a.jsx)("div",{
className:"rounded-2xl bg-bg-200 px-4 py-3 text-sm",children:"回答生成失败，请稍后重试。"
})
}),es&&!eb&&(0,a.jsx)("div",{
className:"rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700",children:"Agent 暂时无法连接，请关闭后重试。"
}),(0,a.jsx)(j.oc,{
})]
}),(0,a.jsx)("div",{
className:"absolute bottom-30 right-6",children:(0,a.jsx)(k.s,{
variant:"secondary",className:"border border-gray-200 bg-white shadow-lg hover:bg-gray-50"
})
})]
})
}),(0,a.jsxs)("div",{
className:"absolute bottom-0 left-0 right-0 p-4 shadow-lg",children:[(0,a.jsxs)(_.Pl,{
value:X,onValueChange:F,onSubmit:()=>void ev(),isLoading:ed,maxHeight:120,className:"rounded-xl border-gray-300 bg-white shadow-sm outline-none focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/80",children:[(0,a.jsx)(_.Xk,{
placeholder:c.ask_anything||"询问任何问题...",disabled:!O||ed,className:"resize-none border-0 bg-transparent px-2 py-2 !text-md placeholder:text-text-500 focus:outline-none focus:ring-0 focus-visible:ring-0"
}),(0,a.jsx)(_.U3,{
className:"justify-end",children:ed?(0,a.jsx)(_.Nh,{
tooltip:c.stop_generation||"停止生成",children:(0,a.jsx)(v.$,{
size:"sm",className:"h-8 w-8 rounded-full border-0 bg-red-500 p-0 shadow-sm transition-all duration-300 hover:translate-y-[2px] hover:bg-red-600",onClick:ej,children:(0,a.jsx)(x.A,{
className:"h-4 w-4 fill-current"
})
})
}):(0,a.jsx)(_.Nh,{
tooltip:c.send_message||"发送消息",children:(0,a.jsx)(v.$,{
size:"sm",className:"h-8 w-8 rounded-full border-0 bg-blue-600 p-0 shadow-[0_3px_0_0_rgba(30,64,175,1)] transition-all duration-300 hover:translate-y-[2px] hover:bg-blue-700 hover:shadow-[0_1px_0_0_rgba(30,64,175,1)] disabled:bg-bg-500 disabled:shadow-[0]",disabled:!O||!X.trim(),onClick:()=>void ev(),children:(0,a.jsx)(p.A,{
className:"h-4 w-4"
})
})
})
})]
}),(0,a.jsx)("p",{
className:"mt-2 px-1 text-center text-xs text-gray-400",children:c.send_hint||"按 Enter 发送，Shift + Enter 换行"
})]
})]
})
}function T(e){
return(0,a.jsx)(s.Suspense,{
fallback:(0,a.jsx)("div",{
className:"flex flex-1 items-center justify-center","aria-busy":"true",children:(0,a.jsx)(c.A,{
className:"h-6 w-6 animate-spin text-text-400","aria-hidden":"true"
})
}),children:(0,a.jsx)(D,{
...e
})
})
}var O=n(27063);
let R=new Set(["zh","zh-Hant","en","ja","de","ko","ru","fr","ar"]),X=(0,o.default)(()=>Promise.all([n.e(5745),n.e(7612)]).then(n.bind(n,97612)),{
loadableGenerated:{
webpack:()=>[97612]
},ssr:!1
});
function F(e){
var t;
let{
agentOperation:n="continue",...r
}=e,o=function(e){
let t=e.split("/").filter(Boolean)[0];
return R.has(t)?t:"zh"
}((0,l.usePathname)()),[u,d]=(0,s.useState)(null),[h,g]=(0,s.useState)(!1),[m,x]=(0,s.useState)(480),[p,f]=(0,s.useState)(!1),[y,v]=(0,s.useState)(!1),[j,w]=(0,s.useState)(!1),_=(0,s.useRef)(crypto.randomUUID()),N=(0,s.useRef)(null),k=r.sessionId||null;
return((0,s.useEffect)(()=>{
if(!r.isOpen||!k||u)return;
let e=!1;
return(async()=>{
for(let t of(g(!1),[0,500,1500,3e3])){
t&&await new Promise(e=>setTimeout(e,t));
try{
let t=await b({
sessionId:k,bootstrapIdempotencyKey:_.current,operation:n,uiLocale:o,timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone||"Asia/Shanghai"
});
e||d(t);
return
}catch(e){
}
}e||g(!0)
})(),()=>{
e=!0
}
},[n,u,r.isOpen,k,o]),(0,s.useEffect)(()=>{
let e=()=>f(window.innerWidth>=640);
e(),window.addEventListener("resize",e);
let t=Number.parseInt(localStorage.getItem("gua-chatbox-width")||"",10);
return t>=300&&x(t),()=>window.removeEventListener("resize",e)
},[]),(0,s.useEffect)(()=>{
if(!y)return;
let e=e=>{
if(!N.current)return;
let t=Math.max(300,N.current.startWidth+N.current.startX-e.clientX);
x(t),localStorage.setItem("gua-chatbox-width",t.toString())
},t=()=>{
v(!1),N.current=null
};
return document.addEventListener("mousemove",e),document.addEventListener("mouseup",t),()=>{
document.removeEventListener("mousemove",e),document.removeEventListener("mouseup",t)
}
},[y]),k&&((null==u?void 0:u.runtime)!=="legacy"||(null==(t=r.hexagramContext)?void 0:t.type)==="liuyao"))?(0,a.jsxs)(O.cj,{
open:r.isOpen,onOpenChange:r.onOpenChange,children:[(0,a.jsxs)(O.h,{
className:"flex w-full flex-col border-none bg-bg-100 p-0 shadow-xl outline-none focus:outline-none focus:ring-0 [&>button]:black",style:p?{
width:"".concat(m,"px"),maxWidth:"none"
}:void 0,children:[(0,a.jsx)("div",{
className:"absolute bottom-0 left-0 top-0 z-50 hidden w-1 cursor-ew-resize transition-colors duration-150 sm:block",style:{
backgroundColor:j||y?"rgba(59, 130, 246, 0.5)":"transparent"
},onMouseEnter:()=>w(!0),onMouseLeave:()=>w(!1),onMouseDown:e=>{
e.preventDefault(),v(!0),N.current={
startX:e.clientX,startWidth:m
}
}
}),(0,a.jsxs)(O.Fm,{
className:"sr-only",children:[(0,a.jsx)(O.qp,{
children:r.dict.ai_title||"AI"
}),(0,a.jsx)(O.Qs,{
children:r.dict.ai_subtitle||""
})]
}),(null==u?void 0:u.runtime)==="agent"?(0,a.jsx)(T,{
isOpen:r.isOpen,onOpenChange:r.onOpenChange,sessionId:k,contract:u,dict:r.dict,hexagramContext:r.hexagramContext
}):(0,a.jsx)("div",{
className:"flex flex-1 items-center justify-center p-6","aria-busy":!h,children:h||(null==u?void 0:u.runtime)==="legacy"?(0,a.jsx)("p",{
className:"text-sm text-red-600",children:"Agent 初始化失败，请关闭后重试。"
}):(0,a.jsx)(c.A,{
className:"h-6 w-6 animate-spin text-text-400","aria-hidden":"true"
})
})]
}),y&&(0,a.jsx)(i(),{
id:"2b057f92c3ac6df6",children:"body{cursor:ew-resize!important;-webkit-user-select:none!important;user-select:none!important}"
})]
}):(0,a.jsx)(X,{
...r
})
}
}
