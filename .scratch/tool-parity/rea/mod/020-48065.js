// 020_8065-0d87d70f62ac32d1.js :: module 48065 (32000 chars)
e,t,a)=>{
a.d(t,{
LiuyaoLab:()=>ep
});
var n=a(95155),r=a(12115),s=a(47471),i=a(89762),l=a(52987),o=a(35626),c=a(5121);
let d=(0,c.A)("hand",[["path",{
d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2",key:"1fvzgz"
}],["path",{
d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",key:"1kc0my"
}],["path",{
d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8",key:"10h0bg"
}],["path",{
d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",key:"1s1gnw"
}]]),m=(0,c.A)("sparkles",[["path",{
d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"
}],["path",{
d:"M20 2v4",key:"1rf3ol"
}],["path",{
d:"M22 4h-4",key:"gwowj6"
}],["circle",{
cx:"4",cy:"20",r:"2",key:"6kqj1y"
}]]),u=(0,c.A)("braces",[["path",{
d:"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1",key:"ezmyqa"
}],["path",{
d:"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",key:"e1hn23"
}]]);
var h=a(20063),x=a(65188),p=a(45771),g=a(32762),f=a(90188),b=a(3998);
function y(e){
return 6+e.filter(e=>"back"===e).length
}function w(e){
if(6!==e.length)throw Error("Liuyao requires exactly six coin tosses; received ".concat(e.length));
return e.forEach((e,t)=>{
if(3!==e.length)throw Error("Liuyao toss ".concat(t+1," must contain exactly three coins"));
e.forEach(e=>{
if("character"!==e&&"back"!==e)throw Error("Invalid Liuyao coin side: ".concat(String(e)))
})
}),e.map(y)
}function v(e){
if(6!==e&&7!==e&&8!==e&&9!==e)throw Error("Invalid Liuyao line value: ".concat(e));
return e
}var j=a(88635);
let N=["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"],_=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
function k(e){
if(!N.includes(e))throw Error("Invalid heavenly stem: ".concat(e));
return e
}function S(e){
if(!_.includes(e))throw Error("Invalid earthly branch: ".concat(e));
return e
}function E(e,t){
let a;
try{
a=new Intl.DateTimeFormat("en-CA",{
timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"
})
}catch(e){
throw Error("Invalid IANA timeZone: ".concat(t))
}let n=Object.fromEntries(a.formatToParts(e).map(e=>[e.type,e.value]));
return{
year:Number(n.year),month:Number(n.month),day:Number(n.day),hour:Number(n.hour),minute:Number(n.minute),second:Number(n.second)
}
}var I=a(25745);
let T=[{
id:"kun",name:"坤",nature:"地",symbol:"☷",bits:0,element:"earth"
},{
id:"zhen",name:"震",nature:"雷",symbol:"☳",bits:1,element:"wood"
},{
id:"kan",name:"坎",nature:"水",symbol:"☵",bits:2,element:"water"
},{
id:"dui",name:"兑",nature:"泽",symbol:"☱",bits:3,element:"metal"
},{
id:"gen",name:"艮",nature:"山",symbol:"☶",bits:4,element:"earth"
},{
id:"li",name:"离",nature:"火",symbol:"☲",bits:5,element:"fire"
},{
id:"xun",name:"巽",nature:"风",symbol:"☴",bits:6,element:"wood"
},{
id:"qian",name:"乾",nature:"天",symbol:"☰",bits:7,element:"metal"
}],B=Object.fromEntries(T.map(e=>[e.id,e])),A=Object.fromEntries(T.map(e=>[e.bits,e])),M={
qian:{
lowerStem:"甲",upperStem:"壬",lowerBranches:["子","寅","辰"],upperBranches:["午","申","戌"]
},kun:{
lowerStem:"乙",upperStem:"癸",lowerBranches:["未","巳","卯"],upperBranches:["丑","亥","酉"]
},zhen:{
lowerStem:"庚",upperStem:"庚",lowerBranches:["子","寅","辰"],upperBranches:["午","申","戌"]
},xun:{
lowerStem:"辛",upperStem:"辛",lowerBranches:["丑","亥","酉"],upperBranches:["未","巳","卯"]
},kan:{
lowerStem:"戊",upperStem:"戊",lowerBranches:["寅","辰","午"],upperBranches:["申","戌","子"]
},li:{
lowerStem:"己",upperStem:"己",lowerBranches:["卯","丑","亥"],upperBranches:["酉","未","巳"]
},gen:{
lowerStem:"丙",upperStem:"丙",lowerBranches:["辰","午","申"],upperBranches:["戌","子","寅"]
},dui:{
lowerStem:"丁",upperStem:"丁",lowerBranches:["巳","卯","丑"],upperBranches:["亥","酉","未"]
}
},C=["qian","kan","gen","zhen","xun","li","kun","dui"],L=["base","first","second","third","fourth","fifth","wandering","returning"],D=[6,1,2,3,4,5,4,3];
function O(e,t){
return e^1<<t-1
}let Z=function(){
let e=new Map;
for(let t of C){
let a=B[t].bits,n=a|a<<3,r=[n];
r.push(n=O(n,1)),r.push(n=O(n,2)),r.push(n=O(n,3)),r.push(n=O(n,4)),r.push(n=O(n,5)),r.push(n=O(n,4)),r.push(n=O(O(O(n,1),2),3)),r.forEach((a,n)=>{
if(e.has(a))throw Error("Duplicate Jing Fang hexagram bits: ".concat(a));
e.set(a,function(e,t,a){
var n;
let r=A[7&e],s=A[e>>3&7];
if(!r||!s)throw Error("Invalid hexagram bits: ".concat(e));
let i=I.mB["".concat(s.name).concat(r.name)];
if(!i)throw Error("Missing canonical hexagram data for upper ".concat(s.name,", lower ").concat(r.name));
let l=D[a];
return{
bits:e,hexagramId:"hexagram-".concat(String(i.sequence).padStart(2,"0")),sequence:i.sequence,name:null!=(n=i.nature.split(" ").at(-1))?n:i.name.replace(/^./,"").replace(/卦$/,""),upperTrigramId:s.id,lowerTrigramId:r.id,palaceTrigramId:t,palaceType:L[a],shiLine:l,yingLine:l>3?l-3:l+3
}
}(a,t,n))
})
}if(64!==e.size)throw Error("Jing Fang table must contain 64 hexagrams; received ".concat(e.size));
return e
}();
function z(e){
let t=Z.get(e);
if(!t)throw Error("Unknown hexagram bits: ".concat(e));
return t
}let q={
子:"water",亥:"water",寅:"wood",卯:"wood",巳:"fire",午:"fire",辰:"earth",戌:"earth",丑:"earth",未:"earth",申:"metal",酉:"metal"
},R={
wood:"fire",fire:"earth",earth:"metal",metal:"water",water:"wood"
},P={
wood:"earth",earth:"water",water:"fire",fire:"metal",metal:"wood"
},F={
子:"午",午:"子",丑:"未",未:"丑",寅:"申",申:"寅",卯:"酉",酉:"卯",辰:"戌",戌:"辰",巳:"亥",亥:"巳"
},H={
子:"丑",丑:"子",寅:"亥",亥:"寅",卯:"戌",戌:"卯",辰:"酉",酉:"辰",巳:"申",申:"巳",午:"未",未:"午"
};
function $(e,t){
return t===e?"siblings":R[t]===e?"parents":R[e]===t?"offspring":P[e]===t?"wealth":"officials"
}function Y(e,t){
return e===t?"same":R[e]===t?"source-generates-target":R[t]===e?"target-generates-source":P[e]===t?"source-controls-target":"target-controls-source"
}let G=["azure-dragon","vermilion-bird","hook-snake","soaring-snake","white-tiger","black-tortoise"],V=["parents","siblings","offspring","wealth","officials"];
function K(e){
return"甲"===e||"乙"===e?0:"丙"===e||"丁"===e?1:"戊"===e?2:"己"===e?3:"庚"===e||"辛"===e?4:5
}function U(e,t){
return e.reduce((e,a,n)=>{
let r=7===a||9===a;
return(t&&(6===a||9===a)?!r:r)?e|1<<n:e
},0)
}function W(e){
let t=M[e.lowerTrigramId],a=M[e.upperTrigramId];
return[...t.lowerBranches.map(e=>({
stem:t.lowerStem,branch:e
})),...a.upperBranches.map(e=>({
stem:a.upperStem,branch:e
}))]
}function J(e){
return{
hexagramId:e.hexagramId,sequence:e.sequence,name:e.name,upperTrigramId:e.upperTrigramId,lowerTrigramId:e.lowerTrigramId
}
}function X(e,t,a){
let n=q[e];
return{
xunKong:t.xunKong.includes(e),monthBreak:F[e]===t.monthBranch,dayClash:F[e]===t.dayBranch,dayCombine:H[e]===t.dayBranch,sameAsDay:e===t.dayBranch,sameAsMonth:e===t.monthBranch,monthRelation:Y(q[t.monthBranch],n),dayRelation:Y(q[t.dayBranch],n),darkMoving:F[e]===t.dayBranch&&!a
}
}var Q=a(46988),ee=a(52109),et=a(64184);
function ea(e){
let{
yang:t,moving:a=!1
}=e,r=a?"bg-yellow-400":"bg-stone-900";
return t?(0,n.jsx)("span",{
className:"block h-4 w-24 rounded-xs md:w-32 ".concat(r)
}):(0,n.jsxs)("span",{
className:"flex h-4 w-24 justify-between rounded-xs md:w-32",children:[(0,n.jsx)("span",{
className:"h-full w-10 rounded-xs md:w-13 ".concat(r)
}),(0,n.jsx)("span",{
className:"h-full w-10 rounded-xs md:w-13 ".concat(r)
})]
})
}var en=a(11647),er=a(86948);
let es={
wood:"text-emerald-600",fire:"text-rose-600",earth:"text-amber-700",metal:"text-yellow-600",water:"text-sky-700"
},ei={
甲:"wood",乙:"wood",丙:"fire",丁:"fire",戊:"earth",己:"earth",庚:"metal",辛:"metal",壬:"water",癸:"water"
};
function el(e,t){
return e.replace(/{
{
(\w+)
}
}/g,(e,a)=>{
var n;
return String(null!=(n=t[a])?n:"")
})
}function eo(e,t,a,n){
return el(n[e],{
source:t,target:a
})
}function ec(e,t,a,n){
var r;
if("zh"===a)return t;
let s=Object.values(n).find(t=>(null==t?void 0:t.sequence)===e);
return null!=(r=null==s?void 0:s.name)?r:t
}function ed(e){
let{
line:t,copy:a
}=e;
return(0,n.jsxs)("span",{
className:"whitespace-nowrap",children:[(0,n.jsx)("span",{
className:es[ei[t.stem]],children:t.stem
}),(0,n.jsxs)("span",{
className:es[t.element],children:[t.branch,a.elements[t.element]]
})]
})
}function em(e){
let{
reading:t,onReset:a,onInterpret:r,dict:s,lang:i,hexagramData:c
}=e,d=s.liuyao,m="ar"===i,u=[...t.primary.lines].reverse(),h=new Map(t.hiddenSpirits.map(e=>[e.position,e])),x=null!==t.changed,p=x?"grid-cols-[5rem_minmax(16rem,1fr)_2rem_2.5rem_clamp(2rem,4vw,4rem)_minmax(16rem,1fr)]":"grid-cols-[5rem_minmax(16rem,1fr)_2rem_2.5rem]",g=new Intl.DateTimeFormat(i,{
timeZone:t.calendar.timeZone,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1
}).format(new Date(t.calendar.castAt)),f=ec(t.primary.sequence,t.primary.name,i,c),y=t.changed?ec(t.changed.sequence,t.changed.name,i,c):null;
return(0,n.jsx)("section",{
className:"mx-auto w-full max-w-4xl px-4 pb-20 pt-6",children:(0,n.jsxs)(er.Zp,{
className:"mb-10 border-[0.5px] border-amber-100 bg-bg-000 shadow-xl",children:[(0,n.jsx)(er.aR,{
children:(0,n.jsxs)(er.ZB,{
className:"flex flex-wrap items-center justify-between gap-3 text-xl",children:[(0,n.jsx)("span",{
children:d.resultTitle
}),(0,n.jsx)(en.E,{
variant:"outline",className:"rounded-full border-amber-500 text-amber-600",children:d.sources[t.source]
})]
})
}),(0,n.jsxs)(er.Wu,{
className:"space-y-6",children:[(0,n.jsx)("div",{
className:"grid text-sm sm:grid-cols-2 lg:grid-cols-4",children:[[d.fields.castTime,g],[d.fields.yearMonth,el(d.calendar.yearMonth,{
year:t.calendar.yearGanZhi,month:t.calendar.monthGanZhi
})],[d.fields.dayHour,el(d.calendar.dayHour,{
day:t.calendar.dayGanZhi,hour:t.calendar.hourGanZhi
})],[d.fields.monthBuildVoid,el(d.calendar.monthBuildVoid,{
month:t.calendar.monthBranch,void:t.calendar.xunKong.join("")
})]].map(e=>{
let[t,a]=e;
return(0,n.jsxs)("div",{
className:"border-b border-border-300/10 px-4 py-3 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0",children:[(0,n.jsx)("div",{
className:"text-xs text-text-400",children:t
}),(0,n.jsx)("div",{
className:"mt-1 font-medium text-text-200",children:a
})]
},t)
})
}),(0,n.jsx)("div",{
className:"overflow-x-auto",children:(0,n.jsxs)("div",{
dir:"ltr",className:x?"min-w-[760px]":"mx-auto w-fit min-w-[480px]",children:[(0,n.jsxs)("div",{
className:"grid ".concat(p," items-end px-6 pb-5 pt-2 text-xs text-text-400"),children:[(0,n.jsx)("span",{
"aria-hidden":!0
}),(0,n.jsxs)("div",{
className:"pr-2 text-left",children:[(0,n.jsxs)("div",{
className:"font-serif text-xl font-semibold text-text-100",children:[d.primary," \xb7 ",f]
}),(0,n.jsxs)("div",{
children:[d.elements[t.primary.palaceElement],d.palaceSuffix," \xb7 ",d.palaceTypes[t.primary.palaceType]]
})]
}),(0,n.jsx)("span",{
"aria-hidden":!0
}),(0,n.jsx)("span",{
"aria-hidden":!0
}),t.changed&&(0,n.jsxs)(n.Fragment,{
children:[(0,n.jsx)("span",{
"aria-hidden":!0
}),(0,n.jsxs)("div",{
className:"text-left",children:[(0,n.jsxs)("div",{
className:"font-serif text-xl font-semibold text-text-100",children:[d.changed," \xb7 ",y]
}),(0,n.jsx)("div",{
children:el(d.relativeBasis,{
element:d.elements[t.changed.relativeBasisElement]
})
})]
})]
})]
}),u.map(e=>{
var a;
let r=null==(a=t.changed)?void 0:a.lines[e.position-1],s=h.get(e.position),i=function(e,t){
let a=[];
return e.moving&&a.push(t.statuses.moving),e.flags.darkMoving&&a.push(t.statuses.darkMoving),e.flags.xunKong&&a.push(t.statuses.xunKong),e.flags.monthBreak&&a.push(t.statuses.monthBreak),e.flags.dayClash&&a.push(t.statuses.dayClash),e.flags.dayCombine&&a.push(t.statuses.dayCombine),e.flags.sameAsMonth&&a.push(t.statuses.sameAsMonth),e.flags.sameAsDay&&a.push(t.statuses.sameAsDay),a
}(e,d),l=9===e.value?{
symbol:"○",label:d.movingMarks.oldYang
}:6===e.value?{
symbol:"\xd7",label:d.movingMarks.oldYin
}:null;
return(0,n.jsxs)("div",{
className:"grid ".concat(p," px-6 py-3"),children:[(0,n.jsx)("div",{
className:"max-w-[4rem] break-words pt-0.5 text-left text-xs leading-4 text-text-400",children:d.spirits[e.spirit]
}),(0,n.jsxs)("div",{
className:"min-w-0 pr-2",children:[(0,n.jsxs)("div",{
className:"flex items-start justify-between gap-3",children:[(0,n.jsxs)("div",{
className:"min-w-0 text-left text-sm",children:[(0,n.jsx)("span",{
className:"font-medium",children:d.relatives[e.relative]
})," ",(0,n.jsx)(ed,{
line:e,copy:d
})]
}),(0,n.jsx)("div",{
className:"shrink-0",children:(0,n.jsx)(ea,{
yang:e.yang,moving:e.moving
})
})]
}),(i.length>0||s)&&(0,n.jsxs)("div",{
className:"mt-1 flex flex-wrap items-center justify-start gap-x-2 gap-y-1 text-left text-xs text-text-400",children:[i.map(e=>(0,n.jsx)(en.E,{
variant:"outline",className:"rounded-full border-amber-300 px-2 py-0 text-[10px] font-normal text-amber-700",children:e
},e)),s&&(0,n.jsxs)("span",{
children:[d.hiddenSpirit," ",d.relatives[s.relative]," ",(0,n.jsx)(ed,{
line:s,copy:d
}),(0,n.jsx)("span",{
className:"ml-2 text-amber-700",children:eo(s.flyingToHiddenRelation,d.flying,d.hidden,d.relations)
})]
})]
})]
}),(0,n.jsx)("div",{
className:"flex h-5 items-center justify-center font-serif text-xl font-semibold leading-none text-amber-600",children:l&&(0,n.jsx)("span",{
role:"img","aria-label":l.label,title:l.label,children:l.symbol
})
}),(0,n.jsx)("div",{
className:"flex h-5 items-center justify-center text-sm font-semibold text-amber-700",children:"shi"===e.role?d.shi:"ying"===e.role?d.ying:null
}),t.changed&&(0,n.jsxs)(n.Fragment,{
children:[(0,n.jsx)("div",{
"aria-hidden":!0
}),(0,n.jsx)("div",{
className:"min-w-0",children:r&&(0,n.jsxs)("div",{
className:"min-w-0",children:[(0,n.jsxs)("div",{
className:"flex items-start justify-between gap-3",children:[(0,n.jsx)("div",{
className:"shrink-0",children:(0,n.jsx)(ea,{
yang:r.yang,moving:e.moving
})
}),(0,n.jsx)("div",{
className:"min-w-0 text-right text-sm",children:(0,n.jsxs)("div",{
children:[(0,n.jsx)("span",{
className:"font-medium",children:d.relatives[r.relative]
})," ",(0,n.jsx)(ed,{
line:r,copy:d
})]
})
})]
}),e.changeElementRelation&&(0,n.jsx)("div",{
className:"mt-1 w-full break-words text-right text-xs text-amber-700",children:eo(e.changeElementRelation,d.primaryLine,d.changedLine,d.relations)
})]
})
})]
})]
},e.position)
})]
})
})]
}),(0,n.jsxs)(er.wL,{
className:"flex flex-wrap justify-center gap-3",children:[(0,n.jsxs)(b.$,{
variant:"ghost",onClick:a,className:"px-6",children:[m?(0,n.jsx)(l.A,{
}):(0,n.jsx)(o.A,{
}),d.reset]
}),(0,n.jsxs)(b.$,{
type:"button",onClick:r,className:"min-w-50 rounded-xl border-0 bg-amber-500 px-8 py-5 text-lg font-medium !text-white shadow-[0_5px_0_0_theme(colors.amber.900)] transition-all duration-300 hover:translate-y-[4px] hover:bg-amber-700 hover:shadow-[0_1px_0_0_theme(colors.amber.900)]",children:[d.interpret,m?(0,n.jsx)(o.A,{
className:"mr-1 h-4 w-4"
}):(0,n.jsx)(l.A,{
className:"ml-1 h-4 w-4"
})]
})]
})]
})
})
}function eu(){
let e=new Date,t=Intl.DateTimeFormat().resolvedOptions().timeZone,a=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{
timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"
}).formatToParts(e).map(e=>[e.type,e.value]));
return function(e){
var t,a,n,r;
if(!/(?:Z|[+-]\d{
2
}:\d{
2
})$/.test(e.castAt))throw Error("castAt must include an explicit UTC offset");
let s=new Date(e.castAt);
if(!Number.isFinite(s.getTime()))throw Error("Invalid castAt: ".concat(e.castAt));
if(!e.timeZone)throw Error("timeZone is required");
if(!Number.isInteger(e.utcOffsetMinutes))throw Error("utcOffsetMinutes must be an integer");
let{
year:i,month:l,day:o,hour:c,minute:d,second:m=0
}=e.localDateTime,u=null!=(t=e.dayBoundaryPolicy)?t:"zi-hour-start",h=E(s,e.timeZone);
if([i,l,o,c,d,m].some((e,t)=>e!==[h.year,h.month,h.day,h.hour,h.minute,h.second][t]))throw Error("localDateTime does not match castAt in the supplied timeZone");
let x=Math.round((Date.UTC(i,l-1,o,c,d,m)-s.getTime())/6e4);
if(x!==e.utcOffsetMinutes)throw Error("utcOffsetMinutes does not match castAt and timeZone; expected ".concat(x));
let p=j.En.fromYmd(i,l,o),g=E(s,"Asia/Shanghai"),f=j.xb.fromYmdHms(g.year,g.month,g.day,g.hour,g.minute,g.second).getSixtyCycleHour(),b=("zi-hour-start"===u&&c>=23?p.next(1):p).getSixtyCycleDay(),y=f.getYear().toString(),w=f.getMonth().toString(),v=b.getSixtyCycle().toString(),I=k(null!=(a=v[0])?a:""),T=Math.floor((c+1)/2)%12,B=(N.indexOf(I)%5*2+T)%10,A="".concat(N[B]).concat(_[T]);
return{
castAt:e.castAt,timeZone:e.timeZone,utcOffsetMinutes:e.utcOffsetMinutes,localDateTime:{
year:i,month:l,day:o,hour:c,minute:d,second:m
},dayBoundaryPolicy:u,yearGanZhi:y,monthGanZhi:w,dayGanZhi:v,hourGanZhi:A,dayStem:I,dayBranch:S(null!=(n=v[1])?n:""),monthBranch:S(null!=(r=w[1])?r:""),xunKong:function(e){
var t,a;
let n=N.indexOf(k(null!=(t=e[0])?t:"")),r=_.indexOf(S(null!=(a=e[1])?a:""));
if(n%2!=r%2)throw Error("Invalid sexagenary day: ".concat(e));
let s=(r-n+12)%12;
return[_[(s+10)%12],_[(s+11)%12]]
}(v)
}
}({
castAt:e.toISOString(),timeZone:t,utcOffsetMinutes:-e.getTimezoneOffset(),localDateTime:{
year:Number(a.year),month:Number(a.month),day:Number(a.day),hour:Number(a.hour),minute:Number(a.minute),second:Number(a.second)
}
})
}function eh(){
let e=crypto.getRandomValues(new Uint8Array(3));
return[e[0],e[1],e[2]].map(e=>(1&e)==0?"character":"back")
}function ex(e){
if(6!==e.length)throw Error("Six tosses are required");
return e
}function ep(e){
var t,a,c,j,N,_,k,S;
let{
dict:E,lang:I,hexagramData:T,restoredSession:A=null
}=e,{
getToken:M,isLoaded:C,userId:L
}=(0,s.d)(),D=(0,h.usePathname)(),O=(0,h.useRouter)(),Z=E.liuyao,R=Z.lineLabels,P=Z.tossLabels,en=Z.valueLabels,[er,es]=(0,r.useState)(null!=(c=null==A?void 0:A.reading.source)?c:"coin"),[ei,el]=(0,r.useState)((null==A?void 0:A.reading.tosses)?[...A.reading.tosses]:[]),[eo,ec]=(0,r.useState)(null!=(j=null==A?void 0:A.reading.values)?j:[7,7,7,7,7,7]),[ed,ep]=(0,r.useState)(null!=(N=null==A?void 0:A.reading.calendar)?N:null),[eg,ef]=(0,r.useState)((null==A?void 0:A.paymentState)==="paid"?A.reading:null),[eb,ey]=(0,r.useState)(!1),[ew,ev]=(0,r.useState)(null!=(_=null==A?void 0:A.sessionId)?_:null),[ej,eN]=(0,r.useState)(null),[e_,ek]=(0,r.useState)(!1),[eS,eE]=(0,r.useState)(!1),[eI,eT]=(0,r.useState)(!1),[eB,eA]=(0,r.useState)(!1),[eM,eC]=(0,r.useState)(null!=(k=null==A||null==(t=A.reading.tosses)?void 0:t[5])?k:null),[eL,eD]=(0,r.useState)(null),eO=(0,r.useRef)(null!=(S=null==A?void 0:A.sessionId)?S:null),eZ=(0,r.useRef)(!1),ez=(0,r.useRef)(!1);
(0,r.useEffect)(()=>{
if(ed)return;
let e=()=>eD(new Date);
e();
let t=window.setInterval(e,1e3);
return()=>window.clearInterval(t)
},[ed]);
let eq=()=>{
ef(null),ey(!1),ev(null),el([]),ep(null),eN(null),ek(!1),eE(!1),eT(!1),eA(!1),eC(null),eO.current=null,eZ.current=!1,ez.current=!1,window.history.replaceState(null,"",(0,Q.Z)("liuyao",I))
},eR=()=>!C||L?!!L:(O.push((0,Q.Eu)(D,(0,Q.XP)(I))),!1),eP=async()=>{
if(!eR()||!L)return!1;
if(eO.current)return!0;
eT(!0),eN(null),eA(!1);
try{
let e=await (0,ee.mP)(L,async()=>await M()||"");
if(!e)return eN(E.credit_failed||Z.invalidInput),!1;
if(e.totalCredits<Q.ol)return eA(!0),eN((0,et.k$)(E,Q.ol,e.totalCredits)),!1;
return!0
}catch(e){
return eN(E.credit_failed||Z.invalidInput),!1
}finally{
eT(!1)
}
},eF=async(e,t,a,n)=>{
var r,s;
try{
!function(e){
var t;
null==(t=e.question)||t.trim();
let a=function(e){
if(6!==e.length)throw Error("Liuyao requires exactly six line values; received ".concat(e.length));
return e.map(v)
}(e.values);
if("manual"===e.source&&null!==e.tosses)throw Error("Manual Liuyao casts must not include coin tosses");
if("manual"!==e.source&&null===e.tosses)throw Error("".concat(e.source," Liuyao casts require six coin tosses"));
if(e.tosses&&w(e.tosses).some((e,t)=>e!==a[t]))throw Error("Liuyao line values do not match the supplied coin tosses");
let n=z(U(a,!1)),r=function(e,t,a){
let n=B[e.palaceTrigramId].element,r=W(e),s=K(a.dayStem),i=t.map((t,i)=>{
let l=i+1,o=7===t||9===t,c=6===t||9===t,{
stem:d,branch:m
}=r[i],u=q[m];
return{
position:l,value:t,yang:o,moving:c,changedYang:c?!o:null,stem:d,branch:m,element:u,relative:$(n,u),spirit:G[(s+i)%6],role:l===e.shiLine?"shi":l===e.yingLine?"ying":null,flags:X(m,a,c),changeElementRelation:null
}
}),l=e=>[0,1,2].every(t=>e[i[t].branch]===i[t+3].branch);
return{
...J(e),palaceTrigramId:e.palaceTrigramId,palaceType:e.palaceType,shiLine:e.shiLine,yingLine:e.yingLine,palaceElement:n,sixHarmony:l(H),sixClash:l(F),lines:i
}
}(n,a,e.calendar),s=a.flatMap((e,t)=>6===e||9===e?[t+1]:[]).length>0?function(e,t,a,n){
let r=W(e),s=K(a.dayStem),i=t.map((e,t)=>{
let i=7===e||9===e,{
stem:l,branch:o
}=r[t],c=q[o];
return{
position:t+1,yang:6===e||9===e?!i:i,moving:!1,stem:l,branch:o,element:c,relative:$(n,c),spirit:G[(s+t)%6],role:null,flags:X(o,a,!1),changeElementRelation:null
}
});
return{
...J(e),relativeBasisElement:n,lines:i
}
}(z(U(a,!0)),a,e.calendar,r.palaceElement):null;
s&&r.lines.forEach((e,t)=>{
e.moving&&(e.changeElementRelation=Y(e.element,s.lines[t].element))
}),e.source,e.tosses,e.calendar,function(e,t){
let a=new Set(t.lines.map(e=>e.relative)),n=new Set(V.filter(e=>!a.has(e)));
if(0===n.size)return;
let r=W(function(e){
let t=B[e].bits;
return z(t|t<<3)
}(e.palaceTrigramId)),s=[];
r.forEach((e,a)=>{
let{
stem:r,branch:i
}=e,l=q[i],o=$(t.palaceElement,l);
if(n.delete(o)){
let e=t.lines[a].element;
s.push({
position:a+1,relative:o,stem:r,branch:i,element:l,flyingElement:e,flyingToHiddenRelation:Y(e,l)
})
}
})
}(n,r)
}({
question:null,source:e,values:t,tosses:a,calendar:n
})
}catch(e){
eA(!1),eN(Z.invalidInput);
return
}if(!eR()||eZ.current)return;
eZ.current=!0;
let i=null!=(r=eO.current)?r:(0,Q.GH)();
eO.current=i,eE(!0),eN(null),eA(!1);
try{
let r=await fetch("/api/liuyao/cast",{
method:"POST",headers:{
"Content-Type":"application/json"
},body:JSON.stringify({
sessionId:i,source:e,values:t,tosses:a,calendar:n,locale:I
})
}),l=await r.json().catch(()=>null);
if(401===r.status)return void O.push((0,Q.Eu)(D,(0,Q.XP)(I)));
if(402===r.status){
eA(!0),eN((0,et.k$)(E,Q.ol,null==l||null==(s=l.error)?void 0:s.remainingCredits));
return
}if(!r.ok||!(null==l?void 0:l.reading)){
if(400===r.status||409===r.status){
eA(!1),eO.current=null,window.history.replaceState(null,"",(0,Q.Z)("liuyao",I)),eN(Z.invalidInput);
return
}eA(!1),eN(E.credit_failed||Z.invalidInput);
return
}ef(l.reading),ev(i),ep(l.reading.calendar),"manual"!==e&&window.dispatchEvent(new CustomEvent("credits-changed")),window.history.replaceState(null,"",(0,Q._j)("liuyao",i,I))
}catch(e){
eA(!1),eN(E.credit_failed||Z.invalidInput)
}finally{
eZ.current=!1,eE(!1)
}
},eH=async()=>{
if(ez.current||eZ.current||0===ei.length&&!await eP())return;
if(6===ei.length){
let e=ex(ei);
await eF("coin",w(e),e,null!=ed?ed:eu());
return
}let e=null!=ed?ed:eu();
ed||ep(e);
let t=eh();
ez.current=!0,eC(t),ek(!0),await new Promise(e=>setTimeout(e,650));
let a=[...ei,t];
if(el(a),ek(!1),ez.current=!1,6===a.length){
let t=ex(a);
await new Promise(e=>setTimeout(e,450)),await eF("coin",w(t),t,e)
}
},e$=async()=>{
if(eS||eI||!await eP())return;
let e=6===ei.length?ex(ei):ex(Array.from({
length:6
},eh)),t=null!=ed?ed:eu();
6!==ei.length&&el([...e]),ed||ep(t),await eF("auto",w(e),e,t)
},eY=async()=>{
if(eS||eI||!eR())return;
let e=null!=ed?ed:eu();
ed||ep(e),await eF("manual",eo,null,e)
},eG=P[Math.min(ei.length,P.length-1)],eV="zh"===I?"/":"/".concat(I),eK="zh"===I?"/64":"/".concat(I,"/64"),eU="ar"===I,eW=!!(eO.current&&!eg),eJ=ej&&(eB?(0,n.jsx)(p.n,{
message:ej,dict:E,lang:I,userId:L
}):(0,n.jsx)("p",{
role:"alert",className:"mx-auto mt-4 max-w-md rounded-lg border border-amber-500/30 bg-amber-50 px-4 py-3 text-center text-sm text-amber-800",children:ej
}));
return(0,n.jsxs)(i.P.div,{
dir:eU?"rtl":"ltr",className:"min-h-screen overflow-hidden pt-25",style:{
maxWidth:"100vw",minWidth:0
},animate:eb&&window.innerWidth>=1e3?{
width:"calc(100vw - 480px)",overflow:"hidden"
}:{
},children:[(0,n.jsxs)("div",{
className:"container mx-auto",children:[(0,n.jsxs)("div",{
className:"mb-8",children:[(0,n.jsxs)(b.$,{
variant:"ghost",onClick:()=>{
window.location.href=eV
},className:"absolute left-4 top-4 text-text-500 hover:bg-bg-300 hover:text-text-100 md:left-8 md:top-8",children:[eU?(0,n.jsx)(l.A,{
className:"ml-1 h-4 w-4"
}):(0,n.jsx)(o.A,{
className:"mr-1 h-4 w-4"
}),Z.backHome]
}),(0,n.jsxs)("div",{
className:"space-y-10 pb-5 text-center",children:[(0,n.jsx)("h1",{
className:"mx-auto max-w-3xl font-serif text-5xl font-bold text-text-100 md:text-7xl",children:Z.title
}),(0,n.jsx)("p",{
className:"mx-auto max-w-2xl px-4 font-serif text-xl font-medium text-text-300 md:text-2xl",children:Z.subtitle
})]
})]
}),eg?(0,n.jsx)(em,{
reading:eg,onReset:eq,onInterpret:()=>ey(!0),dict:E,lang:I,hexagramData:T
}):(0,n.jsxs)(n.Fragment,{
children:[(0,n.jsx)("section",{
className:"mx-auto mb-8 max-w-3xl px-4",children:(0,n.jsxs)("div",{
className:"overflow-hidden rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 shadow-none",children:[(0,n.jsx)("div",{
className:"flex border-b-[0.5px] border-border-300/15",children:[["coin",d,Z.modes.coin],["auto",m,Z.modes.auto],["manual",u,Z.modes.manual]].map(e=>{
let[t,a,r]=e;
return(0,n.jsxs)("button",{
type:"button",disabled:eS||e_||eI||eW,onClick:()=>{
es(t),eq()
},className:"relative flex flex-1 items-center justify-center gap-1 px-2 py-4 text-xs font-medium transition-all sm:px-4 sm:text-sm ".concat("manual"!==t?"border-r-[0.5px] border-border-300/15":""," ").concat(er===t?"bg-amber-50/60 text-amber-700":"text-text-400 hover:bg-bg-100 hover:text-text-200"),children:[(0,n.jsx)(a,{
className:"h-4 w-4"
}),r,er===t&&(0,n.jsx)("span",{
className:"absolute inset-x-0 bottom-0 h-0.5 bg-amber-500"
})]
},t)
})
}),(0,n.jsx)("div",{
className:"p-6",children:(0,n.jsxs)("div",{
children:["coin"===er&&(0,n.jsx)("div",{
className:"w-full",children:(0,n.jsxs)("div",{
className:"pb-4",children:[(0,n.jsx)("div",{
className:"mb-4 text-sm tabular-nums text-text-400",children:function(e,t,a){
let n=e?new Date(e.castAt):t;
return n?new Intl.DateTimeFormat(a,{
timeZone:null==e?void 0:e.timeZone,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1
}).format(n):"\xa0"
}(ed,eL,I)
}),(0,n.jsxs)("div",{
className:"mb-2 px-4 py-2 text-center",children:[(0,n.jsx)("div",{
className:"flex justify-center gap-4","aria-live":"polite",children:[0,1,2].map(e=>{
let t=null==eM?void 0:eM[e];
return(0,n.jsx)(i.P.div,{
role:"img","aria-label":t?Z.coinSides[t]:Z.coinSides.character,animate:e_?{
rotateY:[0,540],y:[0,-12,0]
}:{
rotateY:0,y:0
},transition:{
duration:.6,ease:"easeInOut",delay:.05*e
},className:"flex size-14 items-center justify-center rounded-full border-2 bg-bg-000 font-serif text-xl font-bold ".concat("back"===t?"border-amber-600 text-amber-900 shadow-[inset_0_0_0_3px_rgba(217,119,6,.15),0_3px_8px_rgba(120,53,15,.15)]":"border-sky-600 text-sky-900 shadow-[inset_0_0_0_3px_rgba(2,132,199,.12),0_3px_8px_rgba(12,74,110,.14)]"),children:t?Z.coinMarks[t]:Z.coinMarks.character
},e)
})
}),(0,n.jsx)("div",{
className:"mt-3 min-h-7 text-sm font-medium text-amber-900",children:e_?"".concat(Z.castingPrefix).concat(eG,"…"):eM?"".concat(P[ei.length-1],"　").concat(eM.map(e=>Z.coinSides[e]).join(" \xb7 ")," → ").concat(y(eM)," ").concat(en[y(eM)]):Z.coinLegend
})]
}),(0,n.jsxs)("div",{
className:"text-center",children:[(0,n.jsx)(b.$,{
onClick:()=>void eH(),size:"lg",className:"rounded-xl border-0 bg-amber-500 px-10 py-5 text-lg font-medium !text-white shadow-[0_5px_0_0_theme(colors.amber.900)] transition-all duration-300 hover:translate-y-[4px] hover:bg-amber-700 hover:shadow-[0_1px_0_0_theme(colors.amber.900)] disabled:translate-y-[4px] disabled:bg-amber-700 disabled:!text-white disabled:!opacity-100 disabled:shadow-[0_1px_0_0_theme(colors.amber.900)]",disabled:e_||eS||eI,children:eI||eS?E.credit_checking:e_?eG:ei.length>=6?Z.cast:"".concat(Z.cast," \xb7 ").concat(eG)
}),0===ei.length&&(0,n.jsx)(x.G,{
label:E.divination_credit_cost_hint
}),eJ]
}),ei.length>0&&(0,n.jsx)("div",{
className:"mt-6 flex flex-col items-center gap-3",children:[...ei].reverse().map((e,t)=>{
let a=ei.length-t-1,r=y(e);
return(0,n.jsxs)(i.P.div,{
initial:{
opacity:0,y:8
},animate:{
opacity:1,y:0
},className:"grid grid-cols-[minmax(4rem,max-content)_auto_minmax(6rem,max-content)] items-center gap-3",children:[(0,n.jsx)("span",{
className:"text-right text-xs text-text-400",children:R[a]
}),(0,n.jsx)(ea,{
yang:7===r||9===r,moving:6===r||9===r
}),(0,n.jsx)("span",{
className:"whitespace-nowrap text-xs text-text-300",children:en[r]
})]
},a)
})
})]
})
}),"auto"===er&&(0,n.jsxs)("div",{
className:"w-full space-y-3 py-8 text-center sm:py-10",children:[(0,n.jsx)("p",{
className:"text-sm leading-7 text-text-400",children:Z.autoDescription
}),(0,n.jsxs)("div",{
className:"text-center",children:[(0,n.jsx)(b.$,{
onClick:()=>void e$(),disabled:eS||eI,size:"lg",className:"rounded-xl border-0 bg-amber-500 px-10 py-5 text-lg font-medium !text-white shadow-[0_5px_0_0_theme(colors.amber.900)] transition-all duration-300 hover:translate-y-[4px] hover:bg-amber-700 hover:shadow-[0_1px_0_0_theme(colors.amber.900)] disabled:bg-amber-700 disabled:!text-white disabled:!opacity-100",children:eI||eS?E.credit_checking:Z.cast
}),(0,n.jsx)(x.G,{
label:E.divination_credit_cost_hint
}),eJ]
})]
}),"manual"===er&&(0,n.jsxs)("div",{
className:"w-full",children:[(0,n.jsx)("div",{
className:"mx-auto mb-6 max-w-2xl text-sm leading-7 text-text-400",children:(0,n.jsx)("ol",{
className:"list-decimal space-y-1 pl-5",children:Z.manualSteps.map(e=>(0,n.jsx)("li",{
children:e
},e))
})
}),(0,n.jsx)("div",{
className:"flex justify-center",children:(0,n.jsx)(f.A,{
lines:[...eo],editable:!eS&&!eW,mode:"dayan",changingLines:eo.flatMap((e,t)=>6===e||9===e?[t+1]:[]),onYaoClick:e=>{
ec(t=>{
let a=[7,9,8,6],n=a.indexOf(t[e]);
return t.map((t,r)=>r===e?a[(n+1)%a.length]:t)
}),ep(null),eO.current=null,eN(null),eA(!1)
},hexagramData:T,dict:E
})
}),(0,n.jsxs)("div",{
className:"mt-5 text-center",children:[(0,n.jsx)(b.$,{
onClick:()=>void eY(),disabled:eS||eI,size:"lg",className:"rounded-xl border-0 bg-amber-500 px-10 py-5 text-lg font-medium !text-white shadow-[0_5px_0_0_theme(colors.amber.900)] transition-all duration-300 hover:translate-y-[4px] hover:bg-amber-700 hover:shadow-[0_1px_0_0_theme(colors.amber.900)] disabled:bg-amber-700 disabled:!text-white disabled:!opacity-100",children:eI||eS?E.credit_checking:Z.cast
}),eJ]
})]
})]
})
})]
})
}),(0,n.jsx)("section",{
className:"mx-auto mt-8 max-w-3xl px-4 pb-20",children:(0,n.jsxs)("div",{
className:"w-full rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 shadow-none",children:[(0,n.jsxs)("div",{
className:"p-6 pb-3",children:[(0,n.jsx)("h2",{
className:"text-xl font-semibold text-text-200",children:Z.about.title
}),(0,n.jsxs)("div",{
className:"mt-3 space-y-3 text-sm leading-7 text-text-400",children:[(0,n.jsxs)("p",{
children:[Z.about.beforeLink,(0,n.jsx)("a",{
href:eK,className:"mx-1 text-violet-600",children:Z.about.link
}),Z.about.afterLink]
}),(0,n.jsx)("p",{
children:Z.about.second
})]
})]
}),(0,n.jsxs)("div",{
className:"grid gap-4 p-6 pt-3 md:grid-cols-2",children:[(0,n.jsxs)("div",{
className:"rounded-lg bg-amber-50/40 p-4",children:[(0,n.jsxs)("h3",{
className:"mb-3 font-semibold text-text-200",children:["\uD83C\uDFAF ",Z.scenes.title]
}),(0,n.jsx)("ul",{
className:"list-disc space-y-1.5 pl-5 text-sm leading-6 text-text-300 marker:text-amber-500",children:Z.scenes.items.map(e=>(0,n.jsx)("li",{
children:e
},e))
})]
}),(0,n.jsxs)("div",{
className:"rounded-lg bg-emerald-50/40 p-4",children:[(0,n.jsxs)("h3",{
className:"mb-3 font-semibold text-text-200",children:["⚡ ",Z.advantages.title]
}),(0,n.jsx)("ul",{
className:"list-disc space-y-1.5 pl-5 text-sm leading-6 text-text-300 marker:text-emerald-500",children:Z.advantages.items.map(e=>(0,n.jsx)("li",{
children:e
},e))
})]
})]
}),(0,n.jsxs)("div",{
className:"px-6 pb-6",children:[(0,n.jsx)("h3",{
className:"text-base font-semibold text-text-200",children:Z.method.title
}),(0,n.jsx)("p",{
className:"mt-2 text-sm leading-7 text-text-400",children:Z.method.intro
}),(0,n.jsx)("ol",{
className:"mt-4 list-decimal space-y-3 pl-5 text-sm leading-7 text-text-400 marker:font-medium marker:text-amber-600",children:Z.method.steps.map(e=>(0,n.jsxs)("li",{
children:[(0,n.jsx)("span",{
className:"font-medium text-text-300",children:e.title
}),e.body]
},e.title))
})]
})]
})
})]
})]
}),eg&&ew&&(0,n.jsx)(g.A,{
agentOperation:"bind",dict:E,isOpen:eb,onOpenChange:ey,sessionId:ew,hexagramContext:{
type:"liuyao",divinationTime:eg.calendar.castAt,hexagramName:eg.primary.name,changingLines:[...eg.changingLines],changedHexagramName:null==(a=eg.changed)?void 0:a.name
}
})]
})
}
}
}]);
