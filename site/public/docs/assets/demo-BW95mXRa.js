import{E as z,r as l,v as S,j as e,I as D,an as E}from"./index-NVUHXbs7.js";import{Kbd as i}from"./kbd-u1GSeNvE.js";const k=`
.ts-kbd-demo{box-sizing:border-box;width:100%;max-width:560px;padding:20px 20px 16px;border-radius:var(--ts-radius-lg);background:var(--ts-surface);
  box-shadow:inset 0 0 0 1px var(--ts-line);font-family:var(--ts-font);color:var(--ts-ink)}
.ts-kbd-demo__head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.ts-kbd-demo__eyebrow{margin:0 0 4px;font-size:12px;font-weight:560;color:var(--ts-ink2)}
.ts-kbd-demo__title{margin:0;font-size:17px;font-weight:640;letter-spacing:-.015em;line-height:1.25}
.ts-kbd-demo__count{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:6px;padding-top:2px;font-size:13px;color:var(--ts-ink2);font-variant-numeric:tabular-nums}
.ts-kbd-demo__count b{color:var(--ts-ink);font-weight:620}
.ts-kbd-demo__pips{display:flex;gap:3px}
.ts-kbd-demo__pip{width:14px;height:3px;border-radius:2px;background:var(--ts-line);transition:background-color .3s ease}
.ts-kbd-demo__pip.is-on{background:var(--ts-accent)}
.ts-kbd-demo__lead{margin:12px 0 4px;font-size:14px;line-height:1.5;color:var(--ts-ink2)}
.ts-kbd-demo__list{list-style:none;margin:10px 0 0;padding:0}
.ts-kbd-demo__row{display:flex;align-items:center;gap:14px;min-height:52px;padding:8px 0;box-shadow:inset 0 1px 0 var(--ts-line)}
.ts-kbd-demo__what{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}
.ts-kbd-demo__action{font-size:14px;font-weight:560;line-height:1.35}
.ts-kbd-demo__hint{display:flex;align-items:center;gap:5px;font-size:13px;line-height:1.35;color:var(--ts-ink2);transition:color .25s ease}
.ts-kbd-demo__row.is-done .ts-kbd-demo__hint{color:var(--ts-accent-text)}
.ts-kbd-demo__tick{display:inline-grid;place-items:center;flex:none}
.ts-kbd-demo__keys{flex:none;font-size:14px;line-height:1.5}
.ts-kbd-demo__foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:6px;padding-top:14px;box-shadow:inset 0 1px 0 var(--ts-line)}
.ts-kbd-demo__note{margin:0;font-size:13px;line-height:1.45;color:var(--ts-ink2)}
.ts-kbd-demo__note.is-touch{display:none}
@media (pointer:coarse){.ts-kbd-demo__note.is-touch{display:block}.ts-kbd-demo__note.is-fine{display:none}}
@media (max-width:640px){
  .ts-kbd-demo{padding:16px 16px 14px}
  .ts-kbd-demo__head{flex-direction:column;gap:10px}
  .ts-kbd-demo__count{flex-direction:row-reverse;align-items:center;justify-content:flex-end;gap:10px}
  .ts-kbd-demo__foot{flex-direction:column;align-items:stretch}
}
`;z("ts-kbd-demo",k);const o=[{id:"search",action:"Search",hint:"Find a customer, an order or a page",keys:"mod+k",prevent:!0},{id:"new",action:"New order",hint:"Start a blank order for the open customer",keys:"shift+n"},{id:"inbox",action:"Go to inbox",hint:"Two keys, one after the other",keys:"g i"},{id:"menu",action:"Command menu",hint:"Every action, by name",keys:"mod+shift+p",prevent:!0},{id:"close",action:"Close",hint:"Dismiss the open panel",keys:"escape"}],C=l.forwardRef(function({platform:d,size:_,tone:c,disabled:b,forceState:a,className:m,style:u,rest:f},g){const y=S("ts-kbd-demo",k),[n,p]=l.useState(()=>new Set),[w,v]=l.useState(0),r=a&&a!=="default"?a:void 0,j=s=>p(t=>t.has(s)?t:new Set(t).add(s)),h=()=>{p(new Set),v(s=>s+1)},N={platform:d,size:_,tone:c,disabled:b,forceState:r},x=r==="success"?o.length:n.size;return e.jsxs("section",{ref:g,className:"ts-kbd-demo"+(m?" "+m:""),style:u,"aria-labelledby":"ts-kbd-demo-title",...f,children:[y,e.jsxs("div",{className:"ts-kbd-demo__head",children:[e.jsxs("div",{children:[e.jsx("p",{className:"ts-kbd-demo__eyebrow",children:"Northwind · Help"}),e.jsx("h3",{className:"ts-kbd-demo__title",id:"ts-kbd-demo-title",children:"Keyboard shortcuts"})]}),e.jsxs("div",{className:"ts-kbd-demo__count",role:"status",children:[e.jsxs("span",{children:[e.jsx("b",{children:x})," of ",o.length," found"]}),e.jsx("span",{className:"ts-kbd-demo__pips","aria-hidden":"true",children:o.map((s,t)=>e.jsx("span",{className:"ts-kbd-demo__pip"+(t<x?" is-on":"")},s.id))})]})]}),e.jsxs("p",{className:"ts-kbd-demo__lead",children:["Every list in Northwind answers to the keyboard. Try one: press ",e.jsx(i,{keys:"mod+k",platform:d,tone:c})," anywhere on this page."]}),e.jsx("ul",{className:"ts-kbd-demo__list",children:o.map(s=>{const t=r==="success"||n.has(s.id);return e.jsxs("li",{className:"ts-kbd-demo__row"+(t?" is-done":""),children:[e.jsxs("span",{className:"ts-kbd-demo__what",children:[e.jsx("span",{className:"ts-kbd-demo__action",children:s.action}),e.jsxs("span",{className:"ts-kbd-demo__hint",children:[t&&e.jsx("span",{className:"ts-kbd-demo__tick","aria-hidden":"true",children:e.jsx(D,{name:"check",size:13,stroke:2.4})}),t?"You pressed it":s.hint]})]}),e.jsx("span",{className:"ts-kbd-demo__keys",children:e.jsx(i,{keys:s.keys,listen:!0,onMatch:()=>j(s.id),preventDefault:!!s.prevent,...N},w)})]},s.id)})}),e.jsxs("div",{className:"ts-kbd-demo__foot",children:[e.jsx("p",{className:"ts-kbd-demo__note is-fine",children:"Pressing a shortcut lights its keys as you hold them."}),e.jsx("p",{className:"ts-kbd-demo__note is-touch",children:"On a touch screen the keys are shown, not listened for. Attach a keyboard and they listen."}),e.jsxs(E,{variant:"secondary",size:"sm",onClick:h,disabled:n.size===0,"aria-keyshortcuts":"Shift+R",children:["Start over ",e.jsx(i,{keys:"shift+r",listen:n.size>0,onMatch:h,platform:d,size:"sm"})]})]})]})});i.sample=C;
