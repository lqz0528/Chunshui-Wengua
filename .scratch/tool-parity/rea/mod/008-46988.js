// 008_3434-fa5c63efcf943551.js :: module 46988 (1171 chars)
e,t,n)=>{
n.d(t,{
$J:()=>o,Eu:()=>i,F9:()=>u,GH:()=>s,XP:()=>c,Z:()=>l,_j:()=>d,ol:()=>a
});
var r=n(52109);
let a=3,o=0;
function s(){
return"undefined"!=typeof crypto&&"randomUUID"in crypto?crypto.randomUUID():"".concat(Date.now(),"-").concat(Math.random().toString(36).slice(2))
}function i(e){
let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";
return"".concat(t,"/sign-in?redirect_url=").concat(encodeURIComponent(e||"/"))
}function c(e){
return e&&"zh"!==e?"/".concat(e):""
}function d(e,t,n){
let r=c(n);
return"".concat(r,"/").concat(e,"/r/").concat(t)
}function l(e,t){
let n=c(t);
return"".concat(n,"/").concat(e)
}async function u(e){
let t=await fetch("https://gua.api.time.actor/api/usage",{
method:"POST",headers:{
"Content-Type":"application/json"
},body:JSON.stringify(e)
});
if(!t.ok)throw Error("Failed to save divination session");
if(e.userId&&!e.skipConsume){
let t=async()=>{
var e,t,n;
return(null==(n=window.Clerk)||null==(t=n.session)||null==(e=t.getToken)?void 0:e.call(t))||""
};
(0,r.xs)(e.userId,e.costCredits,"gua-cast",e.chatId,"问卦：".concat({
meihua:"梅花易数",dayan:"大衍筮法",iching:"自定义起卦",xiaoliuren:"小六壬",liuyao:"六爻"
}[e.method]||"起卦"),t).catch(e=>{
})
}return t
}
}
