// 002_1325-7466b13227203a9a.js :: module 74604 (4183 chars)
e,t,a)=>{
a.d(t,{
UC:()=>E,bL:()=>y,l9:()=>N
});
var n,r=a(12115),s=a(92556),i=a(3468),o=a(86182),l=a(94446),c=a(57641),d=a(76842),u=a(97602),m=a(1987),x=a(69666),h=a(95155),f=Object.defineProperty,g=(e,t)=>f(e,"name",{
value:t,configurable:!0
}),v="HoverCard",[p,b]=(0,i.A)(v,[c.Bk]),j=(0,c.Bk)(),[w,_]=p(v),y=g(e=>{
let{
__scopeHoverCard:t,children:a,open:n,defaultOpen:s,onOpenChange:i,openDelay:l=700,closeDelay:d=300
}=e,u=j(t),m=r.useRef(0),x=r.useRef(0),f=r.useRef(!1),g=r.useRef(!1),[p,b]=(0,o.i)({
prop:n,defaultProp:null!=s&&s,onChange:i,caller:v
}),_=r.useCallback(()=>{
clearTimeout(x.current),m.current=window.setTimeout(()=>b(!0),l)
},[l,b]),y=r.useCallback(()=>{
clearTimeout(m.current),f.current||g.current||(x.current=window.setTimeout(()=>b(!1),d))
},[d,b]),N=r.useCallback(()=>b(!1),[b]);
return r.useEffect(()=>()=>{
clearTimeout(m.current),clearTimeout(x.current)
},[]),(0,h.jsx)(w,{
scope:t,open:p,onOpenChange:b,onOpen:_,onClose:y,onDismiss:N,hasSelectionRef:f,isPointerDownOnContentRef:g,children:(0,h.jsx)(c.bL,{
...u,children:a
})
})
},"HoverCard"),N=r.forwardRef(g(function(e,t){
let{
__scopeHoverCard:a,...n
}=e,r=_("HoverCardTrigger",a),i=j(a);
return(0,h.jsx)(c.Mz,{
asChild:!0,...i,children:(0,h.jsx)(u.sG.a,{
"data-state":r.open?"open":"closed",...n,ref:t,onPointerEnter:(0,s.mK)(e.onPointerEnter,R(r.onOpen)),onPointerLeave:(0,s.mK)(e.onPointerLeave,R(r.onClose)),onFocus:(0,s.mK)(e.onFocus,r.onOpen),onBlur:(0,s.mK)(e.onBlur,r.onClose),onTouchStart:(0,s.mK)(e.onTouchStart,e=>e.preventDefault())
})
})
},"HoverCardTrigger")),[C,T]=p("HoverCardPortal",{
forceMount:void 0
}),k="HoverCardContent",E=r.forwardRef(g(function(e,t){
let a=T(k,e.__scopeHoverCard),{
forceMount:n=a.forceMount,...r
}=e,i=_(k,e.__scopeHoverCard);
return(0,h.jsx)(d.C,{
present:n||i.open,children:(0,h.jsx)(S,{
"data-state":i.open?"open":"closed",...r,onPointerEnter:(0,s.mK)(e.onPointerEnter,R(i.onOpen)),onPointerLeave:(0,s.mK)(e.onPointerLeave,R(i.onClose)),ref:t
})
})
},"HoverCardContent")),S=r.forwardRef(g(function(e,t){
let{
__scopeHoverCard:a,onEscapeKeyDown:i,onPointerDownOutside:o,onFocusOutside:d,onInteractOutside:u,...f
}=e,v=_(k,a),p=j(a),b=r.useRef(null),[w,y]=r.useState(null),N=(0,l.s)(t,b,y);
(0,x.Md)(w);
let[C,T]=r.useState(!1);
return r.useEffect(()=>{
if(C){
let e=document.body;
return n=e.style.userSelect||e.style.webkitUserSelect,e.style.userSelect="none",e.style.webkitUserSelect="none",()=>{
e.style.userSelect=n,e.style.webkitUserSelect=n
}
}
},[C]),r.useEffect(()=>{
if(b.current){
let e=g(()=>{
T(!1),v.isPointerDownOnContentRef.current=!1,setTimeout(()=>{
var e;
(null==(e=document.getSelection())?void 0:e.toString())!==""&&(v.hasSelectionRef.current=!0)
})
},"handlePointerUp");
return document.addEventListener("pointerup",e),()=>{
document.removeEventListener("pointerup",e),v.hasSelectionRef.current=!1,v.isPointerDownOnContentRef.current=!1
}
}
},[v.isPointerDownOnContentRef,v.hasSelectionRef]),r.useEffect(()=>{
b.current&&P(b.current).forEach(e=>e.setAttribute("tabindex","-1"))
}),(0,h.jsx)(m.qW,{
asChild:!0,disableOutsidePointerEvents:!1,onInteractOutside:u,onEscapeKeyDown:i,onPointerDownOutside:o,onFocusOutside:(0,s.mK)(d,e=>{
e.preventDefault()
}),onDismiss:v.onDismiss,children:(0,h.jsx)(c.UC,{
...p,...f,onPointerDown:(0,s.mK)(f.onPointerDown,e=>{
e.currentTarget.contains(e.target)&&T(!0),v.hasSelectionRef.current=!1,v.isPointerDownOnContentRef.current=!0
}),ref:N,style:{
...f.style,userSelect:C?"text":void 0,WebkitUserSelect:C?"text":void 0,"--radix-hover-card-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-hover-card-content-available-width":"var(--radix-popper-available-width)","--radix-hover-card-content-available-height":"var(--radix-popper-available-height)","--radix-hover-card-trigger-width":"var(--radix-popper-anchor-width)","--radix-hover-card-trigger-height":"var(--radix-popper-anchor-height)"
}
})
})
},"HoverCardContentImpl"));
function R(e){
return t=>"touch"===t.pointerType?void 0:e()
}function P(e){
let t=[],a=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,{
acceptNode:g(e=>e.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP,"acceptNode")
});
for(;
a.nextNode();
)t.push(a.currentNode);
return t
}g(R,"excludeTouch"),g(P,"getTabbableNodes")
}
}]);
