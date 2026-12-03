// 007_2762-b615e330be2cd623.js :: module 25182 (3369 chars)
e,t,n)=>{
n.d(t,{
GU:()=>L,I8:()=>z,Q5:()=>w,S3:()=>h,XB:()=>S,bG:()=>v,bM:()=>y,cl:()=>j,fQ:()=>k,iM:()=>s,lu:()=>a,mr:()=>r,pF:()=>i,tZ:()=>C,wS:()=>o,xP:()=>u,zN:()=>l
});
var a=function(e){
return e[e.DaAn=0]="DaAn",e[e.LiuLian=1]="LiuLian",e[e.SuXi=2]="SuXi",e[e.ChiKou=3]="ChiKou",e[e.XiaoJi=4]="XiaoJi",e[e.KongWang=5]="KongWang",e
}({
});
let r={
0:"da_an",1:"liu_lian",2:"su_xi",3:"chi_kou",4:"xiao_ji",5:"kong_wang"
},i={
0:"mu",1:"tu",2:"huo",3:"jin",4:"shui",5:"tu"
},s={
0:"da_an",1:"liu_lian",2:"su_xi",3:"chi_kou",4:"xiao_ji",5:"kong_wang"
},o={
0:"da_ji",1:"xiao_xiong",2:"zhong_ji",3:"zhong_xiong",4:"xiao_ji",5:"da_xiong"
},l={
0:"da_an",1:"liu_lian",2:"su_xi",3:"chi_kou",4:"xiao_ji",5:"kong_wang"
},c={
0:"da_an",1:"liu_lian",2:"su_xi",3:"chi_kou",4:"xiao_ji",5:"kong_wang"
},u={
0:"da_an",1:"liu_lian",2:"su_xi",3:"chi_kou",4:"xiao_ji",5:"kong_wang"
},d={
0:[1,4,5,7],1:[2,7,8],2:[3,6,9],3:[4,1,2,10],4:[5,3,8,11],5:[6,5,10,12]
},h=[{
range:"23:00-01:00",index:0
},{
range:"01:00-03:00",index:1
},{
range:"03:00-05:00",index:2
},{
range:"05:00-07:00",index:3
},{
range:"07:00-09:00",index:4
},{
range:"09:00-11:00",index:5
},{
range:"11:00-13:00",index:6
},{
range:"13:00-15:00",index:7
},{
range:"15:00-17:00",index:8
},{
range:"17:00-19:00",index:9
},{
range:"19:00-21:00",index:10
},{
range:"21:00-23:00",index:11
}],g=["shui","tu","mu","mu","tu","huo","huo","tu","jin","jin","tu","shui"],m=["yang","yin","yang","yin","yang","yin","yang","yin","yang","yin","yang","yin"],x={
0:"yang",1:"yin",2:"yang",3:"yang",4:"yang",5:"yang"
};
function p(e,t){
return({
mu:"huo",huo:"tu",tu:"jin",jin:"shui",shui:"mu"
})[e]===t
}function f(e,t){
return({
mu:"tu",huo:"jin",tu:"shui",jin:"mu",shui:"huo"
})[e]===t
}function b(e,t){
return e===t?"bi":p(e,t)?"sheng":f(e,t)?"ke":p(t,e)?"bei_sheng":f(t,e)?"bei_ke":"bi"
}function y(e){
return 23===e||0===e?0:Math.floor((e+1)/2)
}function v(e,t,n){
let a=[],i=(e-1)%6;
a.push({
key:"month",description:"",value:r[i]
});
let s=(i+t-1)%6;
a.push({
key:"day",description:"",value:r[s]
});
let o=(s+n)%6;
a.push({
key:"hour",description:"",value:r[o]
});
let l={
tianGong:i,diGong:s,renGong:o
},c=_(o,n),u=N(l);
return{
origin:{
type:"time",lunarMonth:e,lunarDay:t,hourIndex:n
},sanGong:l,tiYong:c,sanGongShengKe:u,steps:a
}
}function j(e,t,n,a){
let i=[],s=(e-1)%6,o=s<0?s+6:s;
i.push({
key:"num1",description:"",value:r[o]
});
let l=(o+t-1)%6;
i.push({
key:"num2",description:"",value:r[l]
});
let c=(l+n-1)%6;
i.push({
key:"num3",description:"",value:r[c]
});
let u={
tianGong:o,diGong:l,renGong:c
},d=_(c,a),h=N(u);
return{
origin:{
type:"number",numbers:[e,t,n],hourIndex:a
},sanGong:u,tiYong:d,sanGongShengKe:h,steps:i
}
}function w(e){
let t=j(Math.floor(6*Math.random())+1,Math.floor(6*Math.random())+1,Math.floor(6*Math.random())+1,e);
return t.origin.type="random",t
}function _(e,t){
let n,a=i[e],r=g[t];
return n=a===r?x[e]===m[t]?"bi_jie":"bi_zhu":p(a,r)?"ti_sheng_yong":p(r,a)?"yong_sheng_ti":f(a,r)?"ti_ke_yong":"yong_ke_ti",{
ti:e,yong:r,relation:n
}
}function N(e){
let t=i[e.tianGong],n=i[e.diGong],a=i[e.renGong];
return{
tianDi:b(t,n),diRen:b(n,a),tianRen:b(t,a)
}
}function k(e){
return{
key:r[e],element:i[e],shenSha:s[e],jiXiong:o[e],dongGong:l[e],jingGong:c[e],direction:u[e],tianGan:({
0:"甲(藏丁)",1:"己丁",2:"丙(藏辛)",3:"庚(藏癸)",4:"壬(藏甲)",5:"戊(藏乙)"
})[e],numbers:d[e],description:r[e]
}
}function C(e){
return e
}function z(e){
return e
}function S(e){
return e
}function L(e){
return"da_ji"===e||"zhong_ji"===e||"xiao_ji"===e
}
}
