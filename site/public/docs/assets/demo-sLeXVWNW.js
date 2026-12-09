import{E as i,v as l,j as e}from"./index-NVUHXbs7.js";import{TextField as d}from"./text-field-Bi3k1i8F.js";import{Modal as n}from"./modal-BW4Iy_lK.js";import"./use-animation-UVF4AlAp.js";import"./overlay-BqhzlKMe.js";const a=`
.ts-modal__people{display:flex;flex-direction:column;margin:0;padding:0;list-style:none;border-radius:var(--ts-radius-md);box-shadow:inset 0 0 0 1px var(--ts-line)}
.ts-modal__person{display:flex;align-items:center;gap:10px;padding:10px 12px;border-top:1px solid var(--ts-line);font-size:14px}
.ts-modal__person:first-child{border-top:0}
.ts-modal__av{display:grid;place-items:center;width:30px;height:30px;border-radius:99px;font-size:12px;font-weight:650;background:color-mix(in srgb,var(--ts-accent) 22%,var(--ts-surface2))}
.ts-modal__role{margin-inline-start:auto;font-size:12px;color:var(--ts-ink2)}
`;i("ts-modal-demo",a);function m(){const t=l("ts-modal-demo",a);return e.jsxs(e.Fragment,{children:[t,e.jsx(d,{label:"Email address",hint:"Separate several emails with commas.",successText:""}),e.jsx("ul",{className:"ts-modal__people","aria-label":"Already in the project",children:[["Maya Chen","MC","Owner"],["Tomás Rey","TR","Editor"]].map(([s,r,o])=>e.jsxs("li",{className:"ts-modal__person",children:[e.jsx("span",{className:"ts-modal__av","aria-hidden":!0,children:r}),s,e.jsx("span",{className:"ts-modal__role",children:o})]},s))})]})}n.sample=m;
