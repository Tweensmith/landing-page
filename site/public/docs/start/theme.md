# Theme

Components read only `--ts-*` CSS variables. `<Theme>` sets them for everything inside it.

```tsx
import { Theme } from "./components/_shared/theme";

<Theme preset="tweensmith" mode="dark" page>
  <App />
</Theme>
```

With components from the registry, the Theme is `@tweensmith/runtime/theme`. [Import paths](/docs/start/install#import-paths) has the rest.

| Prop | Default | What it does |
|---|---|---|
| `preset` | `"tweensmith"` | Which preset's values to set. |
| `mode` | `"dark"` | `"dark"` or `"light"`. |
| `as` | `"div"` | The element it renders. |
| `locale` |  | The locale numbers and dates are written in, for everything inside. |
| `buttonShape` |  | `"pill"` rounds every button inside fully; `"rounded"` gives them the preset's corner. Left out, a Theme inside another keeps the outer one's choice. |
| `page` | `false` | Says this Theme is the whole page: it paints the page colour and is at least as tall as the screen. |
| `dir` |  | `"ltr"` or `"rtl"`: written on its element and given to every component inside while it renders, so a server-rendered page arrives mirrored. Left out, the Phrasebook's direction, else the Theme above's. |
| `phrasebook` |  | The words of every component inside: one Phrasebook or a list of them (a later one wins). Also writes the book's `lang`, and its direction unless `dir` is given. |
| `link` |  | The component every link inside is drawn with, such as a router's link. A component's own `linkAs` wins. Left out, a plain `<a>`. |
| `layer` |  | Puts the kit's CSS in a cascade layer of that name (`true` names it `tweensmith`), so an app whose own CSS is in layers can order the kit below it. Left out, the kit's CSS is in no layer. |
| `style` |  | Applied after the preset's values, so a variable set here wins. |

Anything else you pass, such as `className` or `id`, goes on the Theme's element.

## One Theme around the app

Use one Theme around the whole app. It writes the CSS of every component the app imports, so a server-rendered page arrives styled.

A component outside any Theme still works: it brings its own CSS. It has no variables to read unless you set them yourself.

## A whole page

A Theme sets its variables on its own element and paints nothing, so around a section the page behind it shows through. `page` makes it the page: it paints the preset's page colour and is at least as tall as the screen.

Give `body` no margin. In a framework layout you can render the Theme as the body; it still needs no margin:

```tsx
<Theme as="body" page>
  {children}
</Theme>
```

Without `page`, an empty stretch of a dark app stays the browser's white.

## Presets

| Preset | Name | Corner sizes (small, control, card) |
|---|---|---|
| `tweensmith` | Tweensmith | 8px, 12px, 18px |
| `porcelain` | Porcelain | 12px, 14px, 14px |
| `petrol` | Petrol | 10px, 14px, 22px |
| `indigo` | Indigo | 10px, 14px, 22px |
| `ember` | Ember | 6px, 10px, 14px |
| `forest` | Forest | 12px, 16px, 24px |
| `mono` | Mono | 3px, 5px, 8px |

The values each preset sets are on [Colour](/docs/foundations/colour).

## Light and dark

`mode` picks one, and it is `"dark"` when you leave it out. Following the reader's system, letting them choose and putting one section in the other mode are on [Dark mode](/docs/foundations/dark-mode).

## One button shape

A Button takes the preset's corner size. `buttonShape="pill"` on the Theme rounds every Button inside it, the ones other components are built from included. Keep to one shape on a surface.

## Locale

Numbers and dates are formatted in one locale, so a server and a browser write the same text. Set it with `<Theme locale="de-DE">`; it is `en-US` when none is set.

## UI you write yourself

Use the same variables, so it matches: `var(--ts-surface)`, `var(--ts-ink)`, `var(--ts-accent)`, `var(--ts-radius-md)`. [Colour](/docs/foundations/colour) says what each one is for, and [Customising](/docs/foundations/customising) how to change one.

Next: [First component](/docs/start/first-component).
