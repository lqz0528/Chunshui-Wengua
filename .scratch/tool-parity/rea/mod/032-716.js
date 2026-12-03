// 032_page-f0b974c6a033577a.js :: module 716 (1132 chars)
e,a,_)=>{
"use strict";
_.d(a,{
x:()=>i
});
var t=_(88635);
async function i(e){
try{
if(!e||isNaN(e.getTime()))throw Error("输入日期无效");
let a=e.getFullYear(),_=e.getMonth()+1,i=e.getDate(),n=e.getHours(),r=e.getMinutes(),o=t.En.fromYmd(a,_,i),s=t.xb.fromYmdHms(a,_,i,n,r,0),c=o.getLunarDay(),l=o.getSixtyCycleDay(),u=s.getSixtyCycleHour(),m=l.getYear().toString(),d=l.getMonth().toString(),g=l.getSixtyCycle().toString(),h=u.getSixtyCycle().toString();
if(!m||!d||!g||!h)throw Error("干支数据获取失败");
if(2!==m.length||2!==d.length||2!==g.length||2!==h.length)throw Error("干支数据格式错误");
return{
yearHeavenlyStem:m[0],yearEarthlyBranch:m[1],monthHeavenlyStem:d[0],monthEarthlyBranch:d[1],dayHeavenlyStem:g[0],dayEarthlyBranch:g[1],hourHeavenlyStem:h[0],hourEarthlyBranch:h[1],lunarYear:c.getYear().toString(),lunarMonth:c.getMonth().toString(),lunarDay:c.getDay().toString()
}
}catch(e){
return{
yearHeavenlyStem:"－",yearEarthlyBranch:"－",monthHeavenlyStem:"－",monthEarthlyBranch:"－",dayHeavenlyStem:"－",dayEarthlyBranch:"－",hourHeavenlyStem:"－",hourEarthlyBranch:"－",lunarYear:"0",lunarMonth:"0",lunarDay:"0",error:e instanceof Error?e.message:"获取农历日期失败"
}
}
}
}
