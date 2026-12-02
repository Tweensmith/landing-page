const e="avatar",t="Avatar",n="display",a="Display",o="people",s="People",i="primitive",r="web",l="free",h="2026-11-21",d="One person or team: their profile picture when there is one, otherwise initials on a tint that is always the same for the same name (the identity colours, the same hash Avatar Group uses).",c="The initials are there at once and the photo resolves over them once it has loaded and decoded, blur to sharp; a failed image changes nothing and a cached one shows with no animation. Status (online, away, busy, offline) has its own shape each, morphs between them, and is part of the accessible name. A link or a button when given href or onClick, with a focus ring that follows the shape.",p="Change the status: the mark morphs from shape to shape. A photo resolves over the initials once it has decoded.",u='Use for one person or team beside their name: comment authors, a "shared with" row, the account menu button, a table cell. Pass `name` (it gives the initials, the tint and the accessible name) and `src` when you have a photo; the initials show until the photo has decoded and stay if it fails. `size` is "sm" (28), "md" (36), "lg" (44) like Avatar Group, or a number of pixels from 16 to 128. `shape="rounded"` for teams and workspaces. `status` adds a mark with its own shape (online dot, away ring, busy bar, offline outline) and appends the word to the accessible name (`statusLabel` changes the word). `ring` draws a 2px gap in the surface colour for sitting on photos (set `--ts-avatar-ring` on a parent for another colour). `badge` is a node you draw, placed at the top corner. `loading` shows a skeleton in the avatar\'s shape. Give `href` for a link or `onClick` for a button; without either it is a plain image that takes no focus, so it can sit inside your own link as one tab stop. For several overlapping people use Avatar Group; for a logo with no person or team behind it use a plain image.',g=["user avatar with initials fallback","profile picture of a person","show a user's online status on their avatar","team or workspace icon with initials","comment author picture","account button with the user's photo"],m=["default","hover","focus","active","loading"],f=[{keys:"Enter / Space",does:"Activates the avatar (Enter only for a link).",when:"it has onClick or href"}],y='A role="img" named by `alt` or `name` with the status word appended ("Ada Okafor, away"; `statusLabel` changes the word); with `href` or `onClick` it is a link or button with the same name. The photo, initials, status mark and `badge` are hidden, so put what a badge says in `alt` or an aria-label.',k=[{group:"Content",key:"name",label:"Name",type:"text",default:""},{group:"Style",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Style",key:"shape",label:"Shape",type:"select",options:["circle","rounded"],default:"circle"},{group:"Style",key:"tint",label:"Tint",type:"select",options:["auto","1","2","3","4","5","6","7","8","none"],default:"auto"},{group:"Style",key:"ring",label:"Gap ring",type:"toggle",default:!1},{group:"State",key:"status",label:"Status",type:"select",options:["none","online","away","busy","offline"],default:"none"},{group:"State",key:"loading",label:"Loading",type:"toggle",default:!1},{group:"State",key:"disabled",label:"Disabled",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],b={Team:{name:"Design Ops",shape:"rounded",size:"lg"},Online:{name:"Ada Okafor",status:"online",size:"lg"}},v=[{key:"name",control:{label:"Name",group:"Content",kind:"text"},type:"string",default:""},{key:"size",control:{label:"Size",group:"Style",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md"},{key:"shape",control:{label:"Shape",group:"Style",kind:"select"},options:["circle","rounded"],type:'"circle" | "rounded"',default:"circle"},{key:"tint",control:{label:"Tint",group:"Style",kind:"select"},options:["auto","1","2","3","4","5","6","7","8","none"],type:'"auto" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "none"',default:"auto"},{key:"ring",control:{label:"Gap ring",group:"Style",kind:"toggle"},type:"boolean",default:!1},{key:"status",control:{label:"Status",group:"State",kind:"select"},options:["none","online","away","busy","offline"],type:'"none" | "online" | "away" | "busy" | "offline"',default:"none"},{key:"loading",control:{label:"Loading",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"disabled",control:{label:"Disabled",group:"State",kind:"toggle"},type:"boolean",default:!1},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"src",type:"string",description:"Photo URL. It comes in over the initials once loaded and decoded; a failure keeps the initials. Changing it cross-fades photo to photo."},{key:"alt",type:"string",description:"Accessible name, if it should differ from `name`. The status word is appended."},{key:"initials",type:"string",description:"Override for the initials (at most two characters). By default the first letter of the first and last word of `name`."},{key:"fallback",type:"node",description:"Shown instead of initials when there is no name (an icon, a logo mark). With neither, a neutral person glyph."},{key:"statusLabel",type:"string",description:"The word announced for `status` (defaults to online / away / busy / offline, or the Phrasebook's words for them)."},{key:"badge",type:"node",description:"A node placed at the top corner, opposite the status: a count or a small logo you draw."},{key:"href",type:"string",description:"Makes the avatar a link (<a>) with hover lift, press give and a focus ring that follows the shape."},{key:"linkAs",type:"component",description:"The component the link is drawn with when `href` is given (a router's link, which takes `href`). Defaults to the Theme's `link` setting, else a plain <a>."},{key:"target",type:"string",description:'Link target; "_blank" also sets rel="noopener noreferrer" unless `rel` is given.'},{key:"rel",type:"string",description:"Link rel."},{key:"onClick",type:"(event: React.MouseEvent<HTMLButtonElement>) => void",description:"(event) => void. Makes the avatar a <button>. With href the avatar is a link and this runs on the link's click; the event is then the link's."},{key:"onLoad",type:"(event: { type: string; target: HTMLImageElement; currentTarget: HTMLImageElement; nativeEvent: Event }) => void",description:"(event) => void when the photo has loaded and decoded (also for a cached photo)."},{key:"onError",type:"(event: { type: string; target: HTMLImageElement; currentTarget: HTMLImageElement; nativeEvent: Event }) => void",description:"(event) => void when the photo fails; the initials stay."},{key:"imgProps",type:'{ loading?: "eager" | "lazy"; decoding?: "sync" | "async" | "auto"; fetchPriority?: "high" | "low" | "auto"; crossOrigin?: "anonymous" | "use-credentials"; referrerPolicy?: string; srcSet?: string; sizes?: string; width?: number; height?: number }',description:"Passed to the <img>: loading, decoding, referrerPolicy, srcSet, sizes, crossOrigin."},{key:"ref",type:"Ref<HTMLAnchorElement | HTMLButtonElement | HTMLSpanElement>",description:'The root element: the <a>, the <button>, or the role="img" <span>.'},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the avatar's root: a <span>, an <a> with href, a <button> with onClick. className and style are merged with the component's own."}],w=[],T={variant:null,size:["sm","md","lg"]},S={lead:"The attributes are on the root, where your `className` lands. The root is `<span>`; an `<a>` with `href` (or the `linkAs` component), a `<button>` with `onClick`. Set a variable with `style` on the component. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-loading","`loading` is on: the skeleton shows"],["data-disabled","`disabled` is on and the avatar is a link or a button"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-shape","`circle` `rounded`","never; circle by default"],["data-ring","present when on","off"]]},{name:"Variables",head:["Variable","Default","What it sets"],rows:[["--ts-avatar-ring","`--ts-surface`","The colour of the gap ring and of the edge around the status mark"]]}]},A={demo:!0},E="npm i motion react react-dom   # React 18 or 19, motion >= 11",L="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",x=`import { Theme } from "./components/_shared/theme";
import { Avatar } from "./components/avatar";

<Theme preset="tweensmith" mode="dark">
  <Avatar
    name={user.name}
    src={user.photoUrl}
    status={user.presence}
    size="lg"
    href={\`/people/\${user.id}\`}
  />
</Theme>`,M=[],P=[{path:"avatar/index.jsx",bytes:20032},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6588}],R=!0,z=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the avatar's root: a <span>, an <a> with href, a <button> with onClick. className and style are merged with the component's own.
 */
