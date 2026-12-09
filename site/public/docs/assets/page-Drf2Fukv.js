import{r as n,E as c,j as e,I as g,v as f}from"./index-NVUHXbs7.js";import"./art-DWKajoLv.js";const l=`
.ts-page{position:relative;width:min(var(--pg-w,900px),100%);height:var(--pg-h,540px);display:flex;flex-direction:column;border-radius:calc(var(--ts-radius-lg) + 4px);overflow:hidden;
  background:var(--ts-bg);box-shadow:0 0 0 1px var(--ts-line),0 30px 80px -40px color-mix(in srgb,var(--ts-bg) 60%,var(--ts-black) 40%);font-family:var(--ts-font);color:var(--ts-ink);isolation:isolate}
.ts-page__chrome{flex:none;display:flex;align-items:center;gap:12px;height:36px;padding:0 14px;background:var(--ts-surface);border-bottom:1px solid var(--ts-line)}
.ts-page__dots{display:flex;gap:6px}
.ts-page__dots i{width:10px;height:10px;border-radius:99px;background:var(--ts-surface2);box-shadow:inset 0 0 0 1px var(--ts-line)}
.ts-page__url{flex:1;max-width:340px;margin:0 auto;height:22px;display:flex;align-items:center;justify-content:center;gap:6px;border-radius:7px;font-size:12px;color:var(--ts-ink2);background:var(--ts-surface2);overflow:hidden;white-space:nowrap;padding:0 8px;box-sizing:border-box}
.ts-page__url svg{flex:none}
.ts-page__url span{min-width:0;overflow:hidden;text-overflow:ellipsis}
.ts-page__end{width:46px}
.ts-page__scroll{position:relative;flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain}
.ts-page__scroll:focus-visible{outline:2px solid var(--ts-focus);outline-offset:-2px}
.ts-land{display:flex;flex-direction:column;gap:56px;padding:0 clamp(16px,5%,48px) 64px}
.ts-land__hero{display:grid;gap:18px;justify-items:center;text-align:center;padding-top:calc(var(--land-top,64px) + 56px)}
.ts-land__eyebrow{font-family:var(--ts-font-mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--ts-ink2)}
.ts-land__h1{margin:0;max-width:16ch;font-size:clamp(30px,6vw,52px);line-height:1.02;letter-spacing:-0.035em;font-weight:680}
.ts-land__lede{margin:0;max-width:46ch;font-size:15px;line-height:1.55;color:var(--ts-ink2)}
.ts-land__art{width:100%;aspect-ratio:16/7;border-radius:calc(var(--ts-radius-lg) + 2px);overflow:hidden}
.ts-land__cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px}
.ts-land__card{display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:var(--ts-radius-lg);background:var(--ts-surface);box-shadow:inset 0 0 0 1px var(--ts-line)}
.ts-land__card b{font-size:15px;font-weight:620}
.ts-land__card p{margin:0;font-size:13px;line-height:1.5;color:var(--ts-ink2)}
.ts-land__ico{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:var(--ts-surface2);color:var(--ts-accent)}
.ts-land__row{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;align-items:center}
.ts-land__row h2{margin:0 0 10px;font-size:26px;letter-spacing:-0.025em;line-height:1.1}
.ts-land__row p{margin:0;font-size:14px;line-height:1.6;color:var(--ts-ink2)}
.ts-land__tile{aspect-ratio:4/3;border-radius:var(--ts-radius-lg);overflow:hidden}
`;c("ts-page",l);const h=()=>f("ts-page",l);n.forwardRef(function({url:r="northwind.example",width:s,height:a,children:t,label:i="Demo page",onScroll:p},d){const x=h();return e.jsxs(e.Fragment,{children:[x,e.jsxs("div",{className:"ts-page",style:{"--pg-w":s?s+"px":void 0,"--pg-h":a?a+"px":void 0},children:[e.jsxs("div",{className:"ts-page__chrome","aria-hidden":!0,children:[e.jsxs("span",{className:"ts-page__dots",children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]}),e.jsxs("span",{className:"ts-page__url",children:[e.jsx(g,{name:"lock",size:11}),e.jsx("span",{children:r})]}),e.jsx("span",{className:"ts-page__end"})]}),e.jsx("div",{ref:d,className:"ts-page__scroll",tabIndex:0,role:"region","aria-label":i,onScroll:p,children:t})]})]})});function _(o){const[r,s]=n.useState(0);return n.useEffect(()=>{const a=o.current;if(!a)return;const t=new ResizeObserver(([i])=>s(i.contentRect.width));return t.observe(a),()=>t.disconnect()},[]),r}export{_ as u};
