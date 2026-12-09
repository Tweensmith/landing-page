const e="modal",o="Modal",t="overlays",n="Overlays",a="dialogs",s="Dialogs",r="composite",i="web",l="free",d="Dialog that grows out of the button that opened it and shrinks back on close, over a dimmed, blurred background.",c="It holds any content: a title, a description, your children as the body and a footer of actions. Focus trap, inert page behind, Escape, press outside, scroll lock, and focus goes back to the trigger (or somewhere sensible if the trigger is gone).",u="Open it: the dialog grows out of the button and shrinks back into it.",p="Use for short, focused tasks that block the page (invite, confirm, edit one thing). Pass `title`, `description` and the body as `children`; the default footer is Cancel plus one confirm button wired to `onConfirm` (return false to keep it open, or a promise to show loading until it settles). Pass `footer` for your own actions or `footer={null}` for none. It opens from its own trigger button by default; pass `trigger` as your own element or `(props) => <Button {...props} />`, or `trigger={null}` and control it with `open` / `onOpenChange`. Set `busy` while your own save runs: the confirm button shows loading and the dialog cannot be closed until you clear it. If the trigger can disappear (a delete that removes its row), pass `returnFocusTo`. `closeOnEscape` / `closeOnOutside` switch off those exits. Keep one primary action. For long forms or browsing, use a Drawer.",g=["open a dialog","modal popup with a form","confirm in a modal window","dialog with custom content and actions","invite people dialog"],h=["default","open"],f=[{keys:"Enter / Space",does:"Opens the dialog and moves focus to its first input, else its first control.",when:"on the trigger"},{keys:"Tab / Shift+Tab",does:"Cycles through the dialog's controls; focus does not leave the dialog."},{keys:"Escape",does:"Closes the dialog and returns focus to the trigger.",when:"closeOnEscape on, not busy"},{keys:"Enter / Space",does:"Closes the dialog and returns focus to the trigger.",when:"on Close or Cancel"}],m='A dialog with aria-modal, named by `title` (by `triggerLabel` when there is no title) and described by `description`; the page behind is inert while it is open. The trigger reports aria-haspopup="dialog" and aria-expanded; while busy the dialog is aria-busy and the confirm button is announced as working.',b=[{group:"Content",key:"triggerLabel",label:"Trigger label",type:"text",default:"Open"},{group:"Content",key:"title",label:"Title",type:"text",default:""},{group:"Content",key:"description",label:"Description",type:"text",default:""},{group:"Content",key:"confirmLabel",label:"Confirm label",type:"text",default:"Confirm"},{group:"Look",key:"size",label:"Size",type:"select",options:["sm","md","lg"],default:"md"},{group:"Look",key:"blur",label:"Backdrop blur",type:"range",min:0,max:20,step:1,default:6},{group:"Behaviour",key:"grow",label:"Grow from trigger",type:"toggle",default:!0},{group:"Behaviour",key:"closeOnOutside",label:"Close on outside press",type:"toggle",default:!0},{group:"Behaviour",key:"closeOnEscape",label:"Close on Escape",type:"toggle",default:!0},{group:"Behaviour",key:"defaultOpen",label:"Open on mount",type:"toggle",default:!1},{group:"Demo",key:"demo",label:"Sample content",type:"toggle",default:!1}],y={"Plain fade":{grow:!1},Large:{size:"lg",blur:12}},w=[{key:"triggerLabel",control:{label:"Trigger label",group:"Content",kind:"text"},type:"string",default:"Open",description:"Label of the built-in trigger button; also the dialog's name when there is no title."},{key:"title",control:{label:"Title",group:"Content",kind:"text"},type:"string",default:"",description:"Heading of the dialog; also its accessible name."},{key:"description",control:{label:"Description",group:"Content",kind:"text"},type:"string",default:"",description:"One line under the title, linked as the dialog's description."},{key:"confirmLabel",control:{label:"Confirm label",group:"Content",kind:"text"},type:"string",default:"Confirm",description:'Label of the default confirm button. "" hides it.'},{key:"size",control:{label:"Size",group:"Look",kind:"select"},options:["sm","md","lg"],type:'"sm" | "md" | "lg"',default:"md"},{key:"blur",control:{label:"Backdrop blur",group:"Look",kind:"range"},range:{min:0,max:20,step:1},type:"number",default:6},{key:"grow",control:{label:"Grow from trigger",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0},{key:"closeOnOutside",control:{label:"Close on outside press",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0,description:"A press on the backdrop closes the dialog."},{key:"closeOnEscape",control:{label:"Close on Escape",group:"Behaviour",kind:"toggle"},type:"boolean",default:!0,description:"Escape closes the dialog."},{key:"defaultOpen",control:{label:"Open on mount",group:"Behaviour",kind:"toggle"},type:"boolean",default:!1,description:"Open on mount when uncontrolled."},{key:"demo",control:{label:"Sample content",group:"Demo",kind:"toggle"},type:"boolean",default:!1},{key:"children",type:"node | ((api: { close: () => void; busy: boolean }) => node)",description:"The dialog body: any content, or ({ close, busy }) => node. Empty by default; the gallery's invite sample appears only with `demo`."},{key:"footer",type:"node | ((api: { close: () => void; busy: boolean }) => node) | null",description:"Replaces the default actions: any node, or ({ close, busy }) => node. null removes the footer. Left undefined you get Cancel + a confirm button."},{key:"onConfirm",type:"() => boolean | void | { then: (onFulfilled: (value: boolean | void) => void, onRejected: (reason: unknown) => void) => unknown }",description:"Called by the default confirm button. Return false to keep the dialog open; return a promise and the button shows loading until it settles (a rejection or false keeps it open). Otherwise the dialog closes."},{key:"cancelLabel",type:"string",description:'Label of the default cancel button. "" hides it.',default:"Cancel"},{key:"confirmVariant",type:'"primary" | "secondary" | "ghost" | "danger" | "danger-quiet"',description:"Variant of the default confirm button, as Button's `variant`: primary, secondary, ghost, danger or danger-quiet. Use danger for destructive actions.",default:"primary"},{key:"confirmDisabled",type:"boolean",description:"Disables the default confirm button, for example until a typed confirmation matches.",default:!1},{key:"busy",type:"boolean",description:"Your own busy flag: the confirm button shows loading and won't fire, and Escape, outside press, Close and Cancel do nothing until it clears.",default:!1},{key:"closeWhileBusy",type:"boolean",description:"Let the dialog close while busy.",default:!1},{key:"open",type:"boolean",description:"Controlled open state. Leave undefined to let the modal manage itself."},{key:"onOpenChange",type:'(open: boolean, reason: "trigger" | "button" | "confirm" | "footer" | "escape" | "outside") => void',description:'(open: boolean, reason) => void, whenever the modal wants to open or close. reason: "trigger", "button", "confirm", "footer" (your own footer or children called close()), "escape" or "outside".'},{key:"onClose",type:'(reason: "button" | "confirm" | "footer" | "escape" | "outside") => void',description:'(reason) => void with "button", "confirm", "footer", "escape" or "outside".'},{key:"trigger",type:'element | ((props: { ref: Ref<HTMLButtonElement>; onClick: () => void; "aria-haspopup": "dialog"; "aria-expanded": boolean; disabled?: boolean }) => node) | null',description:"Your own trigger: an element (cloned with a ref, onClick and aria attributes), or (props) => node spreading { ref, onClick, aria-haspopup, aria-expanded, disabled }. The dialog grows from it. Left out, a built-in button labelled `triggerLabel` is shown, unless you pass `open`: a dialog opened by state has no built-in button. null always renders none."},{key:"triggerIcon",type:"string",description:'Icon name on the built-in trigger button, or "none".',default:"user"},{key:"disabled",type:"boolean",description:"Disables the trigger so the dialog can't be opened from it.",default:!1},{key:"returnFocusTo",type:"RefObject<HTMLElement | null> | HTMLElement | string | (() => RefObject<HTMLElement | null> | HTMLElement | string | null) | false",description:"Where focus goes on close: a ref, an element, a CSS selector or a function returning one. Default: the trigger, else what had focus before opening, else the control nearest to where the trigger was. false leaves focus alone."},{key:"labels",type:"{ close?: string }",description:`Words the dialog writes itself, for translation: close ("Close", the close button's name for screen readers). Pass only the ones you change; a Phrasebook on <Theme> fills the rest.`},{key:"ref",type:"Ref<HTMLDivElement>",description:"The dialog element (null while closed). className, style and other props go to it too."},{key:"...rest",type:"attributes",description:"Any other attribute (id, aria-*, data-*) goes to the dialog panel, a <div>, and so do className and style, merged with the panel's own."}],k=[],v={variant:null,size:["sm","md","lg"]},C={lead:"The attributes are on the root, where your `className` lands. The root is `<div>`; the dialog panel inside the scrim, not the outermost element; rendered only while open. The names listed here are kept from one version to the next.",sets:[{name:"States",head:["Attribute","When"],rows:[["data-open","while the dialog is shown"]]}]},x={demo:!0,triggerLabel:"Invite people",title:"Invite to Northwind",description:"They'll get an email with a link to join. Invites expire after 7 days.",confirmLabel:"Send invite"},T="npm i motion react react-dom   # React 18 or 19, motion >= 11",L="Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.",O=`import { Theme } from "./components/_shared/theme";
import { Modal } from "./components/modal";
import { Button } from "./components/button";

<Theme preset="tweensmith" mode="dark">
  <Modal
    triggerLabel="Delete workspace"
    triggerIcon="none"
    title="Delete this workspace?"
    description="This removes every inbox and cannot be undone."
    size="sm"
    confirmLabel="Delete"
    confirmVariant="danger"
    confirmDisabled={name !== workspace.slug}
    onConfirm={async () => { await deleteWorkspace(); }}
    returnFocusTo="#restore-button"
  >
    <p>Type the workspace name to confirm.</p>
    <input data-autofocus value={name} onChange={(e) => setName(e.target.value)} />
  </Modal>
  
  {/* opened by state, your own actions, your own busy flag */}
  <Modal
    title="Change plan"
    open={open}
    onOpenChange={setOpen}
    trigger={null}
    busy={saving}
    footer={({ close, busy }) => <Button label="Save" loading={busy} onClick={save} />}
  >
    <PlanPicker />
  </Modal>
  
  {/* a kit Button as the trigger: the dialog grows from it and focus returns to it */}
  <Modal title="Invite people" trigger={<Button label="Invite" />}>
    <InviteForm />
  </Modal>
</Theme>`,R=[],E=[{path:"modal/index.jsx",bytes:21370},{path:"_shared/theme.jsx",bytes:24110},{path:"_shared/themes.js",bytes:9268},{path:"_shared/icons.jsx",bytes:6624},{path:"_shared/overlay.jsx",bytes:20171},{path:"button/index.jsx",bytes:16753}],M=!0,B=`import type * as React from "react";

/**
 * Other attributes: Any other attribute (id, aria-*, data-*) goes to the dialog panel, a <div>, and so do className and style, merged with the panel's own.
 */
export interface ModalProps extends Omit<React.ComponentPropsWithoutRef<"div">, "children" | "title" | "description" | "footer" | "onConfirm" | "confirmLabel" | "cancelLabel" | "confirmVariant" | "confirmDisabled" | "busy" | "closeWhileBusy" | "open" | "defaultOpen" | "onOpenChange" | "onClose" | "closeOnEscape" | "closeOnOutside" | "trigger" | "triggerLabel" | "triggerIcon" | "disabled" | "returnFocusTo" | "labels" | "ref" | "size" | "blur" | "grow" | "demo"> {
  /**
   * The dialog body: any content, or ({ close, busy }) => node. Empty by default; the gallery's invite sample appears only with \`demo\`.
   */
  children?: React.ReactNode | (((api: { close: (() => void); busy: boolean }) => React.ReactNode));
  /**
   * Heading of the dialog; also its accessible name.
   * @default ""
   */
  title?: string;
  /**
   * One line under the title, linked as the dialog's description.
   * @default ""
   */
  description?: string;
  /**
   * Replaces the default actions: any node, or ({ close, busy }) => node. null removes the footer. Left undefined you get Cancel + a confirm button.
   */
  footer?: React.ReactNode | (((api: { close: (() => void); busy: boolean }) => React.ReactNode)) | null;
  /**
   * Called by the default confirm button. Return false to keep the dialog open; return a promise and the button shows loading until it settles (a rejection or false keeps it open). Otherwise the dialog closes.
   */
  onConfirm?: (() => boolean | void | { then: ((onFulfilled: ((value: boolean | void) => void), onRejected: ((reason: unknown) => void)) => unknown) });
  /**
   * Label of the default confirm button. "" hides it.
   * @default "Confirm"
   */
  confirmLabel?: string;
  /**
   * Label of the default cancel button. "" hides it.
   * @default "Cancel"
   */
  cancelLabel?: string;
  /**
   * Variant of the default confirm button, as Button's \`variant\`: primary, secondary, ghost, danger or danger-quiet. Use danger for destructive actions.
   * @default "primary"
   */
  confirmVariant?: "primary" | "secondary" | "ghost" | "danger" | "danger-quiet";
  /**
   * Disables the default confirm button, for example until a typed confirmation matches.
   * @default false
   */
  confirmDisabled?: boolean;
  /**
   * Your own busy flag: the confirm button shows loading and won't fire, and Escape, outside press, Close and Cancel do nothing until it clears.
   * @default false
   */
  busy?: boolean;
  /**
   * Let the dialog close while busy.
   * @default false
   */
  closeWhileBusy?: boolean;
  /** Controlled open state. Leave undefined to let the modal manage itself. */
  open?: boolean;
  /**
   * Open on mount when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * (open: boolean, reason) => void, whenever the modal wants to open or close. reason: "trigger", "button", "confirm", "footer" (your own footer or children called close()), "escape" or "outside".
   */
  onOpenChange?: ((open: boolean, reason: "trigger" | "button" | "confirm" | "footer" | "escape" | "outside") => void);
  /** (reason) => void with "button", "confirm", "footer", "escape" or "outside". */
  onClose?: ((reason: "button" | "confirm" | "footer" | "escape" | "outside") => void);
  /**
   * Escape closes the dialog.
   * @default true
   */
  closeOnEscape?: boolean;
  /**
   * A press on the backdrop closes the dialog.
   * @default true
   */
  closeOnOutside?: boolean;
  /**
   * Your own trigger: an element (cloned with a ref, onClick and aria attributes), or (props) => node spreading { ref, onClick, aria-haspopup, aria-expanded, disabled }. The dialog grows from it. Left out, a built-in button labelled \`triggerLabel\` is shown, unless you pass \`open\`: a dialog opened by state has no built-in button. null always renders none.
   */
  trigger?: React.ReactElement | (((props: { ref: React.Ref<HTMLButtonElement>; onClick: (() => void); "aria-haspopup": "dialog"; "aria-expanded": boolean; disabled?: boolean }) => React.ReactNode)) | null;
  /**
   * Label of the built-in trigger button; also the dialog's name when there is no title.
   * @default "Open"
   */
  triggerLabel?: string;
  /**
   * Icon name on the built-in trigger button, or "none".
   * @default "user"
   */
  triggerIcon?: string;
  /**
   * Disables the trigger so the dialog can't be opened from it.
   * @default false
   */
  disabled?: boolean;
  /**
   * Where focus goes on close: a ref, an element, a CSS selector or a function returning one. Default: the trigger, else what had focus before opening, else the control nearest to where the trigger was. false leaves focus alone.
   */
  returnFocusTo?: React.RefObject<HTMLElement | null> | HTMLElement | string | ((() => React.RefObject<HTMLElement | null> | HTMLElement | string | null)) | false;
  /**
   * Words the dialog writes itself, for translation: close ("Close", the close button's name for screen readers). Pass only the ones you change; a Phrasebook on <Theme> fills the rest.
   */
  labels?: { close?: string };
  /** The dialog element (null while closed). className, style and other props go to it too. */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Backdrop blur
   * @default 6
   */
  blur?: number;
  /**
   * Grow from trigger
   * @default true
   */
  grow?: boolean;
  /**
   * Sample content
   * @default false
   */
  demo?: boolean;
}

/**
 * Modal. Dialog that grows out of the button that opened it and shrinks back on close, over a dimmed, blurred background.
 * Docs: the \`usage\` field of components/modal/meta.json.
 */
export declare function Modal(props: ModalProps): React.ReactElement | null;`,D={slug:"modal",since:"0.1.0",changes:[{version:"0.1.0",date:"2026-12-04",kind:"fixed",summary:"A dialog taller than the screen stays on it and scrolls only between its title and its buttons, which stay in view. On a phone it used to grow past the screen (964px tall on a 560px one) and could not be scrolled at all; on a wider screen the title and buttons scrolled away with the content. What you pass as children now sits in a `.ts-modal__body` element, with room around it (6px above and below, 10px at the sides) so a field's focus ring is not cut. A dialog that fits looks exactly as before."},{version:"0.1.0",date:"2026-12-01",kind:"fixed",summary:"The record types `confirmVariant` as Button's five variants (primary, secondary, ghost, danger, danger-quiet) where it said any string, so a misspelt variant is caught by TypeScript. The component did not change."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The invite form the gallery shows inside the dialog moved out of the component into a file of its own, which an install does not include. The component no longer imports Text Field, so installing Modal no longer brings it along; Button stays, for the dialog's own confirm button. With `demo` and no sample file the dialog shows the props it was given. The dialog itself and the gallery's sample are unchanged."},{version:"0.1.0",date:"2026-11-30",kind:"changed",summary:"The record types a ref given as `returnFocusTo` as `RefObject<HTMLElement | null>`, which is what `useRef<HTMLButtonElement>(null)` gives under React 19's types; a plain ref was refused before. Nothing in the component changed."},{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"An element given as `trigger` from a server component is kept. Next.js's development server hands such an element over in a form the dialog did not recognise, so it drew its own Open button in its place and the page failed to hydrate. A trigger given from a client component behaves as before."},{version:"0.1.0",date:"2026-11-30",kind:"fixed",summary:"The default Confirm button works again after a parent that controls `open` refuses to close the dialog. It went dead after the first refused press, with or without `onConfirm`. A double press still calls `onConfirm` once."},{version:"0.1.0",date:"2026-11-28",kind:"changed",summary:"The dialog carries data-open while it is shown, its promised names are listed in a styling field, the close button's name comes from a new `labels` prop or a Phrasebook, and the description reads its size from the type scale."},{version:"0.1.0",date:"2026-11-28",kind:"fixed",summary:"In a right-to-left page the close button sits at the far end of the heading row (the left), not against the title, on phones too."},{version:"0.1.0",date:"2026-11-25",kind:"changed",summary:"Font sizes are whole pixels now: each half-pixel size went up to the next pixel.",scope:"kit"},{version:"0.1.0",date:"2026-11-25",kind:"fixed",summary:"The blur of the page behind the dialog now shows in Safari before version 18: the prefixed property is set beside the standard one."},{version:"0.1.0",date:"2026-11-20",kind:"added",summary:"First version of Modal."}]},S=[],j=["drawer","popover"],N={slug:e,name:o,export:"Modal",category:t,categoryName:n,subcategory:a,subcategoryName:s,level:r,platform:i,tier:l,lead:d,description:c,hint:u,usage:p,intents:g,states:h,keyboard:f,screenReader:m,controls:b,presets:y,props:w,exports:k,matrix:v,styling:C,demoProps:x,install:T,theming:L,usageSnippet:O,dependencies:R,files:E,typed:M,types:B,history:D,recipes:S,related:j};export{t as category,n as categoryName,b as controls,N as default,x as demoProps,R as dependencies,c as description,k as exports,E as files,u as hint,D as history,T as install,g as intents,f as keyboard,d as lead,r as level,v as matrix,o as name,i as platform,y as presets,w as props,S as recipes,j as related,m as screenReader,e as slug,h as states,C as styling,a as subcategory,s as subcategoryName,L as theming,l as tier,M as typed,B as types,p as usage,O as usageSnippet};
