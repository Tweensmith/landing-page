# Colour

A component draws in roles, not colours. A role is a job, such as the page, main text or the accent, and its colour is read from a `--ts-*` variable. A preset gives every role one value for dark and one for light. Change the preset or the mode and every component follows, the ones you write included.

::themes

## Roles

Each role, what it is for, and its value in `tweensmith`, the preset you get when you name none. A few roles are read by no component on this site. They are there for the UI you write.

::roles

### Surfaces

| Variable | What it is for | Dark | Light |
|---|---|---|---|
| `--ts-bg` | The page. | `#0a0a0c` | `#f6f5f1` |
| `--ts-surface` | What sits on the page: a card, a field, a menu. | `#141419` | `#ffffff` |
| `--ts-surface2` | One step above a surface: a track, a quiet button, a hovered row. | `#1d1d24` | `#efeee8` |
| `--ts-panel` | A panel that stays dark in both modes. | `#1d1d24` | `#1d1d24` |

### Text

| Variable | What it is for | Dark | Light |
|---|---|---|---|
| `--ts-ink` | Main text. | `#f2f2f5` | `#121214` |
| `--ts-ink2` | Secondary text: a description, a hint, a placeholder. | `#8d8f9b` | `#666772` |
| `--ts-ink3` | Text for the least important line: a meta line, an axis label. | `#908e88` | `#696863` |
| `--ts-heading-muted` | The quiet second part of a two-tone heading. Large text only. | `#8d8f9b` | `#666772` |
| `--ts-accent-text` | Text in the accent colour: a link. | `#c8ff3d` | `#121214` |
| `--ts-accent-ink` | Text and icons on an accent fill. | `#0d1200` | `#f6f5f1` |
| `--ts-panel-ink` | Main text on a panel. | `#f2f2f5` | `#f2f2f5` |
| `--ts-panel-ink2` | Secondary text on a panel. | `#8d8f9b` | `#9a9ca8` |

### Lines and focus

| Variable | What it is for | Dark | Light |
|---|---|---|---|
| `--ts-line` | Hairlines: a border, a divider. | `rgba(255,255,255,0.09)` | `rgba(18,18,20,0.09)` |
| `--ts-focus` | The ring around the element that has keyboard focus. | `#c8ff3d` | `#121214` |

### Accent and state

| Variable | What it is for | Dark | Light |
|---|---|---|---|
| `--ts-accent` | The fill of the most important action on a surface. | `#c8ff3d` | `#121214` |
| `--ts-on-state` | The fill of a control that is on. Switch reads it. | `#c8ff3d` | `#121214` |
| `--ts-danger` | An error, or an action that destroys something. | `#ff6369` | `#c82428` |
| `--ts-success` | Something that worked. | `#3dd68c` | `#0e783c` |
| `--ts-warning` | Something to check before going on. | `#f5b84a` | `#965a09` |

### Depth

| Variable | What it is for | Dark | Light |
|---|---|---|---|
| `--ts-shadow` | The shadow under a raised surface, written as a whole `box-shadow`. | `0 1px 2px rgba(0,0,0,.4), 0 12px 32px -12px rgba(0,0,0,.6)` | `0 1px 2px rgba(18,18,20,.06), 0 12px 32px -14px rgba(18,18,20,.22)` |
| `--ts-black` | What a shadow, a scrim or anything that darkens is mixed from. It does not flip with the mode. | `rgb(0 0 0)` | `rgb(0 0 0)` |
| `--ts-white` | What a highlight, or ink over a photo, is mixed from. It does not flip with the mode. | `rgb(255 255 255)` | `rgb(255 255 255)` |

## Pairs that go together

A role for text is made for particular grounds. Keep to these pairs and text stays readable in every preset.

| Ground | Text on it |
|---|---|
| `--ts-bg`, `--ts-surface`, `--ts-surface2` | `--ts-ink`, `--ts-ink2`, `--ts-ink3`, `--ts-accent-text`, and the three status colours |
| `--ts-accent` | `--ts-accent-ink` |
| `--ts-panel` | `--ts-panel-ink`, `--ts-panel-ink2` |
| A status colour used as a fill, such as a solid red button | `--ts-bg` |

## Contrast

Measured from the values on this page, across every preset: the lowest ratio each text colour reaches on the grounds it is made for.

