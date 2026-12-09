# Field

Free · Forms, Labels and validation · React (web) · since 0.1.0

Label, hint and error for any control, wired for screen readers, plus the parts around it: Fieldset groups fields under a legend with one error and one disabled switch, Label stands alone, and ErrorSummary lists a form's problems at the top after a failed submit.

Each summary link scrolls to its field, focuses it and points at it with a ring; a fixed problem is struck through, ticks and folds away while the count rolls down.

## When to use it

Use Field around a control the kit does not draw itself (your own <input>, a native <select>, a third-party date picker, a contenteditable box, a custom slider) so it gets the same label, hint, error line and required mark as Text Field beside it. Give it `label`, `hint` and `error` (a string you already have), and pass the control as a function child `{(p) => <input {...p} />}` or as one element (Field adds id, aria-labelledby, aria-describedby, aria-invalid, aria-required, disabled and readOnly to it, keeping any you set and extending your aria-describedby). A custom control deeper inside calls useField() for the same values. Field is for controls without a label of their own: Text Field, Select, Textarea and the other kit fields already draw label, hint and error, so use their own props instead (a kit field that has its own `label` inside a Field keeps it and Field does not add a second). `layout="row"` puts label and hint on the left for settings pages; it stacks below 440px of its own width. Bump `revealErrors` on every submit so a repeated error shakes again. Use Fieldset to group related fields under a `legend` ("Delivery address"), with one group `error` and `disabled` for everything inside; Radio Group and Checkbox Group are fieldsets already, so name them with their own `label` and only put them in a Fieldset that also holds other fields. Use ErrorSummary at the top of the form: keep it mounted, pass `errors` as [{ field: inputId, message }] (or `name` instead of `field`), and it opens on a failed submit, takes focus, links to each field and folds away entries as they are fixed. For a single message that is not about fields use Alert Banner.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/field/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/field.jsx`, `components/_shared/icons.jsx`, `components/_shared/rolling-number.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "field" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/field.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { Field } from "./components/field";

