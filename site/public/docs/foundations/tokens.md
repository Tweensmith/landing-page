# Type, space and radius

## Type

Two families, both the system's own: `var(--ts-font)` for interface text and `var(--ts-font-mono)` for code and labels. No web font is loaded, and a component never names a family.

- Interface: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", system-ui, sans-serif`
- Mono: `ui-monospace, "SF Mono", SFMono-Regular, Menlo, Monaco, monospace`

A component sets the size of its own text. For the words you write around it, [Text](/docs/components/text) puts them on the same scale. Pick a `kind` and it brings the size, weight, leading and tracking:

| Kind | Step | Size | Element |
|---|---|---|---|
| `hero` | hero | 76px | `<h1>` |
| `display` | display | 44px | `<h2>` |
| `h1` | headline | 34px | `<h1>` |
| `h2` | heading | 28px | `<h2>` |
| `h3` | title | 22px | `<h3>` |
| `h4` | subtitle | 18px | `<h4>` |
| `h5` | lead | 16px | `<h5>` |
| `h6` | body | 14px | `<h6>` |
| `lead` | lead | 16px | `<p>` |
| `body` | body | 14px | `<p>` |
| `small` | small | 13px | `<p>` |
| `caption` | caption | 12px | `<p>` |
| `eyebrow` | eyebrow | 11px | `<p>` |
| `code` | small | 13px as a block | `<code>` |

- `as` sets the element and leaves the size, weight, leading and tracking alone, so a page keeps one `<h1>` whatever size it is drawn at. `hero` and `h1` are both an `<h1>` until you say otherwise.
- `code` in a sentence follows the size of the sentence. With `as="pre"` it is a block at the size in the table.
- `hero`, `display` and `h1` shrink toward the step below as the space they sit in narrows. `fluid={false}` holds them.

Where you set type in CSS of your own, these are the steps:

| Step | Size |
|---|---|
| micro | 10px |
| eyebrow | 11px |
| caption | 12px |
| small | 13px |
| body | 14px |
| lead | 16px |
| subtitle | 18px |
| title | 22px |
| heading | 28px |
| headline | 34px |
| display | 44px |
| hero | 76px |

| Use | Tracking |
|---|---|
| display | -0.05em |
| title | -0.025em |
| body | -0.01em |
| label | 0.14em (mono, uppercase) |

- Hierarchy comes from size, weight and tracking, not from a second family.
- A number that changes takes `font-variant-numeric: tabular-nums`, so its width does not move.
- Mono in capitals is for labels, indices and metadata. It is not for body text.
- On a phone, text is at least 11px and body text at least 13px. A label in capitals may be 10px.

## Space

For the space between things on a page: 2px, 4px, 6px, 8px, 12px, 16px, 20px, 24px, 32px, 44px, 64px, 96px.

The padding inside a control is tuned to the control's height, so it is not always one of these.

## Radius

A preset sets three corner sizes, and components read them as variables: `--ts-radius-sm` for small parts, `--ts-radius-md` for controls and `--ts-radius-lg` for cards.

| Preset | Small parts | Controls | Cards |
|---|---|---|---|
| `tweensmith` | 8px | 12px | 18px |
| `porcelain` | 12px | 14px | 14px |
| `petrol` | 10px | 14px | 22px |
| `indigo` | 10px | 14px | 22px |
| `ember` | 6px | 10px | 14px |
| `forest` | 12px | 16px | 24px |
| `mono` | 3px | 5px | 8px |

- A pill is fully round whatever the preset. `buttonShape="pill"` on the [Theme](/docs/start/theme) makes every Button one.
- A track, a bar and a dot are fully round too. They do not follow the preset.
- In UI you write, use the three variables, so a change of preset reaches it too.

To change a corner size without changing the preset, see [Customising](/docs/foundations/customising).