| Text | On | Held to | Lowest in any preset, dark | Lowest in any preset, light |
|---|---|---|---|---|
| `--ts-ink` | page and surfaces | 4.5:1 | 13.1:1 | 14.3:1 |
| `--ts-ink2` | page and surfaces | 4.5:1 | 4.6:1 | 4.5:1 |
| `--ts-ink3` | page and surfaces | 4.5:1 | 4.6:1 | 4.5:1 |
| `--ts-accent-text` | page and surfaces | 4.5:1 | 5.6:1 | 4.5:1 |
| `--ts-danger` | page and surfaces | 4.5:1 | 4.9:1 | 4.5:1 |
| `--ts-success` | page and surfaces | 4.5:1 | 7.3:1 | 4.5:1 |
| `--ts-warning` | page and surfaces | 4.5:1 | 8.0:1 | 4.5:1 |
| `--ts-heading-muted` | page and surfaces | 3:1 | 3.5:1 | 3.0:1 |
| `--ts-accent-ink` | `--ts-accent` | 4.5:1 | 6.9:1 | 5.5:1 |
| `--ts-panel-ink` | `--ts-panel` | 4.5:1 | 14.4:1 | 14.5:1 |
| `--ts-panel-ink2` | `--ts-panel` | 4.5:1 | 5.2:1 | 5.4:1 |

`--ts-heading-muted` is for headings only, so it is held to the ratio for large text.

## Data colours

For a chart, and for anything else that tells things apart by colour. They are the same in every preset, because a colour here belongs to the thing it stands for, not to the brand.

| Variable | What it is for | Dark | Light |
|---|---|---|---|
| `--ts-series-1` | Series 1. | `#3987e5` | `#2a78d6` |
| `--ts-series-2` | Series 2. | `#d95926` | `#eb6834` |
| `--ts-series-3` | Series 3. | `#199e70` | `#1baf7a` |
| `--ts-series-4` | Series 4. | `#c98500` | `#eda100` |
| `--ts-series-5` | Series 5. | `#d55181` | `#e87ba4` |
| `--ts-series-6` | Series 6. | `#0ca30c` | `#008300` |
| `--ts-series-7` | Series 7. | `#9085e9` | `#6250d6` |
| `--ts-series-8` | Series 8. | `#e66767` | `#e34948` |
| `--ts-seq-1` | Step 1 of a quantity. | `#0d366b` | `#cde2fb` |
| `--ts-seq-2` | Step 2 of a quantity. | `#184f95` | `#9ec5f4` |
| `--ts-seq-3` | Step 3 of a quantity. | `#256abf` | `#6da7ec` |
| `--ts-seq-4` | Step 4 of a quantity. | `#3987e5` | `#3987e5` |
| `--ts-seq-5` | Step 5 of a quantity. | `#6da7ec` | `#256abf` |
| `--ts-seq-6` | Step 6 of a quantity. | `#9ec5f4` | `#184f95` |
| `--ts-seq-7` | Step 7 of a quantity. | `#cde2fb` | `#0d366b` |
| `--ts-div-neg` | Below the middle. | `#3987e5` | `#2a78d6` |
| `--ts-div-mid` | The middle. | `#383835` | `#f0efec` |
| `--ts-div-pos` | Above the middle. | `#e66767` | `#e34948` |
| `--ts-grid` | Gridlines. | `rgba(255,255,255,0.06)` | `rgba(18,18,20,0.07)` |
| `--ts-axis` | Axis lines. | `rgba(255,255,255,0.2)` | `rgba(18,18,20,0.22)` |

- **Series** colours name things. Give them out in order and never reuse one for a second thing. Hiding a series does not repaint the others.
- **Steps** show how much. Step 1 is nearest zero and is the nearest in colour to the surface.
- **Below, middle, above** show which side of a middle a value falls on.
- Text never wears a series colour. A key beside the text carries it.
- Some series colours are faint against a light surface, so a chart also labels its marks or offers its values as a table.

## A colour as content

The roles are for styling. A colour that is the content, such as a brand page, a chart's key or a label colour someone picks, has components of its own:

- [Swatch](/docs/components/swatch) shows one colour with its name and value. It takes a CSS colour or a variable, so a role such as `var(--ts-accent)` can be shown too.
- [Swatch Group](/docs/components/swatch-group) is a choice of one colour from a few you offer.
- [Hex Field](/docs/components/hex-field) is a field for one colour, typed or pasted.

