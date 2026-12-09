const e="dropdown-menu",t="Dropdown Menu",n="overlays",o="Overlays",a="menus",s="Menus",r="composite",l="web",i="free",d="Action menu with nested submenus, checkbox items and typeahead.",c="A safe triangle from the pointer to the submenu keeps it open while you cut diagonally across other items.",p="Open Share, then cut diagonally to its submenu. Type a letter to jump.",u="Use for a list of actions behind one button (row actions, an overflow menu). Pass `items` as plain objects {id, label, icon, shortcut, disabled, danger, items (submenu), type:'checkbox'}, with {separator:true} between groups and {type:'label', label} for a group heading, and handle `onSelect(id, item)`. A label or an icon may be a node as well as a string (a string icon is an icon's name); give a node label a `textValue` for typeahead and the announcement, else its words are read. The menu closes on select unless `closeOnSelect` is false. Swap the button with `trigger`, control it with `open` / `onOpenChange`, and hold checkbox state with `checked` / `onCheckedChange`. Keep to 3 levels and put destructive actions last.",h=["dropdown menu with actions","more options menu","nested submenu","overflow menu on a button"],b=["default","open"],m=[{keys:"Enter / Space / ArrowDown",does:"Opens the menu with focus on the first item.",when:"on the button"},{keys:"ArrowUp",does:"Opens the menu with focus on the last item.",when:"on the button"},{keys:"ArrowDown / ArrowUp",does:"Moves to the next or previous item, skipping disabled items and wrapping at the ends."},{keys:"Home / End",does:"Moves to the first or last item."},{keys:"Character",does:"Moves to the next item whose label starts with that letter; letters typed quickly match a longer start."},{keys:"Enter / Space",does:"Chooses the item, closes the menu and returns focus to the button.",when:"on a plain item"},{keys:"Enter / Space",does:"Ticks or unticks the item and keeps the menu open.",when:"on a checkbox item"},{keys:"Enter / Space / ArrowRight",does:"Opens the submenu and moves to its first item; in a right-to-left page ArrowLeft opens it, and the submenu opens to the left.",when:"on an item with a submenu"},{keys:"ArrowLeft / Escape",does:"Closes the submenu and returns to the item that opened it; in a right-to-left page ArrowRight closes it.",when:"in a submenu"},{keys:"Escape",does:"Closes the menu and returns focus to the button."},{keys:"Tab",does:"Closes the menu and leaves focus on the button."},{keys:"Enter / Space",does:"Opens the submenu in place of the list, with a Back row first that returns to the level above.",when:"phones and touch screens"}],g="The button has aria-haspopup=\"menu\", aria-expanded and aria-controls, and is named by `label` (or by your `trigger`'s own name). The menu is role menu named by `label`; items are menuitem, checkbox items menuitemcheckbox with aria-checked, items with a submenu carry aria-haspopup and aria-expanded, and disabled items aria-disabled. A chosen item's label is said through a polite live region.",y=[{group:"Content",key:"label",label:"Trigger label",type:"text",default:"Options"},{group:"Layout",key:"placement",label:"Placement",type:"select",options:["bottom-start","bottom-end","top-start","right-start"],default:"bottom-start"},{group:"Debug",key:"showSafeArea",label:"Show safe triangle",type:"toggle",default:!1},{group:"Behaviour",key:"defaultOpen",label:"Open on mount",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],f={"See the triangle":{showSafeArea:!0},"Align end":{placement:"bottom-end"}},k=[{key:"label",control:{label:"Trigger label",group:"Content",kind:"text"},type:"string",default:"Options",description:"Text of the built-in trigger button; also the menu's accessible name."},{key:"placement",control:{label:"Placement",group:"Layout",kind:"select"},options:["bottom-start","bottom-end","top-start","right-start"],type:'"bottom-start" | "bottom-end" | "top-start" | "right-start"',default:"bottom-start"},{key:"showSafeArea",control:{label:"Show safe triangle",group:"Debug",kind:"toggle"},type:"boolean",default:!1},{key:"defaultOpen",control:{label:"Open on mount",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1,description:"Open on mount when uncontrolled."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"items",type:'Array<{ id?: string; label: string | node; textValue?: string; icon?: string | node; shortcut?: string; disabled?: boolean; danger?: boolean; type?: "checkbox"; closeOnSelect?: boolean; onSelect?: () => void; items?: Array<{ id?: string; label: string | node; textValue?: string; icon?: string | node; shortcut?: string; disabled?: boolean; danger?: boolean; type?: "checkbox"; closeOnSelect?: boolean; onSelect?: () => void; items?: Array<{ id?: string; label: string | node; textValue?: string; icon?: string | node; shortcut?: string; disabled?: boolean; danger?: boolean; type?: "checkbox"; closeOnSelect?: boolean; onSelect?: () => void } | { separator: true } | { type: "separator" } | { type: "label" | "group"; label: string } | null> } | { separator: true } | { type: "separator" } | { type: "label" | "group"; label: string } | null> } | { separator: true } | { type: "separator" } | { type: "label" | "group"; label: string } | null>',description:"[{ id, label, icon, shortcut, disabled, danger, items, type: 'checkbox', closeOnSelect }], plus { separator: true } and { type: 'label', label } for group headings. Empty by default; with no items the menu does not open. `icon` is an icon name or a node, `label` a string or a node, `textValue` the text typeahead and the announcement read for a node label (else its words). An item's own data-* and aria-* keys go onto its row. The type spells out three levels of submenu, and deeper levels take the same shape."},{key:"onSelect",type:'(id: string, item: { id?: string; label: string | node; textValue?: string; icon?: string | node; shortcut?: string; disabled?: boolean; danger?: boolean; type?: "checkbox"; closeOnSelect?: boolean; onSelect?: () => void }) => void',description:"(id, item) => void when an item is chosen (not for checkbox items or submenu parents). id falls back to the label when an item has none."},{key:"icon",type:"string",description:'Icon before the label on the built-in trigger, or "none".',default:"more"},{key:"trigger",type:'node | ((props: { ref: (el: HTMLElement | null) => void; onClick: () => void; onKeyDown: (event: { key: string; preventDefault: () => void }) => void; disabled?: boolean; open: boolean; "aria-haspopup": "menu"; "aria-expanded": boolean; "aria-controls"?: string; "data-open"?: string }) => node)',description:"Your own trigger: an element (cloned with ref, onClick, onKeyDown, aria attributes and data-open while open) or (props) => node spreading { ref, onClick, onKeyDown, disabled, aria-haspopup, aria-expanded, data-open }."},{key:"open",type:"boolean",description:"Controlled open state."},{key:"onOpenChange",type:'(open: boolean, reason: "trigger" | "select" | "escape" | "outside") => void',description:'(open: boolean, reason) => void; reason is "trigger", "select", "escape" (Escape or Tab) or "outside".'},{key:"closeOnSelect",type:"boolean",description:"Close after an item is chosen. An item's own closeOnSelect wins.",default:!0},{key:"closeOnEscape",type:"boolean",description:"Escape closes the menu (it still closes an open submenu).",default:!0},{key:"closeOnOutside",type:"boolean",description:"A press outside closes the menu.",default:!0},{key:"checked",type:"Record<string, boolean>",description:"Controlled checkbox state, { [id]: boolean }."},{key:"defaultChecked",type:"Record<string, boolean>",description:"Initial checkbox state when uncontrolled. `defaultChecks` is the older name and still works.",default:{}},{key:"defaultChecks",type:"Record<string, boolean>",description:"Older name for `defaultChecked`, kept so existing code works. Use `defaultChecked`."},{key:"onCheckedChange",type:"(id: string, checked: boolean, all: Record<string, boolean>) => void",description:"(id, checked, all) => void when a checkbox item is toggled."},{key:"disabled",type:"boolean",description:"Disables the trigger.",default:!1},{key:"labels",type:"{ back?: string }",description:'Words the menu writes itself, for translation: back ("Back", the first row of a submenu opened in place on phones). Pass only the ones you change; a Phrasebook on <Theme> fills the rest.'},{key:"ref",type:"Ref<HTMLElement>",description:"The trigger button. className, style and other props go to it too."},{key:"portal",type:"boolean | Element | RefObject<Element | null>",description:"Where the menu renders. true: through a portal into document.body, carrying the theme tokens found at the trigger, so an ancestor with overflow:hidden, transform, filter or backdrop-filter can't clip or move it (it still opens above a Modal or Drawer it sits in, and stays part of it for focus and outside presses). false: in place inside the component, as before. An element or ref: portaled into that element instead.",default:!0},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the menu's <button>, and so do className and style, merged with the button's own."}],w=[],v={variant:null,size:null},x={lead:"The attributes are on the root, where your `className` lands. The root is `<button>`; your own `trigger`, which gets `data-open` too; className reaches only the built-in button. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-open","the menu is open"],["data-disabled","`disabled` is on (the built-in button)"]]}]},S={demo:!0},O="npm i motion react react-dom   # React 18 or 19, motion >= 11",C="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",R=`import { Theme } from "./components/_shared/theme";
import { DropdownMenu } from "./components/dropdown-menu";
import { Button } from "./components/button";

<Theme preset="tweensmith" mode="dark">
  <DropdownMenu
    label="More"
    placement="bottom-end"
    items={[
      { id: "rename", label: "Rename", icon: "edit", shortcut: "F2" },
      { id: "copy", label: "Copy link", icon: "link" },
      { separator: true },
      { id: "delete", label: "Delete", icon: "trash", danger: true },
    ]}
    onSelect={(id) => run(id)}
  />
  
  {/* your own trigger, controlled checkboxes */}
  <DropdownMenu
    trigger={(props) => <Button {...props} variant="ghost" label="View" />}
    items={[{ type: "label", label: "Show" }, { id: "grid", label: "Grid", type: "checkbox" }]}
    checked={view}
    onCheckedChange={(id, on) => setView((v) => ({ ...v, [id]: on }))}
  />
</Theme>`,A=[],T=[{path:"dropdown-menu/index.jsx",bytes:12249},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/overlay.jsx",bytes:20171},{path:"_shared/menu.jsx",bytes:14030},{path:"_shared/media.js",bytes:1103}],D=!0,E=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the menu's <button>, and so do className and style, merged with the button's own.
 */
export interface DropdownMenuProps extends Omit<React.ComponentPropsWithoutRef<"button">, "items" | "onSelect" | "label" | "icon" | "trigger" | "open" | "defaultOpen" | "onOpenChange" | "closeOnSelect" | "closeOnEscape" | "closeOnOutside" | "checked" | "defaultChecked" | "defaultChecks" | "onCheckedChange" | "disabled" | "labels" | "ref" | "portal" | "placement" | "showSafeArea" | "demo"> {
  /**
   * [{ id, label, icon, shortcut, disabled, danger, items, type: 'checkbox', closeOnSelect }], plus { separator: true } and { type: 'label', label } for group headings. Empty by default; with no items the menu does not open. \`icon\` is an icon name or a node, \`label\` a string or a node, \`textValue\` the text typeahead and the announcement read for a node label (else its words). An item's own data-* and aria-* keys go onto its row. The type spells out three levels of submenu, and deeper levels take the same shape.
   */
  items?: Array<{ id?: string; label: string | React.ReactNode; textValue?: string; icon?: string | React.ReactNode; shortcut?: string; disabled?: boolean; danger?: boolean; type?: "checkbox"; closeOnSelect?: boolean; onSelect?: (() => void); items?: Array<{ id?: string; label: string | React.ReactNode; textValue?: string; icon?: string | React.ReactNode; shortcut?: string; disabled?: boolean; danger?: boolean; type?: "checkbox"; closeOnSelect?: boolean; onSelect?: (() => void); items?: Array<{ id?: string; label: string | React.ReactNode; textValue?: string; icon?: string | React.ReactNode; shortcut?: string; disabled?: boolean; danger?: boolean; type?: "checkbox"; closeOnSelect?: boolean; onSelect?: (() => void) } | { separator: true } | { type: "separator" } | { type: "label" | "group"; label: string } | null> } | { separator: true } | { type: "separator" } | { type: "label" | "group"; label: string } | null> } | { separator: true } | { type: "separator" } | { type: "label" | "group"; label: string } | null>;
  /**
   * (id, item) => void when an item is chosen (not for checkbox items or submenu parents). id falls back to the label when an item has none.
   */
  onSelect?: ((id: string, item: { id?: string; label: string | React.ReactNode; textValue?: string; icon?: string | React.ReactNode; shortcut?: string; disabled?: boolean; danger?: boolean; type?: "checkbox"; closeOnSelect?: boolean; onSelect?: (() => void) }) => void);
  /**
   * Text of the built-in trigger button; also the menu's accessible name.
   * @default "Options"
   */
  label?: string;
  /**
   * Icon before the label on the built-in trigger, or "none".
   * @default "more"
   */
  icon?: string;
  /**
   * Your own trigger: an element (cloned with ref, onClick, onKeyDown, aria attributes and data-open while open) or (props) => node spreading { ref, onClick, onKeyDown, disabled, aria-haspopup, aria-expanded, data-open }.
   */
  trigger?: React.ReactNode | (((props: { ref: ((el: HTMLElement | null) => void); onClick: (() => void); onKeyDown: ((event: { key: string; preventDefault: (() => void) }) => void); disabled?: boolean; open: boolean; "aria-haspopup": "menu"; "aria-expanded": boolean; "aria-controls"?: string; "data-open"?: string }) => React.ReactNode));
  /** Controlled open state. */
  open?: boolean;
  /**
   * Open on mount when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * (open: boolean, reason) => void; reason is "trigger", "select", "escape" (Escape or Tab) or "outside".
   */
  onOpenChange?: ((open: boolean, reason: "trigger" | "select" | "escape" | "outside") => void);
  /**
   * Close after an item is chosen. An item's own closeOnSelect wins.
   * @default true
   */
  closeOnSelect?: boolean;
  /**
   * Escape closes the menu (it still closes an open submenu).
   * @default true
   */
  closeOnEscape?: boolean;
  /**
   * A press outside closes the menu.
   * @default true
   */
  closeOnOutside?: boolean;
  /** Controlled checkbox state, { [id]: boolean }. */
  checked?: Record<string, boolean>;
  /**
   * Initial checkbox state when uncontrolled. \`defaultChecks\` is the older name and still works.
   * @default {}
   */
  defaultChecked?: Record<string, boolean>;
  /** Older name for \`defaultChecked\`, kept so existing code works. Use \`defaultChecked\`. */
  defaultChecks?: Record<string, boolean>;
  /** (id, checked, all) => void when a checkbox item is toggled. */
  onCheckedChange?: ((id: string, checked: boolean, all: Record<string, boolean>) => void);
  /**
   * Disables the trigger.
   * @default false
   */
  disabled?: boolean;
  /**
   * Words the menu writes itself, for translation: back ("Back", the first row of a submenu opened in place on phones). Pass only the ones you change; a Phrasebook on <Theme> fills the rest.
   */
  labels?: { back?: string };
  /** The trigger button. className, style and other props go to it too. */
  ref?: React.Ref<HTMLElement>;
  /**
   * Where the menu renders. true: through a portal into document.body, carrying the theme tokens found at the trigger, so an ancestor with overflow:hidden, transform, filter or backdrop-filter can't clip or move it (it still opens above a Modal or Drawer it sits in, and stays part of it for focus and outside presses). false: in place inside the component, as before. An element or ref: portaled into that element instead.
   * @default true
   */
  portal?: boolean | Element | React.RefObject<Element | null>;
  /**
   * Placement
   * @default "bottom-start"
   */
  placement?: "bottom-start" | "bottom-end" | "top-start" | "right-start";
  /**
   * Show safe triangle
   * @default false
   */
  showSafeArea?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Dropdown Menu. Action menu with nested submenus, checkbox items and typeahead.
 * Docs: the \`usage\` field of components/dropdown-menu/meta.json.
 */
export declare function DropdownMenu(props: DropdownMenuProps): React.ReactElement | null;`,M={slug:"dropdown-menu",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"An element given as `trigger` from a server component is kept. Next.js's development server hands such an element over in a form the menu did not recognise, and the page failed to hydrate. A trigger given from a client component behaves as before."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The trigger carries data-open while the menu is open (your own trigger too) and the built-in button data-disabled, listed in a styling field. An item's label and icon take a node as well as a string; typeahead and the announcement read `textValue`, else a string label, else the label's words. The phone drill-down's Back row reads its word from a new `labels` prop, then a Phrasebook on <Theme>."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes it takes from the kit's shared parts are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Dropdown Menu."}]},N=[],P=["select"],V={slug:e,name:t,export:"DropdownMenu",category:n,categoryName:o,subcategory:a,subcategoryName:s,level:r,platform:l,tier:i,lead:d,description:c,hint:p,usage:u,intents:h,states:b,keyboard:m,screenReader:g,controls:y,presets:f,props:k,exports:w,matrix:v,styling:x,demoProps:S,install:O,theming:C,usageSnippet:R,dependencies:A,files:T,typed:D,types:E,history:M,recipes:N,related:P};export{n as category,o as categoryName,y as controls,V as default,S as demoProps,A as dependencies,c as description,w as exports,T as files,p as hint,M as history,O as install,h as intents,m as keyboard,d as lead,r as level,v as matrix,t as name,l as platform,f as presets,k as props,N as recipes,P as related,g as screenReader,e as slug,b as states,x as styling,a as subcategory,s as subcategoryName,C as theming,i as tier,D as typed,E as types,u as usage,R as usageSnippet};
