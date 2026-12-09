import{r as N,v as E,j as e,V as t,E as F}from"./index-B6Fe50Zc.js";const b=16,I=Array.from({length:b},(x,i)=>`min(var(--tx-d),max(0px,(100cqi - ${390+378*(i+.5)/b}px) * 999))`).join(" + "),R=`
.ts-text{--tx-s:${t("body","size")};--tx-w:${t("body","weight")};--tx-l:${t("body","leading")};--tx-t:${t("body","tracking")};
  box-sizing:border-box;margin:0;min-width:0;font-family:var(--ts-font);font-style:normal;
  font-size:calc(var(--tx-s) * var(--ts-size,1));font-weight:var(--tx-w);line-height:var(--tx-l);letter-spacing:var(--tx-t);
  color:var(--ts-ink);text-transform:none;overflow-wrap:anywhere;-webkit-text-size-adjust:100%;text-size-adjust:100%}
.ts-text[data-kind=hero]{--tx-s:${t("hero","size")};--tx-w:${t("hero","weight")};--tx-l:${t("hero","leading")};--tx-t:${t("hero","tracking")}}
.ts-text[data-kind=display]{--tx-s:${t("display","size")};--tx-w:${t("display","weight")};--tx-l:${t("display","leading")};--tx-t:${t("display","tracking")}}
.ts-text[data-kind=h1]{--tx-s:${t("h1","size")};--tx-w:${t("h1","weight")};--tx-l:${t("h1","leading")};--tx-t:${t("h1","tracking")}}
.ts-text[data-kind=h2]{--tx-s:${t("h2","size")};--tx-w:${t("h2","weight")};--tx-l:${t("h2","leading")};--tx-t:${t("h2","tracking")}}
.ts-text[data-kind=h3]{--tx-s:${t("h3","size")};--tx-w:${t("h3","weight")};--tx-l:${t("h3","leading")};--tx-t:${t("h3","tracking")}}
.ts-text[data-kind=h4]{--tx-s:${t("h4","size")};--tx-w:${t("h4","weight")};--tx-l:${t("h4","leading")};--tx-t:${t("h4","tracking")}}
.ts-text[data-kind=h5]{--tx-s:${t("h5","size")};--tx-w:${t("h5","weight")};--tx-l:${t("h5","leading")};--tx-t:${t("h5","tracking")}}
.ts-text[data-kind=h6]{--tx-s:${t("h6","size")};--tx-w:${t("h6","weight")};--tx-l:${t("h6","leading")};--tx-t:${t("h6","tracking")}}
.ts-text[data-kind=lead]{--tx-s:${t("lead","size")};--tx-w:${t("lead","weight")};--tx-l:${t("lead","leading")};--tx-t:${t("lead","tracking")}}
.ts-text[data-kind=small]{--tx-s:${t("small","size")};--tx-w:${t("small","weight")};--tx-l:${t("small","leading")};--tx-t:${t("small","tracking")}}
.ts-text[data-kind=caption]{--tx-s:${t("caption","size")};--tx-w:${t("caption","weight")};--tx-l:${t("caption","leading")};--tx-t:${t("caption","tracking")}}
.ts-text[data-kind=eyebrow]{--tx-s:${t("eyebrow","size")};--tx-w:${t("eyebrow","weight")};--tx-l:${t("eyebrow","leading")};--tx-t:${t("eyebrow","tracking")};
  font-family:var(--ts-font-mono,ui-monospace,monospace);text-transform:uppercase}
/* code is always read left to right, whatever the page's direction */
.ts-text[data-kind=code]{--tx-s:${t("code","size")};--tx-w:${t("code","weight")};--tx-l:${t("code","leading")};--tx-t:${t("code","tracking")};
  font-family:var(--ts-font-mono,ui-monospace,monospace);font-variant-ligatures:none;direction:ltr;unicode-bidi:isolate}
/* in a sentence it takes the sentence's size; width only applies when a layout has made it a block (a flex or grid child) */
.ts-text[data-kind=code]:not([data-block]){font-size:.93em;line-height:inherit;width:fit-content;max-width:100%;padding:.06em .36em;border-radius:var(--ts-text-code-radius,min(var(--ts-radius-sm),.42em));
  background:var(--ts-text-code-fill,color-mix(in srgb,var(--ts-ink) 6%,transparent));box-shadow:inset 0 0 0 1px var(--ts-text-code-line,color-mix(in srgb,var(--ts-ink) 11%,transparent));
  -webkit-box-decoration-break:clone;box-decoration-break:clone}
.ts-text[data-kind=code][data-block]{display:block;padding:12px 14px;border-radius:var(--ts-text-code-radius,var(--ts-radius-md));overflow-x:auto;white-space:pre;overflow-wrap:normal;tab-size:2;text-align:left;
  background:var(--ts-text-code-fill,color-mix(in srgb,var(--ts-ink) 6%,transparent));box-shadow:inset 0 0 0 1px var(--ts-text-code-line,color-mix(in srgb,var(--ts-ink) 11%,transparent))}
/* Fluid: between 390 and 768px of container (the screen when there is none) the size travels from the step below
   to the kind's own. Both ends are read from the variables, so a brand's sizes keep working; a floor larger than
   the size is ignored. Three layers, each only where the browser takes it, so no layer can fail when computed and
   drop the size to the inherited one: the kind's own size; then sixteen even steps made of plain lengths, for a
   browser with container units that refuses atan2() of a container length against a pixel length; then the
   smooth travel, where tan(atan2(a,b)) is a/b as a plain number, which a length divided by a length cannot give. */
.ts-text[data-fluid][data-kind=hero]{--tx-min:${t("display","size")}}
.ts-text[data-fluid][data-kind=display]{--tx-min:${t("h1","size")}}
.ts-text[data-fluid][data-kind=h1]{--tx-min:${t("h2","size")}}
.ts-text[data-fluid]{--tx-lo:min(var(--tx-min),var(--tx-s));--tx-f:var(--tx-s);
  font-size:calc(var(--tx-f) * var(--ts-size,1))}
@supports (width:1cqi){
  .ts-text[data-fluid]{--tx-d:calc((var(--tx-s) - var(--tx-lo)) / ${b});--tx-f:calc(var(--tx-lo) + ${I})}
}
@supports (width:calc(1px * tan(atan2(100cqi - 390px,378px)))){
  .ts-text[data-fluid]{--tx-f:calc(var(--tx-lo) + (var(--tx-s) - var(--tx-lo)) * clamp(0,tan(atan2(100cqi - 390px,378px)),1))}
}
@supports (width:round(1px,1px)){
  .ts-text[data-fluid]{font-size:calc(round(var(--tx-f),1px) * var(--ts-size,1))}
  .ts-text[data-kind=code]:not([data-block]){font-size:round(.93em,1px)}
}
/* wrap: no attribute is auto. The style alone is set, so a nowrap from outside still holds. */
.ts-text:not([data-wrap]):is([data-kind^=h],[data-kind=display]),.ts-text[data-wrap=balance]{text-wrap-style:balance}
.ts-text:not([data-wrap]):is([data-kind=lead],[data-kind=body],[data-kind=small]),.ts-text[data-wrap=pretty]{text-wrap-style:pretty}
@supports not (text-wrap-style:balance){
  .ts-text:not([data-wrap]):is([data-kind^=h],[data-kind=display]),.ts-text[data-wrap=balance]{text-wrap:balance}
  .ts-text:not([data-wrap]):is([data-kind=lead],[data-kind=body],[data-kind=small]),.ts-text[data-wrap=pretty]{text-wrap:pretty}
}
.ts-text[data-wrap=normal]{text-wrap-style:auto}
.ts-text[data-wrap=nowrap]{white-space:nowrap}
.ts-text[data-tone=muted]{color:var(--ts-ink2)}
.ts-text[data-tone=accent]{color:var(--ts-accent-text)}
.ts-text[data-tone=danger]{color:var(--ts-danger)}
.ts-text[data-tone=success]{color:var(--ts-success)}
.ts-text[data-tone=warning]{color:var(--ts-warning)}
.ts-text[data-tone=inherit]{color:inherit}
.ts-text[data-align=start]{text-align:start}
.ts-text[data-align=center]{text-align:center}
.ts-text[data-align=end]{text-align:end}
.ts-text[data-weight=regular]{--tx-w:400}
.ts-text[data-weight=medium]{--tx-w:500}
.ts-text[data-weight=semibold]{--tx-w:600}
.ts-text[data-weight=bold]{--tx-w:700}
.ts-text[data-tabular]{font-variant-numeric:tabular-nums}
/* 52 widths of a zero is about 68 characters of running text */
.ts-text[data-measure]{max-width:var(--ts-text-measure,52ch)}
.ts-text[data-measure][data-align=center]{margin-inline:auto}
.ts-text[data-measure][data-align=end]{margin-inline-start:auto}
.ts-text[data-lines]{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:var(--tx-lines);overflow:hidden}
/* the tightest kinds: room under the last line for a descender, taken back so nothing below moves */
.ts-text[data-lines]:is([data-kind=hero],[data-kind=display],[data-kind=h1]){padding-block-end:.08em;margin-block-end:-.08em}
/* one line that may not wrap ends in an ellipsis */
.ts-text[data-lines][data-wrap=nowrap]{display:block;text-overflow:ellipsis}
@supports (text-box:trim-both cap alphabetic){
  .ts-text[data-trim]{text-box:trim-both cap alphabetic}
}
.ts-text-demo{box-sizing:border-box;display:flex;flex-direction:column;gap:10px;width:100%;max-width:640px;padding:8px 4px;text-align:start}
.ts-text-demo__gap{height:14px;flex:none}
.ts-text-demo__gap--sm{height:4px}
.ts-text-demo__figure{display:flex;flex-direction:column;gap:4px;margin:8px 0;padding:18px 20px;border-radius:var(--ts-radius-lg);background:var(--ts-surface);box-shadow:inset 0 0 0 1px var(--ts-line)}
.ts-text-demo__rule{height:1px;flex:none;margin:10px 0 4px;background:var(--ts-line)}
`;F("ts-text",R);const T={hero:"h1",display:"h2",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",h6:"h6",lead:"p",body:"p",small:"p",caption:"p",eyebrow:"p",code:"code"},L=new Set(["hero","display","h1"]),D=new Set(["pre","div","p","section","figure","blockquote"]),O=new Set(["muted","accent","danger","success","warning","inherit"]),G=new Set(["start","center","end"]),U=new Set(["regular","medium","semibold","bold"]),W=new Set(["balance","pretty","normal","nowrap"]),l=x=>x?"":void 0,s=N.forwardRef(function({kind:i="body",as:p,tone:o="default",align:a="inherit",weight:d="auto",wrap:n="auto",lines:k=0,measure:f=!1,trim:v=!1,tabular:y=!1,fluid:$=!0,demo:A=!1,children:r,forceState:V,className:m,style:g,...j},z){const _=E("ts-text",R),q=r==null||r===!1||r==="";if(A&&q)return e.jsxs(e.Fragment,{children:[_,e.jsx(P,{ref:z,tone:o,align:a,weight:d,wrap:n,lines:k,measure:f,trim:v,tabular:y,fluid:$,className:m,style:g,rest:j})]});const c=typeof i=="string"&&Object.prototype.hasOwnProperty.call(T,i)?i:"body",w=p??T[c],S=c==="code"&&typeof w=="string"&&D.has(w),u=Math.floor(Number(k)),h=!S&&Number.isFinite(u)&&u>0?u:0;return e.jsxs(e.Fragment,{children:[_,e.jsx(w,{...j,ref:z,className:"ts-text"+(m?" "+m:""),"data-kind":c,"data-tone":O.has(o)?o:void 0,"data-align":G.has(a)?a:void 0,"data-weight":U.has(d)?d:void 0,"data-wrap":W.has(n)?n:void 0,"data-lines":h||void 0,"data-fluid":l($&&L.has(c)),"data-measure":l(f),"data-trim":l(v&&!h),"data-tabular":l(y),"data-block":l(S),style:h?{"--tx-lines":h,...g}:g,children:r})]})}),P=N.forwardRef(function({className:i,style:p,rest:o,...a},d){const n=a.tone==="default"?"muted":a.tone;return e.jsxs("article",{ref:d,className:"ts-text-demo"+(i?" "+i:""),style:p,...o,children:[e.jsx(s,{...a,kind:"eyebrow",tone:n,children:"Release notes · Version 4.2"}),e.jsx(s,{...a,kind:"hero",children:"Returns, settled"}),e.jsx(s,{...a,kind:"lead",tone:n,children:"A customer starts a return from the order page and has a label in under a minute. Refunds follow the parcel, not the paperwork."}),e.jsxs("div",{className:"ts-text-demo__figure",children:[e.jsx(s,{...a,kind:"display",as:"p",tabular:!0,children:"58 s"}),e.jsx(s,{...a,kind:"caption",tone:n,children:"Median time from request to printed label in the trial, 1 to 14 November"})]}),e.jsx(s,{...a,kind:"h1",as:"h2",children:"What changed for your team"}),e.jsx(s,{...a,kind:"body",children:"Returns used to start in the inbox. They now start where the order is, and every step that follows is written to the order's timeline as it happens."}),e.jsx("div",{className:"ts-text-demo__gap"}),e.jsx(s,{...a,kind:"h2",as:"h3",children:"Refunds land the same day"}),e.jsxs(s,{...a,kind:"body",children:["The refund goes back to the original payment method as soon as the parcel is scanned at the depot. The event your systems hear is ",e.jsx(s,{kind:"code",children:"refund.created"}),", sent once."]}),e.jsx("div",{className:"ts-text-demo__gap"}),e.jsx(s,{...a,kind:"h3",as:"h4",children:"Labels print from the order page"}),e.jsx(s,{...a,kind:"body",children:"One press makes the label and books the collection. A label that is never used costs nothing."}),e.jsx("div",{className:"ts-text-demo__gap ts-text-demo__gap--sm"}),e.jsx(s,{...a,kind:"h4",as:"h5",children:"Who can approve a return"}),e.jsx(s,{...a,kind:"small",children:"Anyone with the Support role approves returns up to the order's value. A return above it goes to a manager."}),e.jsx("div",{className:"ts-text-demo__gap ts-text-demo__gap--sm"}),e.jsx(s,{...a,kind:"h5",as:"h6",children:"Gift cards"}),e.jsx(s,{...a,kind:"small",children:"An order paid with a gift card is refunded to the card's balance."}),e.jsx("div",{className:"ts-text-demo__gap ts-text-demo__gap--sm"}),e.jsx(s,{...a,kind:"h6",as:"p",children:"Limits"}),e.jsx(s,{...a,kind:"small",tone:n,children:"Returns open for 30 days after delivery. Items marked final sale cannot be returned."}),e.jsx("div",{className:"ts-text-demo__rule"}),e.jsx(s,{...a,kind:"caption",tone:n,children:"Updated 27 November, 09:40"})]})});export{s as Text};
