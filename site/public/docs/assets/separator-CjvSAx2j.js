import{r as n,v as M,j as e,u as P,f as T,E as U}from"./index-NVUHXbs7.js";const q=`
.ts-sep{--sep-s:.5;--sep-c:var(--ts-line);--sep-min:24px;box-sizing:border-box;display:flex;align-items:center;align-self:stretch;flex:none;min-width:0;
  margin-block:var(--sep-space,16px);margin-inline:var(--sep-inset,0px);width:calc(100% - 2 * var(--sep-inset,0px));font-family:var(--ts-font);color:var(--ts-ink2)}
.ts-sep__line{display:block;flex:1 1 0;min-width:var(--sep-min);height:2px;background:var(--sep-c);scale:1 var(--sep-s);transform-origin:left top}
.ts-sep:not(.has-label) .ts-sep__line{min-width:0}
.ts-sep__line--a{transform-origin:right top}
.ts-sep__label{flex:0 1 auto;min-width:0;padding:0 12px;font-size:12px;font-weight:500;line-height:16px;letter-spacing:.01em;color:var(--ts-ink2);
  text-align:center;overflow-wrap:anywhere;text-wrap:balance}
.ts-sep[data-align=start] .ts-sep__label{padding-inline-start:0;text-align:start}
.ts-sep[data-align=end] .ts-sep__label{padding-inline-end:0;text-align:end}
.ts-sep[data-kind=dashed]{--sep-c:color-mix(in srgb,var(--ts-ink) 26%,transparent)}
.ts-sep[data-kind=dashed] .ts-sep__line{background:repeating-linear-gradient(to right,var(--sep-c) 0 4px,transparent 4px 8px)}
.ts-sep[data-kind=fade] .ts-sep__line{-webkit-mask-image:linear-gradient(to right,transparent,var(--ts-ink) 30%,var(--ts-ink) 70%,transparent);mask-image:linear-gradient(to right,transparent,var(--ts-ink) 30%,var(--ts-ink) 70%,transparent)}
.ts-sep[data-kind=fade] .ts-sep__line--a{-webkit-mask-image:linear-gradient(to right,transparent,var(--ts-ink) 75%);mask-image:linear-gradient(to right,transparent,var(--ts-ink) 75%)}
.ts-sep[data-kind=fade] .ts-sep__line--b{-webkit-mask-image:linear-gradient(to left,transparent,var(--ts-ink) 75%);mask-image:linear-gradient(to left,transparent,var(--ts-ink) 75%)}
.ts-sep:dir(rtl) .ts-sep__line{transform-origin:right top}
.ts-sep:dir(rtl) .ts-sep__line--a{transform-origin:left top}
.ts-sep[data-kind=fade]:dir(rtl) .ts-sep__line--a{-webkit-mask-image:linear-gradient(to left,transparent,var(--ts-ink) 75%);mask-image:linear-gradient(to left,transparent,var(--ts-ink) 75%)}
.ts-sep[data-kind=fade]:dir(rtl) .ts-sep__line--b{-webkit-mask-image:linear-gradient(to right,transparent,var(--ts-ink) 75%);mask-image:linear-gradient(to right,transparent,var(--ts-ink) 75%)}
.ts-sep[data-o=v]{display:inline-flex;flex-direction:column;vertical-align:middle;min-height:16px;min-width:0}
.ts-sep:where([data-o=v]){margin-inline:var(--sep-space,16px);margin-block:var(--sep-inset,0px);width:auto}
.ts-sep[data-o=v] .ts-sep__line{flex:1 1 0;width:2px;height:auto;min-width:0;min-height:8px;scale:var(--sep-s) 1;transform-origin:left top}
.ts-sep[data-o=v] .ts-sep__line--a{transform-origin:left bottom}
.ts-sep[data-o=v] .ts-sep__label{padding:6px 0}
.ts-sep[data-o=v][data-align=start] .ts-sep__label{padding-top:0}
.ts-sep[data-o=v][data-align=end] .ts-sep__label{padding-bottom:0}
.ts-sep[data-o=v][data-kind=dashed] .ts-sep__line{background:repeating-linear-gradient(to bottom,var(--sep-c) 0 4px,transparent 4px 8px)}
.ts-sep[data-o=v][data-kind=fade] .ts-sep__line{-webkit-mask-image:linear-gradient(to bottom,transparent,var(--ts-ink) 30%,var(--ts-ink) 70%,transparent);mask-image:linear-gradient(to bottom,transparent,var(--ts-ink) 30%,var(--ts-ink) 70%,transparent)}
.ts-sep[data-o=v][data-kind=fade] .ts-sep__line--a{-webkit-mask-image:linear-gradient(to bottom,transparent,var(--ts-ink) 75%);mask-image:linear-gradient(to bottom,transparent,var(--ts-ink) 75%)}
.ts-sep[data-o=v][data-kind=fade] .ts-sep__line--b{-webkit-mask-image:linear-gradient(to top,transparent,var(--ts-ink) 75%);mask-image:linear-gradient(to top,transparent,var(--ts-ink) 75%)}
.ts-sep-demo{box-sizing:border-box;width:100%;max-width:380px;padding:22px 22px 14px;border-radius:var(--ts-radius-lg);background:var(--ts-surface);box-shadow:inset 0 0 0 1px var(--ts-line);
  font-family:var(--ts-font);color:var(--ts-ink)}
.ts-sep-demo__title{margin:0 0 4px;font-size:17px;font-weight:640;letter-spacing:-.015em}
.ts-sep-demo__sub{margin:0 0 18px;font-size:13px;line-height:1.45;color:var(--ts-ink2)}
.ts-sep-demo__stack{display:flex;flex-direction:column;gap:8px}
.ts-sep-demo__btn{box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:8px;height:42px;padding:0 16px;border-radius:var(--ts-radius-md);
  font-size:14px;font-weight:550;letter-spacing:-.01em;background:var(--ts-surface2);color:var(--ts-ink);box-shadow:inset 0 0 0 1px var(--ts-line)}
.ts-sep-demo__btn.is-primary{background:var(--ts-accent);color:var(--ts-accent-ink);box-shadow:none}
.ts-sep-demo__lab{font-size:13px;font-weight:550}
.ts-sep-demo__input{box-sizing:border-box;display:flex;align-items:center;height:48px;padding:0 14px;border-radius:var(--ts-radius-md);font-size:15px;color:var(--ts-ink2);background:var(--ts-surface);box-shadow:inset 0 0 0 1px var(--ts-line)}
.ts-sep-demo__foot{display:flex;align-items:center;justify-content:center;gap:0}
.ts-sep-demo__link{display:inline-flex;align-items:center;height:32px;padding:0 4px;font-size:13px;color:var(--ts-ink2)}
@media (max-width:640px),(pointer:coarse){
  .ts-sep-demo__btn{height:44px}
  .ts-sep-demo__input{height:52px;font-size:16px}
  .ts-sep-demo__link{font-size:14px}
}
`;U("ts-sep",q);const D={duration:.42,ease:"cubic-bezier(.22,.8,.24,1)"},W=m=>typeof m=="number"?m+"px":m,G=()=>()=>{},J=()=>!1,K=()=>!0,y=n.forwardRef(function({orientation:i="horizontal",kind:a="line",label:t="",align:d="center",inset:g=0,spacing:_=16,decorative:j=!0,draw:x=!0,demo:u=!1,forceState:E,className:k,style:r,...f},c){const o=M("ts-sep",q);return u&&(t===""||t==null)?e.jsxs(e.Fragment,{children:[o,e.jsx(V,{ref:c,kind:a,draw:x,className:k,style:r,rest:f})]}):e.jsxs(e.Fragment,{children:[o,e.jsx(Q,{ref:c,orientation:i,kind:a,label:t,align:d,inset:g,spacing:_,decorative:j,draw:x,className:k,style:r,rest:f})]})}),Q=n.forwardRef(function({orientation:i,kind:a,label:t,align:d,inset:g,spacing:_,decorative:j,draw:x,className:u,style:E,rest:k},r){const f=P(),c=i==="vertical",o=t!==""&&t!==null&&t!==void 0&&t!==!1,z=d==="start"||d==="end"?d:"center",N=n.useRef(null),A=n.useCallback(s=>{N.current=s,typeof r=="function"?r(s):r&&(r.current=s)},[r]),F=n.useSyncExternalStore(G,J,K),H=n.useRef(F),p=n.useRef("idle"),S=()=>{const s=N.current;return s?{lines:[...s.querySelectorAll(":scope > .ts-sep__line")],text:s.querySelector(":scope > .ts-sep__label")}:{lines:[],text:null}},C=()=>{const{lines:s,text:v}=S();s.forEach(b=>{b.style.transform=""}),v&&(v.style.opacity=""),p.current="drawn"};T(()=>{const s=N.current;if(!s||!x||f||typeof IntersectionObserver>"u"){p.current="drawn";return}if(H.current){const l=s.getBoundingClientRect();if(l.bottom>0&&l.top<window.innerHeight&&l.right>0&&l.left<window.innerWidth){p.current="drawn";return}}const{lines:v,text:b}=S(),I=c?"scaleY(0)":"scaleX(0)";v.forEach(l=>{l.style.transform=I}),b&&(b.style.opacity="0"),p.current="waiting";const R=new IntersectionObserver(l=>{if(!l.some(w=>w.isIntersecting)||p.current!=="waiting")return;R.disconnect(),p.current="drawn";const h=S(),Y=c?"scaleY(1)":"scaleX(1)",B=h.text?60:0;h.text&&(h.text.animate({opacity:[0,1]},{duration:240,easing:"ease-out",fill:"backwards"}),h.text.style.opacity=""),h.lines.forEach(w=>{w.animate({transform:[I,Y]},{duration:D.duration*1e3,delay:B,easing:D.ease,fill:"backwards"}),w.style.transform=""})},{threshold:.01});return R.observe(s),()=>{R.disconnect(),p.current==="waiting"&&C()}},[]),n.useEffect(()=>{(f||!x)&&p.current==="waiting"&&C()},[f,x]);const L=g===!0?"16px":W(g||0),O={"--sep-space":W(_),"--sep-inset":L},X=j?{role:"none","aria-hidden":!0}:{role:"separator","aria-orientation":c?"vertical":"horizontal","aria-label":typeof t=="string"&&t?t:void 0};return e.jsxs("div",{ref:A,className:"ts-sep"+(o?" has-label":"")+(u?" "+u:""),"data-o":c?"v":"h","data-kind":a==="dashed"||a==="fade"?a:"line","data-align":z,style:{...O,...E},...X,...k,children:[(!o||z!=="start")&&e.jsx("span",{className:"ts-sep__line"+(o?" ts-sep__line--a":"")}),o&&e.jsx("span",{className:"ts-sep__label",children:t}),o&&z!=="end"&&e.jsx("span",{className:"ts-sep__line ts-sep__line--b"})]})}),V=n.forwardRef(function({kind:i,draw:a,className:t,style:d,rest:g},_){return e.jsxs("div",{ref:_,className:"ts-sep-demo"+(t?" "+t:""),style:d,...g,children:[e.jsx("h3",{className:"ts-sep-demo__title",children:"Sign in to your workspace"}),e.jsx("p",{className:"ts-sep-demo__sub",children:"Use the passkey on this device, or get a link by email."}),e.jsxs("div",{className:"ts-sep-demo__stack",children:[e.jsx("span",{className:"ts-sep-demo__btn is-primary",children:"Continue with passkey"}),e.jsx("span",{className:"ts-sep-demo__btn",children:"Continue with single sign-on"})]}),e.jsx(y,{label:"or",kind:i,draw:a,spacing:18}),e.jsxs("div",{className:"ts-sep-demo__stack",children:[e.jsx("span",{className:"ts-sep-demo__lab",children:"Work email"}),e.jsx("span",{className:"ts-sep-demo__input",children:"you@company.example"}),e.jsx("span",{className:"ts-sep-demo__btn",children:"Email me a sign-in link"})]}),e.jsx(y,{kind:i,draw:a,spacing:18}),e.jsxs("div",{className:"ts-sep-demo__foot",children:[e.jsx("span",{className:"ts-sep-demo__link",children:"Help"}),e.jsx(y,{orientation:"vertical",kind:i,draw:a,spacing:10,inset:8}),e.jsx("span",{className:"ts-sep-demo__link",children:"Privacy"}),e.jsx(y,{orientation:"vertical",kind:i,draw:a,spacing:10,inset:8}),e.jsx("span",{className:"ts-sep-demo__link",children:"Create an account"})]})]})});export{y as Separator};
