# Carousel

Free · Display, Containers · React (web) · since 0.1.0

Flat slides in a row that you drag, flick, swipe sideways on a trackpad or step through with arrows, dots and keys.

It knows where it will come to rest the moment you let go: the release speed is projected forward, the slide to land on is picked, and one spring runs there starting at your hand's own speed, so there is no stop and no second move. The dots, the count and the arrows change at that moment. Held, the row follows the finger exactly; a vertical swipe stays the page's scroll. The ends give and spring back, or with loop it goes round without cloning a single slide. Any slide shape: a number of slides per view (fractional, to show a peek), or each slide its own width.

## When to use it

Use for a handful of things of the same kind that do not all need to be seen at once: release notes, featured items, testimonials, a set of plans or photos on a phone. Not for content people must compare side by side (use a grid or a table), not for a single sequence people must complete (use a Stepper), and not as the only way to reach important actions: what is on slide five is easy to miss. Each child is a slide. `perView` is how many slides show at once (1.2 shows a peek of the next one) or "auto" (each slide is as wide as its own content or CSS); `gap` is the space between them in px (default the `--ts-carousel-gap` variable, 16px); `align` puts the landing slide at the start or the centre. Slide widths are CSS: `--ts-carousel-per` and `--ts-carousel-gap` on the root, or your own width on each slide with perView "auto". A resize keeps the current slide in place. Release: a slow drag past half a slide advances one; a release at 300px/s or faster always lands ahead of its motion; the landing coasts 0.2s of the release speed (capped at 6000px/s) and is never more than `maxFlick` slides from where the drag began. Without `loop` the row gives past the ends and springs back, and the arrow at an end is disabled. With `loop` the slides go round with no clones: each slide is placed by its own transform where it can be seen, so the DOM holds each one once. Looping needs the slides together to be wider than the view plus the widest slide (five slides at perView 1.2 do; three at perView 3 do not, and then it does not loop). Reading and Tab order are always the slides' own order. Uncontrolled: `defaultIndex`. Controlled: `index` with `onIndexChange(index, reason)`; a landing you do not take goes back to `index`. The ref is the root element and carries `next()`, `prev()` and `goTo(i)`. `autoplay` (milliseconds) advances by itself with a visible Pause / Play; it waits while a pointer is over it, keyboard focus is inside, a finger is down, the tab is hidden or it is off screen, and stops for good once the reader moves it. Leave it off unless the content is a showcase. Slides that are not wholly in view are inert; a press on a peeking slide brings it in. Mark a part of a slide that drags by itself with `data-carousel-ignore` (inputs, textareas, selects and sliders are left alone already). Touch: the row takes a sideways swipe and leaves a vertical one to the page (touch-action: pan-y); arrows and dots are 44px targets on touch screens. Under reduced motion a drag still follows the finger, every landing is immediate with a 0.2s fade, and autoplay never starts. Print shows every slide, stacked. `demo` shows Northwind's What's new (gallery only); with the default `perView` it shows 1.2 slides on a wide screen and one on a phone.

## Install

```bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
```

Files: `components/carousel/index.jsx`, `components/button/index.jsx`, `components/_shared/theme.jsx`, `components/_shared/themes.js`, `components/_shared/icons.jsx`, `components/_shared/track.js`. Their TypeScript declarations (`.d.ts`) come with them.

Reads only --ts-* CSS variables. Wrap the app (or a section) in <Theme preset mode>, or set the variables yourself from get_design_tokens.themes.

With the MCP server: `get_component { "slug": "carousel" }` returns these files with this page's data.

