# Copy Button

Free · Actions, Buttons · React (web) · since 0.1.0

A value (install command, API key, link) with a copy action.

The icon morphs to a check and the label to Copied; if the clipboard is blocked it falls back to the older copy command, and if that fails too it selects the text, says Press ⌘C and calls onError.

## When to use it

Use next to anything people paste elsewhere: commands, keys, invite links, coupon codes. Pass `value` (what is shown and copied); add `text` when the copied string differs from what is shown (a masked key). `onCopy(text)` fires after a successful copy, `onError(error, text)` when the clipboard refused. Keep the value visible so people can check what they copied; with `showValue={false}` and `showLabel={false}` it becomes an icon button whose accessible name is "Copy <value>". With no value it renders a disabled Copy button.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/copy-button/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "copy-button" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/copy-button.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Theme } from "./components/_shared/theme";
import { CopyButton } from "./components/copy-button";

<Theme preset="tweensmith" mode="dark">
  <CopyButton
    value={inviteUrl}
    onCopy={() => track("invite_copied")}
    onError={() => toast.error("Couldn't copy. Select the link and copy it by hand.")}
  />
  
  <CopyButton value="sk_live_…a91d" text={apiKey} prompt="key" />
</Theme>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `value` | `string` | `""` |  | What is shown, and copied unless `text` is set. |
| `prompt` | `string` | `""` |  | A dim prefix before the value, such as "$" for a shell command. Not copied. |
| `label` | `string` | `"Copy"` |  | Button label before copying; also the start of the icon-only accessible name. |
| `showValue` | `boolean` | `true` |  | Show value |
| `showLabel` | `boolean` | `true` |  | Show label |
| `resetAfter` | `number` | `1600` | 600 to 4000ms, step 100 | Reset after |
| `disabled` | `boolean` | `false` |  | Native disabled on the button. It is also disabled when there is nothing to copy. |
| `demo` | `boolean` | `false` |  | Sample content |
| `text` | `string` |  |  | What is copied when it should differ from `value` (show "sk_live_…a91d", copy the full key). |
| `copiedLabel` | `string` | `"Copied"` |  | Button label after a successful copy. |
| `errorLabel` | `string` |  |  | Button label when copying failed. Defaults to "Press ⌘C" ("Press Ctrl+C" off Apple devices) when the value is visible and selected for a manual copy, otherwise "Copy failed". |
| `labels` | `{ copied?: string; pressKey?: string; failed?: string; copiedSaid?: string; failedSelectedSaid?: string; failedSaid?: string; iconName?: string }` |  |  | Change any of the component's words: `copied` ("Copied", what `copiedLabel` overrides), `pressKey` ("Press {key}", {key} is ⌘C or Ctrl+C) and `failed` ("Copy failed") on the button; `copiedSaid` ("Copied to clipboard"), `failedSelectedSaid` ("Copy failed. Text selected, press {key} C.", {key} is Command or Control) and `failedSaid` ("Copy failed.") in the live region; `iconName` ("{label} {value}") names the icon-only button. A Phrasebook on <Theme> sets them for every copy button. |
| `onCopy` | `(text: string) => void` |  |  | (text) => void. Called after the text is on the clipboard. |
| `onError` | `(error: unknown, text: string) => void` |  |  | (error, text) => void. Called when neither the Clipboard API nor the fallback could copy. |
| `...rest` | `attributes` |  |  | Other attributes (aria-label, aria-describedby, data-*, title) go to the copy <button>; className and style go to the root. |
| `ref` | `Ref<HTMLButtonElement>` |  |  | Forwarded to the copy <button>. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<div>`. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-success` | for `resetAfter` after a copy |
| `data-error` | after a copy that failed, for twice `resetAfter` |
| `data-disabled` | `disabled` is on, or there is nothing to copy |

## Presets

| Preset | Values |
|---|---|
| API key | `value="sk_live_8f2c…a91d" prompt="key"` |
| Icon only | `showValue=false showLabel=false` |

## States

`default`, `hover`, `focus`, `success`, `error`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Enter / Space | Copies the text; the label turns to Copied, or to Press ⌘C with the value selected when the clipboard is blocked, and goes back after `resetAfter`. |  |

## Screen readers

A native button named by its text (`label`, "Copy" by default), or by `label` plus the value when `showLabel` is off. A polite live region says "Copied to clipboard" after a copy, or that the copy failed and the text is selected for a manual copy, and empties when the button goes back.

## Changelog

- 0.1.0 (2026-11-28), changed: New `labels` to change any of its words, which a Phrasebook on <Theme> can also set. The root carries `data-success`, `data-error` and `data-disabled` while those states are on, listed in a new `styling` field, and the value reads the Theme's code size.
- 0.1.0 (2026-11-28), fixed: Right to left: the wider padding, the space after the value and the space after the prompt sit on the correct side.
- 0.1.0 (2026-11-25), changed: Font sizes are whole pixels now: each half-pixel size went up to the next pixel.
- 0.1.0 (2026-11-20), added: First version of Copy Button.

## Related

- [Icon Toolbar](/docs/components/icon-toolbar): A row of icon buttons with tooltips and toggle states.
- [Button Group](/docs/components/button-group): A set of actions that belong together (Save / Save and close; Reply, Forward, Archive; Previous / Next), drawn and behaving as one object that always fits where it is put.
- [Button](/docs/components/button): Themed button in primary, secondary, ghost, danger and danger-quiet variants.
