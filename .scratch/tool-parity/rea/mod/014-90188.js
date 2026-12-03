// 014_5540-7475762e6c84eb9a.js :: module 90188 (3784 chars)
e,t,n)=>{
n.d(t,{
A:()=>s
});
var r=n(95155),a=n(89762),o=n(68378),i=n(90987);
function s(e){
let{
lines:t,value:n,showResult:s=!1,changingLine:l,changingLines:c,onTrigramsChange:u,editable:d=!1,onYaoClick:p,mode:h="dayan",onMovingYaoClick:f,hexagramData:m,dict:v
}=e,x=(()=>{
let e=Array(6).fill(null);
if(Array.isArray(t)&&t.forEach((t,n)=>{
n<6&&(e[5-n]=t)
}),"number"==typeof n){
for(let t=0;
t<6;
t++){
let r=n&1<<t?7:8;
e[5-t]=r
}if(u){
let e=(0,o.Xc)(n);
e&&u(e.upper,e.lower)
}
}return e
})();
return(0,r.jsxs)("div",{
className:"space-y-4",children:[(0,r.jsx)("div",{
className:"flex flex-col items-center gap-3 md:gap-3",children:x.map((e,s)=>{
let u=null!==e,x=6-s,g=c&&c.length>0?c.includes(x):x===l,y=(v.hexagram_yao_names?JSON.parse(v.hexagram_yao_names):["上爻","五爻","四爻","三爻","二爻","初爻"])[s],b="";
d&&("meihua"===h?b=7===e?v.yang_yao||"阳爻":v.yin_yao||"阴爻":7===e?b=v.shaoyang||"少阳":9===e?b=v.laoyang||"老阳":8===e?b=v.shaoyin||"少阴":6===e&&(b=v.laoyin||"老阴"));
let w=null;
if(void 0!==n)w=(0,o.oq)(n,x,m);
else if(t&&6===t.length){
let e=0;
for(let n=0;
n<6;
n++)t[n]%2==1&&(e|=1<<n);
w=(0,o.oq)(e,x,m)
}let j=(0,r.jsxs)("div",{
className:"relative inline-block w-full ".concat(g?"rounded-lg":""," ").concat(d?"cursor-pointer group":""),style:{
display:"flex",alignItems:"center"
},onClick:d&&p?()=>p(5-s):void 0,tabIndex:d?0:void 0,role:d?"button":void 0,"aria-label":d?"切换第".concat(x,"爻"):void 0,children:[d&&(0,r.jsx)("span",{
className:"inline-block mr-2 text-xs select-none text-text-300 w-20 text-right",children:b
}),(0,r.jsx)("div",{
className:"flex justify-center items-center",children:u?(0,r.jsx)(a.P.div,{
animate:g?{
opacity:[1,.7,1]
}:{
opacity:1
},transition:g?{
duration:2.4,repeat:1/0,repeatType:"loop",ease:"easeInOut"
}:{
},children:e%2==1?(0,r.jsx)("div",{
className:"w-24 h-4 md:w-32 md:h-4 rounded-xs ".concat(g?"bg-yellow-400":"bg-stone-900"," ").concat(d?"group-hover:ring-[0.5px] group-hover:ring-orange-400 group-active:ring-[0.5px] transition-all":"")
}):(0,r.jsxs)("div",{
className:"flex justify-between w-24 h-4 md:w-32 md:h-4 rounded-xs cursor-pointer ".concat(d?"group-hover:ring-[0.5px] group-hover:ring-orange-400 group-active:ring-[0.5px] transition-all":""),children:[(0,r.jsx)(a.P.div,{
className:"w-10 h-full md:w-13 rounded-xs ".concat(g?"bg-yellow-400":"bg-stone-900"),animate:g?{
opacity:[1,.7,1]
}:{
opacity:1
},transition:g?{
duration:2.4,repeat:1/0,repeatType:"loop",ease:"easeInOut"
}:{
}
}),(0,r.jsx)(a.P.div,{
className:"w-10 h-full md:w-13 rounded-xs ".concat(g?"bg-yellow-400":"bg-stone-900"),animate:g?{
opacity:[1,.7,1]
}:{
opacity:1
},transition:g?{
duration:2.4,repeat:1/0,repeatType:"loop",ease:"easeInOut"
}:{
}
})]
})
}):(0,r.jsx)("div",{
className:"w-24 h-4 md:w-32 md:h-4 bg-gray-200 rounded-xs"
})
}),d&&(0,r.jsx)("span",{
className:"inline-block ml-2 text-xs text-text-300 select-none w-11 text-left",children:y
}),d&&"meihua"===h&&(0,r.jsx)("button",{
type:"button",className:" text-xs ml-2 transition-all text-left w-15 ".concat(g?" text-text-300":"text-text-500/30 cursor-pointer"),onClick:e=>{
e.stopPropagation(),f&&f(5-s)
},children:g?v.moving_yao||"动爻":v.not_changing||"不变"
})]
});
return(0,r.jsx)("div",{
children:u&&w&&!d?(0,r.jsxs)(i.jc,{
children:[(0,r.jsx)(i.d0,{
asChild:!0,children:j
}),(0,r.jsx)(i.Et,{
className:"w-80",children:(0,r.jsxs)("div",{
className:"space-y-2",children:[(0,r.jsxs)("div",{
className:"space-y-1",children:[(0,r.jsx)("p",{
className:"text-sm text-gray-900 font-medium",children:w.original
}),(0,r.jsx)("p",{
className:"text-sm text-gray-600",children:w.modern
})]
}),g&&(0,r.jsx)("div",{
className:"text-xs text-yellow-600 font-medium",children:v.moving_yao||"动爻"
})]
})
})]
}):j
},s)
})
}),s&&t&&t.length>0&&"dayan"===h&&(0,r.jsxs)("p",{
className:"text-center text-gray-600 text-sm mt-4",children:[v.hexagram_lines_order||"卦象（从下到上）：",[...t].map(e=>(0,o.LD)(e,v)).join(" ")]
})]
})
}
}
