// 026_9353-c92682359477b4a1.js :: module 9353 (25665 chars)
e,t,a)=>{
a.d(t,{
default:()=>E
});
var n=a(95155),r=a(12115),i=a(94018),l=a(47471),s=a(20063),o=a(89762),d=a(86948),c=a(3998),x=a(11647),u=a(35626),m=a(5121);
let h=(0,m.A)("clock",[["circle",{
cx:"12",cy:"12",r:"10",key:"1mglay"
}],["path",{
d:"M12 6v6l4 2",key:"mmk7yg"
}]]),g=(0,m.A)("hash",[["line",{
x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"
}],["line",{
x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"
}],["line",{
x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"
}],["line",{
x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"
}]]),b=(0,m.A)("shuffle",[["path",{
d:"m18 14 4 4-4 4",key:"10pe0f"
}],["path",{
d:"m18 2 4 4-4 4",key:"pucp1d"
}],["path",{
d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"
}],["path",{
d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"
}],["path",{
d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"
}]]);
var p=a(52987),y=a(32762),j=a(65188),v=a(45771),f=a(43619),N=a(716),_=a(25182),w=a(46988),S=a(52109),G=a(64184);
let k={
[_.lu.DaAn]:{
bg:"bg-emerald-50",border:"border-emerald-300",text:"text-emerald-700"
},[_.lu.LiuLian]:{
bg:"bg-amber-50",border:"border-amber-300",text:"text-amber-700"
},[_.lu.SuXi]:{
bg:"bg-red-50",border:"border-red-300",text:"text-red-700"
},[_.lu.ChiKou]:{
bg:"bg-slate-50",border:"border-slate-300",text:"text-slate-700"
},[_.lu.XiaoJi]:{
bg:"bg-blue-50",border:"border-blue-300",text:"text-blue-700"
},[_.lu.KongWang]:{
bg:"bg-gray-100",border:"border-gray-400",text:"text-gray-700"
}
},I=["da_an","liu_lian","su_xi","chi_kou","xiao_ji","kong_wang"];
function E(e){
let t,{
dict:a,lang:m,restoredSession:E
}=e,{
isSignedIn:C,user:M
}=(0,i.Jd)(),{
getToken:H
}=(0,l.d)(),D=(0,s.usePathname)(),B=(0,s.useRouter)(),[T,Y]=(0,r.useState)(!1),[P,A]=(0,r.useState)("time"),[z,F]=(0,r.useState)((null==E?void 0:E.result)||null),[L,$]=(0,r.useState)(!!(null==E?void 0:E.result)),[O,R]=(0,r.useState)(!1),[X,W]=(0,r.useState)((null==E?void 0:E.lunarInfo)||null),[Z,K]=(0,r.useState)((null==E?void 0:E.currentTime)?new Date(E.currentTime):new Date),[J,Q]=(0,r.useState)(!1),[q,U]=(0,r.useState)((null==E?void 0:E.sessionId)||null),[V,ee]=(0,r.useState)(null),[et,ea]=(0,r.useState)(!1),en=new Date,[er,ei]=(0,r.useState)(en.getFullYear().toString()),[el,es]=(0,r.useState)((en.getMonth()+1).toString()),[eo,ed]=(0,r.useState)(en.getDate().toString()),[ec,ex]=(0,r.useState)(en.getHours().toString()),[eu,em]=(0,r.useState)(en.getMinutes().toString()),[eh,eg]=(0,r.useState)(null),[eb,ep]=(0,r.useState)(!1),[ey,ej]=(0,r.useState)(""),[ev,ef]=(0,r.useState)(""),[eN,e_]=(0,r.useState)(""),ew=(0,r.useRef)(null),eS=()=>!!C&&null!=M&&!!M.id||(B.push((0,w.Eu)(D,(0,w.XP)(m))),!1);
(0,r.useEffect)(()=>{
(null==E?void 0:E.result)&&(F(E.result),$(!0),U(E.sessionId),E.currentTime&&K(new Date(E.currentTime)),E.lunarInfo&&W(E.lunarInfo))
},[E]);
let eG=async function(e,t,n,r){
let i=arguments.length>4&&void 0!==arguments[4]&&arguments[4];
if(!(null==M?void 0:M.id))return null;
let l=(0,w.GH)(),s=[I[e.sanGong.tianGong],I[e.sanGong.diGong],I[e.sanGong.renGong]].map(e=>{
var t,n;
return(null==a||null==(n=a.xiaoliuren)||null==(t=n.liuren)?void 0:t[e])||e
}).join("→");
return await (0,w.F9)({
userId:M.id,chatId:l,questionId:"",content:"",createdAt:new Date().toISOString(),method:"xiaoliuren",mainHexagram:s,mutualHexagram:"",changedHexagram:"",changingLine:null,changingLines:null,status:"cast_only",costCredits:w.ol,skipConsume:i,route:(0,w._j)("xiaoliuren",l,m),locale:m,context:{
originLabel:t,result:e,currentTime:n.toISOString(),lunarInfo:r
}
}),U(l),window.history.replaceState(null,"",(0,w._j)("xiaoliuren",l,m)),l
};
(0,r.useEffect)(()=>{
Y(!0)
},[]),(0,r.useEffect)(()=>{
T&&ek()
},[T]);
let ek=async()=>{
if(er&&el&&eo&&ec){
ep(!0);
try{
let e=new Date;
e.setFullYear(parseInt(er)),e.setMonth(parseInt(el)-1),e.setDate(parseInt(eo)),e.setHours(parseInt(ec)),e.setMinutes(parseInt(eu)||0);
let t=await (0,N.x)(e);
t.error||eg(t)
}catch(e){
}ep(!1)
}
};
(0,r.useEffect)(()=>{
if(T&&er&&el&&eo&&ec){
let e=setTimeout(()=>{
ek()
},300);
return()=>clearTimeout(e)
}
},[er,el,eo,ec,eu]),(0,r.useEffect)(()=>{
L&&ew.current&&setTimeout(()=>{
var e;
null==(e=ew.current)||e.scrollIntoView({
behavior:"smooth",block:"start"
})
},80)
},[L]);
let eI=async()=>{
if(et||O||!eS())return;
ee(null),ea(!0);
let e=(0,w.GH)(),t=await (0,S.xs)(M.id,w.ol,"gua-cast",e,"小六壬占卜",async()=>await H()||"").catch(()=>null);
if(ea(!1),!(null==t?void 0:t.success))return void ee((0,G.kb)(a,t,w.ol));
R(!0),$(!1),U(null);
try{
let e=new Date;
e.setFullYear(parseInt(er)),e.setMonth(parseInt(el)-1),e.setDate(parseInt(eo)),e.setHours(parseInt(ec)),e.setMinutes(parseInt(eu)||0),K(e);
let t=await (0,N.x)(e);
if(t.error)return void R(!1);
W(t);
let a=parseInt(t.lunarMonth),n=parseInt(t.lunarDay),r=(0,_.bM)(e.getHours()),i=(0,_.bG)(a,n,r);
setTimeout(()=>{
F(i),$(!0),R(!1),eG(i,"time",e,t,!0).catch(e=>{
})
},1500)
}catch(e){
R(!1)
}
},eE=async()=>{
if(et||O||!eS())return;
ee(null),ea(!0);
let e=(0,w.GH)(),t=await (0,S.xs)(M.id,w.ol,"gua-cast",e,"小六壬占卜",async()=>await H()||"").catch(()=>null);
if(ea(!1),!(null==t?void 0:t.success))return void ee((0,G.kb)(a,t,w.ol));
let n=parseInt(ey)||1,r=parseInt(ev)||1,i=parseInt(eN)||1;
R(!0),$(!1),U(null);
try{
let e=new Date;
K(e);
let t=await (0,N.x)(e);
W(t);
let a=(0,_.bM)(e.getHours()),l=(0,_.cl)(n,r,i,a);
setTimeout(()=>{
F(l),$(!0),R(!1),eG(l,"number",e,t,!0).catch(e=>{
})
},1500)
}catch(e){
R(!1)
}
},eC=async()=>{
if(et||O||!eS())return;
ee(null),ea(!0);
let e=(0,w.GH)(),t=await (0,S.xs)(M.id,w.ol,"gua-cast",e,"小六壬占卜",async()=>await H()||"").catch(()=>null);
if(ea(!1),!(null==t?void 0:t.success))return void ee((0,G.kb)(a,t,w.ol));
R(!0),$(!1),U(null);
try{
let e=new Date;
K(e);
let t=await (0,N.x)(e);
W(t);
let a=(0,_.bM)(e.getHours()),n=(0,_.Q5)(a);
setTimeout(()=>{
F(n),$(!0),R(!1),eG(n,"random",e,t,!0).catch(e=>{
})
},1500)
}catch(e){
R(!1)
}
},eM=e=>a.xiaoliuren.liuren[I[e]]||I[e],eH=e=>a.xiaoliuren.wuxing[e]||e,eD=e=>a.xiaoliuren.sheng_ke[e]||e,eB=e=>a.xiaoliuren.shichen_names&&a.xiaoliuren.shichen_names[e]?a.xiaoliuren.shichen_names[e]:_.S3[e].range,eT=(e,t,r)=>{
let i=(0,_.fQ)(e),l=k[e],s=(0,_.GU)(i.jiXiong);
return(0,n.jsx)("div",{
className:"p-4 rounded-xl border-2 ".concat(l.border," ").concat(l.bg," transition-all hover:shadow-md"),children:(0,n.jsxs)("div",{
className:"text-center space-y-2",children:[(0,n.jsx)("p",{
className:"text-xs text-gray-500",children:t
}),(0,n.jsx)("p",{
className:"text-sm text-gray-400",children:r
}),(0,n.jsxs)("h3",{
className:"text-2xl font-bold ".concat(l.text),children:["【",eM(e),"】"]
}),(0,n.jsxs)("div",{
className:"flex justify-center gap-2 flex-wrap",children:[(0,n.jsx)(x.E,{
variant:"outline",className:"".concat(l.text," border-current"),children:a.xiaoliuren.shen_sha[i.shenSha]||i.shenSha
}),(0,n.jsx)(x.E,{
variant:"outline",className:"".concat(l.text," border-current"),children:eH(i.element)
}),(0,n.jsx)(x.E,{
variant:s?"default":"destructive",className:s?"bg-emerald-500":"bg-red-500",children:a.xiaoliuren.ji_xiong[i.jiXiong]||i.jiXiong
})]
}),(0,n.jsxs)("p",{
className:"text-xs text-gray-500 mt-2",children:[a.xiaoliuren.dong_gong[i.dongGong]||i.dongGong," / ",a.xiaoliuren.jing_gong[i.jingGong]||i.jingGong]
})]
})
})
};
return(0,n.jsxs)(o.P.div,{
className:"pt-25",style:{
maxWidth:"100vw",minWidth:0,overflow:"hidden"
},children:[(0,n.jsxs)("div",{
className:"container mx-auto",children:[(0,n.jsxs)(o.P.div,{
className:"mb-8",children:[(0,n.jsxs)(c.$,{
variant:"ghost",onClick:()=>window.location.href="zh"===m?"/":"/".concat(m),className:"text-text-500 hover:text-text-100 hover:bg-bg-300 absolute top-4 left-4 md:top-8 md:left-8",children:[(0,n.jsx)(u.A,{
className:"mr-1 h-4 w-4"
}),a.xiaoliuren.back_home]
}),(0,n.jsxs)("div",{
className:"text-center space-y-10 pb-5",children:[(0,n.jsx)("h1",{
className:"font-serif font-bold text-5xl md:text-7xl text-text-100 max-w-3xl mx-auto",children:a.xiaoliuren.title
}),(0,n.jsx)("p",{
className:"font-serif font-medium text-text-300 text-xl md:text-2xl max-w-2xl mx-auto px-4",children:a.xiaoliuren.subtitle
})]
})]
}),T?(0,n.jsxs)(n.Fragment,{
children:[!L&&!O&&(0,n.jsx)(o.P.div,{
className:"max-w-3xl mx-auto px-4 mb-8",children:(0,n.jsxs)("div",{
className:"bg-bg-000 rounded-2xl border-[0.5px] border-border-300/15 overflow-hidden shadow-none",children:[(0,n.jsxs)("div",{
className:"flex border-b-[0.5px] border-border-300/15",children:[(0,n.jsxs)("button",{
onClick:()=>A("time"),className:"flex-1 flex items-center justify-center gap-1 px-4 py-4 text-sm font-medium transition-all relative\n                                            ".concat("time"===P?"text-emerald-600 bg-emerald-50/50":"text-text-400 hover:text-text-200 hover:bg-bg-100"),children:[(0,n.jsx)(h,{
className:"h-4 w-4"
}),a.xiaoliuren.mode_time,"time"===P&&(0,n.jsx)(o.P.div,{
layoutId:"activeTab",className:"absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500"
})]
}),(0,n.jsxs)("button",{
onClick:()=>A("number"),className:"flex-1 flex items-center justify-center gap-1 px-4 py-4 text-sm font-medium transition-all relative border-x-[0.5px] border-border-300/15\n                                            ".concat("number"===P?"text-blue-600 bg-blue-50/50":"text-text-400 hover:text-text-200 hover:bg-bg-100"),children:[(0,n.jsx)(g,{
className:"h-4 w-4"
}),a.xiaoliuren.mode_number,"number"===P&&(0,n.jsx)(o.P.div,{
layoutId:"activeTab",className:"absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
})]
}),(0,n.jsxs)("button",{
onClick:()=>A("random"),className:"flex-1 flex items-center justify-center gap-1 px-4 py-4 text-sm font-medium transition-all relative\n                                            ".concat("random"===P?"text-purple-600 bg-purple-50/50":"text-text-400 hover:text-text-200 hover:bg-bg-100"),children:[(0,n.jsx)(b,{
className:"h-4 w-4"
}),a.xiaoliuren.mode_random,"random"===P&&(0,n.jsx)(o.P.div,{
layoutId:"activeTab",className:"absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500"
})]
})]
}),(0,n.jsxs)("div",{
className:"p-6",children:["time"===P&&(0,n.jsxs)(o.P.div,{
initial:{
opacity:0,y:10
},animate:{
opacity:1,y:0
},className:"space-y-5",children:[(0,n.jsx)("div",{
className:"text-center space-y-2",children:(0,n.jsx)("p",{
className:"text-sm text-text-400",children:a.xiaoliuren.time_desc
})
}),(0,n.jsxs)("div",{
className:"space-y-4",children:[(0,n.jsxs)("div",{
className:"flex gap-4 justify-center items-end",children:[(0,n.jsxs)("div",{
className:"flex flex-col items-center",children:[(0,n.jsx)("span",{
className:"text-xs text-text-400 mb-1",children:a.xiaoliuren.year
}),(0,n.jsx)("input",{
type:"number",value:er,onChange:e=>ei(e.target.value),className:"w-20 h-10 text-center border-2 border-gray-200 rounded-lg focus:border-emerald-400 focus:outline-none bg-bg-100",min:"1900",max:"2100"
})]
}),(0,n.jsxs)("div",{
className:"flex flex-col items-center",children:[(0,n.jsx)("span",{
className:"text-xs text-text-400 mb-1",children:a.xiaoliuren.month
}),(0,n.jsx)("input",{
type:"number",value:el,onChange:e=>es(e.target.value),className:"w-16 h-10 text-center border-2 border-gray-200 rounded-lg focus:border-emerald-400 focus:outline-none bg-bg-100",min:"1",max:"12"
})]
}),(0,n.jsxs)("div",{
className:"flex flex-col items-center",children:[(0,n.jsx)("span",{
className:"text-xs text-text-400 mb-1",children:a.xiaoliuren.day
}),(0,n.jsx)("input",{
type:"number",value:eo,onChange:e=>ed(e.target.value),className:"w-16 h-10 text-center border-2 border-gray-200 rounded-lg focus:border-emerald-400 focus:outline-none bg-bg-100",min:"1",max:"31"
})]
})]
}),(0,n.jsxs)("div",{
className:"flex gap-2 justify-center items-center",children:[(0,n.jsx)("input",{
type:"number",value:ec,onChange:e=>ex(e.target.value),className:"w-16 h-10 text-center border-2 border-gray-200 rounded-lg focus:border-emerald-400 focus:outline-none bg-bg-100",min:"0",max:"23"
}),(0,n.jsx)("span",{
className:"text-text-400",children:":"
}),(0,n.jsx)("input",{
type:"number",value:eu,onChange:e=>em(e.target.value),className:"w-16 h-10 text-center border-2 border-gray-200 rounded-lg focus:border-emerald-400 focus:outline-none bg-bg-100",min:"0",max:"59"
})]
})]
}),eh&&(0,n.jsxs)("div",{
className:"bg-emerald-50/50 rounded-xl p-4 text-sm space-y-2",children:[(0,n.jsxs)("div",{
className:"flex justify-center space-x-5 flex-wrap",children:[(0,n.jsxs)("div",{
className:"text-text-300",children:[(0,n.jsx)("span",{
className:"text-emerald-600 font-medium",children:a.xiaoliuren.lunar
}),eh.lunarYear," ",eh.lunarMonth," ",eh.lunarDay]
}),(0,n.jsxs)("div",{
className:"text-text-300",children:[(0,n.jsx)("span",{
className:"text-emerald-600 font-medium",children:a.xiaoliuren.shichen
}),eh.hourEarthlyBranch,a.xiaoliuren.hour_suffix]
})]
}),(0,n.jsx)("div",{
className:"flex justify-center gap-6 flex-wrap",children:(0,n.jsxs)("div",{
className:"text-text-300",children:[(0,n.jsx)("span",{
className:"text-emerald-600 font-medium",children:a.xiaoliuren.ganzhi
}),eh.yearHeavenlyStem,eh.yearEarthlyBranch," ",eh.monthHeavenlyStem,eh.monthEarthlyBranch," ",eh.dayHeavenlyStem,eh.dayEarthlyBranch," ",eh.hourHeavenlyStem,eh.hourEarthlyBranch]
})
})]
}),eb&&(0,n.jsx)("div",{
className:"text-center text-sm text-text-400",children:a.xiaoliuren.loading_lunar
}),(0,n.jsxs)("div",{
className:"text-center pt-2",children:[(0,n.jsx)(c.$,{
size:"lg",onClick:eI,disabled:!eh||et||O,className:"px-10 py-5 text-lg font-medium !text-white text-shadow-md rounded-xl bg-emerald-500 hover:bg-emerald-700 shadow-[0_5px_0_0_theme(colors.emerald.900)] hover:shadow-[0_1px_0_0_theme(colors.emerald.900)] hover:translate-y-[4px] transition-all duration-300 border-0 inset-shadow-sm",children:et?a.credit_checking:O?a.xiaoliuren.calculating:a.xiaoliuren.start_divination
}),(0,n.jsx)(j.G,{
label:a.divination_credit_cost_hint
})]
})]
}),"number"===P&&(0,n.jsxs)(o.P.div,{
initial:{
opacity:0,y:10
},animate:{
opacity:1,y:0
},className:"space-y-6",children:[(0,n.jsx)("div",{
className:"text-center space-y-2",children:(0,n.jsx)("p",{
className:"text-sm text-text-400",children:a.xiaoliuren.number_desc
})
}),(0,n.jsxs)("div",{
className:"flex justify-center gap-4",children:[(0,n.jsx)("input",{
type:"number",min:"1",max:"999",value:ey,onChange:e=>ej(e.target.value),className:"w-24 h-14 text-center text-xl border-2 border-gray-200 rounded-xl focus:border-blue-400 focus:outline-none bg-bg-100 placeholder:text-gray-400 placeholder:text-base [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none leading-tight",placeholder:a.xiaoliuren.number_placeholder_1
}),(0,n.jsx)("input",{
type:"number",min:"1",max:"999",value:ev,onChange:e=>ef(e.target.value),className:"w-24 h-14 text-center text-xl border-2 border-gray-200 rounded-xl focus:border-blue-400 focus:outline-none bg-bg-100 placeholder:text-gray-400 placeholder:text-base [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none leading-tight",placeholder:a.xiaoliuren.number_placeholder_2
}),(0,n.jsx)("input",{
type:"number",min:"1",max:"999",value:eN,onChange:e=>e_(e.target.value),className:"w-24 h-14 text-center text-xl border-2 border-gray-200 rounded-xl focus:border-blue-400 focus:outline-none bg-bg-100 placeholder:text-gray-400 placeholder:text-base [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none leading-tight",placeholder:a.xiaoliuren.number_placeholder_3
})]
}),(0,n.jsxs)("div",{
className:"text-center",children:[(0,n.jsxs)("div",{
className:"flex justify-center gap-3",children:[(0,n.jsxs)(c.$,{
variant:"ghost",size:"lg",onClick:()=>{
ej(Math.floor(999*Math.random()+1).toString()),ef(Math.floor(999*Math.random()+1).toString()),e_(Math.floor(999*Math.random()+1).toString())
},className:"px-6 py-6 text-base text-blue-500 hover:bg-blue-50",children:[(0,n.jsx)(b,{
className:"h-4 w-4 mr-0"
}),a.xiaoliuren.random_btn]
}),(0,n.jsx)(c.$,{
size:"lg",onClick:eE,disabled:et||O,className:"px-10 py-5 text-lg font-medium !text-white text-shadow-md rounded-xl bg-blue-500 hover:bg-blue-700 shadow-[0_5px_0_0_theme(colors.blue.900)] hover:shadow-[0_1px_0_0_theme(colors.blue.900)] hover:translate-y-[4px] transition-all duration-300 border-0 inset-shadow-sm",children:et?a.credit_checking:O?a.xiaoliuren.calculating:a.xiaoliuren.start_btn
})]
}),(0,n.jsx)(j.G,{
label:a.divination_credit_cost_hint
})]
})]
}),"random"===P&&(0,n.jsxs)(o.P.div,{
initial:{
opacity:0,y:10
},animate:{
opacity:1,y:0
},className:"text-center",children:[(0,n.jsx)("div",{
className:"mb-4 space-y-2",children:(0,n.jsx)("p",{
className:"text-sm text-text-400",children:a.xiaoliuren.random_desc
})
}),(0,n.jsx)(c.$,{
size:"lg",onClick:eC,disabled:et||O,className:"px-10 py-5 text-lg font-medium !text-white text-shadow-md rounded-xl bg-purple-500 hover:bg-purple-700 shadow-[0_5px_0_0_theme(colors.purple.900)] hover:shadow-[0_1px_0_0_theme(colors.purple.900)] hover:translate-y-[4px] transition-all duration-300 border-0 inset-shadow-sm",children:et?a.credit_checking:O?a.xiaoliuren.calculating:a.xiaoliuren.mind_btn
}),(0,n.jsx)(j.G,{
label:a.divination_credit_cost_hint
})]
})]
}),V&&(0,n.jsx)(v.n,{
message:V,dict:a,lang:m,userId:null==M?void 0:M.id,className:"mb-6"
})]
})
}),O&&(0,n.jsx)(o.P.div,{
className:"max-w-2xl mx-auto px-4 text-center py-20",initial:{
opacity:0
},animate:{
opacity:1
},children:(0,n.jsxs)("div",{
className:"space-y-6",children:[(0,n.jsx)("div",{
className:"w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"
}),(0,n.jsx)("p",{
className:"text-xl text-text-300",children:a.xiaoliuren.calculating
}),(0,n.jsx)("p",{
className:"text-sm text-text-500",children:a.xiaoliuren.calculating_desc
})]
})
}),L&&z&&(0,n.jsx)(o.P.div,{
ref:ew,className:"space-y-6 w-full max-w-4xl mx-auto px-4",initial:{
opacity:0,y:20
},animate:{
opacity:1,y:0
},children:(0,n.jsxs)(d.Zp,{
className:"bg-bg-000 shadow-xl border-[0.5px] border-emerald-100 mb-10",children:[(0,n.jsx)(d.aR,{
children:(0,n.jsxs)(d.ZB,{
className:"flex items-center justify-between text-xl",children:[(0,n.jsx)("span",{
children:a.xiaoliuren.result_title
}),(0,n.jsx)(x.E,{
variant:"outline",className:"border-emerald-500 text-emerald-500 rounded-full",children:"time"===z.origin.type?a.xiaoliuren.mode_time:"number"===z.origin.type?a.xiaoliuren.mode_number:a.xiaoliuren.mode_random
})]
})
}),(0,n.jsxs)(d.Wu,{
className:"space-y-6",children:[X&&(0,n.jsxs)("div",{
className:"p-4 bg-bg-100 rounded-lg",children:[(0,n.jsx)("h4",{
className:"text-sm font-semibold text-text-200 mb-3",children:a.xiaoliuren.info_title
}),(0,n.jsxs)("div",{
className:"grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-text-300",children:[(0,n.jsxs)("div",{
children:[(0,n.jsx)("span",{
className:"font-medium",children:a.xiaoliuren.solar_time
}),Z.toLocaleString("zh-CN",{
year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"
})]
}),(0,n.jsxs)("div",{
children:[(0,n.jsx)("span",{
className:"font-medium",children:a.xiaoliuren.lunar
}),X.lunarYear,a.xiaoliuren.year," ",X.lunarMonth,a.xiaoliuren.month," ",X.lunarDay,a.xiaoliuren.day," ",X.hourEarthlyBranch,a.xiaoliuren.hour_suffix]
}),z.origin.numbers&&(0,n.jsxs)("div",{
className:"md:col-span-2",children:[(0,n.jsx)("span",{
className:"font-medium",children:a.xiaoliuren.divination_numbers
}),z.origin.numbers.join(" → ")]
})]
})]
}),(0,n.jsxs)("div",{
className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[eT(z.sanGong.tianGong,a.xiaoliuren.tian_gong,a.xiaoliuren.tian_gong_desc),eT(z.sanGong.diGong,a.xiaoliuren.di_gong,a.xiaoliuren.di_gong_desc),eT(z.sanGong.renGong,a.xiaoliuren.ren_gong,a.xiaoliuren.ren_gong_desc)]
}),(0,n.jsxs)("div",{
className:"p-4 bg-bg-100 rounded-lg",children:[(0,n.jsx)("h4",{
className:"text-sm font-semibold text-text-200 mb-3",children:a.xiaoliuren.sheng_ke_title
}),(0,n.jsxs)("div",{
className:"flex justify-center items-center gap-4 text-sm",children:[(0,n.jsx)("span",{
className:"font-medium",children:eM(z.sanGong.tianGong)
}),(0,n.jsx)("span",{
className:"px-2 py-1 bg-white rounded",children:eD(z.sanGongShengKe.tianDi)
}),(0,n.jsx)("span",{
className:"font-medium",children:eM(z.sanGong.diGong)
}),(0,n.jsx)("span",{
className:"px-2 py-1 bg-white rounded",children:eD(z.sanGongShengKe.diRen)
}),(0,n.jsx)("span",{
className:"font-medium",children:eM(z.sanGong.renGong)
})]
})]
}),(0,n.jsxs)("div",{
className:"p-4 bg-bg-100 rounded-lg",children:[(0,n.jsx)("h4",{
className:"text-sm font-semibold text-text-200 mb-3",children:a.xiaoliuren.ti_yong_title
}),(0,n.jsxs)("div",{
className:"space-y-2 text-sm",children:[(0,n.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,n.jsx)(x.E,{
variant:"outline",children:a.xiaoliuren.ti_label
}),(0,n.jsxs)("span",{
children:[eM(z.tiYong.ti),"（",eH(_.pF[z.tiYong.ti]),"）"]
}),(0,n.jsx)("span",{
className:"text-gray-400",children:"vs"
}),(0,n.jsx)(x.E,{
variant:"outline",children:a.xiaoliuren.yong_label
}),(0,n.jsxs)("span",{
children:[eB(z.origin.hourIndex||0),"（",eH(z.tiYong.yong),"）"]
})]
}),(0,n.jsx)("p",{
className:"text-text-300 mt-2",children:(t=z.tiYong.relation,a.xiaoliuren.ti_yong_desc[t]||t)
})]
})]
}),(0,n.jsxs)("div",{
className:"p-4 bg-bg-100 rounded-lg",children:[(0,n.jsx)("h4",{
className:"text-sm font-semibold text-text-200 mb-3",children:a.xiaoliuren.steps_title
}),(0,n.jsx)("div",{
className:"space-y-2 text-sm text-text-300",children:z.steps.map((e,t)=>((e,t,r)=>{
var i,l,s,o,d;
let c=a.xiaoliuren.step_template[e.key];
if(!c)return(0,n.jsx)("span",{
children:e.description
});
let x="",u="";
"month"===e.key?x=(null==(i=r.origin.lunarMonth)?void 0:i.toString())||"":"day"===e.key?(x=(null==(l=r.origin.lunarDay)?void 0:l.toString())||"",u=eM(r.sanGong.tianGong)):"hour"===e.key?(x=eB(r.origin.hourIndex||0),u=eM(r.sanGong.diGong)):"num1"===e.key?x=(null==(s=r.origin.numbers)?void 0:s[0].toString())||"":"num2"===e.key?(x=(null==(o=r.origin.numbers)?void 0:o[1].toString())||"",u=eM(r.sanGong.tianGong)):"num3"===e.key&&(x=(null==(d=r.origin.numbers)?void 0:d[2].toString())||"",u=eM(r.sanGong.diGong));
let m=c.replace("{value}",x).replace("{start}",u),h="";
0===t?h=eM(r.sanGong.tianGong):1===t?h=eM(r.sanGong.diGong):2===t&&(h=eM(r.sanGong.renGong));
let g=a.xiaoliuren.step_template.land.replace("{value}",h);
return(0,n.jsxs)("div",{
className:"md:flex justify-between items-center py-1 border-b border-gray-100 last:border-0",children:[(0,n.jsx)("div",{
children:m
}),(0,n.jsx)("div",{
className:"font-medium text-text-200",children:g
})]
},t)
})(e,t,z))
})]
}),(0,n.jsxs)("div",{
className:"p-4 rounded-lg ".concat(k[z.sanGong.renGong].bg," border ").concat(k[z.sanGong.renGong].border),children:[(0,n.jsxs)("h4",{
className:"text-sm font-semibold mb-3 ".concat(k[z.sanGong.renGong].text),children:[a.xiaoliuren.ren_gong_detail," ",eM(z.sanGong.renGong)]
}),(0,n.jsx)("p",{
className:"text-sm text-gray-700",children:(e=>{
var t;
let n=I[e];
return(null==(t=a.xiaoliuren.liu_shen_desc)?void 0:t[n])||n
})(z.sanGong.renGong)
})]
})]
}),(0,n.jsxs)(d.wL,{
className:"flex justify-center gap-4",children:[(0,n.jsxs)(c.$,{
variant:"ghost",onClick:()=>{
window.location.href=(0,w.Z)("xiaoliuren",m)
},children:[(0,n.jsx)(u.A,{
className:"mr-0 h-4 w-4"
}),a.xiaoliuren.reset_btn]
}),(0,n.jsxs)(c.$,{
className:"w-50 px-10 py-5 text-lg font-medium !text-white text-shadow-md rounded-xl bg-emerald-500 hover:bg-emerald-700 shadow-[0_5px_0_0_theme(colors.emerald.900)] hover:shadow-[0_1px_0_0_theme(colors.emerald.900)] hover:translate-y-[4px] transition-all duration-300 border-0 inset-shadow-sm",onClick:()=>Q(!0),children:[a.xiaoliuren.ai_interpret,(0,n.jsx)(p.A,{
className:"ml-0 h-4 w-4"
})]
})]
})]
})
})]
}):(0,n.jsx)(f.A,{
}),!L&&!O&&(0,n.jsx)(o.P.div,{
className:"max-w-3xl mx-auto px-4 mt-8",children:(0,n.jsxs)(d.Zp,{
className:"bg-bg-000 rounded-2xl border-[0.5px] border-border-300/15 w-full shadow-none",children:[(0,n.jsxs)(d.aR,{
children:[(0,n.jsx)(d.ZB,{
className:"text-xl text-text-200",children:a.xiaoliuren.intro_title
}),(0,n.jsx)(d.BT,{
className:"text-md",children:a.xiaoliuren.intro_desc
})]
}),(0,n.jsxs)(d.Wu,{
className:"space-y-4",children:[(0,n.jsxs)("div",{
className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[(0,n.jsxs)("div",{
className:"bg-emerald-50/30 p-4 rounded-lg",children:[(0,n.jsx)("h4",{
className:"font-semibold text-text-200 mb-2",children:a.xiaoliuren.scene_title
}),(0,n.jsxs)("ul",{
className:"space-y-1 text-sm text-text-300",children:[(0,n.jsx)("li",{
children:a.xiaoliuren.scene_item1
}),(0,n.jsx)("li",{
children:a.xiaoliuren.scene_item2
}),(0,n.jsx)("li",{
children:a.xiaoliuren.scene_item3
}),(0,n.jsx)("li",{
children:a.xiaoliuren.scene_item4
}),(0,n.jsx)("li",{
children:a.xiaoliuren.scene_item5
}),(0,n.jsx)("li",{
children:a.xiaoliuren.scene_item6
})]
})]
}),(0,n.jsxs)("div",{
className:"bg-blue-50/30 p-4 rounded-lg",children:[(0,n.jsx)("h4",{
className:"font-semibold text-text-200 mb-2",children:a.xiaoliuren.advantage_title
}),(0,n.jsxs)("ul",{
className:"space-y-1 text-sm text-text-300",children:[(0,n.jsx)("li",{
children:a.xiaoliuren.advantage_item1
}),(0,n.jsx)("li",{
children:a.xiaoliuren.advantage_item2
}),(0,n.jsx)("li",{
children:a.xiaoliuren.advantage_item3
}),(0,n.jsx)("li",{
children:a.xiaoliuren.advantage_item4
}),(0,n.jsx)("li",{
children:a.xiaoliuren.advantage_item5
}),(0,n.jsx)("li",{
children:a.xiaoliuren.advantage_item6
})]
})]
})]
}),(0,n.jsxs)("div",{
className:"bg-purple-50/30 p-4 rounded-lg",children:[(0,n.jsx)("h4",{
className:"font-semibold text-text-200 mb-2",children:a.xiaoliuren.tips_title
}),(0,n.jsxs)("div",{
className:"grid grid-cols-2 md:grid-cols-3 gap-2 text-sm text-text-300",children:[(0,n.jsx)("div",{
children:a.xiaoliuren.tips_item1
}),(0,n.jsx)("div",{
children:a.xiaoliuren.tips_item2
}),(0,n.jsx)("div",{
children:a.xiaoliuren.tips_item3
}),(0,n.jsx)("div",{
children:a.xiaoliuren.tips_item4
}),(0,n.jsx)("div",{
children:a.xiaoliuren.tips_item5
}),(0,n.jsx)("div",{
children:a.xiaoliuren.tips_item6
})]
})]
})]
})]
})
})]
}),(0,n.jsx)(y.A,{
agentOperation:E?"continue":"bind",isOpen:J,onOpenChange:Q,sessionId:q,hexagramContext:z?{
type:"xiaoliuren",divinationTime:Z.toISOString(),xiaoliurenResult:z
}:void 0,dict:a
})]
})
}
}
