const e="skeleton",t="Skeleton",o="feedback",n="Feedback",a="loading",r="Loading",l="primitive",i="web",s="free",d="Placeholder drawn in the shape of the content it stands in for: whole blocks (card, list, article) or primitives (text lines, circle, rect) you compose into your own row.",c="One continuous shimmer wave crosses every block, and your content crossfades in where the blocks were.",p="Turn off Loading to see the content arrive where the blocks were.",u=`Match the skeleton to the real layout, not a generic grey box. Wrap your content: <Skeleton loading={isLoading} layout="list" rows={3} width="100%">{content}</Skeleton>. To match a custom row, compose primitives (layout="circle" | "text" | "rect", with label="" on all but one) inside your own flex row. Show it only after ~300 ms so fast loads don't flash.`,h=["loading placeholder","skeleton screen while data loads","shimmer placeholder for a card","content loading state"],m=["default"],g=[],y='While loading, the root has aria-busy="true" and a visually hidden `label` ("Loading"); the placeholder blocks are hidden. When `loading` turns false, aria-busy clears, the label goes and `children` are read as normal.',f=[{group:"Layout",key:"layout",label:"Layout",type:"select",options:["card","list","article","text","circle","rect"],default:"card"},{group:"Layout",key:"rows",label:"Rows / lines",type:"range",min:1,max:6,step:1,default:3},{group:"Layout",key:"width",label:"Width",type:"range",min:240,max:520,step:10,default:360},{group:"Layout",key:"framed",label:"Frame (card, list)",type:"toggle",default:!0},{group:"Layout",key:"avatar",label:"Avatar (list)",type:"toggle",default:!0},{group:"Layout",key:"trailing",label:"Trailing pill (list)",type:"toggle",default:!0},{group:"Layout",key:"size",label:"Circle size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Layout",key:"gap",label:"Line gap (text)",type:"range",min:2,max:24,step:1,default:8},{group:"State",key:"loading",label:"Loading",type:"toggle",default:!0},{group:"Demo",key:"cycle",label:"Cycle loading / loaded (timer)",type:"toggle",default:!1},{group:"Shimmer",key:"shimmer",label:"Shimmer",type:"toggle",default:!0},{group:"Shimmer",key:"speed",label:"Speed (s)",type:"range",min:.8,max:4,step:.1,default:1.8},{group:"Content",key:"label",label:"Hidden label",type:"text",default:"Loading"},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],b={List:{layout:"list",rows:4},Article:{layout:"article"},"Demo cycle":{cycle:!0},"Text lines":{layout:"text",rows:3}},w=[{key:"layout",control:{label:"Layout",group:"Layout",kind:"select"},options:["card","list","article","text","circle","rect"],type:'"card" | "list" | "article" | "text" | "circle" | "rect"',default:"card",description:"Shape of the placeholder. text, circle and rect are primitives for composing your own layout."},{key:"rows",control:{label:"Rows / lines",group:"Layout",kind:"range"},range:{min:1,max:6,step:1},type:"number",default:3,description:"Text lines (text, card), list rows (list), or extra paragraph lines (article)."},{key:"width",control:{label:"Width",group:"Layout",kind:"range"},range:{min:240,max:520,step:10},type:"number | string",default:360,description:'Root width: number = px, or any CSS length ("100%" to fill). Ignored by circle.'},{key:"framed",control:{label:"Frame (card, list)",group:"Layout",kind:"toggle"},type:"boolean",default:!0,description:"card and list draw inside a bordered frame. false to sit inside your own card."},{key:"avatar",control:{label:"Avatar (list)",group:"Layout",kind:"toggle"},type:"boolean",default:!0,description:"list rows start with a round avatar block."},{key:"trailing",control:{label:"Trailing pill (list)",group:"Layout",kind:"toggle"},type:"boolean",default:!0,description:"list rows end with a pill block."},{key:"size",control:{label:"Circle size",group:"Layout",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg" | number',default:"md",description:"Diameter of the circle layout: sm 28px (a small avatar), md 40px, lg 56px (a profile photo or app icon). A number sets it in px exactly."},{key:"gap",control:{label:"Line gap (text)",group:"Layout",kind:"range"},range:{min:2,max:24,step:1},type:"number",default:8,description:"Gap between text lines in px."},{key:"loading",control:{label:"Loading",group:"State",kind:"toggle"},type:"boolean",default:!0,description:"true shows the placeholder; false crossfades to children."},{key:"cycle",control:{label:"Cycle loading / loaded (timer)",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"Gallery demo: flips loading on a 2.4 s timer. Leave off in real UI."},{key:"shimmer",control:{label:"Shimmer",group:"Shimmer",kind:"toggle"},type:"boolean",default:!0},{key:"speed",control:{label:"Speed (s)",group:"Shimmer",kind:"range"},range:{min:.8,max:4,step:.1},type:"number",default:1.8},{key:"label",control:{label:"Hidden label",group:"Content",kind:"text"},type:"string",default:"Loading",description:'Hidden text read while loading. Pass "" on all but one Skeleton when you compose several.'},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"With no children, show the gallery's sample card, list or article once loaded. Gallery only; leave off in real UI."},{key:"children",type:"ReactNode",description:"Your real content, shown when loading is false. Without children (and without demo) nothing renders once loaded."},{key:"height",type:"number | string",description:"Line height for text (default 12) or block height for rect (default 96)."},{key:"radius",type:"number | string",description:"Corner radius for text lines and rect. Defaults to the theme's small radius."},{key:"widths",type:"Array<number | string>",description:'Per-line widths for text, e.g. ["100%", "80%", 120]. Missing entries: full width, the last line 60%.'},{key:"ref",type:"Ref<HTMLDivElement>",description:"The root, which carries aria-busy."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],k=[],x={variant:null,size:["sm","md","lg"]},v={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-loading","the placeholder shows (`loading` is on), before the content crossfades in"]]}]},S={demo:!0},L="npm i motion react react-dom   # React 18 or 19, motion >= 11",T="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",R=`import { Theme } from "./components/_shared/theme";
import { Skeleton } from "./components/skeleton";

<Theme preset="tweensmith" mode="dark">
  {/* a whole block */}
  <Skeleton loading={!orders} layout="list" rows={3} width="100%" framed={false}>
    <OrderList orders={orders} />
  </Skeleton>
  
  {/* your own row, composed from primitives */}
  <div style={{ display: "flex", gap: 12, alignItems: "center" }} aria-busy={loading}>
    <Skeleton layout="circle" size="md" label="Loading member" />
    <Skeleton layout="text" rows={2} widths={["60%", "40%"]} width="100%" label="" />
  </div>
</Theme>`,C=[],D=[{path:"skeleton/index.jsx",bytes:10782},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624}],P=!0,W=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface SkeletonProps extends Omit<React.ComponentPropsWithoutRef<"div">, "loading" | "children" | "layout" | "rows" | "width" | "height" | "size" | "radius" | "widths" | "gap" | "framed" | "avatar" | "trailing" | "label" | "demo" | "cycle" | "ref" | "shimmer" | "speed"> {
  /**
   * true shows the placeholder; false crossfades to children.
   * @default true
   */
  loading?: boolean;
  /**
   * Your real content, shown when loading is false. Without children (and without demo) nothing renders once loaded.
   */
  children?: React.ReactNode;
  /**
   * Shape of the placeholder. text, circle and rect are primitives for composing your own layout.
   * @default "card"
   */
  layout?: "card" | "list" | "article" | "text" | "circle" | "rect";
  /**
   * Text lines (text, card), list rows (list), or extra paragraph lines (article).
   * @default 3
   */
  rows?: number;
  /**
   * Root width: number = px, or any CSS length ("100%" to fill). Ignored by circle.
   * @default 360
   */
  width?: number | string;
  /** Line height for text (default 12) or block height for rect (default 96). */
  height?: number | string;
  /**
   * Diameter of the circle layout: sm 28px (a small avatar), md 40px, lg 56px (a profile photo or app icon). A number sets it in px exactly.
   * @default "md"
   */
  size?: "sm" | "md" | "lg" | number;
  /** Corner radius for text lines and rect. Defaults to the theme's small radius. */
  radius?: number | string;
  /**
   * Per-line widths for text, e.g. ["100%", "80%", 120]. Missing entries: full width, the last line 60%.
   */
  widths?: Array<number | string>;
  /**
   * Gap between text lines in px.
   * @default 8
   */
  gap?: number;
  /**
   * card and list draw inside a bordered frame. false to sit inside your own card.
   * @default true
   */
  framed?: boolean;
  /**
   * list rows start with a round avatar block.
   * @default true
   */
  avatar?: boolean;
  /**
   * list rows end with a pill block.
   * @default true
   */
  trailing?: boolean;
  /**
   * Hidden text read while loading. Pass "" on all but one Skeleton when you compose several.
   * @default "Loading"
   */
  label?: string;
  /**
   * With no children, show the gallery's sample card, list or article once loaded. Gallery only; leave off in real UI.
   * @default false
   */
  demo?: boolean;
  /**
   * Gallery demo: flips loading on a 2.4 s timer. Leave off in real UI.
   * @default false
   */
  cycle?: boolean;
  /** The root, which carries aria-busy. */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Shimmer
   * @default true
   */
  shimmer?: boolean;
  /**
   * Speed (s)
   * @default 1.8
   */
  speed?: number;
}