From the registry: `npx shadcn@latest add https://tweensmith.com/r/carousel.json`. [Set it up first](/docs/start/install#from-the-registry), and see [the import paths](/docs/start/install#import-paths).

## Usage

```tsx
import { Carousel } from "./components/carousel";

// Wrap the app once: <Theme preset="tweensmith" mode="dark" page>…</Theme>, Theme from "./components/_shared/theme".
const [slide, setSlide] = useState(0);

<Carousel label="What's new" perView={1.2} loop index={slide} onIndexChange={(i) => setSlide(i)}>
  {releases.map((r) => (
    <article key={r.id} className="release">
      <h3>{r.title}</h3>
      <p>{r.summary}</p>
      <a href={r.href}>Read more</a>
    </article>
  ))}
</Carousel>
```

## Props

| Prop | Type | Default | Tested range | What it does |
|---|---|---|---|---|
| `perView` | `number \| "auto"` | `1` |  | Slides in view at once; fractional shows a peek of the next one. "auto": each slide is as wide as its content or your CSS. |
| `align` | `"start" \| "center"` | `"start"` |  | Where the landing slide sits in the view. Without loop, "start" stops at the last full view; "center" centres every slide, the first and last too. |
| `loop` | `boolean` | `false` |  | Go round, with no cloned slides. Needs the slides together to be wider than the view plus the widest slide; below that it does not loop. |
| `maxFlick` | `number` | `3` | 1 to 6, step 1 | The most slides one release can pass, counted from where the drag began. |
| `spring` | `"snappy" \| "settle" \| "soft" \| "entrance" \| "playful"` | `"settle"` |  | The kit's named spring each landing runs on (tokens.json motion.springs). |
| `draggable` | `boolean` | `true` |  | Drag, flick and the sideways trackpad swipe. false leaves arrows, dots and keys. |
| `autoplay` | `number \| false` | `false` |  | Milliseconds per slide, or false. Waits on hover, keyboard focus inside, a finger down, a hidden tab and off screen; stops for good when the reader moves the row; never under reduced motion. |
| `arrows` | `boolean` | `true` |  | Previous and next buttons (the kit's Button). |
| `dots` | `boolean` | `true` |  | One dot per landing, the current one marked; with autoplay the current dot fills as the time passes. |
| `label` | `string` | `""` |  | The region's accessible name ("Slides" when empty). |
| `defaultIndex` | `number` | `0` | 0 to 4, step 1 | Starting slide when uncontrolled. Shown in place on a server render when perView is a number. |
| `disabled` | `boolean` | `false` |  | The row does not move: no drag, wheel or keys; arrows, dots and Pause are disabled. What is in the slides still works. |
| `demo` | `boolean` | `false` |  | With no children: Northwind's What's new, five release cards. Gallery only. |
| `children` | `ReactNode` |  |  | The slides: each child is one slide, wrapped in a group named "3 of 7". A slide keeps working: a press that does not move reaches its links and buttons. |
| `index` | `number` |  |  | Controlled slide index. Pass it with onIndexChange; a landing you do not take goes back here. A new value moves the row there quietly (no live line). |
| `onIndexChange` | `(index: number, reason: "drag" \| "wheel" \| "key" \| "arrow" \| "dot" \| "press" \| "autoplay" \| "api") => void` |  |  | Called the moment a landing is decided (at the release, not on arrival), once per new slide. |
| `gap` | `number` |  |  | Space between slides in px. Left out, the --ts-carousel-gap variable (16px). |
| `labels` | `{ carousel?: string; slide?: string; name?: string; previous?: string; next?: string; pause?: string; play?: string; dots?: string; hint?: string; slideOf?: string \| ((i: number, n: number) => string); goTo?: string \| ((i: number, n: number) => string); announce?: string \| ((i: number, n: number) => string) }` |  |  | Every fixed string: the role descriptions, button names, the dots' group, the keys hint, each slide's name ("{index} of {count}", read "3 of 7"), each dot's name and the live line ("Slide {index} of {count}"). The last three take {index} and {count}, or a function (index, count) as before. A Phrasebook on <Theme> sets them for every carousel. |
| `as` | `string` | `"section"` |  | The root element's tag. |
| `className` | `string` |  |  | Class on the root. |
| `style` | `React.CSSProperties` |  |  | Style on the root (set the variables listed under styling here). |
| `ref` | `Ref<HTMLElement & { next(): void; prev(): void; goTo(index: number): void }>` |  |  | The root element. It carries next(), prev() and goTo(i), which move the row like the arrows (quietly: no live line, autoplay keeps going). |
| `...rest` | `attributes` |  |  | Any other attribute (id, data-*, aria-*, event handlers) goes to the root <section>. |

## Styling

The attributes are on the root, where your `className` lands. The root is `<section>`; the `as` tag when it is set. Set a variable with `style` on the component. The names listed here are kept from one version to the next.

### States

| Attribute | When |
|---|---|
| `data-disabled` | `disabled` is on |

### Options

| Attribute | Values | Absent at |
|---|---|---|
| `data-align` | `center` | `start` |

### Variables

| Variable | Default | What it sets |
|---|---|---|
| `--ts-carousel-per` | `perView`, 1 by default (a value you set wins over the prop) | How many slides show at once. Only with `perView` a number. |
| `--ts-carousel-gap` | 16px, or `gap` when it is set (a value you set wins over the prop) | Space between slides |
| `--ts-carousel-radius` | `--ts-radius-lg` | The corners of the focus ring |
| `--ts-carousel-dot-width` | 18px | Each dot's width |
| `--ts-carousel-dot-height` | 3px | Each dot's height |

## Presets

| Preset | Values |
|---|---|
| Peek and loop | `perView=1.2 loop=true` |
| Centred cards | `perView=1.5 align="center" loop=true` |
| Showcase | `autoplay=6000 loop=true` |

## States

`default`, `active`, `focus`, `disabled`

## Keyboard

| Keys | What happens | When |
|---|---|---|
| Tab | Reaches the region (one stop), then the controls inside the slides that are wholly in view, then Pause, the dots and the arrows. |  |
| ArrowRight / ArrowLeft | Next or previous slide (mirrored right to left). Wraps with loop. | focus anywhere in the region, not in a field or a control that uses arrow keys |
| Home / End | First or last slide. | focus in the region |
| PageDown / PageUp | Forward or back by as many slides as are wholly in view. | focus in the region |
| Enter / Space | On an arrow, a dot or Pause: presses it. |  |

## Screen readers

A region named by `label` with the role description "carousel" and the description "Arrow keys move between slides." Each slide is a group with the role description "slide" named "3 of 7"; slides not wholly in view are inert, so they are not read until they are shown. The arrows are buttons named "Previous slide" and "Next slide" (disabled at an end without loop); the dots are a group "Choose a slide" of buttons named "Slide 3 of 7", the current one marked aria-current. When the reader changes the slide (drag, wheel, keys, arrows, dots), a polite live line says "Slide 3 of 7"; it is silent while autoplay runs, and for changes made by the app. Pause / Play is a button named "Pause" or "Play". Every string is in `labels`.

## Changelog

- 0.1.0 (2026-11-30), fixed: Its --ts-carousel-* variables now take effect from a class of yours or from an element around the carousel, as well as from style, and a value you set wins over `perView` and `gap`; the look is unchanged.
- 0.1.0 (2026-11-28), changed: Its variables take the component's full name: --ts-car-gap, -per and -radius are now --ts-carousel-gap, -per and -radius, and the dots can be sized with --ts-carousel-dot-width and --ts-carousel-dot-height; the rest are private. `data-disabled` is written with no value, and the record lists these in a `styling` field. `labels` can be set for every carousel from a Phrasebook on <Theme>; the slide names take {index} and {count}, and functions still work.
- 0.1.0 (2026-11-25), added: First version of Carousel.

## Related

- [Accordion / FAQ](/docs/components/accordion): A searchable FAQ accordion that takes your own questions (the sample content, behind `demo`, is the help centre of Northwind, a travel eSIM app: 13 questions in four topics, with numbered steps, a data-use table and a heads-up note).
- [Separator](/docs/components/separator): A hairline rule between two groups of content, the same weight as the kit's card edges.
- [Card](/docs/components/card): The general surface: a titled card or panel for a block of anything (a settings section, an order summary, a sign-in panel, a feed).
