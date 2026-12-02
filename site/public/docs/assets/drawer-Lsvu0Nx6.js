const e="drawer",t="Drawer",o="overlays",n="Overlays",s="dialogs",a="Dialogs",r="composite",i="web",l="free",d="2026-11-30",h="Side sheet or bottom sheet you can throw closed: release decides by distance and velocity, the bottom sheet snaps between half and full, and the backdrop fades with the drag.",c="Holds any content: a title, a description, your children as the scrolling body and a pinned footer. Modal: focus trap, inert page behind, scroll lock, focus returns.",p="Drag the header and flick: velocity decides whether it closes.",u='Use for secondary tasks that keep page context (cart, filters, details, navigation on a phone). Pass `title`, `description`, the body as `children` and actions as `footer` (a node or ({ close, busy }) => node). Pick `side` (right, left, bottom) and `size` (sm, md, lg) or `width`. It opens from its own trigger button; pass `trigger` as your own element or `(props) => <Button {...props} />`, or control it with `open` / `onOpenChange` (opened by state with no `trigger`, it renders no button). Set `busy` while your save runs: the drawer cannot be closed until you clear it. On phones it becomes a bottom sheet; `sheetOnPhone={false}` keeps a side drawer. Keep the header as the drag handle so content can still scroll. `side` names the screen\'s own side, left or right: in a right-to-left page it does not swap, so there the default `side="right"` is the start of the line and `side="left"` is the end; the header, the Close button and the body follow the page\'s direction. `labels` replaces the words the drawer writes itself (close, sheetHeight, fullHeight, halfHeight, panel); a Phrasebook on <Theme> fills the rest.',g=["slide out cart panel","side drawer","bottom sheet on mobile","off canvas panel with filters"],b=["default","open"],f=[{keys:"Enter / Space",does:"Opens the drawer and moves focus to the element marked `data-autofocus`, else to Close.",when:"on the trigger"},{keys:"Tab / Shift+Tab",does:"Moves through the drawer's controls and wraps at the ends; focus does not leave the drawer. The order is Close, the body's controls, then the footer's; on a bottom sheet the grabber comes first. Tab onto a control below the fold of a half-height sheet raises the sheet to full height."},{keys:"Escape",does:"Closes the drawer and returns focus to the trigger. Opened by state with no trigger, focus returns to what had it before, or to `returnFocusTo` when that is given.",when:"closeOnEscape, and not `busy` (unless `closeWhileBusy`)"},{keys:"Enter / Space",does:"Closes the drawer and returns focus the same way.",when:"on Close, or on a footer control that calls `close`"},{keys:"ArrowUp / ArrowRight / PageUp / End",does:"Raises the sheet to full height.",when:"on a bottom sheet's grabber"},{keys:"ArrowDown / ArrowLeft / PageDown / Home",does:"Lowers the sheet to half height.",when:"on a bottom sheet's grabber"},{keys:"Enter / Space",does:"Switches the sheet between half and full height.",when:"on a bottom sheet's grabber"}],y='A modal dialog (aria-modal) named by `title`, else `aria-label`, else a `triggerLabel` you passed, else "Panel", and described by `description`; the title is a heading. While it is open the page behind is inert, so nothing outside the drawer is read or reached. The trigger says aria-haspopup="dialog" and whether the drawer is open (aria-expanded). Close is a button named "Close". On a bottom sheet the grabber is a vertical slider named "Sheet height" whose value reads "Half height" or "Full height". While `busy` the dialog is aria-busy and, unless `closeWhileBusy` is set, Close is disabled and Escape and a press outside do nothing until it clears. If Close holds focus when it turns disabled, focus moves to the dialog itself and returns to Close when `busy` clears, unless the reader has moved on.',w=[{group:"Layout",key:"side",label:"Side",type:"select",options:["right","left","bottom"],default:"right"},{group:"Layout",key:"width",label:"Width (sides)",type:"range",min:300,max:560,step:10,default:400},{group:"Behaviour",key:"snapPoints",label:"Half / full snap (bottom)",type:"toggle",default:!0},{group:"Behaviour",key:"closeThreshold",label:"Close past (fraction)",type:"range",min:.15,max:.7,step:.05,default:.35},{group:"Behaviour",key:"defaultOpen",label:"Open on mount",type:"toggle",default:!1},{group:"Behaviour",key:"sheetOnPhone",label:"Bottom sheet on phones",type:"toggle",default:!0},{group:"Content",key:"triggerLabel",label:"Trigger label",type:"text",default:"Open"},{group:"Content",key:"title",label:"Title",type:"text",default:""},{group:"Content",key:"description",label:"Description",type:"text",default:""},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],m={"Bottom sheet":{side:"bottom"},Left:{side:"left"}},k=[{key:"side",control:{label:"Side",group:"Layout",kind:"select"},options:["right","left","bottom"],type:'"right" | "left" | "bottom"',default:"right",description:"right, left or bottom. On phones every drawer is a bottom sheet unless sheetOnPhone is false."},{key:"width",control:{label:"Width (sides)",group:"Layout",kind:"range"},range:{min:300,max:560,step:10},type:"number",default:400,description:"Width of a side sheet in px (capped at the screen width)."},{key:"snapPoints",control:{label:"Half / full snap (bottom)",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0},{key:"closeThreshold",control:{label:"Close past (fraction)",group:"Behaviour",kind:"range"},range:{min:.15,max:.7,step:.05},type:"number",default:.35},{key:"defaultOpen",control:{label:"Open on mount",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1,description:"Open on mount when uncontrolled."},{key:"sheetOnPhone",control:{label:"Bottom sheet on phones",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0,description:"On phones, turn a side drawer into a bottom sheet. false keeps it a side drawer, at most the screen width minus 48px."},{key:"triggerLabel",control:{label:"Trigger label",group:"Content",kind:"text"},type:"string",default:"Open",description:"Label of the built-in trigger button; when you pass one it is also the drawer's name for screen readers when there is no title. The default, \"Open\", is never used as that name: give a drawer with no title an `aria-label`. Left at its default the button's word is the `open` label, so `labels` or a Phrasebook translates it."},{key:"title",control:{label:"Title",group:"Content",kind:"text"},type:"string",default:"",description:"Heading of the drawer; also its accessible name."},{key:"description",control:{label:"Description",group:"Content",kind:"text"},type:"string",default:"",description:"One line under the title, linked as the dialog's description."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1,description:"Show the gallery's cart when there are no children and no footer."},{key:"children",type:"node | ((api: { close: () => void; busy: boolean }) => node)",description:"The scrolling body: any content, or ({ close, busy }) => node. Empty by default; the gallery's cart appears only with `demo`."},{key:"footer",type:"node | ((api: { close: () => void; busy: boolean }) => node) | null",description:"Pinned actions under the body: any node, or ({ close, busy }) => node. None by default."},{key:"size",type:'"sm" | "md" | "lg"',description:"sm, md or lg. Side sheets: 320, 400 or 560px wide (overrides width). Bottom sheets: hug the content up to half the screen, 88% of the screen, or 94%. Left unset, a bottom sheet hugs its content up to 88% of the screen."},{key:"open",type:"boolean",description:"Controlled open state. Leave undefined to let the drawer manage itself."},{key:"onOpenChange",type:'(open: boolean, reason: "trigger" | "button" | "drag" | "footer" | "escape" | "outside") => void',description:'(open: boolean, reason) => void. reason: "trigger", "button" (Close), "drag", "footer" (your footer or children called close()), "escape" or "outside".'},{key:"onClose",type:'(reason: "button" | "drag" | "footer" | "escape" | "outside") => void',description:"(reason) => void when the drawer closes, with the same reasons."},{key:"closeOnEscape",type:"boolean",description:"Escape closes the drawer.",default:!0},{key:"closeOnOutside",type:"boolean",description:"A press on the backdrop closes the drawer.",default:!0},{key:"showClose",type:"boolean",description:"Show the Close (X) button in the header. If you hide it, give the footer a way out.",default:!0},{key:"busy",type:"boolean",description:"Your own busy flag: Escape, outside press, Close and drag do nothing until it clears; the footer's close() still works.",default:!1},{key:"closeWhileBusy",type:"boolean",description:"Let the drawer close while busy.",default:!1},{key:"trigger",type:'element | ((props: { ref: Ref<HTMLButtonElement>; onClick: () => void; "aria-haspopup": "dialog"; "aria-expanded": boolean; disabled?: boolean }) => node) | null',description:"Your own trigger: an element (cloned with a ref, onClick and aria attributes), or (props) => node spreading { ref, onClick, aria-haspopup, aria-expanded, disabled }. Left out, a built-in button labelled `triggerLabel` shows, unless you pass `open`. null renders none."},{key:"triggerIcon",type:"string",description:'Icon name on the built-in trigger button, or "none".',default:"none"},{key:"disabled",type:"boolean",description:"Disables the trigger so the drawer can't be opened from it.",default:!1},{key:"returnFocusTo",type:"RefObject<HTMLElement | null> | HTMLElement | string | (() => RefObject<HTMLElement | null> | HTMLElement | string | null) | false",description:"Where focus goes on close: a ref, an element, a CSS selector or a function returning one. Default: the trigger, else what had focus before opening, else the control nearest to it. false leaves focus alone."},{key:"labels",type:"{ close?: string; sheetHeight?: string; fullHeight?: string; halfHeight?: string; panel?: string; open?: string }",description:'Words the drawer writes itself, for translation: close ("Close", the Close button\'s name for screen readers), sheetHeight ("Sheet height", the bottom sheet\'s grabber), fullHeight and halfHeight ("Full height", "Half height", the grabber\'s value), panel ("Panel", the dialog\'s name when there is no title, no `aria-label` and no `triggerLabel` of yours), open ("Open", the built-in trigger\'s word while `triggerLabel` is left at its default). Pass only the ones you change; a Phrasebook on <Theme> fills the rest.'},{key:"ref",type:"Ref<HTMLDivElement>",description:"The dialog panel (null while closed). className, style and other props go to it too."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the dialog panel, a <div>, and so do className and style, merged with the panel's own."}],v=[],O={variant:null,size:["sm","md","lg"]},C={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`; the dialog panel, not the trigger; rendered only while open or closing. The backdrop is its sibling, so it does not take className or style. Set a variable with `style` on the component. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-open","while the drawer is open (off while it slides away)"],["data-loading","`busy` is on"],["data-dragging","while the header is being dragged"]]},{name:"Options",head:["Attribute","Values","Absent at"],rows:[["data-side","`right` `left` `bottom`","never: always written; it is the side the drawer is shown at, so bottom on a phone with `sheetOnPhone`"],["data-size","`sm` `md` `lg`","not set: a side sheet takes `width`, a bottom sheet hugs its content"]]},{name:"Variables",head:["Variable","Default","What it sets"],rows:[["--ts-drawer-fill","`--ts-surface`","The panel's background"],["--ts-drawer-radius","`--ts-radius-lg` + 4px (bottom sheet: + 6px, on phones + 8px)","The corners on the panel's open edge; the edges against the screen stay square"],["--ts-drawer-line","`--ts-line`","The panel's edge and the line above the footer"],["--ts-drawer-gap","10px","The space between the body's children"],["--ts-drawer-width","the `width` prop, or 320px, 400px or 560px by `size`","A side sheet's width, still capped at the screen (on phones the screen less 48px); set, it wins over `width` and `size`. Only with side left or right."]]}]},T={demo:!0,triggerLabel:"Cart",title:"Your cart"},x="npm i motion react react-dom   # React 18 or 19, motion >= 11",L="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",H=`import { Theme } from "./components/_shared/theme";
import { Drawer } from "./components/drawer";
import { Button } from "./components/button";

<Theme preset="tweensmith" mode="dark">
  <Drawer
    title="Filters"
    description="Narrow the list. Changes apply when you press Show."
    side="right"
    size="sm"
    trigger={<Button variant="secondary" label="Filters" />}
    footer={({ close }) => <Button label={\`Show \${count} results\`} fullWidth onClick={() => { apply(); close(); }} />}
  >
    <FilterForm />
  </Drawer>
  
  {/* app navigation on a phone, opened by state */}
  <Drawer
    side="left"
    sheetOnPhone={false}
    title="Menu"
    open={navOpen}
    onOpenChange={setNavOpen}
  >
    <NavLinks onNavigate={() => setNavOpen(false)} />
  </Drawer>
</Theme>`,P=[],R=[{path:"drawer/index.jsx",bytes:30096},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6588},{path:"_shared/art.jsx",bytes:7926},{path:"_shared/overlay.jsx",bytes:20148},{path:"button/index.jsx",bytes:16753},{path:"_shared/media.js",bytes:1103}],S=!0,E=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the dialog panel, a <div>, and so do className and style, merged with the panel's own.
 */
export interface DrawerProps extends Omit<React.ComponentPropsWithoutRef<"div">, "children" | "title" | "description" | "footer" | "side" | "size" | "width" | "sheetOnPhone" | "open" | "defaultOpen" | "onOpenChange" | "onClose" | "closeOnEscape" | "closeOnOutside" | "showClose" | "busy" | "closeWhileBusy" | "trigger" | "triggerLabel" | "triggerIcon" | "disabled" | "returnFocusTo" | "demo" | "labels" | "ref" | "snapPoints" | "closeThreshold"> {
  /**
   * The scrolling body: any content, or ({ close, busy }) => node. Empty by default; the gallery's cart appears only with \`demo\`.
   */
  children?: React.ReactNode | (((api: { close: (() => void); busy: boolean }) => React.ReactNode));
  /**
   * Heading of the drawer; also its accessible name.
   * @default ""
   */
  title?: string;
  /**
   * One line under the title, linked as the dialog's description.
   * @default ""
   */
  description?: string;
  /** Pinned actions under the body: any node, or ({ close, busy }) => node. None by default. */
  footer?: React.ReactNode | (((api: { close: (() => void); busy: boolean }) => React.ReactNode)) | null;
  /**
   * right, left or bottom. On phones every drawer is a bottom sheet unless sheetOnPhone is false.
   * @default "right"
   */
  side?: "right" | "left" | "bottom";
  /**
   * sm, md or lg. Side sheets: 320, 400 or 560px wide (overrides width). Bottom sheets: hug the content up to half the screen, 88% of the screen, or 94%. Left unset, a bottom sheet hugs its content up to 88% of the screen.
   */
  size?: "sm" | "md" | "lg";
  /**
   * Width of a side sheet in px (capped at the screen width).
   * @default 400
   */
  width?: number;
  /**
   * On phones, turn a side drawer into a bottom sheet. false keeps it a side drawer, at most the screen width minus 48px.
   * @default true
   */
  sheetOnPhone?: boolean;
  /** Controlled open state. Leave undefined to let the drawer manage itself. */
  open?: boolean;
  /**
   * Open on mount when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * (open: boolean, reason) => void. reason: "trigger", "button" (Close), "drag", "footer" (your footer or children called close()), "escape" or "outside".
   */
  onOpenChange?: ((open: boolean, reason: "trigger" | "button" | "drag" | "footer" | "escape" | "outside") => void);
  /** (reason) => void when the drawer closes, with the same reasons. */
  onClose?: ((reason: "button" | "drag" | "footer" | "escape" | "outside") => void);
  /**
   * Escape closes the drawer.
   * @default true
   */
  closeOnEscape?: boolean;
  /**
   * A press on the backdrop closes the drawer.
   * @default true
   */
  closeOnOutside?: boolean;
  /**
   * Show the Close (X) button in the header. If you hide it, give the footer a way out.
   * @default true
   */
  showClose?: boolean;
  /**
   * Your own busy flag: Escape, outside press, Close and drag do nothing until it clears; the footer's close() still works.
   * @default false
   */
  busy?: boolean;
  /**
   * Let the drawer close while busy.
   * @default false
   */
  closeWhileBusy?: boolean;
  /**
   * Your own trigger: an element (cloned with a ref, onClick and aria attributes), or (props) => node spreading { ref, onClick, aria-haspopup, aria-expanded, disabled }. Left out, a built-in button labelled \`triggerLabel\` shows, unless you pass \`open\`. null renders none.
   */
  trigger?: React.ReactElement | (((props: { ref: React.Ref<HTMLButtonElement>; onClick: (() => void); "aria-haspopup": "dialog"; "aria-expanded": boolean; disabled?: boolean }) => React.ReactNode)) | null;
  /**
   * Label of the built-in trigger button; when you pass one it is also the drawer's name for screen readers when there is no title. The default, "Open", is never used as that name: give a drawer with no title an \`aria-label\`. Left at its default the button's word is the \`open\` label, so \`labels\` or a Phrasebook translates it.
   * @default "Open"
   */
  triggerLabel?: string;
  /**
   * Icon name on the built-in trigger button, or "none".
   * @default "none"
   */
  triggerIcon?: string;
  /**
   * Disables the trigger so the drawer can't be opened from it.
   * @default false
   */
  disabled?: boolean;
  /**
   * Where focus goes on close: a ref, an element, a CSS selector or a function returning one. Default: the trigger, else what had focus before opening, else the control nearest to it. false leaves focus alone.
   */
  returnFocusTo?: React.RefObject<HTMLElement | null> | HTMLElement | string | ((() => React.RefObject<HTMLElement | null> | HTMLElement | string | null)) | false;
  /**
   * Show the gallery's cart when there are no children and no footer.
   * @default false
   */
  demo?: boolean;
  /**
   * Words the drawer writes itself, for translation: close ("Close", the Close button's name for screen readers), sheetHeight ("Sheet height", the bottom sheet's grabber), fullHeight and halfHeight ("Full height", "Half height", the grabber's value), panel ("Panel", the dialog's name when there is no title, no \`aria-label\` and no \`triggerLabel\` of yours), open ("Open", the built-in trigger's word while \`triggerLabel\` is left at its default). Pass only the ones you change; a Phrasebook on <Theme> fills the rest.
   */
  labels?: { close?: string; sheetHeight?: string; fullHeight?: string; halfHeight?: string; panel?: string; open?: string };
  /** The dialog panel (null while closed). className, style and other props go to it too. */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Half / full snap (bottom)
   * @default true
   */
  snapPoints?: boolean;
  /**
   * Close past (fraction)
   * @default 0.35
   */
  closeThreshold?: number;
}

/**
 * Drawer. Side sheet or bottom sheet you can throw closed: release decides by distance and velocity, the bottom sheet snaps between half and full, and the backdrop fades with the drag.
 * Docs: the \`usage\` field of components/drawer/meta.json.
 */
export declare function Drawer(props: DrawerProps): React.ReactElement | null;`,D={slug:"drawer",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-01",kind:"changed",summary:"The built-in trigger's word, \"Open\", is now one of the drawer's labels (`open`): left at its default, `labels` or a Phrasebook translates it with the drawer's other words. A `triggerLabel` of yours shows as before."},{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:'A drawer with no `title` and no `triggerLabel` of yours was announced to screen readers as "Open", the built-in button\'s default word, even with your own trigger or none. It is now announced as "Panel" (the `panel` label, which a Phrasebook translates). A `triggerLabel` you pass still names it, and so do `title`, `aria-label` and `aria-labelledby`. Nothing you see changed. A drawer with no title should be given an `aria-label`.'},{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"When `busy` turned on while Close held focus, focus fell to the page behind the drawer and stayed there, so a keyboard or screen reader user lost their place. Focus now moves to the dialog itself for that time and returns to Close when `busy` clears, unless the reader has moved on. With `closeWhileBusy`, or with focus anywhere else, nothing changed."},{version:"0.1.0",date:"2026-12-01",kind:"changed",summary:"The record now says what each key does and what a screen reader is told, written from pressing every key and reading what the drawer reports. The component did not change."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types a ref given as `returnFocusTo` as `RefObject<HTMLElement | null>`, which is what `useRef<HTMLButtonElement>(null)` gives under React 19's types; as the record was worded, types generated from it would have refused a plain ref. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"An element given as `trigger` from a server component is kept. Next.js's development server hands such an element over in a form the drawer did not recognise, so it drew its own Open button in its place and the page failed to hydrate. A trigger given from a client component behaves as before."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record now gives the exact types of `children`, `footer`, `side`, `onOpenChange`, `onClose`, `trigger`, `returnFocusTo` and `ref`, so the TypeScript declaration checks them. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"Drawer is now part of the free set, and nothing about its look or behaviour changed. You can restyle it through the variables its record lists (fill, corners, line, gap, a side sheet's width), replace the words it writes with the new `labels` prop or a Phrasebook, and use it right to left: the header and the Close button follow the page's direction. The panel carries `data-open`, `data-loading` and `data-dragging` while those states are on."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Drawer."}]},B=[],N=["modal"],W={slug:e,name:t,export:"Drawer",category:o,categoryName:n,subcategory:s,subcategoryName:a,level:r,platform:i,tier:l,added:d,lead:h,description:c,hint:p,usage:u,intents:g,states:b,keyboard:f,screenReader:y,controls:w,presets:m,props:k,exports:v,matrix:O,styling:C,demoProps:T,install:x,theming:L,usageSnippet:H,dependencies:P,files:R,typed:S,types:E,history:D,recipes:B,related:N};export{d as added,o as category,n as categoryName,w as controls,W as default,T as demoProps,P as dependencies,c as description,v as exports,R as files,p as hint,D as history,x as install,g as intents,f as keyboard,h as lead,r as level,O as matrix,t as name,i as platform,m as presets,k as props,B as recipes,N as related,y as screenReader,e as slug,b as states,C as styling,s as subcategory,a as subcategoryName,L as theming,l as tier,S as typed,E as types,u as usage,H as usageSnippet};
