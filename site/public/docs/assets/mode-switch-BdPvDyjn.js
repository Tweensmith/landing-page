import{r as n,v as ue,u as pe,M as fe,f as L,j as a,m as z,I as X,E as ge}from"./index-NVUHXbs7.js";const x=["light","dark","system"],G={light:"sun",dark:"moon",system:"desktop"},ve={name:"Colour mode",light:"Light",dark:"Dark",system:"System",buttonName:"{name}: {mode}"},be={type:"spring",stiffness:420,damping:34},J={type:"spring",stiffness:220,damping:24},D={duration:0},Z="(prefers-color-scheme: dark)",$=()=>typeof matchMedia=="function",xe=i=>{if(!$())return()=>{};const r=matchMedia(Z);return r.addEventListener("change",i),()=>r.removeEventListener("change",i)},V=()=>$()&&matchMedia(Z).matches,ke=()=>n.useSyncExternalStore(xe,V,()=>!1),M=(i,r)=>i==="system"?r?"dark":"light":i,we=i=>{try{const r=localStorage.getItem(i);return x.includes(r)?r:null}catch{return null}},b=new Map,K=`
.ts-mode{--ms-h:42px;--ms-i:17px;--ms-pad:3px;--ms-hh:calc(var(--ms-h) * var(--ts-size,1));--ms-cell:calc(var(--ms-hh) - 2 * var(--ms-pad));--ms-cw:var(--ms-cell);--ms-dir:1;
  --ms-r:var(--ts-mode-switch-radius,var(--ts-radius-button,var(--ts-radius-md)));--ms-thumb:var(--ts-surface);
  position:relative;box-sizing:border-box;display:inline-flex;flex:none;vertical-align:middle;height:var(--ms-hh);margin:0;padding:var(--ms-pad);border:0;font:inherit;
  border-radius:var(--ms-r);background:var(--ts-mode-switch-fill,var(--ts-surface2));box-shadow:inset 0 0 0 1px var(--ts-mode-switch-line,var(--ts-line));
  color:var(--ts-mode-switch-ink,var(--ts-ink2));-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
@supports (color:light-dark(red,red)){.ts-mode{--ms-thumb:light-dark(var(--ts-surface),color-mix(in srgb,var(--ts-ink) 14%,var(--ts-surface2)))}}
.ts-mode:dir(rtl){--ms-dir:-1}
[dir=rtl] .ts-mode{--ms-dir:-1}
.ts-mode[data-size=sm]{--ms-h:34px;--ms-i:15px}
.ts-mode[data-size=lg]{--ms-h:52px;--ms-i:19px}
.ts-mode[data-disabled]{opacity:.5}
/* The thumb's place is a number (--ms-at, which choice) and the page's direction is read in CSS, so the first paint
   is right in a right-to-left page too, server-built or not. */
.ts-mode__thumb{position:absolute;top:var(--ms-pad);inset-inline-start:var(--ms-pad);width:var(--ms-cw);height:var(--ms-cell);pointer-events:none;
  transform:translateX(calc(var(--ms-at,0) * 100% * var(--ms-dir)));
  border-radius:max(4px,calc(var(--ms-r) - var(--ms-pad)));background:var(--ts-mode-switch-thumb-fill,var(--ms-thumb));
  box-shadow:0 1px 1.5px color-mix(in srgb,var(--ts-black) 16%,transparent),0 0 0 .5px color-mix(in srgb,var(--ts-black) 30%,transparent)}
.ts-mode__opt{all:unset;box-sizing:border-box;position:relative;display:grid;place-items:center;flex:none;width:var(--ms-cw);height:var(--ms-cell);cursor:pointer;
  border-radius:max(4px,calc(var(--ms-r) - var(--ms-pad)));color:inherit;transition:color .15s,background-color .15s;-webkit-tap-highlight-color:transparent}
/* the press area reaches the track's edge above and below, and at both ends of the row */
.ts-mode__opt::after{content:"";position:absolute;inset:calc(-1 * var(--ms-pad)) 0}
.ts-mode__opt:first-of-type::after{inset-inline-start:calc(-1 * var(--ms-pad))}
.ts-mode__opt:last-of-type::after{inset-inline-end:calc(-1 * var(--ms-pad))}
.ts-mode__opt[data-checked]{color:var(--ts-mode-switch-checked-ink,var(--ts-ink))}
.ts-mode__opt:not([data-checked]):not(:disabled):hover,.ts-mode__opt[data-force=hover]{color:var(--ts-mode-switch-checked-ink,var(--ts-ink));background:color-mix(in srgb,var(--ts-ink) 6%,transparent)}
.ts-mode__opt:focus-visible,.ts-mode__opt[data-force=focus]{outline:2px solid var(--ts-focus);outline-offset:1px}
.ts-mode__opt:disabled{cursor:not-allowed}
.ts-mode__icon{display:grid;place-items:center}
.ts-mode__icon svg{width:calc(var(--ms-i) * var(--ts-size,1));height:calc(var(--ms-i) * var(--ts-size,1))}
/* one button that steps through the choices */
.ts-mode[data-cycle]{appearance:none;-webkit-appearance:none;display:inline-grid;place-items:center;width:var(--ms-hh);min-width:0;min-height:0;padding:0;line-height:1;text-transform:none;letter-spacing:normal;cursor:pointer;color:var(--ts-mode-switch-checked-ink,var(--ts-ink));transition:background-color .15s}
.ts-mode[data-cycle]:not(:disabled):hover,.ts-mode[data-cycle][data-force=hover]{background:color-mix(in srgb,var(--ts-mode-switch-fill,var(--ts-surface2)) 90%,var(--ts-ink))}
.ts-mode[data-cycle]:focus-visible,.ts-mode[data-cycle][data-force=focus]{outline:2px solid var(--ts-focus);outline-offset:2px}
.ts-mode[data-cycle]:disabled{cursor:not-allowed}
.ts-mode__stack{display:grid;place-items:center}
.ts-mode__stack>*{grid-area:1/1}
.ts-mode__say{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
/* a phone or a touch screen: 44px tall at least, and each choice 44px wide */
@media (max-width:640px),(pointer:coarse){.ts-mode,.ts-mode[data-size=sm]{--ms-h:44px}.ts-mode{--ms-cw:max(var(--ms-cell),44px)}}
/* forced colours remove fills and shadows: the track keeps an edge and the chosen one is the system's highlight */
@media (forced-colors:active){
  .ts-mode{outline:1px solid ButtonBorder;outline-offset:-1px}
  .ts-mode__thumb{forced-color-adjust:none;background:Highlight;box-shadow:none}
  .ts-mode__opt[data-checked]{forced-color-adjust:none;color:HighlightText}
}
.ts-mode-demo{display:flex;flex-direction:column;align-items:center;gap:18px}
/* a drawing of a page in the chosen mode, made from the theme's two fixed ends so it reads in any preset */
.ts-mode-demo__page{--pg:var(--ts-white);--pi:var(--ts-black);box-sizing:border-box;display:flex;flex-direction:column;gap:9px;width:196px;height:120px;padding:14px;border-radius:var(--ts-radius-lg);
  background:color-mix(in srgb,var(--pg) 95%,var(--pi));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--pi) 14%,transparent);transition:background-color .3s,box-shadow .3s}
.ts-mode-demo__page[data-mode=dark]{--pg:var(--ts-black);--pi:var(--ts-white);background:color-mix(in srgb,var(--pg) 90%,var(--pi))}
.ts-mode-demo__page>span{height:7px;border-radius:99px;background:color-mix(in srgb,var(--pi) 22%,transparent);transition:background-color .3s}
.ts-mode-demo__page>span:first-child{width:46%;height:11px;margin-bottom:5px;background:color-mix(in srgb,var(--pi) 82%,transparent)}
.ts-mode-demo__page>span:last-child{width:62%}
`;ge("ts-mode-switch",K);const T=i=>i?"":void 0,_e=(i,r)=>i==="light"&&!r?-45:0,Se=n.forwardRef(function({value:r,defaultValue:P="system",onChange:ee,onModeChange:te,storageKey:l,system:se=!0,cycle:F=!1,size:S="md",disabled:ae=!1,label:oe,labels:re,demo:ne=!1,forceState:p,className:k,style:H,...f},w){const O=ue("ts-mode-switch",K),j=pe(),E=ke(),q=r!==void 0,[ie,de]=n.useState(x.includes(P)?P:"system"),d=q?x.includes(r)?r:"system":ie,c=se?x:x.slice(0,2),h=c.includes(d)?d:M(d,E),o=c.indexOf(h),u=ae||p==="disabled",m=fe("mode-switch",ve,re),B=S==="sm"||S==="lg"?S:void 0,R=n.useRef(null),U=e=>{R.current=e,typeof w=="function"?w(e):w&&(w.current=e)},[A,ce]=n.useState(!1);n.useEffect(()=>{const e=requestAnimationFrame(()=>ce(!0));return()=>cancelAnimationFrame(e)},[]);const[le,me]=n.useState(""),g=n.useRef({});g.current={choice:d,controlled:q,onChange:ee,onModeChange:te,storageKey:l};const _=n.useRef(d);_.current=d;const Y=(e,t)=>{const s=g.current;e!==(s.controlled?s.choice:_.current)&&(_.current=e,s.controlled||de(e),s.onChange?.(e,t))},Q=n.useRef(null);L(()=>{if(!l)return;const e=()=>{const s=we(l);s&&Y(s,null)};Q.current=e,e(),b.has(l)||b.set(l,new Set),b.get(l).add(e);const t=s=>{(s.key===l||s.key===null)&&e()};return addEventListener("storage",t),()=>{removeEventListener("storage",t),b.get(l)?.delete(e)}},[l]);const C=n.useRef(null);L(()=>{const e=g.current.storageKey;if(!(!e||C.current!==d)){C.current=null;try{localStorage.setItem(e,d)}catch{}for(const t of b.get(e)??[])t!==Q.current&&t()}},[d]);const W=n.useRef(null);L(()=>{const e=M(g.current.controlled?d:_.current,V());W.current!==e&&(W.current=e,g.current.onModeChange?.(e))},[d,E]);const N=f["aria-label"]??oe??m("name"),I=(e,t)=>{u||e===h||(C.current=e,F&&me(m("buttonName",{name:N,mode:m(e)})),Y(e,t))};n.useEffect(()=>{const e=R.current,t=typeof document<"u"?document.activeElement:null;!e||!t||t===e||!e.contains(t)||t.getAttribute("aria-checked")==="true"||e.querySelector("[aria-checked=true]")?.focus()},[o]);const he=e=>{if(f.onKeyDown?.(e),e.defaultPrevented||u)return;const t=e.key;let s=-1;if(t==="Home")s=0;else if(t==="End")s=c.length-1;else if(t==="ArrowDown"||t==="ArrowUp"||t==="ArrowRight"||t==="ArrowLeft"){let v=t==="ArrowDown"||t==="ArrowRight"?1:-1;(t==="ArrowRight"||t==="ArrowLeft")&&getComputedStyle(e.currentTarget).direction==="rtl"&&(v=-v),s=(o+v+c.length)%c.length}s<0||(e.preventDefault(),I(c[s],e),R.current?.querySelectorAll("[role=radio]")[s]?.focus())};let y;if(F){const e=c[(o+1)%c.length];y=a.jsxs(a.Fragment,{children:[a.jsx("button",{...f,ref:U,type:"button",className:"ts-mode"+(k?" "+k:""),"data-cycle":"","data-size":B,"data-value":h,"data-disabled":T(u),"data-force":p==="hover"||p==="focus"?p:void 0,"aria-label":m("buttonName",{name:N,mode:m(h)}),title:f.title??m(h),disabled:u,style:H,onClick:t=>{f.onClick?.(t),t.defaultPrevented||I(e,t)},children:a.jsx("span",{className:"ts-mode__stack","aria-hidden":!0,children:c.map((t,s)=>a.jsx(z.span,{className:"ts-mode__icon",initial:!1,animate:{opacity:s===o?1:0,scale:s===o?1:.5,rotate:s===o?0:s<o?-90:90},transition:j||!A?D:J,children:a.jsx(X,{name:G[t]})},t))})}),a.jsx("span",{className:"ts-mode__say",role:"status",children:le})]})}else{const e=p==="hover"?c.findIndex((t,s)=>s!==o):-1;y=a.jsxs("div",{...f,ref:U,role:"radiogroup","aria-label":N,"aria-disabled":u||void 0,className:"ts-mode"+(k?" "+k:""),"data-size":B,"data-value":h,"data-disabled":T(u),style:H,onKeyDown:he,children:[a.jsx(z.span,{className:"ts-mode__thumb","aria-hidden":!0,initial:!1,animate:{"--ms-at":o},transition:j||!A?D:be}),c.map((t,s)=>a.jsx("button",{type:"button",role:"radio","aria-checked":s===o,"aria-label":m(t),title:m(t),tabIndex:s===o?0:-1,disabled:u,className:"ts-mode__opt","data-checked":T(s===o),"data-force":s===e?"hover":p==="focus"&&s===o?"focus":void 0,onClick:v=>I(t,v),children:a.jsx(z.span,{className:"ts-mode__icon",initial:!1,animate:{scale:s===o?1:.88,rotate:_e(t,s===o)},transition:j||!A?D:J,children:a.jsx(X,{name:G[t]})})},t))]})}return ne?a.jsxs(a.Fragment,{children:[O,a.jsxs("div",{className:"ts-mode-demo",children:[a.jsxs("div",{className:"ts-mode-demo__page","data-mode":M(h,E),"aria-hidden":!0,children:[a.jsx("span",{}),a.jsx("span",{}),a.jsx("span",{}),a.jsx("span",{})]}),y]})]}):a.jsxs(a.Fragment,{children:[O,y]})});export{Se as ModeSwitch};
