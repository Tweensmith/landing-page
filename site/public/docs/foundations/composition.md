# Composition

The components are made to be put together, and they are put together the same few ways.

## One Theme around all of it

Everything reads the same variables, so anything inside one Theme matches anything else inside it: a Button in a Card in a Modal needs no wiring. Use one Theme for the app, and a second only for a section in [the other mode](/docs/foundations/dark-mode).

## Props that take a component

A prop whose type is `node` takes any component. That is how an action gets into a header, a switch into a row, a button into a footer.

```tsx
<Card
  title="Notifications"
  description="Where we reach you about orders."
  footer={<Button size="sm" label="Save" onClick={save} />}
>
  <CardSection
    title="Order emails"
    description="A receipt and shipping updates."
    actions={
      <Switch showRow={false} aria-label="Order emails" checked={emails} onChange={setEmails} />
    }
  />
</Card>
```

## Parts

Props cover the common shape. When yours is not the common one, a component that has parts exports them beside itself, and you lay them out yourself.

| Component | Parts |
|---|---|
| [Card](/docs/components/card) | `CardHeader`, `CardBody`, `CardFooter`, `CardSection` |
| [Field](/docs/components/field) | `Fieldset`, `Label`, `ErrorSummary`, `useField` |
| [Checkbox](/docs/components/checkbox) | `CheckboxGroup` |
| [Radio Group](/docs/components/radio-group) | `Radio` |
| [Toast Stack](/docs/components/toast-stack) | `toast`, `useToast` |
| [Badge](/docs/components/badge) | `BadgeGroup` |
| [Tooltip](/docs/components/tooltip) | `TooltipGroup` |
| [List](/docs/components/list) | `ListRow`, `DescriptionList` |

Each part's props are on its component's page.

## Forms

A text control already carries its label, hint and error. For any other control, [Field](/docs/components/field) gives it the same three, wired for a screen reader:

```tsx
<Field
  label="Workspace address"
  hint="Lowercase letters, numbers and dashes."
  error={errors.slug}
  required
>
  {(p) => <input {...p} name="slug" value={slug} onChange={(e) => setSlug(e.target.value)} />}
</Field>
```

The function is for a file that starts with `"use client"`. In a server component, put a plain `<input>`, `<select>` or `<textarea>` there instead: Field wires it the same way.

`Fieldset` groups fields under one legend, and `ErrorSummary` lists a form's problems at the top after a failed submit.

## Components that bring others

Some components import others. Take one of these and you take the folders it imports; the list of files on its page names each one.

| Component | Imports |
|---|---|
| [Button Group](/docs/components/button-group) | [Button](/docs/components/button), [Dropdown Menu](/docs/components/dropdown-menu) |
| [Hex Field](/docs/components/hex-field) | [Swatch](/docs/components/swatch) |
| [Swatch Group](/docs/components/swatch-group) | [Swatch](/docs/components/swatch) |
| [Date Field](/docs/components/date-field) | [Popover](/docs/components/popover), [Date Picker](/docs/components/date-picker) |
| [Empty State](/docs/components/empty-state) | [Button](/docs/components/button) |
| [Modal](/docs/components/modal) | [Button](/docs/components/button) |
| [Drawer](/docs/components/drawer) | [Button](/docs/components/button) |
| [Carousel](/docs/components/carousel) | [Button](/docs/components/button) |

## Whole screens

A recipe is a screen composed from components, with its sections, the state the page owns and a list to check it against.

- [Sign in, whole flow on one screen](/docs/recipes/sign-in): A two-half sign-in screen that carries the whole flow as states of one page: email and password, an emailed code instead of a password, the authenticator step, wrong password and locked out, a slow request with a way to stop it, and the hand-off to a password reset.

## A component of your own

When nothing fits, build from the same files the components do, so yours behaves like them.

| File | What it holds |
|---|---|
| `components/_shared/theme.jsx` | `Theme`, and what a component of your own needs: `registerStyles` and `useStyles` for its CSS, `useReducedMotion`, `useLocale`, `useIsoLayoutEffect`. |
| `components/_shared/themes.js` | The presets as plain data, and `themeVars(preset, mode)`, which returns the variables as an object. |
| `components/_shared/icons.jsx` | `Icon`: the icon set the components draw from, on a 24px grid, in the current text colour. |
| `components/_shared/field.jsx` | The box, label and message every text control shares, so a control of your own lines up with them. |
| `components/_shared/overlay.jsx` | What anything that opens over the page needs: focus kept inside and put back, dismissal by Escape or a press outside, scroll lock, and placement beside a trigger. |
| `components/_shared/menu.jsx` | A list of choices with the arrow keys, type-ahead and submenus. |
| `components/_shared/media.js` | `useMedia`, with the two queries the components re-compose on: `PHONE` and `TOUCH`. |
| `components/_shared/rolling-number.jsx` | A number whose digits roll to the next value. |
| `components/_shared/chart.jsx` | The parts of a chart: frame, legend, tooltip, scales and number formatting. |
| `components/_shared/track.js` | A track that is dragged, snaps to its resting points and carries the speed of a throw. Plain DOM, no React. |
| `components/_shared/page.jsx` | A mock browser window with its own scroller, for showing a component that reacts to page scroll. |
| `components/_shared/art.jsx` | Generated artwork, so an example needs no image file. |

A component with CSS of its own registers it the way the kit's do, so a server-rendered page arrives styled. The import is written for a file beside the `components` folder:

```tsx
"use client";
import { registerStyles, useStyles } from "./components/_shared/theme";

const CSS = `
.my-note { padding: 12px 16px; border-radius: var(--ts-radius-md); }
.my-note { background: var(--ts-surface); color: var(--ts-ink); }
.my-note:hover { background: var(--ts-surface2); }
`;
registerStyles("my-note", CSS);

export function Note({ children }: { children: React.ReactNode }) {
  const sheetTag = useStyles("my-note", CSS);
  return <>{sheetTag}<p className="my-note">{children}</p></>;
}
```

## Rules for a composed screen

- One accent on a surface, and one button shape.
- One entrance per section. Parts that arrive together enter in order, a moment apart.
- A status colour comes with an icon and a label.
- Space between components comes from the spacing steps on [Type, space and radius](/docs/foundations/tokens).
- Nothing is cut off at 390px wide. A row that cannot fit changes its layout, by stacking for example. It does not shrink its text.
