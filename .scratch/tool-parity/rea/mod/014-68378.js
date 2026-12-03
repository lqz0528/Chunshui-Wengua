// 014_5540-7475762e6c84eb9a.js :: module 68378 (3632 chars)
e,t,n)=>{
function r(){
let{
result:e,steps:t
}=function(e){
let t=49,n=[];
n.push({
description:"初始棒数",value:t
});
for(let e=0;
e<3;
e++){
let{
result:r,steps:a
}=function(e){
let t=[],n=Math.floor(Math.random()*(e-1))+1;
t.push({
description:"随机分成两堆，第一堆",value:n
});
let r=e-n;
t.push({
description:"第二堆",value:r
});
let a=.5>Math.random()?n-1:r-1;
t.push({
description:"随机选择一堆减一",value:a
});
let o=a===n-1?r%4:n%4,i=a%4;
t.push({
description:"计算两堆除4的余数",value:"".concat(o,", ").concat(i)
});
let s=1+(0===o?4:o)+(0===i?4:i);
return t.push({
description:"计算最终数字",value:s
}),{
result:s,steps:t
}
}(t);
n.push({
description:"第".concat(e+1,"轮演算"),value:"减去".concat(r,"根，剩余").concat(t-r,"根")
}),n.push(...a),t-=r
}let r=Math.floor(t/4);
return n.push({
description:"最终数除以4",value:r
}),{
result:r,steps:n
}
}(0),n=(()=>{
switch(e){
case 6:return 6;
case 7:return 7;
case 8:return 8;
case 9:return 9;
default:return 0
}
})();
return t.push({
description:"根据结果确定爻的性质",value:h(n,{
})
}),{
yao:n,steps:t
}
}n.d(t,{
$E:()=>b,$G:()=>i,$e:()=>f,A9:()=>g,Aw:()=>w,Bj:()=>y,Fh:()=>m,LD:()=>h,Lt:()=>r,M:()=>o,MW:()=>_,Tk:()=>s,Xc:()=>p,oq:()=>v,pj:()=>d,ww:()=>l,yP:()=>j,yc:()=>x
});
let a={
子:1,丑:2,寅:3,卯:4,辰:5,巳:6,午:7,未:8,申:9,酉:10,戌:11,亥:12
};
function o(e,t,n){
let r=[],o=a[e]||0;
r.push({
description:"upper_step_year",value:"".concat(e," → ").concat(o)
});
let i=parseInt(t)||0;
r.push({
description:"upper_step_month",value:i
});
let s=parseInt(n)||0;
r.push({
description:"upper_step_day",value:s
});
let l=o+i+s;
return r.push({
description:"upper_step_sum",value:"".concat(o," + ").concat(i," + ").concat(s," = ").concat(l)
}),{
value:l,steps:r
}
}function i(e,t){
let n=[],r=a[t]||0;
n.push({
description:"lower_step_hour",value:"".concat(t," → ").concat(r)
});
let o=e+r;
return n.push({
description:"lower_step_sum",value:"".concat(e," + ").concat(r," = ").concat(o)
}),{
value:o,steps:n
}
}function s(e){
return({
1:"乾",2:"兑",3:"离",4:"震",5:"巽",6:"坎",7:"艮",8:"坤"
})[(e-1)%8+1]
}function l(e){
return(e-1)%6+1
}let c={
乾:7,兑:3,离:5,震:1,巽:6,坎:2,艮:4,坤:0
},u={
7:"乾",3:"兑",5:"离",1:"震",6:"巽",2:"坎",4:"艮",0:"坤"
};
function d(e,t){
return e&&t&&c.hasOwnProperty(e)&&c.hasOwnProperty(t)?c[e]<<3|c[t]:0
}function p(e){
if("number"!=typeof e||e<0||e>63)return;
let t=u[e>>3&7],n=u[7&e];
if(t&&n)return{
upper:t,lower:n
}
}function h(e,t){
switch(e){
case 6:return t.laoyin||"老阴 ⚋";
case 7:return t.shaoyang||"少阳 ⚊";
case 8:return t.shaoyin||"少阴 ⚋";
case 9:return t.laoyang||"老阳 ⚊";
default:return"未知"
}
}function f(e,t){
let n=p(e);
if(!n)return"未知";
let r=t["".concat(n.upper).concat(n.lower)];
return r?r.name:"".concat(n.upper).concat(n.lower)
}function m(e,t){
return"".concat(e).concat(t)
}function v(e,t,n){
let r=p(e);
if(!r||t<1||t>6)return null;
let a=n["".concat(r.upper).concat(r.lower)];
return a&&a.yao&&a.yao[t-1]?a.yao[t-1]:null
}function x(e,t,n){
let r=p(d(e,t));
if(r)return n["".concat(r.upper).concat(r.lower)]||void 0
}function g(e,t){
if("number"!=typeof e||e<0||e>63||void 0===p(e))return null;
let n=63===e,r=0===e,a=e;
if((n||r)&&t&&6===t.length){
let{
changedLines:e
}=y(t),n=0;
for(let t=0;
t<6;
t++){
let r=e[t];
n|=(7===r||9===r)<<t
}a=n
}else(n||r)&&!t&&(a=63*!n);
let o=[];
for(let e=0;
e<6;
e++)o.push(a>>e&1);
let i=o[3]<<2|o[2]<<1|o[1];
return(o[4]<<2|o[3]<<1|o[2])<<3|i
}function y(e){
if(6!==e.length)throw Error("Invalid yao lines array length");
let t=[],n=[];
return e.forEach((e,r)=>{
let a=e;
6===e?(a=7,n.push(r+1)):9===e&&(a=8,n.push(r+1)),t.push(a)
}),{
changedLines:t,changingPositions:n
}
}function b(e){
return e.some(e=>6===e||9===e)
}function w(e){
let t=0;
for(let n=0;
n<6;
n++)e[n]%2==1&&(t|=1<<n);
return t
}function j(e){
return Array.from({
length:6
},(t,n)=>e>>n&1?7:8)
}function _(e,t){
if(!t)return e;
let n=[...e],r=t-1;
return 7===n[r]?n[r]=9:8===n[r]&&(n[r]=6),n
}
}
