// 002_1325-7466b13227203a9a.js :: module 56710 (15316 chars)
e,t,a)=>{
a.d(t,{
default:()=>V
});
var n=a(95155),r=a(12115),s=a(94018),i=a(20063),o=a(52619),l=a.n(o),c=a(89762),d=a(3998),u=a(86948),m=a(92556),x=a(3468),h=a(87308),f=a(76842),g=a(97602),v=a(66218),p=a(86182),b=a(68946),j=Object.defineProperty,w=(e,t)=>j(e,"name",{
value:t,configurable:!0
}),_={
Automatic:"automatic",Manual:"manual"
},y="Tabs",[N,C]=(0,x.A)(y,[h.RG]),T=(0,h.RG)(),[k,E]=N(y),S=r.forwardRef(w(function(e,t){
let{
__scopeTabs:a,value:r,onValueChange:s,defaultValue:i,orientation:o="horizontal",dir:l,activationMode:c=_.Automatic,...d
}=e,u=(0,v.jH)(l),[m,x]=(0,p.i)({
prop:r,onChange:s,defaultProp:null!=i?i:"",caller:y
});
return(0,n.jsx)(k,{
scope:a,baseId:(0,b.B)(),value:m,onValueChange:x,orientation:o,dir:u,activationMode:c,children:(0,n.jsx)(g.sG.div,{
dir:u,"data-orientation":o,...d,ref:t
})
})
},"Tabs")),R=r.forwardRef(w(function(e,t){
let{
__scopeTabs:a,loop:r=!0,...s
}=e,i=E("TabsList",a),o=T(a);
return(0,n.jsx)(h.bL,{
asChild:!0,...o,orientation:i.orientation,dir:i.dir,loop:r,children:(0,n.jsx)(g.sG.div,{
role:"tablist","aria-orientation":i.orientation,...s,ref:t
})
})
},"TabsList")),P=r.forwardRef(w(function(e,t){
let{
__scopeTabs:a,value:r,disabled:s=!1,...i
}=e,o=E("TabsTrigger",a),l=T(a),c=O(o.baseId,r),d=D(o.baseId,r),u=r===o.value;
return(0,n.jsx)(h.q7,{
asChild:!0,...l,focusable:!s,active:u,children:(0,n.jsx)(g.sG.button,{
type:"button",role:"tab","aria-selected":u,"aria-controls":d,"data-state":u?"active":"inactive","data-disabled":s?"":void 0,disabled:s,id:c,...i,ref:t,onMouseDown:(0,m.mK)(e.onMouseDown,e=>{
s||0!==e.button||!1!==e.ctrlKey?e.preventDefault():(e.currentTarget.focus(),o.onValueChange(r))
}),onKeyDown:(0,m.mK)(e.onKeyDown,e=>{
!s&&e.target===e.currentTarget&&[" ","Enter"].includes(e.key)&&o.onValueChange(r)
}),onFocus:(0,m.mK)(e.onFocus,()=>{
let e=o.activationMode!==_.Manual;
u||s||!e||o.onValueChange(r)
})
})
})
},"TabsTrigger")),L=r.forwardRef(w(function(e,t){
let{
__scopeTabs:a,value:s,forceMount:i,children:o,...l
}=e,c=E("TabsContent",a),d=O(c.baseId,s),u=D(c.baseId,s),m=s===c.value,x=r.useRef(m);
return r.useEffect(()=>{
let e=requestAnimationFrame(()=>x.current=!1);
return()=>cancelAnimationFrame(e)
},[]),(0,n.jsx)(f.C,{
present:i||m,children:a=>{
let{
present:r
}=a;
return(0,n.jsx)(g.sG.div,{
"data-state":m?"active":"inactive","data-orientation":c.orientation,role:"tabpanel","aria-labelledby":d,hidden:!r,id:u,tabIndex:0,...l,ref:t,style:{
...e.style,animationDuration:x.current?"0s":void 0
},children:r&&o
})
}
})
},"TabsContent"));
function O(e,t){
return"".concat(e,"-trigger-").concat(t)
}function D(e,t){
return"".concat(e,"-content-").concat(t)
}w(O,"makeTriggerId"),w(D,"makeContentId");
var H=a(64269);
function A(e){
let{
className:t,...a
}=e;
return(0,n.jsx)(S,{
"data-slot":"tabs",className:(0,H.cn)("flex flex-col gap-2",t),...a
})
}function I(e){
let{
className:t,...a
}=e;
return(0,n.jsx)(R,{
"data-slot":"tabs-list",className:(0,H.cn)("bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]",t),...a
})
}function $(e){
let{
className:t,...a
}=e;
return(0,n.jsx)(P,{
"data-slot":"tabs-trigger",className:(0,H.cn)("data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",t),...a
})
}function K(e){
let{
className:t,...a
}=e;
return(0,n.jsx)(L,{
"data-slot":"tabs-content",className:(0,H.cn)("flex-1 outline-none",t),...a
})
}var M=a(11647),F=a(90188),B=a(32762),W=a(68378),z=a(35626);
let G=(0,a(5121).A)("repeat-2",[["path",{
d:"m2 9 3-3 3 3",key:"1ltn5i"
}],["path",{
d:"M13 18H7a2 2 0 0 1-2-2V6",key:"1r6tfw"
}],["path",{
d:"m22 15-3 3-3-3",key:"4rnwn2"
}],["path",{
d:"M11 6h6a2 2 0 0 1 2 2v10",key:"2f72bc"
}]]);
var q=a(52987),U=a(46988);
function V(e){
var t,a,o;
let{
dict:m,hexagramData:x,lang:h
}=e,{
isSignedIn:f,user:g
}=(0,s.Jd)(),v=(0,i.usePathname)(),p=(0,i.useRouter)(),b=(e,t)=>{
let a=m[e]||e;
return t&&Object.entries(t).forEach(e=>{
let[t,n]=e;
a=a.replace(RegExp("{".concat(t,"}"),"g"),String(n))
}),a
},[j,w]=(0,r.useState)("meihua"),[_,y]=(0,r.useState)([7,7,7,7,7,7]),[N,C]=(0,r.useState)(void 0),[T,k]=(0,r.useState)(!1),[E,S]=(0,r.useState)(!1),[R,P]=(0,r.useState)(!1),[L,O]=(0,r.useState)(null);
b("shaoyang").replace(/[⚊⚋]/g,""),b("laoyang").replace(/[⚊⚋]/g,""),b("shaoyin").replace(/[⚊⚋]/g,""),b("laoyin").replace(/[⚊⚋]/g,"");
let D=(e,t)=>t?e.map((e,a)=>a===t-1?7===e?8:7:e):e,H="meihua"===j?D(_,N):_.map(e=>6===e?7:9===e?8:e),V="meihua"===j?N?[N]:[]:_.map((e,t)=>6===e||9===e?t+1:null).filter(Boolean),X=0;
for(let e=0;
e<6;
e++)_[e]%2==1&&(X|=1<<e);
let Z=0;
for(let e=0;
e<6;
e++)H[e]%2==1&&(Z|=1<<e);
let J=(0,W.Xc)(X),Y=(0,W.Xc)(Z),Q="meihua"===j?(()=>{
let e=0;
for(let t=0;
t<6;
t++)_[t]%2==1&&(e|=1<<t);
let t=63===e,a=0===e;
if(t||a){
let e=D(_,N),t=0;
for(let a=0;
a<6;
a++)e[a]%2==1&&(t|=1<<a);
let a=(0,W.A9)(t,e);
return null===a?void 0:a
}{
let t=(0,W.A9)(e,_);
return null===t?void 0:t
}
})():void 0,ee="meihua"===j&&void 0!==Q?(0,W.$e)(Q,x):void 0,et=null==(t=Object.values(x).find(e=>e.name===(0,W.$e)(X,x)))?void 0:t.sequence,ea=null==(a=Object.values(x).find(e=>e.name===(0,W.$e)(Z,x)))?void 0:a.sequence,en=ee?null==(o=Object.values(x).find(e=>e.name===ee))?void 0:o.sequence:void 0,er=async()=>{
if(E)return;
if(!f||!(null==g?void 0:g.id))return void p.push((0,U.Eu)(v,(0,U.XP)(h)));
S(!0);
let e=(0,U.GH)(),t="meihua"===j?"meihua":"dayan",a=(0,W.$e)(X,x),n=(0,W.$e)(Z,x),r="dayan"===j?V:N?[N]:[],s=new Date().toISOString();
O(e);
try{
await (0,U.F9)({
userId:g.id,chatId:e,questionId:"",content:"",createdAt:s,method:t,mainHexagram:a,mutualHexagram:"meihua"===j?ee:"",changedHexagram:n,changingLine:"meihua"===j&&null!=N?N:null,changingLines:r.length?r:null,status:"cast_only",costCredits:U.$J,route:(0,U._j)(t,e,h),locale:h,context:{
source:"custom",mode:j,yaos:_,mainValue:X,changedValue:Z,mutualValue:Q,coinHexagram:"dayan"===j?_:void 0,changedHexagram:"dayan"===j?H:void 0,upperTrigram:null==J?void 0:J.upper,lowerTrigram:null==J?void 0:J.lower,divinationTime:s
}
}),window.history.replaceState(null,"",(0,U._j)(t,e,h))
}catch(e){
}finally{
S(!1),k(!0)
}
};
return(0,r.useEffect)(()=>{
"meihua"===j&&void 0===N&&C(Math.floor(6*Math.random())+1),"dayan"===j&&void 0!==N&&C(void 0)
},[j,N]),(0,n.jsx)(c.P.div,{
className:"pt-25",animate:R&&window.innerWidth>=1e3?{
width:"calc(100vw - 480px)",overflow:"hidden"
}:{
},transition:{
type:"spring",stiffness:200,damping:30
},style:{
maxWidth:"100vw",minWidth:0,overflow:"hidden"
},children:(0,n.jsxs)("div",{
className:"container mx-auto",children:[(0,n.jsxs)("div",{
className:"mb-8",children:[(0,n.jsxs)(d.$,{
variant:"ghost",onClick:()=>window.location.href=b("custom_back_url"),className:"text-text-500 hover:text-text-100 hover:bg-bg-300 absolute top-4 left-4 md:top-8 md:left-8",children:[(0,n.jsx)(z.A,{
className:"mr-1 h-4 w-4"
}),b("custom_back")]
}),(0,n.jsxs)("div",{
className:"text-center space-y-9 pb-5",children:[(0,n.jsx)("h1",{
className:"font-serif font-bold text-5xl md:text-7xl text-text-100",children:b("custom_title")
}),(0,n.jsx)("p",{
className:"font-serif font-medium text-text-300 text-xl md:text-2xl max-w-2xl mx-auto px-4",children:b("custom_desc")
})]
})]
}),!T&&(0,n.jsxs)(n.Fragment,{
children:[(0,n.jsxs)(A,{
value:j,onValueChange:e=>w(e),className:"mb-8 mx-4 md:max-w-md md:mx-auto justify-center",children:[(0,n.jsxs)(I,{
className:"w-full flex justify-center gap-0 bg-bg-300 rounded-full p-[0.5px]",children:[(0,n.jsx)($,{
value:"meihua",className:"text-text-500 data-[state=active]:text-text-200 data-[state=active]:rounded-full data-[state=active]:shadow-none data-[state=active]:border-[0.5px] data-[state=active]:border-border-300/15",children:b("meihua")
}),(0,n.jsx)($,{
value:"dayan",className:"text-text-500 data-[state=active]:text-text-200 data-[state=active]:rounded-full data-[state=active]:shadow-none data-[state=active]:border-[0.5px] data-[state=active]:border-border-300/15",children:b("dayan")
})]
}),(0,n.jsx)(K,{
value:"meihua",children:(0,n.jsx)("div",{
className:"hidden"
})
}),(0,n.jsx)(K,{
value:"dayan",children:(0,n.jsx)("div",{
className:"hidden"
})
})]
}),(0,n.jsx)("div",{
className:"flex flex-col items-center",children:(0,n.jsx)(F.A,{
lines:_,editable:!0,mode:j,changingLine:"meihua"===j?N:void 0,changingLines:"dayan"===j?(e=>{
let t=[];
return e.forEach((e,a)=>{
(6===e||9===e)&&t.push(a+1)
}),t
})(_):void 0,onYaoClick:e=>{
y(t=>{
if("meihua"===j)return t.map((t,a)=>a===e?7===t?8:7:t);
{
let a=t[e],n=[7,9,8,6],r=n[(n.indexOf(a)+1)%4];
return t.map((t,a)=>a===e?r:t)
}
})
},onMovingYaoClick:"meihua"===j?e=>{
N!==e+1&&C(e+1)
}:void 0,hexagramData:x,dict:m
})
}),(0,n.jsx)("div",{
className:"text-center mb-20 mt-10",children:(0,n.jsx)(d.$,{
size:"lg",className:"px-10 py-5 text-lg font-medium !text-white text-shadow-md rounded-xl bg-cyan-500 hover:bg-cyan-700 shadow-[0_5px_0_0_rgba(22,78,99,1)] hover:shadow-[0_1px_0_0_rgba(22,78,99,1)] hover:translate-y-[4px] transition-all duration-300 border-0 inset-shadow-sm",onClick:er,disabled:E,children:E?b("dayan_generating"):b("custom_start")
})
})]
}),T&&(0,n.jsxs)("div",{
className:"space-y-6 w-full max-w-3xl mx-auto px-4",children:[(0,n.jsx)("div",{
className:"text-center",children:(0,n.jsxs)(d.$,{
variant:"outline",onClick:()=>{
k(!1),O(null),window.history.replaceState(null,"","zh"===h?"/custom":"/".concat(h,"/custom"))
},children:[(0,n.jsx)(G,{
className:"inline-block w-4 h-4 mr-0 align-text-bottom"
}),b("custom_reset")]
})
}),(0,n.jsxs)(u.Zp,{
className:"mb-8 bg-bg-000 shadow-xl border-[0.5px] border-blue-100",children:[(0,n.jsx)(u.aR,{
children:(0,n.jsxs)(u.ZB,{
className:"flex items-center justify-between text-xl",children:[(0,n.jsx)("span",{
children:b("custom_result")
}),(0,n.jsx)(M.E,{
variant:"outline",className:"border-stone-500 text-stone-500 rounded-full",children:b("custom")
})]
})
}),(0,n.jsx)(u.Wu,{
children:(0,n.jsxs)("div",{
className:"flex flex-col md:flex-row md:justify-center md:items-start gap-6",children:[(0,n.jsxs)("div",{
className:"space-y-4 flex-1 max-w-xs mx-auto",children:[(0,n.jsxs)("div",{
className:"text-center font-medium text-xl text-text-200 mb-4",children:[b("custom_main"),"：",et?(0,n.jsx)(l(),{
href:b("hexagram_detail_url_prefix")+et,children:(0,W.$e)(X,x)
}):(0,W.$e)(X,x)]
}),(0,n.jsx)(F.A,{
lines:_,showResult:!0,changingLines:V,mode:j,hexagramData:x,dict:m
}),J&&(0,n.jsxs)("div",{
className:"flex justify-center gap-2 text-xs flex-wrap mt-2",children:[(0,n.jsxs)(M.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[b("custom_lower")," ",J.lower]
}),(0,n.jsxs)(M.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[b("custom_upper")," ",J.upper]
}),V.length>0?(0,n.jsx)(M.E,{
variant:"secondary",className:"bg-bg-300 text-text-100",children:b("custom_changing",{
lines:V.join("")
})
}):(0,n.jsx)(M.E,{
variant:"secondary",className:"bg-gray-100 text-gray-600",children:b("custom_no_changing")
})]
})]
}),"meihua"===j&&(0,n.jsxs)("div",{
className:"space-y-4 flex-1 max-w-xs mx-auto",children:[(0,n.jsxs)("div",{
className:"text-center font-medium text-xl text-text-200 mb-4",children:[b("custom_mutual"),"：",ee?en?(0,n.jsx)(l(),{
href:b("hexagram_detail_url_prefix")+en,children:ee
}):ee:"-"]
}),ee&&void 0!==Q&&(0,n.jsx)(F.A,{
value:Q,showResult:!0,mode:j,hexagramData:x,dict:m
}),ee&&void 0!==Q&&(()=>{
let e=(0,W.Xc)(Q);
return e?(0,n.jsxs)("div",{
className:"flex justify-center gap-2 text-xs flex-wrap mt-2",children:[(0,n.jsxs)(M.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[b("custom_lower")," ",e.lower]
}),(0,n.jsxs)(M.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[b("custom_upper")," ",e.upper]
})]
}):null
})()]
}),("meihua"===j||"dayan"===j&&V.length>0)&&(0,n.jsxs)("div",{
className:"space-y-4 flex-1 max-w-xs mx-auto",children:[(0,n.jsxs)("div",{
className:"text-center font-medium text-xl text-text-200 mb-4",children:["meihua"===j?b("custom_changed"):b("custom_zhi"),"：",ea?(0,n.jsx)(l(),{
href:b("hexagram_detail_url_prefix")+ea,children:(0,W.$e)(Z,x)
}):(0,W.$e)(Z,x)]
}),(0,n.jsx)(F.A,{
lines:H,showResult:!0,mode:j,hexagramData:x,dict:m
}),Y&&(0,n.jsxs)("div",{
className:"flex justify-center gap-2 text-xs flex-wrap mt-2",children:[(0,n.jsxs)(M.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[b("custom_lower")," ",Y.lower]
}),(0,n.jsxs)(M.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[b("custom_upper")," ",Y.upper]
})]
})]
})]
})
}),(0,n.jsxs)(u.wL,{
className:"flex justify-center gap-4",children:[(0,n.jsxs)(d.$,{
variant:"ghost",onClick:()=>{
window.location.href="zh"===h?"/custom":"/".concat(h,"/custom")
},children:[(0,n.jsx)(z.A,{
className:"mr-0 h-4 w-4"
}),m.reset_btn]
}),(0,n.jsxs)(d.$,{
className:"w-50 px-10 py-5 text-lg font-medium !text-white text-shadow-md rounded-xl bg-cyan-500 hover:bg-cyan-700 shadow-[0_5px_0_0_theme(colors.cyan.900)] hover:shadow-[0_1px_0_0_theme(colors.cyan.900)] hover:translate-y-[4px] transition-all duration-300 border-0 inset-shadow-sm",onClick:()=>P(!R),children:[m.ai_insight,(0,n.jsx)(q.A,{
className:"ml-1 h-4 w-4"
})]
})]
})]
})]
}),!T&&(0,n.jsx)(c.P.div,{
className:"max-w-3xl mx-auto px-4",children:(0,n.jsxs)(u.Zp,{
className:"bg-bg-000 rounded-2xl border-[0.5px] border-border-300/15 w-full shadow-none",children:[(0,n.jsxs)(u.aR,{
className:"",children:[(0,n.jsx)(u.ZB,{
className:"text-xl text-text-200",children:b("custom_about")
}),(0,n.jsx)(u.BT,{
className:"text-md space-y-1",children:(0,n.jsx)("p",{
dangerouslySetInnerHTML:{
__html:m.custom_desc_manual
}
})
})]
}),(0,n.jsx)(u.Wu,{
className:"space-y-4 text-text-200",children:(0,n.jsxs)("div",{
className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[(0,n.jsxs)("div",{
className:"bg-amber-50/20 p-4 rounded-lg",children:[(0,n.jsx)("h4",{
className:"font-semibold text-text-200 mb-2",children:b("custom_desc_scene_title")
}),(0,n.jsxs)("ul",{
className:"space-y-1 text-md",children:[(0,n.jsxs)("li",{
children:["• ",b("custom_desc_scene_item1")]
}),(0,n.jsxs)("li",{
children:["• ",b("custom_desc_scene_item2")]
}),(0,n.jsxs)("li",{
children:["• ",b("custom_desc_scene_item3")]
}),(0,n.jsxs)("li",{
children:["• ",b("custom_desc_scene_item4")]
})]
})]
}),(0,n.jsxs)("div",{
className:"bg-amber-50/20 p-4 rounded-lg",children:[(0,n.jsx)("h4",{
className:"font-semibold text-text-200 mb-2",children:b("custom_desc_advantage_title")
}),(0,n.jsxs)("ul",{
className:"space-y-1 text-md",children:[(0,n.jsxs)("li",{
children:["• ",b("custom_desc_advantage_item1")]
}),(0,n.jsxs)("li",{
children:["• ",b("custom_desc_advantage_item2")]
}),(0,n.jsxs)("li",{
children:["• ",b("custom_desc_advantage_item3")]
}),(0,n.jsxs)("li",{
children:["• ",b("custom_desc_advantage_item4")]
})]
})]
})]
})
})]
})
}),(0,n.jsx)(B.A,{
agentOperation:"bind",dict:m,isOpen:R,onOpenChange:P,sessionId:L,hexagramContext:{
type:j,hexagramName:(0,W.$e)(X,x),upperTrigram:null==J?void 0:J.upper,lowerTrigram:null==J?void 0:J.lower,changingLines:"dayan"===j?V:void 0,changingLine:"meihua"===j?N:void 0,changedHexagramName:(0,W.$e)(Z,x),mutualHexagramName:"meihua"===j?ee:void 0
}
})]
})
})
}
}