/**
 * Skeleton. Placeholder drawn in the shape of the content it stands in for: whole blocks (card, list, article) or primitives (text lines, circle, rect) you compose into your own row.
 * Docs: the \`usage\` field of components/skeleton/meta.json.
 */
export declare function Skeleton(props: SkeletonProps): React.ReactElement | null;`,z={slug:"skeleton",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:'The root carries data-loading while the placeholder shows, for your own CSS to hook. The hidden "Loading" name is kept in a table of words, so a Phrasebook given to <Theme> translates it; a `label` of your own is used as it is.'},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Skeleton."}]},A=[],N=["progress","loader"],I={slug:e,name:t,export:"Skeleton",category:o,categoryName:n,subcategory:a,subcategoryName:r,level:l,platform:i,tier:s,lead:d,description:c,hint:p,usage:u,intents:h,states:m,keyboard:g,screenReader:y,controls:f,presets:b,props:w,exports:k,matrix:x,styling:v,demoProps:S,install:L,theming:T,usageSnippet:R,dependencies:C,files:D,typed:P,types:W,history:z,recipes:A,related:N};export{o as category,n as categoryName,f as controls,I as default,S as demoProps,C as dependencies,c as description,k as exports,D as files,p as hint,z as history,L as install,h as intents,g as keyboard,d as lead,l as level,x as matrix,t as name,i as platform,b as presets,w as props,A as recipes,N as related,y as screenReader,e as slug,m as states,v as styling,a as subcategory,r as subcategoryName,T as theming,s as tier,P as typed,W as types,u as usage,R as usageSnippet};
