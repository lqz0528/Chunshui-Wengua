// 022_8350-d46f9b17b8fd4619.js :: module 38350 (21319 chars)
e,a,t)=>{
t.d(a,{
default:()=>D
});
var s=t(95155),i=t(12115),l=t(94018),r=t(47471),n=t(20063),c=t(52619),d=t.n(c),m=t(89762),u=t(65188);
function h(e){
let{
onSubmit:a,dict:t,isLoading:l=!1,loadingLabel:r
}=e,n=new Date,[c,d]=(0,i.useState)(n.getFullYear().toString()),[m,h]=(0,i.useState)((n.getMonth()+1).toString()),[o,x]=(0,i.useState)(n.getDate().toString()),[p,_]=(0,i.useState)(n.getHours().toString()),[g,j]=(0,i.useState)(n.getMinutes().toString()),[v,N]=(0,i.useState)("");
return(0,s.jsxs)("div",{
className:"space-y-4",children:[(0,s.jsxs)("form",{
onSubmit:e=>{
if(e.preventDefault(),!l)if(N(""),c&&m&&o&&p&&g){
let e=new Date;
e.setFullYear(parseInt(c)),e.setMonth(parseInt(m)-1),e.setDate(parseInt(o)),e.setHours(parseInt(p)),e.setMinutes(parseInt(g)),a(e)
}else a()
},className:"space-y-4",children:[(0,s.jsxs)("div",{
className:"flex gap-2 justify-center items-center",children:[(0,s.jsx)("input",{
type:"number",value:c,onChange:e=>d(e.target.value),placeholder:t.timeform_year,className:"w-17 py-0 border rounded text-center md:text-right",min:"1"
}),(0,s.jsx)("span",{
children:t.timeform_year
}),(0,s.jsx)("input",{
type:"number",value:m,onChange:e=>h(e.target.value),placeholder:t.timeform_month,className:"w-12 py-0 border rounded text-center md:text-right",min:"1",max:"12"
}),(0,s.jsx)("span",{
children:t.timeform_month
}),(0,s.jsx)("input",{
type:"number",value:o,onChange:e=>x(e.target.value),placeholder:t.timeform_day,className:"w-12 py-0 border rounded text-center md:text-right",min:"1",max:"31"
}),(0,s.jsx)("span",{
children:t.timeform_day
})]
}),(0,s.jsxs)("div",{
className:"flex gap-2 justify-center items-center",children:[(0,s.jsx)("input",{
type:"number",value:p,onChange:e=>_(e.target.value),placeholder:t.timeform_hour,className:"w-12 py-0 border rounded text-center md:text-right",min:"0",max:"23"
}),(0,s.jsx)("span",{
children:":"
}),(0,s.jsx)("input",{
type:"number",value:g,onChange:e=>j(e.target.value),placeholder:t.timeform_minute,className:"w-12 py-0 border rounded text-center md:text-right",min:"0",max:"59"
})]
}),(0,s.jsxs)("div",{
className:"text-center",children:[(0,s.jsx)("button",{
type:"submit",disabled:l,"aria-busy":l,className:"px-10 py-1.5 mt-1 text-lg font-medium !text-white text-shadow-md rounded-xl bg-emerald-500 hover:bg-emerald-700 shadow-[0_5px_0_0_rgba(6,95,70,1)] hover:shadow-[0_1px_0_0_rgba(6,95,70,1)] hover:translate-y-[4px] transition-all duration-300 border-0 inset-shadow-sm",children:l?r:t.timeform_start
}),(0,s.jsx)(u.G,{
label:t.divination_credit_cost_hint
})]
})]
}),v&&(0,s.jsx)("div",{
className:"text-red-500 text-center",children:t.timeform_error||v
})]
})
}var o=t(90188),x=t(85754),p=t(9714),_=t(32762),g=t(43619),j=t(45771),v=t(86948),N=t(3998),f=t(11647),w=t(35626),b=t(52987),y=t(68378),S=t(90987),T=t(716),E=t(46988),A=t(52109),C=t(64184);
function D(e){
var a,t,c,u;
let{
dict:D,lang:k,hexagramData:B,stepKeyMap:I,restoredSession:$
}=e,{
isSignedIn:H,user:L
}=(0,l.Jd)(),{
getToken:M
}=(0,r.d)(),X=(0,n.usePathname)(),z=(0,n.useRouter)(),P=()=>{
if(!(null==$?void 0:$.upperTrigram)||!(null==$?void 0:$.lowerTrigram))return null;
let e=$.changingLine||void 0,a=(0,y.pj)($.upperTrigram,$.lowerTrigram),t=(0,y.yP)(a);
e&&(t=(0,y.MW)(t,e));
let{
changedLines:s
}=(0,y.Bj)(t),i=(0,y.Aw)(s),l=63===a,r=0===a,n=l||r?(0,y.A9)(i,s):(0,y.A9)(a,t);
return{
hexagram:a,changed:i,mutual:null!=n?n:void 0,changingLine:e
}
},W=P(),[Z,R]=(0,i.useState)(null==W?void 0:W.hexagram),[O,F]=(0,i.useState)(null==W?void 0:W.changed),[q,J]=(0,i.useState)(null==W?void 0:W.mutual),[G,Y]=(0,i.useState)(null==$?void 0:$.upperTrigram),[U,V]=(0,i.useState)(null==$?void 0:$.lowerTrigram),[K,Q]=(0,i.useState)(null==W?void 0:W.changingLine),[ee,ea]=(0,i.useState)((null==$?void 0:$.calculationSteps)||[]),[et,es]=(0,i.useState)(!1),[ei,el]=(0,i.useState)(!1),[er,en]=(0,i.useState)([]),[ec,ed]=(0,i.useState)((null==$?void 0:$.divinationDate)?new Date($.divinationDate):void 0),[em,eu]=(0,i.useState)(null==$?void 0:$.lunarDate),[eh,eo]=(0,i.useState)(!1),[ex,ep]=(0,i.useState)(!!W),[e_,eg]=(0,i.useState)((null==$?void 0:$.sessionId)||null),[ej,ev]=(0,i.useState)(null),[eN,ef]=(0,i.useState)(!1),[ew,eb]=(0,i.useState)(!1),ey=(0,i.useRef)(null);
(0,i.useEffect)(()=>{
es(!0)
},[]),(0,i.useEffect)(()=>{
let e=P();
$&&e&&(R(e.hexagram),F(e.changed),J(e.mutual),Y($.upperTrigram),V($.lowerTrigram),Q(e.changingLine),ea($.calculationSteps||[]),ed($.divinationDate?new Date($.divinationDate):void 0),eu($.lunarDate),ep(!0),eg($.sessionId))
},[$]),(0,i.useEffect)(()=>{
ex&&ey.current&&setTimeout(()=>{
var e;
null==(e=ey.current)||e.scrollIntoView({
behavior:"smooth",block:"start"
})
},80)
},[ex]);
let eS=async e=>{
if(eN||ew)return;
if(!H||!(null==L?void 0:L.id))return void z.push((0,E.Eu)(X,(0,E.XP)(k)));
if(!e)return;
ev(null),ef(!0);
let a=(0,E.GH)(),t=await (0,A.xs)(L.id,E.ol,"gua-cast",a,"梅花易數起卦",async()=>await M()||"").catch(()=>null);
if(ef(!1),!(null==t?void 0:t.success))return void ev((0,C.kb)(D,t,E.ol));
eb(!0),await eT(e,a)
},eT=async(e,a)=>{
if(R(void 0),F(void 0),J(void 0),Y(void 0),V(void 0),Q(void 0),ea([]),ed(void 0),eu(void 0),ep(!1),eg(null),e)try{
let t=await (0,T.x)(e);
if(t.error)return void eb(!1);
let s=[];
s.push({
description:D.meihua_calc_step_start,value:D.meihua_calc_step_start_value
}),s.push({
description:D.meihua_calc_step_lunar,value:D.meihua_calc_step_lunar_value.replace("{{month}}",String(t.lunarMonth)).replace("{{day}}",String(t.lunarDay))
});
let{
value:i,steps:l
}=(0,y.M)(t.yearEarthlyBranch,t.lunarMonth,t.lunarDay);
s.push({
description:D.meihua_calc_step_upper_sum,value:D.meihua_calc_step_upper_sum_value
}),l.forEach(e=>s.push({
description:D[e.description]||I[e.description]||e.description,value:e.value
}));
let r=(0,y.Tk)(i);
s.push({
description:D.meihua_calc_step_upper,value:D.meihua_calc_step_upper_value.replace("{{sum}}",String(i)).replace("{{mod}}",String((i%8+8)%8||8)).replace("{{trigram}}",r)
});
let{
value:n,steps:c
}=(0,y.$G)(i,t.hourEarthlyBranch);
s.push({
description:D.meihua_calc_step_lower_sum,value:D.meihua_calc_step_lower_sum_value
}),c.forEach(e=>s.push({
description:D[e.description]||I[e.description]||e.description,value:e.value
}));
let d=(0,y.Tk)(n);
s.push({
description:D.meihua_calc_step_lower,value:D.meihua_calc_step_lower_value.replace("{{sum}}",String(n)).replace("{{mod}}",String((n%8+8)%8||8)).replace("{{trigram}}",d)
});
let m=(0,y.ww)(n);
s.push({
description:D.meihua_calc_step_changing,value:D.meihua_calc_step_changing_value.replace("{{sum}}",String(n)).replace("{{mod}}",String((n%6+6)%6||6)).replace("{{line}}",String(m))
});
let u=(0,y.pj)(r,d),h=(0,y.yP)(u);
h=(0,y.MW)(h,m);
let{
changedLines:o
}=(0,y.Bj)(h),x=(0,y.Aw)(o),p=63===u,_=0===u,g=p||_?(0,y.A9)(x,o):(0,y.A9)(u,h);
s.push({
description:D.meihua_calc_step_main,value:D.meihua_calc_step_main_value.replace("{{upper}}",r).replace("{{lower}}",d)
}),s.push({
description:D.meihua_calc_step_changed,value:D.meihua_calc_step_changed_value.replace("{{line}}",String(m))
}),null!==g&&s.push({
description:D.meihua_calc_step_mutual,value:D.meihua_calc_step_mutual_value
}),s.push({
description:D.meihua_calc_step_done,value:D.meihua_calc_step_done_value
}),en(s),el(!0);
let j=async()=>{
el(!1),ep(!0),eb(!1),ed(e),eu(t),Y(r),V(d),Q(m);
let i=(0,y.pj)(r,d),l=(0,y.yP)(i);
l=(0,y.MW)(l,m);
let{
changedLines:n
}=(0,y.Bj)(l),c=(0,y.Aw)(n),u=63===i,h=0===i,o=u||h?(0,y.A9)(c,n):(0,y.A9)(i,l),x=(0,y.$e)(i,B),p=(0,y.$e)(c,B),_=null!==o?(0,y.$e)(o,B):void 0;
R(i),F(c),J(null!==o?o:void 0),ea([{
title:D.meihua_calculation_title,steps:s
}]),eg(a);
try{
await (0,E.F9)({
userId:L.id,chatId:a,questionId:"",content:"",createdAt:new Date().toISOString(),method:"meihua",mainHexagram:x,mutualHexagram:_,changedHexagram:p,changingLine:m,changingLines:null,status:"cast_only",costCredits:E.ol,skipConsume:!0,route:(0,E._j)("meihua",a,k),locale:k,context:{
upperTrigram:r,lowerTrigram:d,calculationSteps:[{
title:D.meihua_calculation_title,steps:s
}],divinationDate:null==e?void 0:e.toISOString(),lunarDate:t
}
}),window.history.replaceState(null,"",(0,E._j)("meihua",a,k))
}catch(e){
}
};
window.__handleAnimationComplete=j
}catch(e){
eb(!1)
}
};
return(0,s.jsxs)(m.P.div,{
className:"pt-25",animate:eh&&window.innerWidth>=1e3?{
width:"calc(100vw - 480px)",overflow:"hidden"
}:{
},transition:{
type:"spring",stiffness:200,damping:30
},style:{
maxWidth:"100vw",minWidth:0,overflow:"hidden"
},children:[(0,s.jsxs)("div",{
className:"container mx-auto",children:[(0,s.jsxs)(m.P.div,{
className:"mb-8",children:[(0,s.jsxs)(N.$,{
variant:"ghost",onClick:()=>window.location.href=D.meihua_back_home_url||"/",className:"text-text-500 hover:text-text-100 hover:bg-bg-300 absolute top-4 left-4 md:top-8 md:left-8",children:[(0,s.jsx)(w.A,{
className:"mr-1 h-4 w-4"
}),D.meihua_back_home]
}),(0,s.jsxs)("div",{
className:"text-center space-y-10 pb-5",children:[(0,s.jsx)("h1",{
className:"font-serif font-bold text-5xl md:text-7xl text-text-100 max-w-3xl mx-auto",children:D.meihua_title
}),(0,s.jsx)("p",{
className:"font-serif font-medium text-text-300 text-xl md:text-2xl max-w-2xl mx-auto px-4",children:D.meihua_desc||D.meihua_desc_intro
})]
})]
}),et?(0,s.jsxs)(s.Fragment,{
children:[!ex&&(0,s.jsxs)(m.P.div,{
className:"text-center mb-20",children:[(0,s.jsx)(h,{
onSubmit:eS,dict:D,isLoading:eN||ew,loadingLabel:eN?D.credit_checking:D.dayan_generating
}),ej&&(0,s.jsx)(j.n,{
message:ej,dict:D,lang:k,userId:null==L?void 0:L.id
})]
}),ex&&void 0!==Z&&(0,s.jsxs)(m.P.div,{
ref:ey,className:"space-y-6 w-full max-w-3xl mx-auto px-4",children:[(0,s.jsxs)(v.Zp,{
className:"bg-bg-000 shadow-xl border-[0.5px] border-green-100 mb-10",children:[(0,s.jsxs)(v.aR,{
children:[(0,s.jsxs)(v.ZB,{
className:"flex items-center justify-between text-xl",children:[(0,s.jsx)("span",{
children:D.meihua_result
}),(0,s.jsx)(f.E,{
variant:"outline",className:"border-green-500 text-green-500 rounded-full",children:D.meihua_time_cast
})]
}),(0,s.jsx)(v.BT,{
className:"text-lg hidden",children:D.meihua_desc||D.meihua_desc_intro
})]
}),(0,s.jsxs)(v.Wu,{
children:[ec&&em&&(0,s.jsxs)("div",{
className:"mb-6 p-4 bg-bg-100 rounded-lg",children:[(0,s.jsxs)("h4",{
className:"text-sm font-semibold text-text-200 mb-3",children:["\uD83D\uDCC5 ",D.meihua_time_cast]
}),(0,s.jsxs)("div",{
className:"space-y-2 text-sm text-text-300",children:[(0,s.jsxs)("div",{
children:[(0,s.jsx)("span",{
className:"font-medium",children:D.meihua_time
}),ec.toLocaleString("zh"===k?"zh-CN":"ja"===k?"ja-JP":"de"===k?"de-DE":"ru"===k?"ru-RU":"fr"===k?"fr-FR":"en-US",{
year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"
})]
}),(0,s.jsxs)("div",{
children:[(0,s.jsx)("span",{
className:"font-medium",children:D.meihua_lunar
}),em.lunarYear,"zh"===k||"ja"===k?"年 ":"de"===k?" Jahr ":"ru"===k?" год ":"fr"===k?" ann\xe9e ":" "," ",em.lunarMonth,"zh"===k||"ja"===k?"月 ":"de"===k?" Monat ":"ru"===k?" месяц ":"fr"===k?" mois ":" "," ",em.lunarDay,"zh"===k||"ja"===k?"日 ":"de"===k?" Tag ":"ru"===k?" день ":"fr"===k?" jour ":" "," ",em.hourEarthlyBranch,"zh"===k?"时":"ja"===k?"時":"de"===k?" Stunde":"ru"===k?" час":"fr"===k?" heure":""]
}),(0,s.jsxs)("div",{
children:[(0,s.jsx)("span",{
className:"font-medium",children:D.meihua_ganzhi
}),em.yearHeavenlyStem,em.yearEarthlyBranch,"zh"===k||"ja"===k?"年 ":"de"===k?" Jahr ":"ru"===k?" год ":"fr"===k?" ann\xe9e ":" "," ",em.monthHeavenlyStem,em.monthEarthlyBranch,"zh"===k||"ja"===k?"月 ":"de"===k?" Monat ":"ru"===k?" месяц ":"fr"===k?" mois ":" "," ",em.dayHeavenlyStem,em.dayEarthlyBranch,"zh"===k||"ja"===k?"日 ":"de"===k?" Tag ":"ru"===k?" день ":"fr"===k?" jour ":" "," ",em.hourHeavenlyStem,em.hourEarthlyBranch,"zh"===k?"时":"ja"===k?"時":"de"===k?" Stunde":"ru"===k?" час":"fr"===k?" heure":""]
})]
})]
}),(0,s.jsxs)("div",{
className:"flex flex-col md:flex-row md:justify-center md:items-start max-w-5xl mx-auto gap-6",children:[(0,s.jsxs)("div",{
className:"space-y-4 flex-1 max-w-md mx-auto",children:[(0,s.jsxs)(S.jc,{
children:[(0,s.jsx)(S.d0,{
asChild:!0,children:(0,s.jsxs)("p",{
className:"text-center font-medium text-xl text-text-200 cursor-pointer hover:text-text-100 transition-colors",children:[D.meihua_main,"：",(()=>{
let e=(0,y.Xc)(Z),a=e?(0,y.yc)(e.upper,e.lower,B):null,t=null==a?void 0:a.sequence;
return t?(0,s.jsx)(d(),{
href:D.hexagram_detail_url_prefix+t,children:(0,y.$e)(Z,B)
}):(0,y.$e)(Z,B)
})()]
})
}),(0,s.jsx)(S.Et,{
className:"w-80",children:(()=>{
let e=(0,y.Xc)(Z),a=e?(0,y.yc)(e.upper,e.lower,B):null;
return a&&(0,s.jsxs)("div",{
className:"space-y-3",children:[(0,s.jsx)("h4",{
className:"text-lg font-semibold text-text-300",children:a.name
}),(0,s.jsxs)("div",{
className:"space-y-2",children:[(0,s.jsx)("div",{
className:"text-sm",children:(0,s.jsx)("span",{
className:"text-gray-700",children:a.nature
})
}),(0,s.jsx)("div",{
className:"text-sm",children:(0,s.jsx)("span",{
className:"text-gray-700",children:a.description
})
})]
})]
})
})()
})]
}),(0,s.jsx)(o.A,{
value:Z,changingLine:K,hexagramData:B,dict:D
}),(0,s.jsx)("div",{
className:"text-center space-y-2",children:G&&U&&K&&(0,s.jsxs)("div",{
className:"flex justify-center gap-2 text-xs flex-wrap",children:[(0,s.jsxs)(f.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[D.meihua_lower," ",U]
}),(0,s.jsxs)(f.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[D.meihua_upper," ",G]
}),(0,s.jsx)(f.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:D.meihua_changing.replace("{{lines}}",(null==K?void 0:K.toString())||"")
})]
})
})]
}),void 0!==q&&(0,s.jsxs)("div",{
className:"space-y-4 flex-1 max-w-md mx-auto",children:[(0,s.jsxs)(S.jc,{
children:[(0,s.jsx)(S.d0,{
asChild:!0,children:(0,s.jsxs)("p",{
className:"text-center font-medium text-xl text-text-200 cursor-pointer hover:text-text-100 transition-colors",children:[D.meihua_mutual,"：",(()=>{
let e=(0,y.Xc)(q),a=e?(0,y.yc)(e.upper,e.lower,B):null,t=null==a?void 0:a.sequence;
return t?(0,s.jsx)(d(),{
href:D.hexagram_detail_url_prefix+t,children:(0,y.$e)(q,B)
}):(0,y.$e)(q,B)
})()]
})
}),(0,s.jsx)(S.Et,{
className:"w-80",children:(()=>{
let e=(0,y.Xc)(q),a=e?(0,y.yc)(e.upper,e.lower,B):null;
return a&&(0,s.jsxs)("div",{
className:"space-y-3",children:[(0,s.jsx)("h4",{
className:"text-lg font-semibold text-text-300",children:a.name
}),(0,s.jsxs)("div",{
className:"space-y-2",children:[(0,s.jsx)("div",{
className:"text-sm",children:(0,s.jsx)("span",{
className:"text-gray-700",children:a.nature
})
}),(0,s.jsx)("div",{
className:"text-sm",children:(0,s.jsx)("span",{
className:"text-gray-700",children:a.description
})
}),(0,s.jsx)("div",{
className:"text-xs text-purple-600 font-medium",children:D.meihua_mutual
})]
})]
})
})()
})]
}),(0,s.jsx)(o.A,{
value:q,hexagramData:B,dict:D
}),(0,s.jsx)("div",{
className:"text-center space-y-2",children:void 0!==q&&(()=>{
let e=(0,y.Xc)(q);
return e&&(0,s.jsxs)("div",{
className:"flex justify-center gap-2 text-xs flex-wrap",children:[(0,s.jsxs)(f.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[D.meihua_lower," ",e.lower]
}),(0,s.jsxs)(f.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[D.meihua_upper," ",e.upper]
})]
})
})()
})]
}),void 0!==O&&(0,s.jsxs)("div",{
className:"space-y-4 flex-1 max-w-md mx-auto",children:[(0,s.jsxs)(S.jc,{
children:[(0,s.jsx)(S.d0,{
asChild:!0,children:(0,s.jsxs)("p",{
className:"text-center font-medium text-xl text-text-200 cursor-pointer hover:text-text-100 transition-colors",children:[D.meihua_changed,"：",(()=>{
let e=(0,y.Xc)(O),a=e?(0,y.yc)(e.upper,e.lower,B):null,t=null==a?void 0:a.sequence;
return t?(0,s.jsx)(d(),{
href:D.hexagram_detail_url_prefix+t,children:(0,y.$e)(O,B)
}):(0,y.$e)(O,B)
})()]
})
}),(0,s.jsx)(S.Et,{
className:"w-80",children:(()=>{
let e=(0,y.Xc)(O),a=e?(0,y.yc)(e.upper,e.lower,B):null;
return a&&(0,s.jsxs)("div",{
className:"space-y-3",children:[(0,s.jsx)("h4",{
className:"text-lg font-semibold text-text-300",children:a.name
}),(0,s.jsxs)("div",{
className:"space-y-2",children:[(0,s.jsx)("div",{
className:"text-sm",children:(0,s.jsx)("span",{
className:"text-gray-700",children:a.nature
})
}),(0,s.jsx)("div",{
className:"text-sm",children:(0,s.jsx)("span",{
className:"text-gray-700",children:a.description
})
}),(0,s.jsx)("div",{
className:"text-xs text-orange-600 font-medium",children:D.meihua_changed
})]
})]
})
})()
})]
}),(0,s.jsx)(o.A,{
value:O,hexagramData:B,dict:D
}),(0,s.jsx)("div",{
className:"text-center space-y-2",children:void 0!==O&&(()=>{
let e=(0,y.Xc)(O);
return e&&(0,s.jsxs)("div",{
className:"flex justify-center gap-2 text-xs flex-wrap",children:[(0,s.jsxs)(f.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[D.meihua_lower," ",e.lower]
}),(0,s.jsxs)(f.E,{
variant:"secondary",className:"bg-bg-200 text-text-300",children:[D.meihua_upper," ",e.upper]
})]
})
})()
})]
})]
})]
}),(0,s.jsxs)(v.wL,{
className:"flex justify-center gap-4",children:[(0,s.jsxs)(N.$,{
variant:"ghost",onClick:()=>{
window.location.href=(0,E.Z)("meihua",k)
},children:[(0,s.jsx)(w.A,{
className:"mr-0 h-4 w-4"
}),D.reset_btn]
}),(0,s.jsxs)(N.$,{
className:"w-50 px-10 py-5 text-lg font-medium !text-white text-shadow-md rounded-xl bg-emerald-500 hover:bg-emerald-700 shadow-[0_5px_0_0_theme(colors.emerald.900)] hover:shadow-[0_1px_0_0_theme(colors.emerald.900)] hover:translate-y-[4px] transition-all duration-300 border-0 inset-shadow-sm",onClick:()=>eo(!eh),children:[D.ai_insight,(0,s.jsx)(b.A,{
className:"ml-1 h-4 w-4"
})]
})]
})]
}),G&&U&&(0,s.jsxs)(v.Zp,{
className:"backdrop-blur-sm bg-white/90 shadow-xl border-pink-200 hidden",children:[(0,s.jsxs)(v.aR,{
children:[(0,s.jsx)(v.ZB,{
className:"text-xl text-pink-800",children:D.meihua_main_ai_title
}),(0,s.jsx)(v.BT,{
className:"text-lg",children:D.meihua_main_ai_desc
})]
}),(0,s.jsxs)(v.Wu,{
children:[(0,s.jsx)("div",{
className:"mb-4 p-3 bg-pink-50 rounded-lg border border-pink-200",children:(0,s.jsxs)("p",{
className:"text-sm text-pink-700",children:[(0,s.jsx)("span",{
className:"font-medium",children:D.meihua_main_ai_label
}),D.meihua_main_ai_content]
})
}),(0,s.jsx)(x.A,{
upperTrigram:G,lowerTrigram:U,changingLine:K
})]
})]
}),void 0!==O&&(0,s.jsxs)(v.Zp,{
className:"backdrop-blur-sm bg-white/90 shadow-xl border-pink-200 hidden",children:[(0,s.jsxs)(v.aR,{
children:[(0,s.jsx)(v.ZB,{
className:"text-xl text-pink-800",children:D.meihua_changed_ai_title
}),(0,s.jsx)(v.BT,{
className:"text-lg",children:D.meihua_changed_ai_desc
})]
}),(0,s.jsxs)(v.Wu,{
children:[(0,s.jsx)("div",{
className:"mb-4 p-3 bg-orange-50 rounded-lg border border-orange-200",children:(0,s.jsxs)("p",{
className:"text-sm text-orange-700",children:[(0,s.jsx)("span",{
className:"font-medium",children:D.meihua_changed_ai_label
}),D.meihua_changed_ai_content]
})
}),(0,s.jsx)(x.A,{
upperTrigram:null==(a=(0,y.Xc)(O))?void 0:a.upper,lowerTrigram:null==(t=(0,y.Xc)(O))?void 0:t.lower,changingLine:K,isChangedHexagram:!0
})]
})]
}),void 0!==q&&(0,s.jsxs)(v.Zp,{
className:"backdrop-blur-sm bg-white/90 shadow-xl border-purple-200 hidden",children:[(0,s.jsxs)(v.aR,{
children:[(0,s.jsx)(v.ZB,{
className:"text-xl text-purple-800",children:D.meihua_mutual_ai_title
}),(0,s.jsx)(v.BT,{
className:"text-lg",children:D.meihua_mutual_ai_desc
})]
}),(0,s.jsxs)(v.Wu,{
children:[(0,s.jsx)("div",{
className:"mb-4 p-3 bg-purple-50 rounded-lg border border-purple-200",children:(0,s.jsxs)("p",{
className:"text-sm text-purple-700",children:[(0,s.jsx)("span",{
className:"font-medium",children:D.meihua_mutual_ai_label
}),D.meihua_mutual_ai_content]
})
}),(0,s.jsx)(x.A,{
upperTrigram:null==(c=(0,y.Xc)(q))?void 0:c.upper,lowerTrigram:null==(u=(0,y.Xc)(q))?void 0:u.lower,changingLine:K,isMutualHexagram:!0
})]
})]
})]
})]
}):(0,s.jsx)(g.A,{
}),void 0===Z&&(0,s.jsx)(m.P.div,{
className:"max-w-3xl mx-auto px-4",children:(0,s.jsxs)(v.Zp,{
className:"bg-bg-000 rounded-2xl border-[0.5px] border-border-300/15 w-full shadow-none",children:[(0,s.jsxs)(v.aR,{
children:[(0,s.jsx)(v.ZB,{
className:"text-xl text-text-200",children:D.meihua_title
}),(0,s.jsx)(v.BT,{
className:"text-md",children:(0,s.jsx)("p",{
dangerouslySetInnerHTML:{
__html:D.meihua_desc_intro
}
})
})]
}),(0,s.jsx)(v.Wu,{
className:"space-y-4",children:(0,s.jsxs)("div",{
className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[(0,s.jsxs)("div",{
className:"bg-green-50/10 p-4 rounded-lg",children:[(0,s.jsx)("h4",{
className:"font-semibold text-text-200 mb-2",children:D.meihua_scene_title
}),(0,s.jsxs)("ul",{
className:"space-y-1 text-md",children:[(0,s.jsx)("li",{
children:D.meihua_scene_item1
}),(0,s.jsx)("li",{
children:D.meihua_scene_item2
}),(0,s.jsx)("li",{
children:D.meihua_scene_item3
}),(0,s.jsx)("li",{
children:D.meihua_scene_item4
})]
})]
}),(0,s.jsxs)("div",{
className:"bg-green-50/10 p-4 rounded-lg",children:[(0,s.jsx)("h4",{
className:"font-semibold text-text-200 mb-2",children:D.meihua_advantage_title
}),(0,s.jsxs)("ul",{
className:"space-y-1 text-md",children:[(0,s.jsx)("li",{
children:D.meihua_advantage_item1
}),(0,s.jsx)("li",{
children:D.meihua_advantage_item2
}),(0,s.jsx)("li",{
children:D.meihua_advantage_item3
}),(0,s.jsx)("li",{
children:D.meihua_advantage_item4
})]
})]
})]
})
})]
})
})]
}),(0,s.jsx)(p.A,{
steps:er,isVisible:ei,onComplete:()=>{
window.__handleAnimationComplete&&(window.__handleAnimationComplete(),delete window.__handleAnimationComplete),ep(!0)
},title:D.meihua_calculation_title,color:"stone",minDuration:3e3,dict:D
}),(0,s.jsx)(_.A,{
agentOperation:$?"continue":"bind",dict:D,isOpen:eh,onOpenChange:eo,sessionId:e_,hexagramContext:{
type:"meihua",divinationTime:null==ec?void 0:ec.toISOString(),hexagramName:void 0!==Z?(0,y.$e)(Z,B):void 0,upperTrigram:G,lowerTrigram:U,changingLine:K,mutualHexagramName:null!=q?(0,y.$e)(q,B):void 0,changedHexagramName:null!=O?(0,y.$e)(O,B):void 0
}
})]
})
}
}
}]);
