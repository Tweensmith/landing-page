const e="badge-counter",t="Badge Counter",n="feedback",o="Feedback",a="status",s="Status",r="primitive",i="web",l="free",d="A count bubble (or a dot) on your own element: wrap an icon, avatar or tab and it sits on its corner.",c="Digits roll like an odometer, the count rolls over into 99+ past the cap, only increases send out a ring, and changes are announced politely.",u="Press 98, then +1 twice: the count rolls over into 99+.",h='Wrap the element the count belongs to: <BadgeCounter count={unread} label="Notifications"><IconButton … /></BadgeCounter>. Also put the count in that element\'s own aria-label ("Notifications, 3 unread"); the badge adds a polite announcement when the count changes. It hides at 0 unless `showZero`; `max` caps the number ("99+"); use `kind="dot"` when the exact number doesn\'t matter, and `overlap="circle"` on round hosts such as avatars. With no children it renders the bubble inline (a count in a nav row). Also exported: Badge, the bubble alone for any position:relative element.',p=["notification count badge","unread messages counter","badge on an icon","show number of new items"],m=["default","empty"],g=[{keys:"Tab",does:"Skips the bubble, which takes no focus; focus lands on the element it wraps, whose own name should include the count."}],b='The bubble is hidden from assistive technology; the host element you wrap carries its own name, and a polite live region says each change after mount ("`label`: 3", "more than 99", or "new" for a dot). With no host, a hidden text says the current count; `announce={false}` turns the live region off.',f=[{group:"Count",key:"count",label:"Count",type:"range",min:0,max:150,step:1,default:0},{group:"Count",key:"max",label:"Cap",type:"range",min:9,max:999,step:1,default:99},{group:"Count",key:"showZero",label:"Show at zero",type:"toggle",default:!1},{group:"Count",key:"simulate",label:"Simulate incoming",type:"toggle",default:!1},{group:"Look",key:"kind",label:"Kind",type:"select",options:["count","dot"],default:"count"},{group:"Look",key:"overlap",label:"Host shape",type:"select",options:["rect","circle"],default:"rect"},{group:"Look",key:"placement",label:"Corner",type:"select",options:["top-end","top-start","bottom-end","bottom-start","top-right","top-left","bottom-right","bottom-left"],default:"top-end"},{group:"Look",key:"tone",label:"Tone",type:"select",options:["danger","accent","ink","success"],default:"danger"},{group:"Look",key:"size",label:"Badge size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Look",key:"hostSize",label:"Host size",type:"range",min:32,max:72,step:2,default:48},{group:"Look",key:"pulse",label:"Ring on increase",type:"toggle",default:!0},{group:"Demo",key:"showControls",label:"Demo buttons",type:"toggle",default:!0},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],y={Overflow:{count:120},Dot:{kind:"dot"},"Cap at 9":{max:9,count:12},Live:{simulate:!0}},k=[{key:"count",control:{label:"Count",group:"Count",kind:"range"},range:{min:0,max:150,step:1},type:"number",default:0,description:"The number to show. The badge follows it; hidden at 0 unless showZero."},{key:"max",control:{label:"Cap",group:"Count",kind:"range"},range:{min:9,max:999,step:1},type:"number",default:99,description:'Cap: above it the badge reads "max+" (99+).'},{key:"showZero",control:{label:"Show at zero",group:"Count",kind:"toggle"},type:"boolean",default:!1,description:"Keep the badge visible at 0."},{key:"simulate",control:{label:"Simulate incoming",group:"Count",kind:"toggle"},type:"boolean",default:!1},{key:"kind",control:{label:"Kind",group:"Look",kind:"select"},options:["count","dot"],type:'"count" | "dot"',default:"count",description:'A number, or a plain dot when only "something new" matters.'},{key:"overlap",control:{label:"Host shape",group:"Look",kind:"select"},options:["rect","circle"],type:'"rect" | "circle"',default:"rect",description:`Shape of the child: "circle" pulls the badge in so it sits on a round avatar's edge.`},{key:"placement",control:{label:"Corner",group:"Look",kind:"select"},options:["top-end","top-start","bottom-end","bottom-start","top-right","top-left","bottom-right","bottom-left"],type:'"top-end" | "top-start" | "bottom-end" | "bottom-start" | "top-right" | "top-left" | "bottom-right" | "bottom-left"',default:"top-end",description:"Which corner of the child the badge sits on. The -end and -start corners follow the text direction (top-end is the top right in left to right, the top left in right to left); the -right and -left ones stay where they say."},{key:"tone",control:{label:"Tone",group:"Look",kind:"select"},options:["danger","accent","ink","success"],type:'"danger" | "accent" | "ink" | "success"',default:"danger"},{key:"size",control:{label:"Badge size",group:"Look",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg" | number',default:"md",description:"Height of the badge: sm 16px (on a small avatar or a tab), md 20px, lg 24px (on a large tile). The digits are 60% of it. A number sets the height in px exactly."},{key:"hostSize",control:{label:"Host size",group:"Look",kind:"range"},range:{min:32,max:72,step:2},type:"number",default:48},{key:"pulse",control:{label:"Ring on increase",group:"Look",kind:"toggle"},type:"boolean",default:!0},{key:"showControls",control:{label:"Demo buttons",group:"Demo",kind:"toggle"},type:"boolean",default:!0},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"Show the gallery's three sample hosts (bell, messages, avatar) with buttons to change the count. Leave off in real UI."},{key:"children",type:"ReactNode",description:"The element the badge sits on (an icon button, avatar, tab). Omit to render the bubble inline."},{key:"label",type:"string",description:'What is being counted, used in the announcement ("Notifications: 3"). Without it only the number is announced.',default:""},{key:"labels",type:"{ moreThan?: string; dotNew?: string; dotNothing?: string; named?: string }",description:`Your own words for any of the screen-reader text, by key: "moreThan" ("more than {max}"), "dotNew" ("new") and "dotNothing" ("nothing new") for a dot, "named" ("{label}: {words}"). Unset keys come from the Theme's Phrasebook, then English.`},{key:"announce",type:"boolean",description:"Announce count changes in a polite live region (never on mount). Turn off when the host's own label already updates and is announced.",default:!0},{key:"ref",type:"Ref<HTMLSpanElement>",description:"The wrapper element around your child and the badge."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <span>. className and style are merged with the component's own."}],w=[],x={variant:null,size:["sm","md","lg"]},v={lead:"The attributes are on the root, where your `className` lands. The root is `<span>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-empty","the count is 0 (also when `showZero` shows the 0)"]]}]},C={demo:!0,count:7},T="npm i motion react react-dom   # React 18 or 19, motion >= 11",N="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",S=`import { Theme } from "./components/_shared/theme";
import { BadgeCounter } from "./components/badge-counter";

<Theme preset="tweensmith" mode="dark">
  <BadgeCounter count={unread} max={99} label="Notifications">
    <button type="button" aria-label={\`Notifications, \${unread} unread\`} className="icon-btn">
      <BellIcon />
    </button>
  </BadgeCounter>
  
  <BadgeCounter kind="dot" count={hasNew ? 1 : 0} overlap="circle" placement="bottom-end">
    <img src={user.photo} alt={user.name} width={40} height={40} style={{ borderRadius: "50%" }} />
  </BadgeCounter>
</Theme>`,L=[],B=[{path:"badge-counter/index.jsx",bytes:13431},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/rolling-number.jsx",bytes:7083}],R=!0,A=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <span>. className and style are merged with the component's own.
 */
export interface BadgeCounterProps extends Omit<React.ComponentPropsWithoutRef<"span">, "count" | "max" | "children" | "showZero" | "kind" | "placement" | "overlap" | "size" | "label" | "labels" | "announce" | "demo" | "ref" | "simulate" | "tone" | "hostSize" | "pulse" | "showControls"> {
  /**
   * The number to show. The badge follows it; hidden at 0 unless showZero.
   * @default 0
   */
  count?: number;
  /**
   * Cap: above it the badge reads "max+" (99+).
   * @default 99
   */
  max?: number;
  /** The element the badge sits on (an icon button, avatar, tab). Omit to render the bubble inline. */
  children?: React.ReactNode;
  /**
   * Keep the badge visible at 0.
   * @default false
   */
  showZero?: boolean;
  /**
   * A number, or a plain dot when only "something new" matters.
   * @default "count"
   */
  kind?: "count" | "dot";
  /**
   * Which corner of the child the badge sits on. The -end and -start corners follow the text direction (top-end is the top right in left to right, the top left in right to left); the -right and -left ones stay where they say.
   * @default "top-end"
   */
  placement?: "top-end" | "top-start" | "bottom-end" | "bottom-start" | "top-right" | "top-left" | "bottom-right" | "bottom-left";
  /**
   * Shape of the child: "circle" pulls the badge in so it sits on a round avatar's edge.
   * @default "rect"
   */
  overlap?: "rect" | "circle";
  /**
   * Height of the badge: sm 16px (on a small avatar or a tab), md 20px, lg 24px (on a large tile). The digits are 60% of it. A number sets the height in px exactly.
   * @default "md"
   */
  size?: "sm" | "md" | "lg" | number;
  /**
   * What is being counted, used in the announcement ("Notifications: 3"). Without it only the number is announced.
   * @default ""
   */
  label?: string;
  /**
   * Your own words for any of the screen-reader text, by key: "moreThan" ("more than {max}"), "dotNew" ("new") and "dotNothing" ("nothing new") for a dot, "named" ("{label}: {words}"). Unset keys come from the Theme's Phrasebook, then English.
   */
  labels?: { moreThan?: string; dotNew?: string; dotNothing?: string; named?: string };
  /**
   * Announce count changes in a polite live region (never on mount). Turn off when the host's own label already updates and is announced.
   * @default true
   */
  announce?: boolean;
  /**
   * Show the gallery's three sample hosts (bell, messages, avatar) with buttons to change the count. Leave off in real UI.
   * @default false
   */
  demo?: boolean;
  /** The wrapper element around your child and the badge. */
  ref?: React.Ref<HTMLSpanElement>;
  /**
   * Simulate incoming
   * @default false
   */
  simulate?: boolean;
  /**
   * Tone
   * @default "danger"
   */
  tone?: "danger" | "accent" | "ink" | "success";
  /**
   * Host size
   * @default 48
   */
  hostSize?: number;
  /**
   * Ring on increase
   * @default true
   */
  pulse?: boolean;
  /**
   * Demo buttons
   * @default true
   */
  showControls?: boolean;
}

/**
 * Badge Counter. A count bubble (or a dot) on your own element: wrap an icon, avatar or tab and it sits on its corner.
 * Docs: the \`usage\` field of components/badge-counter/meta.json.
 */
export declare function BadgeCounter(props: BadgeCounterProps): React.ReactElement | null;`,z={slug:"badge-counter",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-03",kind:"fixed",summary:"A badge already showing when the page loads is written visible in a server's HTML and stays still while the page hydrates, so its count reads before any script runs; a badge that appears later still pops in, and a count that changes still rolls."},{version:"0.1.0",date:"2026-12-03",kind:"fixed",scope:"kit",summary:"A rolling figure written in another script's digits (Arabic-Indic, Persian, Devanagari, Bengali, Thai and the rest) now rolls as a Latin one does, its reel drawn in the same digits; in a right-to-left page those digits, and a Persian percent sign, stand where the same text would put them."},{version:"0.1.0",date:"2026-12-03",kind:"fixed",scope:"kit",summary:"A rolling figure keeps its digits in order in a right-to-left page (12 no longer reads 21), and a percent sign, a currency or a word around the number stands where the same text would put it."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Placement takes top-end, top-start, bottom-end and bottom-start, which follow the text direction; top-end is the new default and looks as top-right did in left to right, and the four physical corners still work. The root writes data-empty at 0, for selectors; the record lists what it promises for restyling. A `labels` prop and the Theme's Phrasebook give the screen-reader words."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:'Right to left: by default the bubble sits on the top left corner, and the "+" of "99+" keeps its small gap from the number.'},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Badge Counter."}]},P=[],W=["badge","kbd","alert-banner"],D={slug:e,name:t,export:"BadgeCounter",category:n,categoryName:o,subcategory:a,subcategoryName:s,level:r,platform:i,tier:l,lead:d,description:c,hint:u,usage:h,intents:p,states:m,keyboard:g,screenReader:b,controls:f,presets:y,props:k,exports:w,matrix:x,styling:v,demoProps:C,install:T,theming:N,usageSnippet:S,dependencies:L,files:B,typed:R,types:A,history:z,recipes:P,related:W};export{n as category,o as categoryName,f as controls,D as default,C as demoProps,L as dependencies,c as description,w as exports,B as files,u as hint,z as history,T as install,p as intents,g as keyboard,d as lead,r as level,x as matrix,t as name,i as platform,y as presets,k as props,P as recipes,W as related,b as screenReader,e as slug,m as states,v as styling,a as subcategory,s as subcategoryName,N as theming,l as tier,R as typed,A as types,h as usage,S as usageSnippet};
