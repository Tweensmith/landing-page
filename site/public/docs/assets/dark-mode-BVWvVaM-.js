const e=`# Dark mode

Every preset is drawn twice, once for dark and once for light. \`mode\` on the Theme picks one, and every component inside follows. For a mode that stays the same, nothing else is needed: no second stylesheet, no class on \`<html>\`.

::modes

## Set it

\`\`\`tsx
<Theme mode="light" page>
  <App />
</Theme>
\`\`\`

\`mode\` is \`"dark"\` or \`"light"\`. It is \`"dark"\` when you leave it out.

## What changes

- Every colour role takes its value for that mode. [Colour](/foundations/colour) lists both.
- The accent can be a different colour in each mode. In \`tweensmith\` it is \`#c8ff3d\` in dark and \`#121214\` in light, so do not design around one hue.
- The data colours are stepped for each mode, and keep their order.
- The Theme sets \`color-scheme\` on its element, so the browser's own controls inside it match.

What does not change: \`--ts-black\` and \`--ts-white\`, the corner sizes, type and motion. A panel, \`--ts-panel\`, stays dark in both.

## Follow the reader's system

The Theme does not read the system setting. Your app does, and passes the answer in. This is for an app rendered in the browser:

\`\`\`tsx
import { Theme } from "./components/_shared/theme";
import { useMedia } from "./components/_shared/media";

function Root({ children }: { children: React.ReactNode }) {
  const dark = useMedia("(prefers-color-scheme: dark)");
  return <Theme mode={dark ? "dark" : "light"} page>{children}</Theme>;
}
\`\`\`

A server cannot see the reader's setting, so a server-rendered page needs [a little more](#next-js-right-from-the-first-paint).

## Let the reader choose

[Mode Switch](/components/mode-switch) is the control for this: a sun, a moon and a screen, for light, dark and the system's setting. It works out what the choice comes to and hands you \`"light"\` or \`"dark"\`, which is all the Theme takes.

\`\`\`tsx
import { useState } from "react";
import { Theme } from "./components/_shared/theme";
import { ModeSwitch } from "./components/mode-switch";

function Root({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<"light" | "dark">("dark");
  return (
    <Theme mode={mode} page>
      <ModeSwitch storageKey="mode" onModeChange={setMode} />
      {children}
    </Theme>
  );
}
\`\`\`

- The choice starts on the system's setting. \`onModeChange\` is called when the page is live, before the browser paints, and again whenever the mode changes, including when the system changes while the choice is the system's.
- \`storageKey\` keeps the choice in the browser's local storage under that name. Every switch with the same key stays in step, in other tabs too.
- The switch does the remembering, so it has to be on the page for a stored choice to apply. Put it in a layout every page shares.
- A server cannot read local storage. A page built on one is drawn in the mode your state starts with, and changes once it is live if the stored choice or the system says otherwise. For Next.js, the next section draws it right from the start. Where the server has to know the mode itself, the [Mode Switch](/components/mode-switch) page describes keeping it in cookies.

## Next.js, right from the first paint

A page from a server is drawn before anyone knows the reader's choice. These three files settle it before the browser draws, on a first visit too. Mode Switch keeps the choice in local storage. A short script in the head reads it, or else asks the system, and writes the answer on \`<html>\`. Until the Theme is live, a rule for each mode gives the body that mode's values. No cookie is read, so a page that was static stays static.

The colours of the first paint:

\`\`\`ts
// app/first-paint.ts
import { themeVars } from "@/components/_shared/themes";

type Mode = "light" | "dark";
const PRESET = "tweensmith";   // the Theme's preset
const STYLE: Record<Mode, Record<string, string>> = { light: {}, dark: {} };   // colours the Theme's \`style\` sets

const vars = (mode: Mode): Record<string, unknown> => ({ ...themeVars(PRESET, mode), ...STYLE[mode] });
const light = vars("light"), dark = vars("dark");
const rule = (mode: Mode) =>
  \`html[data-mode=\${mode}] body[data-mode-guess]{\` +
  Object.entries(vars(mode)).filter(([k]) => light[k] !== dark[k])
    .map(([k, v]) => \`\${k === "colorScheme" ? "color-scheme" : k}:\${v}!important\`).join(";") + "}";

export const MODE_KEY = "mode";   // where the choice is stored
export const firstPaintCss = rule("light") + rule("dark");

// Runs before anything is drawn: the stored choice, or else the system's setting.
export const firstPaintScript = \`(function () {
  var mode;
  try { mode = localStorage.getItem("\${MODE_KEY}"); } catch (e) {}
  if (mode !== "light" && mode !== "dark") mode = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.mode = mode;
})()\`;
\`\`\`

The Theme as the body, and the switch:

\`\`\`tsx
// app/mode-root.tsx
"use client";

import { createContext, useContext, useState } from "react";
import { Theme } from "@/components/_shared/theme";
import { ModeSwitch } from "@/components/mode-switch";
import { MODE_KEY } from "./first-paint";

type Mode = "light" | "dark";
const Settle = createContext<(mode: Mode) => void>(() => {});

export function ModeRoot({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode | null>(null);   // null until the page is live
  return (
    <Theme as="body" page mode={mode ?? "dark"} data-mode-guess={mode ? undefined : ""}>
      <Settle.Provider value={setMode}>{children}</Settle.Provider>
    </Theme>
  );
}

export function ModeControl() {
  return <ModeSwitch storageKey={MODE_KEY} onModeChange={useContext(Settle)} />;
}
\`\`\`

The layout, with both in it:

\`\`\`tsx
// app/layout.tsx
import { MotionConfig } from "motion/react";
import { firstPaintCss, firstPaintScript } from "./first-paint";
import { ModeControl, ModeRoot } from "./mode-root";
import "./globals.css";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: firstPaintCss }} />
        <script dangerouslySetInnerHTML={{ __html: firstPaintScript }} />
      </head>
      <MotionConfig reducedMotion="user">
        <ModeRoot>
          <ModeControl />
          {children}
        </ModeRoot>
      </MotionConfig>
    </html>
  );
}
\`\`\`

- The switch is in the layout, so it is on every page and a stored choice always applies. To put it somewhere else, render \`<ModeControl />\` where every page has it, and not inside something that opens: it is the switch that tells the Theme the mode.
- What [Install](/start/install#next-js) says of the layout goes for this one. A font goes in the \`style\` of the Theme in \`mode-root.tsx\`.
- The rules hold only what differs between the modes. Where the Theme has a \`style\` that sets colours, put the same colours in \`STYLE\`, for both modes.
- With components from the registry, import \`themeVars\` from \`@tweensmith/runtime/themes\`, \`Theme\` from \`@tweensmith/runtime/theme\` and Mode Switch from \`@/components/tweensmith/mode-switch\`. [Import paths](/start/install#import-paths) has the rest.
- \`data-mode\` on \`<html>\` is for the first paint only. It does not change when the reader chooses again, so do not style on it.
- A content security policy that forbids inline scripts has to allow this one, by its hash. Its styles are inline too, as the Theme's are.
- Without JavaScript the page is drawn in the mode the Theme starts with.
- The colours are right at once. The switch's own thumb, the few components that read \`data-ts-mode\`, and a rule of yours on it, Tailwind's \`dark:\` [set to follow the Theme](/start/install#beside-tailwind) included, follow when the page is live.

## One section in the other mode

A Theme can sit inside another. The inner one sets its own variables, so a dark strip across a light page is a second Theme around the strip. A Theme paints nothing by itself, so give the section its background.

\`\`\`tsx
<Theme mode="light" page>
  <Main />
  <Theme as="section" mode="dark" style={{ background: "var(--ts-bg)" }}>
    <Credits />
  </Theme>
</Theme>
\`\`\`

A menu, a tooltip or a popover opened from inside the section keeps the section's mode and colours, though it is drawn above the page.

## UI you write

- Use the roles, and your UI changes with the mode for free.
- Do not write \`@media (prefers-color-scheme: dark)\` in your own CSS. It answers to the system, not to the Theme, and the two can differ.
- For the rare thing a variable cannot do, such as swapping one image for another, the Theme's element carries the mode as an attribute:

\`\`\`css
[data-ts-mode="dark"] .logo--for-light { display: none; }
\`\`\`

- Check both modes. A shadow that reads well on a light page nearly disappears on a dark one, where a raised surface is told apart by \`--ts-surface\` and \`--ts-surface2\` instead.
`;export{e as default};
