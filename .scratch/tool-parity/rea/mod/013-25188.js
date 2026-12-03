// 013_5188-3309bd83d0dff593.js :: module 25188 (14860 chars)
e,a,s)=>{
s.d(a,{
default:()=>T
});
var t=s(95155),n=s(12115),l=s(94018),r=s(47471),i=s(20063),d=s(52619),c=s.n(d),o=s(89762),x=s(90188),m=s(85754),h=s(9714),u=s(32762),_=s(65188),p=s(45771),g=s(86948),y=s(3998),j=s(11647),v=s(35626),b=s(52987),w=s(68378),N=s(90987),f=s(46988),S=s(52109),C=s(64184);
function T(e){
var a;
let{
dict:s,lang:d,hexagramData:T,restoredSession:k
}=e,{
isSignedIn:A,user:E
}=(0,l.Jd)(),{
getToken:H
}=(0,r.d)(),$=(0,i.usePathname)(),B=(0,i.useRouter)(),D=(e,a)=>{
let t=s[e]||e;
return a&&(t=t.replace(/\{
\{
(\w+)\
}\
}|\{
(\w+)\
}/g,(e,s,t)=>{
let n=s||t;
return void 0!==a[n]?String(a[n]):""
})),t
},[I,P]=(0,n.useState)((null==k?void 0:k.coinHexagram)||[]),[F,Z]=(0,n.useState)((null==k?void 0:k.changedHexagram)||[]),[L,R]=(0,n.useState)((null==k?void 0:k.changingPositions)||[]),[X,W]=(0,n.useState)((null==k?void 0:k.calculationSteps)||[]),[O,q]=(0,n.useState)(null==k?void 0:k.upperTrigram),[G,V]=(0,n.useState)(null==k?void 0:k.lowerTrigram),[z,J]=(0,n.useState)(!1),[M,K]=(0,n.useState)(!1),[Q,U]=(0,n.useState)([]),[Y,ee]=(0,n.useState)(!1),[ea,es]=(0,n.useState)(!!(null==k||null==(a=k.coinHexagram)?void 0:a.length)),[et,en]=(0,n.useState)((null==k?void 0:k.sessionId)||null),[el,er]=(0,n.useState)(null==k?void 0:k.divinationTime),[ei,ed]=(0,n.useState)(null),[ec,eo]=(0,n.useState)(!1),ex=(0,n.useRef)(null);
return(0,n.useEffect)(()=>{
var e;
(null==k||null==(e=k.coinHexagram)?void 0:e.length)&&(P(k.coinHexagram),Z(k.changedHexagram||[]),R(k.changingPositions||[]),W(k.calculationSteps||[]),q(k.upperTrigram),V(k.lowerTrigram),es(!0),en(k.sessionId),er(k.divinationTime))
},[k]),(0,n.useEffect)(()=>{
ea&&ex.current&&setTimeout(()=>{
var e;
null==(e=ex.current)||e.scrollIntoView({
behavior:"smooth",block:"start"
})
},80)
},[ea]),(0,t.jsxs)(o.P.div,{
className:"pt-25",animate:Y&&window.innerWidth>=1e3?{
width:"calc(100vw - 480px)",overflow:"hidden"
}:{
},transition:{
type:"spring",stiffness:200,damping:30
},style:{
maxWidth:"100vw",minWidth:0,overflow:"hidden"
},children:[(0,t.jsxs)("div",{
className:"container mx-auto",children:[(0,t.jsxs)(o.P.div,{
className:"mb-8",children:[(0,t.jsxs)(y.$,{
variant:"ghost",onClick:()=>window.location.href=D("hexagram_back_home_url"),className:"text-text-500 hover:text-text-100 hover:bg-bg-300 absolute top-4 left-4 md:top-8 md:left-8",children:[(0,t.jsx)(v.A,{
className:"mr-1 h-4 w-4"
}),D("dayan_back_home")]
}),(0,t.jsxs)("div",{
className:"text-center space-y-9 pb-5",children:[(0,t.jsx)("h1",{
className:"font-serif font-bold text-5xl md:text-7xl text-text-100",children:D("dayan_title")
}),(0,t.jsx)("p",{
className:"font-serif font-medium text-text-300 text-xl md:text-2xl max-w-2xl mx-auto px-4",children:D("dayan_desc")
})]
})]
}),!ea&&(0,t.jsxs)(o.P.div,{
className:"text-center mb-20",children:[(0,t.jsx)(y.$,{
onClick:()=>{
if(!A||!(null==E?void 0:E.id))return void B.push((0,f.Eu)($,(0,f.XP)(d)));
ed(null),eo(!0);
let e=(0,f.GH)();
(0,S.xs)(E.id,f.ol,"gua-cast",e,"大衍筮法起卦",async()=>await H()||"").then(a=>{
if(eo(!1),!a.success)return void ed((0,C.kb)(s,a,f.ol));
(e=>{
P([]),Z([]),R([]),W([]),q(void 0),V(void 0),J(!0),en(null),er(void 0);
let a=[],s=[],t=[];
s.push({
description:"dayan_animation_start",value:"dayan_start_value"
}),s.push({
description:"dayan_prepare",value:"dayan_prepare_value"
});
for(let e=0;
e<6;
e++){
let{
yao:n,steps:l
}=(0,w.Lt)();
a.push(n),t.push({
title:D("dayan_calculation_title"),steps:l
}),s.push({
description:"dayan_yao_calc_start",value:"dayan_yao_label_".concat(e+1),params:{
index:e+1
}
}),s.push({
description:"dayan_split",value:"dayan_split_value"
}),s.push({
description:"dayan_three_operations",value:"dayan_three_operations_value"
}),s.push({
description:"dayan_mod_four",value:"dayan_mod_four_value"
});
let r=6===n?"dayan_old_yin":7===n?"dayan_young_yang":8===n?"dayan_young_yin":"dayan_old_yang",i=6===n||9===n;
s.push({
description:"dayan_yao_result",value:i?"".concat(r,"_changing"):r,params:{
index:e+1
}
})
}s.push({
description:"dayan_six_yao_done",value:"dayan_six_yao_done_value"
}),s.push({
description:"dayan_upper_trigram",value:"dayan_upper_trigram_value"
}),s.push({
description:"dayan_lower_trigram",value:"dayan_lower_trigram_value"
});
let n=a.reduce((e,a,s)=>e|(a%2==1)<<s,0),l=(0,w.Xc)(n);
l&&s.push({
description:"dayan_main_hexagram",value:"dayan_main_hexagram_value",params:{
upper:l.upper,lower:l.lower
}
});
let r=(0,w.$E)(a);
if(r){
s.push({
description:"dayan_detect_changing",value:"dayan_detect_changing_value"
}),s.push({
description:"dayan_change_rule",value:"dayan_change_rule_value"
});
let{
changedLines:e,changingPositions:t
}=(0,w.Bj)(a),n=e.reduce((e,a,s)=>e|(a%2==1)<<s,0),l=(0,w.Xc)(n);
l&&s.push({
description:"dayan_changed_hexagram",value:"dayan_changed_hexagram_value",params:{
upper:l.upper,lower:l.lower
}
})
}s.push({
description:"dayan_done",value:r?"dayan_done_both":"dayan_done_main"
}),U(s),K(!0);
let i=async()=>{
let s=(0,w.$e)(n,T),r="",i=[],c=[];
if((0,w.$E)(a)){
let e=(0,w.Bj)(a);
i=e.changedLines,c=e.changingPositions;
let s=i.reduce((e,a,s)=>e|(a%2==1)<<s,0);
r=(0,w.$e)(s,T)
}if(K(!1),es(!0),P(a),(0,w.$E)(a)){
let{
changedLines:e,changingPositions:s
}=(0,w.Bj)(a);
Z(e),R(s)
}l&&(q(l.upper),V(l.lower)),W(t),J(!1),en(e);
let o=new Date().toISOString();
er(o);
try{
await (0,f.F9)({
userId:E.id,chatId:e,questionId:"",content:"",createdAt:o,method:"dayan",mainHexagram:s,mutualHexagram:"",changedHexagram:r,changingLine:null,changingLines:c.length?c:null,status:"cast_only",costCredits:f.ol,skipConsume:!0,route:(0,f._j)("dayan",e,d),locale:d,context:{
coinHexagram:a,changedHexagram:i,upperTrigram:null==l?void 0:l.upper,lowerTrigram:null==l?void 0:l.lower,calculationSteps:t,divinationTime:o
}
}),window.history.replaceState(null,"",(0,f._j)("dayan",e,d))
}catch(e){
}
};
window.__handleAnimationComplete=i
})(e)
}).catch(()=>{
eo(!1),ed(D("credit_network_error"))
})
},disabled:z||ec,size:"lg",className:"px-10 py-5 text-lg font-medium !text-white text-shadow-md rounded-xl bg-amber-500 hover:bg-amber-700 shadow-[0_5px_0_0_rgba(120,53,15,1)] hover:shadow-[0_1px_0_0_rgba(120,53,15,1)] hover:translate-y-[4px] transition-all duration-300 border-0 inset-shadow-sm",children:ec?D("credit_checking"):z?D("dayan_generating"):D("dayan_start")
}),(0,t.jsx)(_.G,{
label:D("divination_credit_cost_hint")
}),ei&&(0,t.jsx)(p.n,{
message:ei,dict:s,lang:d,userId:null==E?void 0:E.id
})]
}),ea&&I.length>0&&(0,t.jsxs)(o.P.div,{
ref:ex,className:"space-y-6 w-full max-w-3xl mx-auto px-4",children:[(0,t.jsxs)(g.Zp,{
className:"mb-8 bg-bg-000 shadow-xl border-[0.5px] border-amber-100",children:[(0,t.jsxs)(g.aR,{
children:[(0,t.jsxs)(g.ZB,{
className:"flex items-center justify-between text-xl",children:[(0,t.jsx)("span",{
children:D("dayan_result")
}),(0,t.jsx)(j.E,{
variant:"outline",className:"border-amber-500 text-amber-500 rounded-full",children:D("dayan_random")
})]
}),(0,t.jsx)(g.BT,{
className:"text-lg hidden",children:D("dayan_desc")
})]
}),(0,t.jsx)(g.Wu,{
className:"space-y-4",children:(0,t.jsxs)("div",{
className:"flex flex-col md:flex-row md:justify-center md:items-start max-w-4xl mx-auto gap-6",children:[(0,t.jsx)("div",{
className:"space-y-4 flex-1 max-w-md mx-auto",children:(()=>{
let e=0;
if(6===I.length)for(let a=0;
a<6;
a++)I[a]%2==1&&(e|=1<<a);
let a=(0,w.Xc)(e),n=a?(0,w.yc)(a.upper,a.lower,T):null,l=null==n?void 0:n.sequence;
return(0,t.jsxs)(t.Fragment,{
children:[n&&(0,t.jsxs)(N.jc,{
children:[(0,t.jsx)(N.d0,{
asChild:!0,children:(0,t.jsxs)("p",{
className:"text-center font-medium text-xl text-text-200 cursor-pointer hover:text-text-100 transition-colors mb-4",children:[D("dayan_main"),"：",l?(0,t.jsx)(c(),{
href:D("hexagram_detail_url_prefix")+l,children:(0,w.$e)(e,T)
}):(0,w.$e)(e,T)]
})
}),(0,t.jsx)(N.Et,{
className:"w-80",children:(0,t.jsxs)("div",{
className:"space-y-3",children:[(0,t.jsx)("h4",{
className:"text-lg font-semibold text-text-200",children:n.name
}),(0,t.jsxs)("div",{
className:"space-y-2",children:[(0,t.jsx)("div",{
className:"text-sm",children:(0,t.jsx)("span",{
className:"text-gray-700",children:n.nature
})
}),(0,t.jsx)("div",{
className:"text-sm",children:(0,t.jsx)("span",{
className:"text-gray-700",children:n.description
})
})]
})]
})
})]
}),(0,t.jsx)(x.A,{
lines:I,showResult:!0,changingLines:L,hexagramData:T,dict:s
}),(0,t.jsx)("div",{
className:"text-center space-y-2",children:(()=>{
let a=(0,w.Xc)(e);
return a&&(0,t.jsxs)("div",{
className:"flex justify-center gap-2 text-xs flex-wrap",children:[(0,t.jsxs)(j.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[D("dayan_lower")," ",a.lower]
}),(0,t.jsxs)(j.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[D("dayan_upper")," ",a.upper]
}),L.length>0?(0,t.jsx)(j.E,{
variant:"secondary",className:"bg-bg-300 text-text-100",children:D("dayan_changing",{
lines:L.join("")
})
}):(0,t.jsx)(j.E,{
variant:"secondary",className:"bg-gray-100 text-gray-600",children:D("dayan_no_changing")
})]
})
})()
})]
})
})()
}),F.length>0&&(0,t.jsx)("div",{
className:"space-y-4 flex-1 max-w-md mx-auto",children:(()=>{
let e=0;
if(6===F.length)for(let a=0;
a<6;
a++)F[a]%2==1&&(e|=1<<a);
let a=(0,w.Xc)(e),n=a?(0,w.yc)(a.upper,a.lower,T):null,l=null==n?void 0:n.sequence;
return(0,t.jsxs)(t.Fragment,{
children:[n&&(0,t.jsxs)(N.jc,{
children:[(0,t.jsx)(N.d0,{
asChild:!0,children:(0,t.jsxs)("p",{
className:"text-center font-medium text-xl text-text-200 cursor-pointer hover:text-text-100 transition-colors mb-4",children:[D("dayan_changed"),"：",l?(0,t.jsx)(c(),{
href:D("hexagram_detail_url_prefix")+l,children:(0,w.$e)(e,T)
}):(0,w.$e)(e,T)]
})
}),(0,t.jsx)(N.Et,{
className:"w-80",children:(0,t.jsxs)("div",{
className:"space-y-3",children:[(0,t.jsx)("h4",{
className:"text-lg font-semibold text-text-300",children:n.name
}),(0,t.jsxs)("div",{
className:"space-y-2",children:[(0,t.jsx)("div",{
className:"text-sm",children:(0,t.jsx)("span",{
className:"text-gray-700",children:n.nature
})
}),(0,t.jsx)("div",{
className:"text-sm",children:(0,t.jsx)("span",{
className:"text-gray-700",children:n.description
})
}),(0,t.jsx)("div",{
className:"text-xs text-orange-600 font-medium",children:D("dayan_changed")
})]
})]
})
})]
}),(0,t.jsx)(x.A,{
lines:F,showResult:!0,hexagramData:T,dict:s
}),(0,t.jsx)("div",{
className:"text-center space-y-2",children:(()=>{
let a=(0,w.Xc)(e);
return a&&(0,t.jsxs)("div",{
className:"flex justify-center gap-2 text-xs flex-wrap",children:[(0,t.jsxs)(j.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[D("dayan_lower")," ",a.lower]
}),(0,t.jsxs)(j.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[D("dayan_upper")," ",a.upper]
})]
})
})()
})]
})
})()
})]
})
}),(0,t.jsxs)(g.wL,{
className:"flex justify-center gap-4",children:[(0,t.jsxs)(y.$,{
variant:"ghost",onClick:()=>{
window.location.href=(0,f.Z)("dayan",d)
},children:[(0,t.jsx)(v.A,{
className:"mr-0 h-4 w-4"
}),s.reset_btn]
}),(0,t.jsxs)(y.$,{
className:"w-50 px-10 py-5 text-lg font-medium !text-white text-shadow-md rounded-xl bg-amber-500 hover:bg-amber-700 shadow-[0_5px_0_0_theme(colors.amber.900)] hover:shadow-[0_1px_0_0_theme(colors.amber.900)] hover:translate-y-[4px] transition-all duration-300 border-0 inset-shadow-sm",onClick:()=>ee(!Y),children:[s.ai_insight,(0,t.jsx)(b.A,{
className:"ml-1 h-4 w-4"
})]
})]
})]
}),O&&G&&(0,t.jsxs)(g.Zp,{
className:"backdrop-blur-sm bg-white/90 shadow-xl border-amber-200 hidden",children:[(0,t.jsxs)(g.aR,{
children:[(0,t.jsx)(g.ZB,{
className:"text-xl text-amber-800",children:D("dayan_main_ai_title")
}),(0,t.jsx)(g.BT,{
className:"text-lg",children:D("dayan_main_ai_desc")
})]
}),(0,t.jsxs)(g.Wu,{
children:[(0,t.jsx)("div",{
className:"mb-4 p-3 bg-amber-50 rounded-lg border border-amber-200",children:(0,t.jsxs)("p",{
className:"text-sm text-amber-700",children:[(0,t.jsxs)("span",{
className:"font-medium",children:["\uD83C\uDFAF ",D("dayan_main_ai_label")]
}),D("dayan_main_ai_content")]
})
}),(0,t.jsx)(m.A,{
upperTrigram:O,lowerTrigram:G
})]
})]
}),F.length>0&&(()=>{
let e=0;
if(6===F.length)for(let a=0;
a<6;
a++)F[a]%2==1&&(e|=1<<a);
let a=(0,w.Xc)(e);
return a&&(0,t.jsxs)(g.Zp,{
className:"backdrop-blur-sm bg-white/90 shadow-xl border-amber-200 hidden",children:[(0,t.jsxs)(g.aR,{
children:[(0,t.jsx)(g.ZB,{
className:"text-xl text-amber-800",children:D("dayan_changed_ai_title")
}),(0,t.jsx)(g.BT,{
className:"text-lg",children:D("dayan_changed_ai_desc")
})]
}),(0,t.jsxs)(g.Wu,{
children:[(0,t.jsx)("div",{
className:"mb-4 p-3 bg-orange-50 rounded-lg border border-orange-200",children:(0,t.jsxs)("p",{
className:"text-sm text-orange-700",children:[(0,t.jsxs)("span",{
className:"font-medium",children:["\uD83C\uDFAF ",D("dayan_changed_ai_label")]
}),D("dayan_changed_ai_content")]
})
}),(0,t.jsx)(m.A,{
upperTrigram:a.upper,lowerTrigram:a.lower,isChangedHexagram:!0
})]
})]
})
})()]
}),0===I.length&&(0,t.jsx)(o.P.div,{
className:"max-w-3xl mx-auto px-4",children:(0,t.jsxs)(g.Zp,{
className:"bg-bg-000 rounded-2xl border-[0.5px] border-border-300/15 w-full shadow-none",children:[(0,t.jsxs)(g.aR,{
className:"",children:[(0,t.jsx)(g.ZB,{
className:"text-xl text-text-200",children:D("dayan_about")
}),(0,t.jsx)(g.BT,{
className:"text-md",children:(0,t.jsx)("p",{
dangerouslySetInnerHTML:{
__html:s.dayan_about_desc
}
})
})]
}),(0,t.jsx)(g.Wu,{
className:"space-y-4 text-text-200",children:(0,t.jsxs)("div",{
className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[(0,t.jsxs)("div",{
className:"bg-amber-50/20 p-4 rounded-lg",children:[(0,t.jsxs)("h4",{
className:"font-semibold text-text-200 mb-2",children:["\uD83C\uDFAF ",D("dayan_scene_title")]
}),(0,t.jsxs)("ul",{
className:"space-y-1 text-md",children:[(0,t.jsxs)("li",{
children:["• ",D("dayan_scene_item1")]
}),(0,t.jsxs)("li",{
children:["• ",D("dayan_scene_item2")]
}),(0,t.jsxs)("li",{
children:["• ",D("dayan_scene_item3")]
}),(0,t.jsxs)("li",{
children:["• ",D("dayan_scene_item4")]
})]
})]
}),(0,t.jsxs)("div",{
className:"bg-amber-50/20 p-4 rounded-lg",children:[(0,t.jsxs)("h4",{
className:"font-semibold text-text-200 mb-2",children:["⚡ ",D("dayan_advantage_title")]
}),(0,t.jsxs)("ul",{
className:"space-y-1 text-md",children:[(0,t.jsxs)("li",{
children:["• ",D("dayan_advantage_item1")]
}),(0,t.jsxs)("li",{
children:["• ",D("dayan_advantage_item2")]
}),(0,t.jsxs)("li",{
children:["• ",D("dayan_advantage_item3")]
}),(0,t.jsxs)("li",{
children:["• ",D("dayan_advantage_item4")]
})]
})]
})]
})
})]
})
})]
}),(0,t.jsx)(h.A,{
steps:Q.map(e=>({
...e,description:D(e.description,e.params),value:"string"==typeof e.value&&s[e.value]?D(String(e.value),e.params):e.value
})),isVisible:M,onComplete:()=>{
window.__handleAnimationComplete&&(window.__handleAnimationComplete(),delete window.__handleAnimationComplete),es(!0)
},title:D("dayan_calculation_title"),color:"stone",minDuration:5e3,dict:s
}),(0,t.jsx)(u.A,{
agentOperation:k?"continue":"bind",dict:s,isOpen:Y,onOpenChange:ee,sessionId:et,hexagramContext:{
type:"dayan",divinationTime:el,hexagramName:6===I.length?(0,w.$e)((()=>{
let e=0;
for(let a=0;
a<6;
a++)I[a]%2==1&&(e|=1<<a);
return e
})(),T):void 0,upperTrigram:O,lowerTrigram:G,changingLines:L,changedHexagramName:6===F.length?(0,w.$e)((()=>{
let e=0;
for(let a=0;
a<6;
a++)F[a]%2==1&&(e|=1<<a);
return e
})(),T):void 0
}
})]
})
}
}
}]);
