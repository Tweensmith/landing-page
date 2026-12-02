import{r as N,v as R,u as z,M as E,j as t,E as M}from"./index-CNkxpqS2.js";const f={label:"Loading"},k=`
.ts-ld{display:inline-grid;place-items:center;width:var(--ld-s);height:var(--ld-s);color:var(--tone);position:relative}
.ts-ld *{box-sizing:border-box}
.ts-ld-grid{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;font-family:var(--ts-font)}
.ts-ld-cell{display:flex;flex-direction:column;align-items:center;gap:12px;width:104px;padding:22px 0 14px;border-radius:var(--ts-radius-lg);background:var(--ts-surface);box-shadow:inset 0 0 0 1px var(--ts-line)}
.ts-ld-cell span.ts-ld-name{font-family:var(--ts-font-mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--ts-ink2)}

/* orbit: two satellites on tilted paths around a still core */
.ts-ld--orbit .core{width:22%;height:22%;border-radius:99px;background:currentColor}
.ts-ld--orbit .path{position:absolute;inset:6%;border-radius:99px;border:1.5px solid color-mix(in srgb,currentColor 30%,transparent);animation:ts-ld-rot calc(var(--ld-d) * 1.4) linear infinite}
.ts-ld--orbit .path.b{inset:20%;animation-duration:calc(var(--ld-d) * .9);animation-direction:reverse}
.ts-ld--orbit .path::after{content:"";position:absolute;top:-6%;left:50%;width:16%;height:16%;margin-left:-8%;border-radius:99px;background:currentColor}
.ts-ld--orbit .path.b::after{width:20%;height:20%;margin-left:-10%;top:-10%}

/* pulse: rings that bloom out of the centre and fade */
.ts-ld--pulse span{position:absolute;inset:0;border-radius:99px;border:2px solid currentColor;opacity:0;animation:ts-ld-bloom calc(var(--ld-d) * 1.6) cubic-bezier(.2,.6,.3,1) infinite}
.ts-ld--pulse span:nth-child(2){animation-delay:calc(var(--ld-d) * .53)}
.ts-ld--pulse span:nth-child(3){animation-delay:calc(var(--ld-d) * 1.06)}
.ts-ld--pulse::after{content:"";width:18%;height:18%;border-radius:99px;background:currentColor}

/* bars: an equaliser with staggered heights */
.ts-ld--bars{display:flex;align-items:center;justify-content:center;gap:9%}
.ts-ld--bars span{width:11%;height:70%;border-radius:99px;background:currentColor;animation:ts-ld-eq var(--ld-d) ease-in-out infinite}
.ts-ld--bars span:nth-child(2){animation-delay:calc(var(--ld-d) * -.8)}
.ts-ld--bars span:nth-child(3){animation-delay:calc(var(--ld-d) * -.6)}
.ts-ld--bars span:nth-child(4){animation-delay:calc(var(--ld-d) * -.4)}
.ts-ld--bars span:nth-child(5){animation-delay:calc(var(--ld-d) * -.2)}

/* dots: a travelling hop, like someone typing */
.ts-ld--dots{display:flex;align-items:center;justify-content:center;gap:10%}
.ts-ld--dots span{width:17%;height:17%;border-radius:99px;background:currentColor;animation:ts-ld-hop var(--ld-d) cubic-bezier(.45,0,.55,1) infinite}
.ts-ld--dots span:nth-child(2){animation-delay:calc(var(--ld-d) * .15)}
.ts-ld--dots span:nth-child(3){animation-delay:calc(var(--ld-d) * .3)}

/* ring: a tapered arc chasing its tail */
.ts-ld--ring span{position:absolute;inset:8%;border-radius:99px;
  background:conic-gradient(from 0deg,transparent 0 12%,currentColor 100%);
  -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - var(--ld-t)),black calc(100% - var(--ld-t) + 1px));
  mask:radial-gradient(farthest-side,transparent calc(100% - var(--ld-t)),black calc(100% - var(--ld-t) + 1px));
  animation:ts-ld-rot calc(var(--ld-d) * .9) linear infinite}
.ts-ld--ring span::after{content:"";position:absolute;top:0;left:50%;width:var(--ld-t);height:var(--ld-t);margin-left:calc(var(--ld-t) / -2);border-radius:99px;background:currentColor}

@keyframes ts-ld-rot{to{transform:rotate(360deg)}}
@keyframes ts-ld-bloom{0%{transform:scale(.2);opacity:.9}100%{transform:scale(1);opacity:0}}
@keyframes ts-ld-eq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
@keyframes ts-ld-hop{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-70%);opacity:1}}
@keyframes ts-ld-fade{0%,100%{opacity:.35}50%{opacity:1}}
.ts-ld.is-calm *,.ts-ld.is-calm::after{animation:ts-ld-fade 1.6s ease-in-out infinite !important;transform:none !important}
.ts-ld.is-calm.ts-ld--pulse span{opacity:.3}
@media (prefers-reduced-motion:reduce){.ts-ld *,.ts-ld::after{animation:ts-ld-fade 1.6s ease-in-out infinite !important;transform:none !important}.ts-ld--pulse span{opacity:.3}}
.ts-ld-wrap{display:inline-flex;align-items:center;gap:.6em;font-family:var(--ts-font);font-size:13px;color:var(--ts-ink2)}
.ts-ld-wrap--below{flex-direction:column;gap:8px}
@media (max-width:640px){.ts-ld-cell span.ts-ld-name{font-size:11px}}
`;M("ts-loader",k);const v={accent:"var(--ts-accent)",ink:"var(--ts-ink)",muted:"var(--ts-ink2)",success:"var(--ts-success)",danger:"var(--ts-danger)"},y={sm:20,md:40,lg:64},Y=["orbit","pulse","bars","dots","ring"],w={orbit:0,pulse:3,bars:5,dots:3,ring:1};function $({kind:d,size:s,speed:r,tone:e,calm:n}){const a=w[d]===void 0?"ring":d;return t.jsx("span",{className:`ts-ld ts-ld--${a}${n?" is-calm":""}`,"aria-hidden":!0,style:{"--ld-s":s+"px","--ld-d":r+"s","--ld-t":Math.max(2,Math.round(s*.1))+"px","--tone":v[e]??v.accent},children:a==="orbit"?t.jsxs(t.Fragment,{children:[t.jsx("span",{className:"path"}),t.jsx("span",{className:"path b"}),t.jsx("span",{className:"core"})]}):Array.from({length:w[a]},(c,o)=>t.jsx("span",{},o))})}function j({kind:d,size:s,speed:r,tone:e,calm:n,label:a,showLabel:c,labelPosition:o,className:i,style:p,rest:h,innerRef:m}){const l=!!a;return t.jsxs("span",{ref:m,className:"ts-ld-wrap"+(o==="below"?" ts-ld-wrap--below":"")+(i?" "+i:""),role:l?"status":void 0,"aria-hidden":l?void 0:!0,style:p,...h,children:[t.jsx($,{kind:d,size:s,speed:r,tone:e,calm:n}),l&&(c?t.jsx("span",{className:"ts-ld-label",children:a}):t.jsx("span",{className:"ts-sr",children:a}))]})}const A=N.forwardRef(function({kind:s="ring",size:r="md",speed:e=1,tone:n="accent",label:a=f.label,showLabel:c=!1,labelPosition:o="end",className:i,style:p,forceState:h,...m},l){const g=R("ts-loader",k),C=z(),S=E("loader",f);a===f.label&&(a=S("label"));const b=!!C,x=typeof r=="number"?r:y[r]??y.md;return s!=="all"?t.jsxs(t.Fragment,{children:[g,t.jsx(j,{innerRef:l,kind:s,size:x,speed:e,tone:n,calm:b,label:a,showLabel:c,labelPosition:o,className:i,style:p,rest:m})]}):t.jsxs(t.Fragment,{children:[g,t.jsx("div",{ref:l,className:"ts-ld-grid"+(i?" "+i:""),style:p,...m,children:Y.map(u=>t.jsxs("div",{className:"ts-ld-cell",children:[t.jsx(j,{kind:u,size:x,speed:e,tone:n,calm:b,label:a?`${a} (${u})`:""}),t.jsx("span",{className:"ts-ld-name","aria-hidden":!0,children:u})]},u))})]})});export{A as Loader};
