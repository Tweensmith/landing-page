const e=`# Customising

A component can be changed in five places. Start at the top and stop at the first one that does the job. Each step down costs more to keep.

| Where | What it changes | How far it reaches |
|---|---|---|
| Props | Variant, size, tone, and its numbers, each inside a tested range | One component |
| Theme | Preset, mode, button shape | Everything inside the Theme |
| Variables | Any colour role, the corner sizes, the scale of controls | Everything inside the element that sets them |
| \`className\` and \`style\` | Where it sits, and one-off changes | One component |
| The source | Anything | Your copy, from then on |

## Props

Each component's page lists its props with the type, the default and, for a number, the range it was tested in. Stay inside the range. Where a component has named sets of prop values, its page lists them, and one of those is the better start when it fits.

## Theme

The Theme's preset sets every colour and corner size at once. \`buttonShape="pill"\` rounds every Button inside the Theme, the ones other components are built from included. Both are on [Theme](/start/theme).

## Variables

Every value a preset sets is a variable, so one can be changed without leaving the preset. The Theme takes them in \`style\`, which is applied after the preset's own values.

\`\`\`tsx
<Theme style={{ "--ts-radius-md": "6px" }} page>
  <App />
</Theme>
\`\`\`

### Your accent

The accent is held by more than one role. In \`tweensmith\`, \`--ts-accent\`, \`--ts-accent-text\`, \`--ts-focus\` and \`--ts-on-state\` start out as the same colour, and \`--ts-accent-ink\` is the text on it. Change them together, with one set for each mode.

\`\`\`tsx
const BRAND = {
  dark: {
    "--ts-accent": "#8fb0ff",
    "--ts-accent-text": "#8fb0ff",
    "--ts-focus": "#8fb0ff",
    "--ts-on-state": "#8fb0ff",
    "--ts-accent-ink": "#06102b",
  },
  light: {
    "--ts-accent": "#0a50d8",
    "--ts-accent-text": "#0a50d8",
    "--ts-focus": "#0a50d8",
    "--ts-on-state": "#0a50d8",
    "--ts-accent-ink": "#ffffff",
  },
};

// mode is "dark" or "light", the value the Theme gets
<Theme mode={mode} style={BRAND[mode]} page>
  <App />
</Theme>
\`\`\`

The presets are measured for contrast. A value you bring is yours to check: text against its ground at 4.5:1, and the pairs are on [Colour](/foundations/colour).

### One section

A variable set on any element reaches everything inside it, so a section can differ from the page around it. A menu or a tooltip opened from inside keeps the section's colours and corner sizes.

\`\`\`css
.checkout { --ts-radius-md: 6px; --ts-radius-lg: 10px; }
\`\`\`

### Corners and scale

- \`--ts-radius-sm\`, \`--ts-radius-md\` and \`--ts-radius-lg\` are the corners of small parts, controls and cards.
- \`--ts-radius-button\` is the corner of every Button. \`buttonShape\` on the Theme sets it; without it a Button takes \`--ts-radius-md\`.
- \`--ts-size\` is a plain number that scales a control's height and type. It is \`1\` when unset. These read it: [Text](/components/text), [Swatch](/components/swatch), [Button](/components/button), [Button Group](/components/button-group), [Text Field](/components/text-field), [Textarea](/components/textarea), [Password Field](/components/password-field), [Hex Field](/components/hex-field), [Switch](/components/switch), [Mode Switch](/components/mode-switch), [Select](/components/select), [Swatch Group](/components/swatch-group), [Combobox](/components/combobox), [Tag Input](/components/tag-input), [Date Field](/components/date-field) and [Carousel](/components/carousel).

\`\`\`css
.dense { --ts-size: 0.9; }
\`\`\`

## A preset of your own

This is for copied files. From the registry, the presets are inside a package: set the variables in the Theme's \`style\` instead.

The presets are plain data in \`components/_shared/themes.js\`, a file in your project. Copy the \`tweensmith\` entry, give it a name, change its values for both modes, and use it as \`<Theme preset="yours">\`. When you later take a newer copy of that file, carry your entry over.

## \`className\` and \`style\`

Every component takes \`className\` and \`style\` and puts them on its own outer element. On most components that open, such as a Modal, that is the part that opens; a component's page names the element under Styling. Other attributes you pass, such as \`id\` and \`aria-*\`, go to the element they describe: on a text control that is the input itself.

\`\`\`tsx
<Card title="Usage" className="dashboard__usage" style={{ gridColumn: "span 2" }} />
\`\`\`

- Use them for where the component sits: its place in a grid or a row.
- \`style\` wins over the component's own CSS, so it is the way to change one property on one component.
- A theme variable set in your class or in \`style\` reaches that component and everything inside it, the same as one set on a section.

## What you can build on

A component is restyled through what it names for that purpose: the variables it reads and the states it shows. Those are kept from one version to the next. When one is renamed, the old name goes on working beside the new one, and the component's changelog records it.

What to build on:

- The theme's variables, on [Colour](/foundations/colour) and on this page.
- The attributes and variables listed under Styling on a component's own page. An attribute that says a state, such as \`data-loading\`, has no value: it is there while the state is on. Set one of these variables with \`style\` on the component.
- \`style\` on its outer element.

Everything a component does not name is internal: the class names inside it and the elements it is made of. They can change in any version, so do not write a selector against them.

## The source

A component is source in your project, and you can edit it. Three things to keep when you do:

- The first line, \`"use client"\`, and the way the file registers its CSS. A server-rendered page depends on both.
- Its behaviour: hover, press, keyboard, focus and what it does under reduced motion. Removing one to simplify the component makes it worse for someone.
- A note of what you changed. A newer version of the component arrives as a whole file, and the [changelog](/changelog) says what moved, but merging your edit back in is yours.
`;export{e as default};