## Every preset

The same roles in the other presets: [Porcelain](#porcelain), [Petrol](#petrol), [Indigo](#indigo), [Ember](#ember), [Forest](#forest), [Mono](#mono). Set one with `<Theme preset="…">`.

### Porcelain

`preset="porcelain"`

| Variable | Dark | Light |
|---|---|---|
| `--ts-bg` | `#1a1a1c` | `#e9e9ea` |
| `--ts-surface` | `#232325` | `#ffffff` |
| `--ts-surface2` | `#2a2a2c` | `#f8fafc` |
| `--ts-panel` | `#29292b` | `#29292b` |
| `--ts-ink` | `#f5f5f7` | `#1a1a1c` |
| `--ts-ink2` | `#9f9fa0` | `#67686e` |
| `--ts-ink3` | `#9f9fa0` | `#67686e` |
| `--ts-heading-muted` | `#7f7f80` | `#83848a` |
| `--ts-accent-text` | `#ffffff` | `#1a1a1c` |
| `--ts-accent-ink` | `#1a1a1c` | `#ffffff` |
| `--ts-panel-ink` | `#ffffff` | `#ffffff` |
| `--ts-panel-ink2` | `#9f9fa0` | `#9f9fa0` |
| `--ts-line` | `rgba(255,255,255,0.08)` | `rgba(26,26,28,0.08)` |
| `--ts-focus` | `#ffffff` | `#1a1a1c` |
| `--ts-accent` | `#ffffff` | `#1a1a1c` |
| `--ts-on-state` | `#22c55e` | `#22c55e` |
| `--ts-danger` | `#ff6369` | `#c82428` |
| `--ts-success` | `#3dd68c` | `#0e783c` |
| `--ts-warning` | `#f5b84a` | `#965a09` |
| `--ts-shadow` | `inset 0 0 0 1px rgba(255,255,255,.06), 0 34px 50px -26px rgba(0,0,0,.7)` | `inset 0 1px 0 rgba(255,255,255,.9), 0 10px 20px -14px rgba(30,30,40,.3)` |
| `--ts-black` | `rgb(0 0 0)` | `rgb(0 0 0)` |
| `--ts-white` | `rgb(255 255 255)` | `rgb(255 255 255)` |

### Petrol

`preset="petrol"`

| Variable | Dark | Light |
|---|---|---|
| `--ts-bg` | `#0f1216` | `#e8ebee` |
| `--ts-surface` | `#171b20` | `#f8f9fa` |
| `--ts-surface2` | `#20252c` | `#eef0f3` |
| `--ts-panel` | `#1b2027` | `#15181d` |
| `--ts-ink` | `#eef1f4` | `#14171c` |
| `--ts-ink2` | `#98a1ad` | `#566070` |
| `--ts-ink3` | `#908e88` | `#696863` |
| `--ts-heading-muted` | `#98a1ad` | `#566070` |
| `--ts-accent-text` | `#63a6bb` | `#1d6a86` |
| `--ts-accent-ink` | `#04121a` | `#ffffff` |
| `--ts-panel-ink` | `#eef1f4` | `#eef1f4` |
| `--ts-panel-ink2` | `#98a1ad` | `#9aa3af` |
| `--ts-line` | `rgba(238,241,244,0.08)` | `rgba(20,23,28,0.10)` |
| `--ts-focus` | `#63a6bb` | `#1d6a86` |
| `--ts-accent` | `#63a6bb` | `#1d6a86` |
| `--ts-on-state` | `#63a6bb` | `#1d6a86` |
| `--ts-danger` | `#ff7b6b` | `#c0392b` |
| `--ts-success` | `#5cc6a3` | `#12775e` |
| `--ts-warning` | `#f0b54a` | `#955c02` |
| `--ts-shadow` | `0 1px 2px rgba(0,0,0,.4), 0 14px 30px -14px rgba(0,0,0,.6)` | `0 1px 2px rgba(20,23,28,.06), 0 14px 30px -16px rgba(20,23,28,.22)` |
| `--ts-black` | `rgb(0 0 0)` | `rgb(0 0 0)` |
| `--ts-white` | `rgb(255 255 255)` | `rgb(255 255 255)` |

### Indigo

`preset="indigo"`

| Variable | Dark | Light |
|---|---|---|
| `--ts-bg` | `#0b0a1a` | `#f4f2ff` |
| `--ts-surface` | `#14122b` | `#ffffff` |
| `--ts-surface2` | `#1d1a3a` | `#ebe7ff` |
| `--ts-panel` | `#1d1d24` | `#1d1d24` |
| `--ts-ink` | `#f2f2f5` | `#121214` |
| `--ts-ink2` | `#8d8f9b` | `#666772` |
| `--ts-ink3` | `#908e88` | `#696863` |
| `--ts-heading-muted` | `#8d8f9b` | `#666772` |
| `--ts-accent-text` | `#a493ff` | `#5b3dff` |
| `--ts-accent-ink` | `#0e0b2e` | `#ffffff` |
| `--ts-panel-ink` | `#f2f2f5` | `#f2f2f5` |
| `--ts-panel-ink2` | `#8d8f9b` | `#9a9ca8` |
| `--ts-line` | `rgba(255,255,255,0.09)` | `rgba(18,18,20,0.09)` |
| `--ts-focus` | `#a493ff` | `#5b3dff` |
| `--ts-accent` | `#a493ff` | `#5b3dff` |
| `--ts-on-state` | `#a493ff` | `#5b3dff` |
| `--ts-danger` | `#ff6369` | `#c82428` |
| `--ts-success` | `#3dd68c` | `#0e783c` |
| `--ts-warning` | `#f5b84a` | `#965a09` |
| `--ts-shadow` | `0 1px 2px rgba(0,0,0,.4), 0 12px 32px -12px rgba(0,0,0,.6)` | `0 1px 2px rgba(18,18,20,.06), 0 12px 32px -14px rgba(18,18,20,.22)` |
| `--ts-black` | `rgb(0 0 0)` | `rgb(0 0 0)` |
| `--ts-white` | `rgb(255 255 255)` | `rgb(255 255 255)` |

### Ember

`preset="ember"`

| Variable | Dark | Light |
|---|---|---|
| `--ts-bg` | `#110b08` | `#f7f1ea` |
| `--ts-surface` | `#1c1310` | `#ffffff` |
| `--ts-surface2` | `#271b16` | `#efe6dc` |
| `--ts-panel` | `#1d1d24` | `#1d1d24` |
| `--ts-ink` | `#f2f2f5` | `#121214` |
| `--ts-ink2` | `#8d8f9b` | `#666772` |
| `--ts-ink3` | `#908e88` | `#696863` |
| `--ts-heading-muted` | `#8d8f9b` | `#666772` |
| `--ts-accent-text` | `#ff7a45` | `#bd3913` |
| `--ts-accent-ink` | `#1a0700` | `#ffffff` |
| `--ts-panel-ink` | `#f2f2f5` | `#f2f2f5` |
| `--ts-panel-ink2` | `#8d8f9b` | `#9a9ca8` |
| `--ts-line` | `rgba(255,255,255,0.09)` | `rgba(18,18,20,0.09)` |
| `--ts-focus` | `#ff7a45` | `#bd3913` |
| `--ts-accent` | `#ff7a45` | `#bd3913` |
| `--ts-on-state` | `#ff7a45` | `#bd3913` |
| `--ts-danger` | `#ff6369` | `#c82428` |
| `--ts-success` | `#3dd68c` | `#0e783c` |
| `--ts-warning` | `#f5b84a` | `#965a09` |
| `--ts-shadow` | `0 1px 2px rgba(0,0,0,.4), 0 12px 32px -12px rgba(0,0,0,.6)` | `0 1px 2px rgba(18,18,20,.06), 0 12px 32px -14px rgba(18,18,20,.22)` |
| `--ts-black` | `rgb(0 0 0)` | `rgb(0 0 0)` |
| `--ts-white` | `rgb(255 255 255)` | `rgb(255 255 255)` |

### Forest

`preset="forest"`

| Variable | Dark | Light |
|---|---|---|
| `--ts-bg` | `#04130e` | `#eef5f1` |
| `--ts-surface` | `#0a1f18` | `#ffffff` |
| `--ts-surface2` | `#112b22` | `#e1ede7` |
| `--ts-panel` | `#1d1d24` | `#1d1d24` |
| `--ts-ink` | `#f2f2f5` | `#121214` |
| `--ts-ink2` | `#8d8f9b` | `#666772` |
| `--ts-ink3` | `#908e88` | `#696863` |
| `--ts-heading-muted` | `#8d8f9b` | `#666772` |
| `--ts-accent-text` | `#b8ffd9` | `#0c6b4a` |
| `--ts-accent-ink` | `#03140f` | `#ffffff` |
| `--ts-panel-ink` | `#f2f2f5` | `#f2f2f5` |
| `--ts-panel-ink2` | `#8d8f9b` | `#9a9ca8` |
| `--ts-line` | `rgba(255,255,255,0.09)` | `rgba(18,18,20,0.09)` |
| `--ts-focus` | `#b8ffd9` | `#0c6b4a` |
| `--ts-accent` | `#b8ffd9` | `#0c6b4a` |
| `--ts-on-state` | `#b8ffd9` | `#0c6b4a` |
| `--ts-danger` | `#ff6369` | `#c82428` |
| `--ts-success` | `#3dd68c` | `#0e783c` |
| `--ts-warning` | `#f5b84a` | `#965a09` |
| `--ts-shadow` | `0 1px 2px rgba(0,0,0,.4), 0 12px 32px -12px rgba(0,0,0,.6)` | `0 1px 2px rgba(18,18,20,.06), 0 12px 32px -14px rgba(18,18,20,.22)` |
| `--ts-black` | `rgb(0 0 0)` | `rgb(0 0 0)` |
| `--ts-white` | `rgb(255 255 255)` | `rgb(255 255 255)` |

### Mono

`preset="mono"`

| Variable | Dark | Light |
|---|---|---|
| `--ts-bg` | `#000000` | `#ffffff` |
| `--ts-surface` | `#0c0c0c` | `#ffffff` |
| `--ts-surface2` | `#161616` | `#f2f2f2` |
| `--ts-panel` | `#1d1d24` | `#1d1d24` |
| `--ts-ink` | `#f2f2f5` | `#121214` |
| `--ts-ink2` | `#8d8f9b` | `#666772` |
| `--ts-ink3` | `#908e88` | `#696863` |
| `--ts-heading-muted` | `#8d8f9b` | `#666772` |
| `--ts-accent-text` | `#ffffff` | `#000000` |
| `--ts-accent-ink` | `#000000` | `#ffffff` |
| `--ts-panel-ink` | `#f2f2f5` | `#f2f2f5` |
| `--ts-panel-ink2` | `#8d8f9b` | `#9a9ca8` |
| `--ts-line` | `rgba(255,255,255,0.09)` | `rgba(18,18,20,0.09)` |
| `--ts-focus` | `#ffffff` | `#000000` |
| `--ts-accent` | `#ffffff` | `#000000` |
| `--ts-on-state` | `#ffffff` | `#000000` |
| `--ts-danger` | `#ff6369` | `#c82428` |
| `--ts-success` | `#3dd68c` | `#0e783c` |
| `--ts-warning` | `#f5b84a` | `#965a09` |
| `--ts-shadow` | `0 1px 2px rgba(0,0,0,.4), 0 12px 32px -12px rgba(0,0,0,.6)` | `0 1px 2px rgba(18,18,20,.06), 0 12px 32px -14px rgba(18,18,20,.22)` |
| `--ts-black` | `rgb(0 0 0)` | `rgb(0 0 0)` |
| `--ts-white` | `rgb(255 255 255)` | `rgb(255 255 255)` |

## Rules

- Write no colour of your own, in any notation. Use the roles.
- Anything that darkens, such as a shadow or a scrim, is mixed from `var(--ts-black)`. A highlight is mixed from `var(--ts-white)`.
- A tint of a role is mixed from the role.
- One accent on a surface. It marks the most important action or state.
- A status colour comes with an icon and a label, never alone.

```css
.scrim { background: color-mix(in srgb, var(--ts-black) 40%, transparent); }
.chip--on { background: color-mix(in srgb, var(--ts-accent) 12%, transparent); }
```

To change a value, see [Customising](/docs/foundations/customising). For light and dark, see [Dark mode](/docs/foundations/dark-mode).