<Theme preset="tweensmith" mode="dark">
  <Field
    label="Workspace address"
    hint="Lowercase letters, numbers and dashes."
    error={errors.slug}
    required
    revealErrors={reveal}
    labelAction={<span>{slug.length}/32</span>}
  >
    {(p) => <input {...p} name="slug" value={slug} onChange={(e) => setSlug(e.target.value)} />}
  </Field>
  
  <Field label="Country" optionalLabel="Optional">
    <select name="country" aria-describedby="country-note">{countries}</select>
  </Field>
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `label` | `node` | `""` |  | Visible label (13px / 550, the family's). A real <label for> the control; also aria-labelledby on it, so custom widgets are named too. Clicking it focuses the control. |
| `hint` | `node` | `""` |  | Help line. Stack: under the control, replaced by the error or success while one shows. Row: under the label on the left. |
| `error` | `string` | `""` |  | An error you already have. Shown on the message line in --ts-danger with the alert icon, sets aria-invalid on the control, slides in and shakes the line once when it appears. |
| `layout` | `"stack" \| "row"` | `"stack"` |  | stack: label, control, message line. row: label and hint on the left, control and message on the right, for settings pages; stacks below 440px of the field's own width. |
| `required` | `boolean` | `false` |  | Adds the * to the label and aria-required to the control. Does not validate. |
| `disabled` | `boolean` | `false` |  | Passes disabled to the control (aria-disabled on elements without the attribute) and dims it. A disabled Fieldset around the Field does the same. |
| `demo` | `boolean` | `false` |  | With no children: an invented "Create a workspace" form using Field, Fieldset and ErrorSummary. Off by default. For the gallery and the docs: the sample form is a file of its own beside the component, which an install does not include, and without that file `demo` changes nothing (the Field draws from its props). |
| `success` | `string` | `""` |  | A confirmation shown on the message line in --ts-success when there is no error. |
| `optionalLabel` | `node` | `""` |  | Text after the label when the field is not required ("Optional"), in --ts-ink2. Part of the accessible name. |
| `labelAction` | `node` | `null` |  | A node at the end of the label row: a "Forgot?" link, a character counter. It sits outside the <label>. |
| `readOnly` | `boolean` | `false` |  | Passes readOnly to the control (aria-readonly on elements without the attribute). |
| `labelPlacement` | `"above"` | `"above"` |  | Only "above": a wrapper cannot float a label inside a control it does not draw. Matches Text Field's labelPlacement="above". |
| `children` | `((field: { id: string; "aria-labelledby"?: string; "aria-describedby"?: string; "aria-invalid"?: true; "aria-required"?: true; disabled: boolean; readOnly?: boolean }) => node) \| node` |  |  | The control. A function ({ id, "aria-labelledby", "aria-describedby", "aria-invalid", "aria-required", disabled, readOnly }) => node to spread onto it, or one element that gets them added (your own id and aria-* win; your aria-describedby is extended). |
| `id` | `string` |  |  | id for the control (the label's htmlFor). Generated when omitted; an element child's own id wins. |
| `revealErrors` | `number` | `0` |  | Bump on every submit (0 → 1 → 2…): the message line shakes again while there is an error, even an unchanged one. |
| `reserveMessage` | `boolean` | `true` |  | Keep the 18px message line under the control even when it is empty, as Text Field does, so the form does not move when an error appears. false: the line exists only while there is a hint, error or success. |
| `maxWidth` | `number` | `0` |  | Widest the field grows, in px. 0 fills the container. |
| `ref` | `Ref<HTMLDivElement>` |  |  | The Field's root element. |
| `className` | `string` |  |  | Added to the root. Other props (data-*, aria-*) go to the root too. |
| `style` | `React.CSSProperties` |  |  | Inline style on the root. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-invalid` | `error` is set |
| `data-disabled` | `disabled` is on, or a Fieldset around it is disabled |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-layout` | `row` | `stack` |

## Presets

| Preset | Values |
|---|---|
| Settings row | `layout="row"` |
| Server error | `error="That address is already in use"` |

## States

`default`, `error`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Moves to the control inside the Field; Field adds no stop of its own, and an open ErrorSummary's links come first. |  |
| Enter | Scrolls to that entry's field, moves focus into it and points at it with a ring. | on an ErrorSummary link |

## Screen readers

Field names its control with a real label (also aria-labelledby) and links `hint` or `error` with aria-describedby; `error` sets aria-invalid and is read in a live region, and `required` sets aria-required. Fieldset is a fieldset named by its `legend`. ErrorSummary is an alert labelled by its `title` that takes focus when errors arrive; each entry is a link to its field, and fixed entries are hidden from screen readers as they fold away.

## Fieldset

A real <fieldset> and <legend> for a group of fields. The legend lays out like a heading (15px / 620), with an optional description and one error for the group (an assertive live region; its space opens on a spring and the line shakes when it arrives). `disabled` is the native attribute, so every native control inside is disabled, kit fields included; Fields and useField() controls inside hear it too, and the contents dim once. Radio Group and Checkbox Group are fieldsets themselves: name one with its own `label`, and put it in a Fieldset only alongside other fields (a nested fieldset is announced with both legends). With `id`, the legend's id is `${id}-legend` (for aria-labelledby on an inner group that has no label of its own). The ref goes to the <fieldset>.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `legend` | `node` | `""` | The group's heading, as the <legend>. Also its accessible name. |
| `description` | `node` | `""` | A line under the legend (13px, --ts-ink2), linked with aria-describedby. |
| `error` | `string` | `""` | One message for the whole group, above the fields. A card surface turns its ring --ts-danger. |
| `disabled` | `boolean` | `false` | Native fieldset disabled: every native control inside is disabled and the contents dim. |
| `required` | `boolean` | `false` | Adds the * to the legend. Does not validate. |
| `layout` | `"stack" \| "row" \| "grid"` | `"stack"` | stack: one field per line. row: side by side, wrapping (each at least 200px). grid: `columns` equal columns, one column below 520px of the group's own width. |
| `columns` | `number` | `2` | Columns for layout="grid". A child spans more with style={{ gridColumn: "span 2" }}. |
| `gap` | `number` | `16` | Space between the fields, in px. |
| `surface` | `"plain" \| "card"` | `"plain"` | plain: no box. card: the kit's card surface (--ts-surface, hairline, --ts-radius-lg, 20px padding). |
| `revealErrors` | `number` | `0` | Bump on every submit: the group error shakes again. |
| `id` | `string` |  | id of the <fieldset>; the legend, description and error ids derive from it. |
| `children` | `node` |  | The fields. |
| `className` | `string` |  | Class on the <fieldset>; other props go there too. |
| `style` | `React.CSSProperties` |  | Style on the <fieldset>. |
| `ref` | `Ref<HTMLFieldSetElement>` |  | The <fieldset>. |

```tsx
<Fieldset legend="Delivery address" description="We only ship within the EU." layout="grid" columns={2} error={addressError}>
  <Field label="Street" error={errors.street} style={{ gridColumn: "span 2" }}>{(p) => <input {...p} name="street" autoComplete="address-line1" />}</Field>
  <Field label="Postcode" error={errors.postcode}>{(p) => <input {...p} name="postcode" autoComplete="postal-code" />}</Field>
  <Field label="City" error={errors.city}>{(p) => <input {...p} name="city" autoComplete="address-level2" />}</Field>
</Fieldset>
```

## Label

The family's field label on its own (the same 13px / 550 label and * mark as Text Field and Field), for the rare place a label sits apart from a Field. Renders through the shared FieldLabel; the ref and other props go to a wrapping span.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `htmlFor` | `string` |  | id of the control it labels. |
| `required` | `boolean` | `false` | Adds the * mark (hidden from screen readers; put aria-required on the control). |
| `optionalLabel` | `node` | `""` | Text after the label when not required ("Optional"). |
| `disabled` | `boolean` | `false` | Dims the label. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | 12 / 13 / 14.5px. md is the field label; lg matches Switch and Checkbox row labels. |
| `as` | `string` | `"label"` | Element: "label" (with htmlFor) or "span" (name a custom widget with aria-labelledby={id}). |
| `id` | `string` |  | id of the label element, for aria-labelledby. |
| `children` | `node` |  | The label text. |
| `className` | `string` |  | Class on the wrapping span. |
| `style` | `React.CSSProperties` |  | Style on the wrapping span. |
| `ref` | `Ref<HTMLSpanElement>` |  | The wrapping span. |

```tsx
<Label htmlFor="avatar" optionalLabel="Optional">Profile photo</Label>
<input id="avatar" type="file" accept="image/*" />
```

## ErrorSummary

The block at the top of a form after a failed submit. Errors arrive as one block that grows open on a height spring, entries settling in on a short stagger; it is role="alert" with tabIndex -1 and takes focus when errors arrive (focusOnShow) and again on a resubmit (revealErrors, when it also shakes). Each entry is a link: it scrolls its field into view below `scrollMargin`, focuses it, and points at it with a ring in the danger tone that grows from the field's edge and fades (drawn on a fixed overlay that tracks the field; the field's own styles are not touched). When a field is fixed its entry is struck through, ticks and folds away while the entries below close the gap and the count rolls down; when the last one goes the block folds shut and focus inside it goes back where it came from. Entries are keyed by id, field or name, so a changed message updates in place. With no errors it renders nothing and takes no space (a flex parent's gap opens and closes with it). Reduced motion: entries appear and disappear in place, no stagger, strike or rolling count, and a still ring for a moment. Keep it mounted and pass []; mounted with errors already present it shows them at rest and takes focus.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `errors` | `Array<{ id?: string; field?: string; name?: string; message: node }>` | `[]` | [{ id?, field?, name?, message }]. field: the id of the control to go to; name: looked up in the nearest <form> (the one around the summary, else the first after it); neither: plain text, not a link. id: a stable key when field and name are absent. |
| `title` | `node \| ((count: number) => string)` | `"There is a problem"` | Heading. A function of the count, (n) => string, rolls the number inside it ("3 things to fix"); a string title gets a rolling count chip instead (showCount). |
| `titleAs` | `string` | `"h2"` | Element for the title (h2–h6, p). |
| `focusOnShow` | `boolean` | `true` | Move focus to the summary when errors arrive (none → some) and on every revealErrors bump, and scroll it into view. |
| `showCount` | `boolean` | `true` | With a string title, a chip with the number of open problems that rolls as they are fixed and turns to a tick when none are left. |
| `scrollMargin` | `number` | `16` | Space kept above the summary and above a field when scrolling to it, in px: a sticky header's height plus a little. |
| `revealErrors` | `number` | `0` | Bump on every submit: shakes the block if it was already showing and takes focus again. |
| `onNavigate` | `(error: { id?: string; field?: string; name?: string; message: node }, element: HTMLElement \| null, event: React.MouseEvent<HTMLAnchorElement>) => void` |  | (error, element \| null, event) => void, before a link moves focus. Call event.preventDefault() to handle it yourself (open a closed section first, switch a tab). |
| `id` | `string` |  | id of the summary box; the title's id is `${id}-title`. |
| `className` | `string` |  | Class on the summary box; other props (aria-*, data-*) go there too. |
| `style` | `React.CSSProperties` |  | Style on the summary box. |
| `ref` | `Ref<HTMLDivElement>` |  | The summary box (role="alert", tabIndex -1), so ref.current.focus() works. null while there are no errors. |

```tsx
const [errors, setErrors] = useState({});
const [reveal, setReveal] = useState(0);

<form noValidate onSubmit={(e) => { e.preventDefault(); const next = validate(form); setErrors(next); setReveal((r) => r + 1); if (!Object.keys(next).length) save(); }}>
  <ErrorSummary
    errors={Object.entries(errors).map(([key, message]) => ({ field: "f-" + key, message }))}
    title={(n) => (n === 1 ? "1 thing to fix" : `${n} things to fix`)}
    revealErrors={reveal}
    scrollMargin={72}
  />
  <TextField id="f-email" label="Email" labelPlacement="above" error={errors.email} revealErrors={reveal} />
</form>
```

## useField

Hook for a custom control anywhere inside a Field: returns { id, "aria-labelledby", "aria-describedby", "aria-invalid", "aria-required", disabled, readOnly }, the same values a function child receives. Inside a Fieldset but no Field it returns disabled from the group (and the rest undefined), so a custom control can follow a disabled Fieldset.

```tsx
function Stars() {
  const f = useField();
  return <div role="slider" tabIndex={f.disabled ? -1 : 0} aria-valuemin={0} aria-valuemax={5} aria-valuenow={rating} {...f} />;
}

<Field label="How was it?" hint="Five is best."><Stars /></Field>
```

## Changelog

- 0.1.0 (2026-12-04), changed: The gallery's sample form uses the reserved `.example` ending for its address prefix (fernwork.example/) instead of a made-up domain that could be someone's real site. Only sample text changed.
- 0.1.0 (2026-12-03), fixed: A rolling figure written in another script's digits (Arabic-Indic, Persian, Devanagari, Bengali, Thai and the rest) now rolls as a Latin one does, its reel drawn in the same digits; in a right-to-left page those digits, and a Persian percent sign, stand where the same text would put them.
- 0.1.0 (2026-12-03), fixed: A rolling figure keeps its digits in order in a right-to-left page (12 no longer reads 21), and a percent sign, a currency or a word around the number stands where the same text would put it.
- 0.1.0 (2026-11-30), changed: The "Create a workspace" form the gallery shows moved out of the component into a file of its own, which an install does not include. The component no longer imports Button, so installing Field no longer brings it along. With `demo` and no sample file the Field draws from its props. Field, Fieldset, Label and ErrorSummary and the gallery's sample are unchanged.
- 0.1.0 (2026-11-30), changed: The record types the event that ErrorSummary's `onNavigate` gets as React's own, `React.MouseEvent<HTMLAnchorElement>`: the click on the error's link. It was typed with the browser's event. Nothing in the component changed.
- 0.1.0 (2026-11-30), fixed: A control given as the child from a server component is tied to the label, the hint and the error. Next.js's development server hands such an element over in a form Field did not recognise, so the control was left without its id and aria-describedby and the label pointed at nothing. A control given from a client component behaves as before.
- 0.1.0 (2026-11-28), changed: The record lists what a stylesheet can rely on in its styling field: data-invalid and data-disabled on Field's root, and data-layout, now written only for "row" (nothing is written for the default "stack"). Field's, Label's and Fieldset's own data-disabled and data-invalid now win over an attribute of the same name passed in. The hint, the Fieldset's description, ErrorSummary's title and its entries read their size from the type scale (small, h6, body), with the same sizes as before when no scale is set.
- 0.1.0 (2026-11-28), fixed: In right-to-left pages the optional mark, the label action, the required mark, and ErrorSummary's entry marks and padding sit on the reading side, and a fixed entry's strike-through runs from the start of the text (all were set by the left and right sides).
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-22), added: First version of Field.

## Related

- [Alert Banner](/docs/components/alert-banner): Inline message with a tone, an action pair and dismiss.
- [Text Field](/docs/components/text-field): Text input with a floating label (or a static one above the box, to match the rest of a form), validation on blur (never while typing), a gentle shake on error, a check when valid, optional leading icon and character counter.
- [Textarea](/docs/components/textarea): Multi-line text input in the field family: label above the box or floating inside it, a box that grows with a spring as lines are added (up to maxRows, then scrolls), validation on blur, a gentle shake on error and an n/max counter.