export interface AvatarProps extends Omit<React.ComponentPropsWithoutRef<"span">, "src" | "alt" | "initials" | "fallback" | "statusLabel" | "badge" | "href" | "linkAs" | "target" | "rel" | "onClick" | "onLoad" | "onError" | "imgProps" | "ref" | "name" | "size" | "shape" | "tint" | "ring" | "status" | "loading" | "disabled" | "demo"> {
  /**
   * Photo URL. It comes in over the initials once loaded and decoded; a failure keeps the initials. Changing it cross-fades photo to photo.
   */
  src?: string;
  /** Accessible name, if it should differ from \`name\`. The status word is appended. */
  alt?: string;
  /**
   * Override for the initials (at most two characters). By default the first letter of the first and last word of \`name\`.
   */
  initials?: string;
  /**
   * Shown instead of initials when there is no name (an icon, a logo mark). With neither, a neutral person glyph.
   */
  fallback?: React.ReactNode;
  /**
   * The word announced for \`status\` (defaults to online / away / busy / offline, or the Phrasebook's words for them).
   */
  statusLabel?: string;
  /** A node placed at the top corner, opposite the status: a count or a small logo you draw. */
  badge?: React.ReactNode;
  /** Makes the avatar a link (<a>) with hover lift, press give and a focus ring that follows the shape. */
  href?: string;
  /**
   * The component the link is drawn with when \`href\` is given (a router's link, which takes \`href\`). Defaults to the Theme's \`link\` setting, else a plain <a>.
   */
  linkAs?: React.ElementType;
  /** Link target; "_blank" also sets rel="noopener noreferrer" unless \`rel\` is given. */
  target?: string;
  /** Link rel. */
  rel?: string;
  /**
   * (event) => void. Makes the avatar a <button>. With href the avatar is a link and this runs on the link's click; the event is then the link's.
   */
  onClick?: ((event: React.MouseEvent<HTMLButtonElement>) => void);
  /** (event) => void when the photo has loaded and decoded (also for a cached photo). */
  onLoad?: ((event: { type: string; target: HTMLImageElement; currentTarget: HTMLImageElement; nativeEvent: Event }) => void);
  /** (event) => void when the photo fails; the initials stay. */
  onError?: ((event: { type: string; target: HTMLImageElement; currentTarget: HTMLImageElement; nativeEvent: Event }) => void);
  /** Passed to the <img>: loading, decoding, referrerPolicy, srcSet, sizes, crossOrigin. */
  imgProps?: { loading?: "eager" | "lazy"; decoding?: "sync" | "async" | "auto"; fetchPriority?: "high" | "low" | "auto"; crossOrigin?: "anonymous" | "use-credentials"; referrerPolicy?: string; srcSet?: string; sizes?: string; width?: number; height?: number };
  /** The root element: the <a>, the <button>, or the role="img" <span>. */
  ref?: React.Ref<HTMLAnchorElement | HTMLButtonElement | HTMLSpanElement>;
  /**
   * Name
   * @default ""
   */
  name?: string;
  /**
   * Size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Shape
   * @default "circle"
   */
  shape?: "circle" | "rounded";
  /**
   * Tint
   * @default "auto"
   */
  tint?: "auto" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "none";
  /**
   * Gap ring
   * @default false
   */
  ring?: boolean;
  /**
   * Status
   * @default "none"
   */
  status?: "none" | "online" | "away" | "busy" | "offline";
  /**
   * Loading
   * @default false
   */
  loading?: boolean;
  /**
   * Disabled
   * @default false
   */
  disabled?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Avatar. One person or team: their profile picture when there is one, otherwise initials on a tint that is always the same for the same name (the identity colours, the same hash Avatar Group uses).
 * Docs: the \`usage\` field of components/avatar/meta.json.
 */
export declare function Avatar(props: AvatarProps): React.ReactElement | null;`,C={slug:"avatar",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types `onClick`'s event as React's own, `React.MouseEvent<HTMLButtonElement>`, and says that with `href` the avatar is a link and the handler runs on the link's click. It was typed with the browser's event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Writes data-loading while loading and data-disabled while a disabled link or button, for selectors; the record lists what it promises for restyling. A link is drawn with `linkAs`, or the Theme's link setting. The status words read from the Phrasebook."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"In right to left the status mark and the badge sit on the left-hand corners, mirrored."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-21",kind:"added",summary:"First version of Avatar."}]},H=[],O=["avatar-group"],N={slug:e,name:t,export:"Avatar",category:n,categoryName:a,subcategory:o,subcategoryName:s,level:i,platform:r,tier:l,added:h,lead:d,description:c,hint:p,usage:u,intents:g,states:m,keyboard:f,screenReader:y,controls:k,presets:b,props:v,exports:w,matrix:T,styling:S,demoProps:A,install:E,theming:L,usageSnippet:x,dependencies:M,files:P,typed:R,types:z,history:C,recipes:H,related:O};export{h as added,n as category,a as categoryName,k as controls,N as default,A as demoProps,M as dependencies,c as description,w as exports,P as files,p as hint,C as history,E as install,g as intents,f as keyboard,d as lead,i as level,T as matrix,t as name,r as platform,b as presets,v as props,H as recipes,O as related,y as screenReader,e as slug,m as states,S as styling,o as subcategory,s as subcategoryName,L as theming,l as tier,R as typed,z as types,u as usage,x as usageSnippet};
