import{r as x,E as O,M as A,u as C,j as t,ar as S,m as j,U as M,v as V,f as L}from"./index-NVUHXbs7.js";const I=`
.ts-chart{position:relative;display:flex;flex-direction:column;gap:14px;min-width:0;padding:18px 20px 16px;border-radius:var(--ts-radius-lg);background:var(--ts-surface);box-shadow:inset 0 0 0 1px var(--ts-line),var(--ts-shadow);color:var(--ts-ink);font-family:var(--ts-font)}
.ts-chart__head{display:flex;align-items:flex-start;gap:12px}
.ts-chart__titles{min-width:0;margin-right:auto}
.ts-chart__title{margin:0;font-size:14px;font-weight:600;letter-spacing:-0.01em}
.ts-chart__sub{margin:3px 0 0;font-size:13px;color:var(--ts-ink2)}
.ts-chart__body{position:relative;min-width:0}
.ts-seg{display:inline-flex;padding:2px;border-radius:99px;background:var(--ts-surface2);flex:none}
.ts-seg button{all:unset;position:relative;height:24px;padding:0 10px;border-radius:99px;font-size:12px;font-weight:600;color:var(--ts-ink2);cursor:pointer;white-space:nowrap}
.ts-seg button[aria-pressed=true]{color:var(--ts-ink)}
.ts-seg button:focus-visible{outline:2px solid var(--ts-focus);outline-offset:1px}
.ts-seg__pill{position:absolute;inset:0;border-radius:99px;background:var(--ts-surface);box-shadow:0 1px 2px color-mix(in srgb,var(--ts-black) 12%,transparent),inset 0 0 0 1px var(--ts-line)}
.ts-seg__label{position:relative}
.ts-legend{display:flex;flex-wrap:wrap;gap:4px 14px;margin:0;padding:0;list-style:none}
.ts-legend button{all:unset;display:inline-flex;align-items:center;gap:7px;padding:3px 0;font-size:12px;color:var(--ts-ink2);cursor:pointer;transition:opacity .2s}
.ts-legend button[aria-pressed=false]{opacity:.42}
.ts-legend button:hover{color:var(--ts-ink)}
.ts-legend button:focus-visible{outline:2px solid var(--ts-focus);outline-offset:2px;border-radius:4px}
.ts-key{flex:none;display:inline-block}
.ts-key[data-k=rect]{width:10px;height:10px;border-radius:3px}
.ts-key[data-k=line]{width:14px;height:2px;border-radius:2px}
.ts-key[data-k=dot]{width:8px;height:8px;border-radius:99px}
.ts-chart-tip{position:absolute;z-index:20;pointer-events:none;min-width:132px;padding:9px 11px 10px;border-radius:12px;background:color-mix(in srgb,var(--ts-surface) 88%,transparent);backdrop-filter:blur(14px) saturate(1.4);-webkit-backdrop-filter:blur(14px) saturate(1.4);box-shadow:inset 0 0 0 1px var(--ts-line),0 12px 32px -10px color-mix(in srgb,var(--ts-black) 35%,transparent);font-size:12px}
.ts-chart-tip__title{margin-bottom:6px;font-size:11px;font-weight:600;color:var(--ts-ink2);letter-spacing:.01em}
.ts-chart-tip__row{display:grid;grid-template-columns:14px 1fr auto;align-items:center;gap:8px;line-height:1.7}
.ts-chart-tip__row .ts-key{width:12px}
.ts-chart-tip__label{color:var(--ts-ink2);white-space:nowrap}
.ts-chart-tip__value{font-weight:650;font-variant-numeric:tabular-nums;color:var(--ts-ink);text-align:right}
.ts-axis-t{font-family:var(--ts-font);font-size:11px;fill:var(--ts-ink3);font-variant-numeric:tabular-nums}
.ts-ctable{width:100%;border-collapse:collapse;font-size:13px}
.ts-ctable th{position:sticky;top:0;padding:7px 10px;text-align:left;font-weight:600;font-size:12px;color:var(--ts-ink2);background:var(--ts-surface);border-bottom:1px solid var(--ts-line)}
.ts-ctable td{padding:7px 10px;border-bottom:1px solid var(--ts-line);font-variant-numeric:tabular-nums}
.ts-ctable td[data-num],.ts-ctable th[data-num]{text-align:right}
.ts-ctable__wrap{max-height:var(--ct-h,260px);overflow:auto;border-radius:var(--ts-radius-md)}
@media (max-width:640px),(pointer:coarse){
  .ts-chart{padding:16px 14px 14px}
  .ts-chart__head{flex-wrap:wrap}
  .ts-seg button{height:32px;padding:0 12px;font-size:12px}
  .ts-seg button::after{content:"";position:absolute;inset:-6px 0}
  .ts-legend{gap:2px 14px}
  .ts-legend button{min-height:36px;font-size:13px}
}
.ts-chart :focus-visible:not(svg *){outline:2px solid var(--ts-focus);outline-offset:2px}
.ts-chart__plot[data-hidden=true]{position:absolute;inset:0 0 auto 0;visibility:hidden;pointer-events:none}
.ts-chart__head[data-switch=true]{min-height:28px}
.ts-chart__legend[data-hidden=true]{visibility:hidden;pointer-events:none}
.ts-legend button{position:relative}
.ts-seg[data-size=md] button{height:32px;padding:0 14px;font-size:13px}
.ts-seg[data-size=lg] button{height:36px;padding:0 14px;font-size:14px}
.ts-seg[data-fill=true]{display:flex}
.ts-seg[data-fill=true] button{flex:1;text-align:center}
.ts-seg button:disabled{cursor:default;opacity:.45}
.ts-seg[aria-disabled=true]{opacity:.55}
.ts-chart-msg{display:grid;place-items:center;align-content:center;gap:6px;box-sizing:border-box;width:100%;height:100%;padding:16px;text-align:center}
.ts-chart-msg b{font-size:14px;font-weight:620;color:var(--ts-ink)}
.ts-chart-msg span{max-width:320px;font-size:13px;line-height:1.5;color:var(--ts-ink2)}
.ts-chart-msg[data-kind=error] b{color:var(--ts-danger,var(--ts-ink))}
.ts-chart-msg button{all:unset;position:relative;margin-top:4px;display:inline-flex;align-items:center;height:28px;padding:0 12px;border-radius:99px;font-size:12px;font-weight:600;color:var(--ts-ink);background:var(--ts-surface2);cursor:pointer}
.ts-chart-msg button:hover{background:color-mix(in srgb,var(--ts-ink) 10%,var(--ts-surface2))}
.ts-chart-msg button:focus-visible{outline:2px solid var(--ts-focus);outline-offset:2px}
.ts-chart[aria-disabled=true] .ts-chart__body{opacity:.55;pointer-events:none}
@media (max-width:640px),(pointer:coarse){
  .ts-chart__head[data-switch=true]{min-height:36px}
  .ts-legend button::after{content:"";position:absolute;inset:-4px 0}
  .ts-seg[data-size=md] button{height:40px;padding:0 14px;font-size:14px}
  .ts-seg[data-size=md] button::after{inset:-2px 0}
  .ts-seg[data-size=lg] button{height:44px;padding:0 12px;font-size:14px}
  .ts-seg[data-size=lg] button::after{inset:0}
  .ts-chart-msg button{height:36px}
  .ts-chart-msg button::after{content:"";position:absolute;inset:-4px 0}
}
`;O("ts-chart",I);const P=()=>V("ts-chart",I),B=n=>`var(--ts-series-${Math.min(n,7)+1})`;function G(n,{compact:a=!1,currency:l,percent:r=!1,decimals:s,signed:e=!1,locale:i="en-US"}={}){if(n==null||Number.isNaN(n))return"–";const o={maximumFractionDigits:s??(r||a?1:2),...s!=null?{minimumFractionDigits:s}:{}};return a&&Math.abs(n)>=1e4&&(o.notation="compact"),l&&(o.style="currency",o.currency=l),r&&(o.style="percent"),e&&(o.signDisplay="exceptZero"),new Intl.NumberFormat(i,o).format(n)}function J(n,{once:a=!0,amount:l=.3}={}){const[r,s]=x.useState(!1);return x.useEffect(()=>{const e=n.current;if(!e||typeof IntersectionObserver>"u"){s(!0);return}const i=new IntersectionObserver(([o])=>{o.isIntersecting?(s(!0),a&&i.disconnect()):a||s(!1)},{threshold:l});return i.observe(e),()=>i.disconnect()},[]),r}function W(n,a,l){const[r,s]=x.useState(a),e=n!==void 0,i=e?n:r,o=x.useRef(i);o.current=i;const m=x.useCallback((h,...f)=>{const g=typeof h=="function"?h(o.current):h;e||s(g),l?.(g,...f)},[e,l]);return[i,m]}function H({caption:n,columns:a,rows:l}){return t.jsx("div",{className:"ts-sr",children:t.jsxs("table",{children:[n&&t.jsx("caption",{children:n}),t.jsx("thead",{children:t.jsx("tr",{children:a.map(r=>t.jsx("th",{scope:"col",children:typeof r.label=="string"?r.label:r.key},r.key))})}),t.jsx("tbody",{children:l.map((r,s)=>t.jsx("tr",{children:a.map((e,i)=>{const o=e.format?e.format(r[e.key],r):r[e.key];return i===0?t.jsx("th",{scope:"row",children:o},e.key):t.jsx("td",{children:o},e.key)})},s))})]})})}function U({options:n,value:a,onChange:l,label:r,size:s="sm",fill:e=!1,disabled:i=!1,className:o="",style:m,"aria-label":h,...f}){const g=C(),v=x.useRef(null),[y,w]=x.useState(null);return L(()=>{const d=()=>{const p=v.current?.querySelector('button[aria-pressed="true"]');p&&w(b=>b&&b.x===p.offsetLeft&&b.w===p.offsetWidth?b:{x:p.offsetLeft,w:p.offsetWidth})};d();const c=typeof ResizeObserver<"u"?new ResizeObserver(d):null;return c?.observe(v.current),()=>c?.disconnect()},[a,n.length]),t.jsxs("div",{ref:v,className:"ts-seg"+(o?" "+o:""),role:"group","aria-label":h??r,"aria-disabled":i||void 0,"data-size":s!=="sm"?s:void 0,"data-fill":e||void 0,style:{position:"relative",...m},...f,children:[y&&t.jsx(j.span,{className:"ts-seg__pill","aria-hidden":!0,initial:!1,animate:{x:y.x,width:y.w},transition:g?{duration:0}:{type:"spring",stiffness:520,damping:38},style:{inset:"2px auto 2px 0",left:0}}),n.map(d=>{const c=typeof d=="string"?d:d.value,p=typeof d=="string"?d:d.label;return t.jsx("button",{type:"button","aria-pressed":a===c,disabled:i||typeof d=="object"&&d.disabled||void 0,onClick:()=>l(c),children:t.jsx("span",{className:"ts-seg__label",children:p})},c)})]})}function q({caption:n,columns:a,rows:l,maxHeight:r=260}){return t.jsx("div",{className:"ts-ctable__wrap",style:{"--ct-h":r+"px"},tabIndex:0,role:"region","aria-label":n,children:t.jsxs("table",{className:"ts-ctable",children:[t.jsx("caption",{className:"ts-sr",children:n}),t.jsx("thead",{children:t.jsx("tr",{children:a.map(s=>t.jsx("th",{scope:"col","data-num":s.num||void 0,children:s.label},s.key))})}),t.jsx("tbody",{children:l.map((s,e)=>t.jsx("tr",{children:a.map(i=>t.jsx("td",{"data-num":i.num||void 0,children:i.format?i.format(s[i.key],s):s[i.key]},i.key))},e))})]})})}const Z={view:"View",chart:"Chart",table:"Table"};x.forwardRef(function({title:a,subtitle:l,actions:r,legend:s,table:e,footer:i,children:o,style:m,className:h="",summary:f,srTable:g=!1,view:v,defaultView:y="chart",onViewChange:w,viewSwitch:d=!0,disabled:c=!1,labels:p,"aria-label":b,...R},T){const D=P(),_=A("chart",Z,p),k=C(),[z,E]=W(v,y,w),u=z==="table"&&!!e,N="ts-cs"+x.useId().replace(/:/g,""),F=!!e&&d;return t.jsxs(t.Fragment,{children:[D,t.jsxs("section",{ref:T,className:"ts-chart "+h,style:m,"aria-label":b??(typeof a=="string"&&a?a:void 0),"aria-describedby":f?N:void 0,"aria-disabled":c||void 0,...R,children:[(a||r||e)&&t.jsxs("header",{className:"ts-chart__head","data-switch":!!e||void 0,children:[t.jsxs("div",{className:"ts-chart__titles",children:[a&&t.jsx("h3",{className:"ts-chart__title",children:a}),l&&t.jsx("p",{className:"ts-chart__sub",children:l})]}),r,F&&t.jsx(U,{label:_("view"),disabled:c,options:[{value:"chart",label:_("chart")},{value:"table",label:_("table")}],value:z,onChange:E})]}),f&&t.jsx("p",{id:N,className:"ts-sr",children:f}),s&&t.jsx("div",{className:"ts-chart__legend","data-hidden":u||void 0,"aria-hidden":u||void 0,...S(u),children:s}),t.jsxs("div",{className:"ts-chart__body",...S(c),children:[t.jsx(j.div,{className:"ts-chart__plot","data-hidden":u,"aria-hidden":u||void 0,initial:!1,animate:{opacity:u?0:1},transition:{duration:k?.01:.18},children:o}),t.jsx(M,{initial:!1,children:u&&t.jsx(j.div,{initial:{opacity:0,y:k?0:4},animate:{opacity:1,y:0},exit:{opacity:0,transition:{duration:.01}},transition:{duration:k?.01:.18},children:t.jsx(q,{...e})},"table")}),g&&e&&e.rows?.length>0&&!u&&t.jsx(H,{...e})]}),i]})]})});export{G as f,B as s,J as u};
