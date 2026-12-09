const e="avatar-group",t="Avatar Group",n="display",o="Display",s="people",a="People",i="primitive",r="web",l="free",p='An overlapping avatar stack of your people with a "+N" overflow chip.',c="Hover or keyboard focus fans the stack apart on a spring, the face under the pointer lifts, and a name tooltip appears; the chip's tooltip and accessible name list everyone it hides. Photos fall back to initials when missing or broken, each person keeps an identity colour, and an optional presence dot is always backed by text. One person (or max 1) renders a single avatar. `demo` shows it in the header of a shared launch brief with live presence, follow mode and a searchable people list.",h="Hover the faces: the stack fans out and the nearest one lifts. Click +7 for everyone, click a face to follow.",d='Pass `people` as an array of { id, name, src, initials, color, presence, href or onClick }. Keep `max` at 3–6 so the stack reads at a glance; the rest go into the "+N" chip, whose label names them, and `onOverflowClick(hiddenPeople)` lets you open your own full list. `onSelect(person, index)` makes every face a button; a person\'s `href` makes it a link. For a single avatar pass one person (or max={1}). Use in a document, project or channel header to show who is here, next to Share. For a full member directory, use a table.',m=["avatar stack with +N overflow","show who is viewing this document","collaborators presence in a header","multiplayer avatars with follow mode","facepile with online status"],g=["default","hover","open"],f=[{keys:"Tab",does:'Moves through each face that is a link or button, then the "+N" chip, one stop each; the focused face shows its name tooltip.',when:"with `people`"},{keys:"Enter",does:"Opens a face's link, or calls `onSelect` for a face button.",when:"with `people`"},{keys:"Tab",does:"Moves focus into the stack once, onto the last face that had focus (the first face at the start), and fans the stack out; Tab again leaves the stack.",when:"the `demo` header"},{keys:"ArrowLeft / ArrowRight / ArrowUp / ArrowDown",does:'Moves focus to the previous or next face or the "+N" chip, and the tooltip follows it.',when:"focus is in the stack"},{keys:"Home / End",does:'Moves focus to the first face or to the "+N" chip.',when:"focus is in the stack"},{keys:"Enter / Space",does:"On a face, follows that person or stops following; on the chip, opens the people list with focus in its search field.",when:"focus is in the stack"},{keys:"Escape",does:"Stops following the person you follow.",when:"following someone, focus in the stack"},{keys:"Character",does:"Filters the people list by name or role.",when:"the people list is open"},{keys:"ArrowDown / ArrowUp",does:"Moves the highlight to the next or previous person who is here; offline people are skipped.",when:"the people list is open"},{keys:"Enter",does:"Follows the highlighted person (or the only match) and closes the list, returning focus to the chip.",when:"the people list is open"},{keys:"Escape",does:"Closes the people list and returns focus to the chip.",when:"the people list is open"},{keys:"Tab",does:"Cycles between the close button and the search field without leaving the sheet.",when:"the people list is open as a sheet on a phone"}],u="With `people`, a group named by `label` (default: the names shown and the overflow count, joined in the locale's way); each face is a button, link or image named by the person's `alt` or name plus presence in words, and the \"+N\" chip is named by the people it hides. The `demo` header is a toolbar whose faces say name, role, presence and what the person is doing, with follow as a pressed state; on touch the stack is a single button that opens the people list. The people list is a dialog with a search combobox over a listbox, a polite count of matches, and a polite live region for joins, leaves and follow changes.",y=[{group:"Layout",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Layout",key:"max",label:"Max visible",type:"range",min:1,max:8,step:1,default:5},{group:"Layout",key:"overlap",label:"Overlap %",type:"range",min:10,max:50,step:5,default:30},{group:"Layout",key:"stackOrder",label:"Stack order",type:"select",options:["first-on-top","last-on-top"],default:"first-on-top"},{group:"Demo",key:"live",label:"Live presence",type:"toggle",default:!0},{group:"Demo",key:"interval",label:"Live interval (ms)",type:"range",min:1500,max:6e3,step:500,default:3e3},{group:"Look",key:"showPresence",label:"Presence dots",type:"toggle",default:!0},{group:"Motion",key:"lift",label:"Magnet lift (px)",type:"range",min:0,max:20,step:2,default:10},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],k={"Compact toolbar":{size:"sm",max:4,overlap:35},"Roomy header":{size:"lg",max:6,overlap:20},"Right on top":{stackOrder:"last-on-top",overlap:40},"Static roster":{live:!1,showPresence:!1,lift:0}},v=[{key:"size",control:{label:"Size",group:"Layout",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg" | number',default:"md",description:"Avatar diameter: sm 28, md 36, lg 44, or px."},{key:"max",control:{label:"Max visible",group:"Layout",kind:"range"},range:{min:1,max:8,step:1},type:"number",default:5,description:'How many faces show before the rest collapse into "+N". 1 shows a single avatar.'},{key:"overlap",control:{label:"Overlap %",group:"Layout",kind:"range"},range:{min:10,max:50,step:5},type:"number",default:30},{key:"stackOrder",control:{label:"Stack order",group:"Layout",kind:"select"},options:["first-on-top","last-on-top"],type:'"first-on-top" | "last-on-top"',default:"first-on-top"},{key:"live",control:{label:"Live presence",group:"Demo",kind:"toggle"},type:"boolean",default:!0},{key:"interval",control:{label:"Live interval (ms)",group:"Demo",kind:"range"},range:{min:1500,max:6e3,step:500},type:"number",default:3e3},{key:"showPresence",control:{label:"Presence dots",group:"Look",kind:"toggle"},type:"boolean",default:!0,description:"Draw each person's presence dot (active, idle, offline); the word is added to their accessible name."},{key:"lift",control:{label:"Magnet lift (px)",group:"Motion",kind:"range"},range:{min:0,max:20,step:2},type:"number",default:10},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"Show the gallery's live collaboration header (sample team, presence script, follow mode, people list). Ignored when you pass people. Leave off in real UI; `live` and `interval` only apply to it."},{key:"people",type:'Array<{ id?: string; name: string; src?: string; initials?: string; color?: string; presence?: "active" | "idle" | "offline"; description?: string; alt?: string; href?: string; target?: string; onClick?: (event: React.MouseEvent<HTMLButtonElement>, person: { id?: string; name: string; src?: string; initials?: string; color?: string; presence?: "active" | "idle" | "offline"; description?: string; alt?: string; href?: string; target?: string; key: string }) => void }>',description:"Who to show, in order. name is required (it is the accessible name and the tooltip); src falls back to initials (given or taken from the name) when missing or broken; color is the identity colour behind initials; description is a second tooltip line. Any data-… or aria-… key on a person goes onto that face's element."},{key:"onSelect",type:'(person: { id?: string; name: string; src?: string; initials?: string; color?: string; presence?: "active" | "idle" | "offline"; description?: string; alt?: string; href?: string; target?: string; key: string }, index: number, event: React.MouseEvent<HTMLButtonElement>) => void',description:"Called when a face is clicked or activated, with the person you passed (plus the `key` the stack gave it), its index and the click event; makes every face a button. A face with href is a link, and the event is then the link's."},{key:"onOverflowClick",type:'(hiddenPeople: Array<{ id?: string; name: string; src?: string; initials?: string; color?: string; presence?: "active" | "idle" | "offline"; description?: string; alt?: string; href?: string; target?: string; key: string }>, event: React.MouseEvent<HTMLButtonElement>) => void',description:'Makes the "+N" chip a button and gets the people it hides (as passed, plus `key`) and the click event, so you can open your own list. Without it the chip is a focusable label that lists them in its tooltip.'},{key:"label",type:"string",description:'Accessible name of the group. Defaults to the names shown and the overflow count ("Ada, Lin and 3 more").'},{key:"labels",type:"{ active?: string; idle?: string; offline?: string; more?: string; moreNamed?: string; chip?: string }",description:`Your own words for any of the stack's, by key: the presence words (active, idle, offline), "more" ("{count} more", the chip's tooltip and the end of the group's name), "moreNamed" ("{count} more: {names}", the chip's accessible name) and "chip" ("+{count}"). Unset keys come from the Theme's Phrasebook, then English.`},{key:"linkAs",type:"component",description:"The component a person with `href` is drawn with (a router's link, which takes `href`). Defaults to the Theme's `link` setting, else a plain <a>."},{key:"disabled",type:"boolean",description:"Faces and chip stop acting (links lose their href, buttons are disabled) and dim.",default:!1},{key:"ref",type:"Ref<HTMLDivElement>",description:"The root element."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own."}],w=[],b={variant:null,size:["sm","md","lg"]},x={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-open","the stack is fanned out: on hover or keyboard focus, and always on a touch screen when a face can be tapped"],["data-disabled","`disabled` is on"]]}]},A={demo:!0},T="npm i motion react react-dom   # React 18 or 19, motion >= 11",L="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",M=`import { Theme } from "./components/_shared/theme";
import { AvatarGroup } from "./components/avatar-group";

<Theme preset="tweensmith" mode="dark">
  <AvatarGroup
    max={4}
    people={members.map((m) => ({ id: m.id, name: m.name, src: m.photoUrl, presence: m.online ? "active" : "offline", href: \`/people/\${m.id}\` }))}
    onOverflowClick={(hidden) => openMembers(hidden)}
  />
  
  {/* a single avatar */}
  <AvatarGroup people={[{ name: user.name, src: user.photoUrl }]} size="lg" />
</Theme>`,E=[],R=[{path:"avatar-group/index.jsx",bytes:71478},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/media.js",bytes:1103},{path:"_shared/page.jsx",bytes:6754},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/art.jsx",bytes:7926},{path:"_shared/rolling-number.jsx",bytes:7083},{path:"_shared/chart.jsx",bytes:23343},{path:"_shared/overlay.jsx",bytes:20171}],N=!0,S=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the root <div>. className and style are merged with the component's own.
 */
export interface AvatarGroupProps extends Omit<React.ComponentPropsWithoutRef<"div">, "people" | "max" | "size" | "onSelect" | "onOverflowClick" | "label" | "labels" | "linkAs" | "disabled" | "showPresence" | "demo" | "ref" | "overlap" | "stackOrder" | "live" | "interval" | "lift"> {
  /**
   * Who to show, in order. name is required (it is the accessible name and the tooltip); src falls back to initials (given or taken from the name) when missing or broken; color is the identity colour behind initials; description is a second tooltip line. Any data-… or aria-… key on a person goes onto that face's element.
   */
  people?: Array<{ id?: string; name: string; src?: string; initials?: string; color?: string; presence?: "active" | "idle" | "offline"; description?: string; alt?: string; href?: string; target?: string; onClick?: ((event: React.MouseEvent<HTMLButtonElement>, person: { id?: string; name: string; src?: string; initials?: string; color?: string; presence?: "active" | "idle" | "offline"; description?: string; alt?: string; href?: string; target?: string; key: string }) => void) }>;
  /**
   * How many faces show before the rest collapse into "+N". 1 shows a single avatar.
   * @default 5
   */
  max?: number;
  /**
   * Avatar diameter: sm 28, md 36, lg 44, or px.
   * @default "md"
   */
  size?: "sm" | "md" | "lg" | number;
  /**
   * Called when a face is clicked or activated, with the person you passed (plus the \`key\` the stack gave it), its index and the click event; makes every face a button. A face with href is a link, and the event is then the link's.
   */
  onSelect?: ((person: { id?: string; name: string; src?: string; initials?: string; color?: string; presence?: "active" | "idle" | "offline"; description?: string; alt?: string; href?: string; target?: string; key: string }, index: number, event: React.MouseEvent<HTMLButtonElement>) => void);
  /**
   * Makes the "+N" chip a button and gets the people it hides (as passed, plus \`key\`) and the click event, so you can open your own list. Without it the chip is a focusable label that lists them in its tooltip.
   */
  onOverflowClick?: ((hiddenPeople: Array<{ id?: string; name: string; src?: string; initials?: string; color?: string; presence?: "active" | "idle" | "offline"; description?: string; alt?: string; href?: string; target?: string; key: string }>, event: React.MouseEvent<HTMLButtonElement>) => void);
  /**
   * Accessible name of the group. Defaults to the names shown and the overflow count ("Ada, Lin and 3 more").
   */
  label?: string;
  /**
   * Your own words for any of the stack's, by key: the presence words (active, idle, offline), "more" ("{count} more", the chip's tooltip and the end of the group's name), "moreNamed" ("{count} more: {names}", the chip's accessible name) and "chip" ("+{count}"). Unset keys come from the Theme's Phrasebook, then English.
   */
  labels?: { active?: string; idle?: string; offline?: string; more?: string; moreNamed?: string; chip?: string };
  /**
   * The component a person with \`href\` is drawn with (a router's link, which takes \`href\`). Defaults to the Theme's \`link\` setting, else a plain <a>.
   */
  linkAs?: React.ElementType;
  /**
   * Faces and chip stop acting (links lose their href, buttons are disabled) and dim.
   * @default false
   */
  disabled?: boolean;
  /**
   * Draw each person's presence dot (active, idle, offline); the word is added to their accessible name.
   * @default true
   */
  showPresence?: boolean;
  /**
   * Show the gallery's live collaboration header (sample team, presence script, follow mode, people list). Ignored when you pass people. Leave off in real UI; \`live\` and \`interval\` only apply to it.
   * @default false
   */
  demo?: boolean;
  /** The root element. */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Overlap %
   * @default 30
   */
  overlap?: number;
  /**
   * Stack order
   * @default "first-on-top"
   */
  stackOrder?: "first-on-top" | "last-on-top";
  /**
   * Live presence
   * @default true
   */
  live?: boolean;
  /**
   * Live interval (ms)
   * @default 3000
   */
  interval?: number;
  /**
   * Magnet lift (px)
   * @default 10
   */
  lift?: number;
}

/**
 * Avatar Group. An overlapping avatar stack of your people with a "+N" overflow chip.
 * Docs: the \`usage\` field of components/avatar-group/meta.json.
 */
export declare function AvatarGroup(props: AvatarGroupProps): React.ReactElement | null;`,P={slug:"avatar-group",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-03",kind:"fixed",scope:"kit",summary:"A rolling figure written in another script's digits (Arabic-Indic, Persian, Devanagari, Bengali, Thai and the rest) now rolls as a Latin one does, its reel drawn in the same digits; in a right-to-left page those digits, and a Persian percent sign, stand where the same text would put them."},{version:"0.1.0",date:"2026-12-03",kind:"fixed",scope:"kit",summary:"A rolling figure keeps its digits in order in a right-to-left page (12 no longer reads 21), and a percent sign, a currency or a word around the number stands where the same text would put it."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types the click event of a person's `onClick`, `onSelect` and `onOverflowClick` as React's own, `React.MouseEvent<HTMLButtonElement>`, and says that a face with `href` is a link whose click it then is. It was typed with the browser's event. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"Writes data-open while the stack is fanned out and data-disabled while disabled, for selectors; the record lists what it promises for restyling. A `labels` prop and the Theme's Phrasebook give the stack's words, and names are joined in the locale's way. A face with `href` is drawn with `linkAs`, or the Theme's link setting. A person's data-… and aria-… keys reach its face."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"Right to left: the stack runs from the right, the faces fan out to the left, the presence dot and the chip's number sit on the mirrored side."},{version:"0.1.0",date:"2026-11-28",kind:"accessibility",summary:"The gallery demo's people search ignores Enter and the arrows while an input method is composing."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-23",kind:"fixed",summary:"The faces' stacking order stays inside the component, so a stack no longer paints over a menu, sheet or sticky bar that sits above the page. While a face shows its name the group lets go, so the name is still over what follows it."},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Avatar Group."}]},C=[],D=["avatar"],O={slug:e,name:t,export:"AvatarGroup",category:n,categoryName:o,subcategory:s,subcategoryName:a,level:i,platform:r,tier:l,lead:p,description:c,hint:h,usage:d,intents:m,states:g,keyboard:f,screenReader:u,controls:y,presets:k,props:v,exports:w,matrix:b,styling:x,demoProps:A,install:T,theming:L,usageSnippet:M,dependencies:E,files:R,typed:N,types:S,history:P,recipes:C,related:D};export{n as category,o as categoryName,y as controls,O as default,A as demoProps,E as dependencies,c as description,w as exports,R as files,h as hint,P as history,T as install,m as intents,f as keyboard,p as lead,i as level,b as matrix,t as name,r as platform,k as presets,v as props,C as recipes,D as related,u as screenReader,e as slug,g as states,x as styling,s as subcategory,a as subcategoryName,L as theming,l as tier,N as typed,S as types,d as usage,M as usageSnippet};
