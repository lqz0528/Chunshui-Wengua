// 008_3434-fa5c63efcf943551.js :: module 52109 (968 chars)
e,t,n)=>{
n.d(t,{
mP:()=>a,xs:()=>o
});
let r="https://membership.time.actor";
async function a(e,t){
if(!e)return null;
try{
let n=await t(),a=new Date().getTime(),o=await fetch("".concat(r,"/api/credits/get?userId=").concat(encodeURIComponent(e),"&_t=").concat(a),{
headers:{
"X-User-Id":e,Authorization:"Bearer ".concat(n)
}
});
if(!o.ok)return null;
return await o.json()
}catch(e){
return null
}
}async function o(e,t,n,a,o,s){
if(!e)return{
success:!1,error:"用户未登录"
};
try{
let i=await s(),c=await fetch("".concat(r,"/api/credits/consume?userId=").concat(encodeURIComponent(e)),{
method:"POST",headers:{
"Content-Type":"application/json","X-User-Id":e,Authorization:"Bearer ".concat(i)
},body:JSON.stringify({
amount:t,serviceType:n,serviceId:a,description:o
})
}),d=await c.json();
return(d.success||"积分不足"!==d.error)&&d.success,d.success&&t>0&&window.dispatchEvent(new CustomEvent("credits-changed")),d
}catch(e){
return{
success:!1,error:"网络错误",message:e instanceof Error?e.message:"未知错误"
}
}
}
}
