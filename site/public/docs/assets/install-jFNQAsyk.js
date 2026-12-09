const e=`# Install

A Tweensmith component is source you own: one folder per component, and one shared folder they all import.

## Let your agent set it up

\`\`\`prompt
Set up Tweensmith in this project. It is a library of React components that live in the project as source.

1. Read https://tweensmith.com/docs/start/install.md and https://tweensmith.com/docs/start/theme.md.
2. Connect the Tweensmith MCP server to the client you run in, for this user, under the name tweensmith: the command is npx -y @tweensmith/mcp@latest. It needs Node 20 or newer.
3. In a temporary folder, run npm pack @tweensmith/mcp@latest and unpack the file it makes. The folder in it, named package, holds every free component. If the server only answers after a restart, say so, and until then read guidelines.md there, and each component's meta.json.
4. If your client loads skills from a folder, download https://tweensmith.com/docs/SKILL.md into it as tweensmith/SKILL.md. Save the file itself, not a summary of it.
5. This project needs React 18 or 19 and motion. Install only what is missing.
6. From the unpacked package, copy components/_shared and components/button, with their .d.ts files and without meta.json, into src/components if there is a src folder, else into components. Put the package's LICENSE and release.json in _shared. Leave the files as they are. If either name is taken there, stop and ask me.
7. Put one Theme with \`page\` around the whole app, with the mode the app is in now, light or dark. If it follows the system, use light and tell me. In the Next.js App Router it is the body of the root layout: <Theme as="body" page>. Around it goes <MotionConfig reducedMotion="user"> from motion/react.
8. The Theme is now the page. A new Next.js project's app/globals.css can stay as it came. In any other stylesheet, take out what would limit or paint around it: a width, border, margin or background on html, body or the root element, such as a starter's index.css has. Keep the layout by moving those rules to an element inside the Theme. Delete prefers-color-scheme rules and set color-scheme to the Theme's mode. Inside the Theme, colours become var(--ts-ink), var(--ts-ink2) and the rest; outside it those variables are not set. Leave no rule on bare elements that would reach into a component.
9. Add one Button where I can see it and run the app. At 1440px wide, the Theme's colour reaches all four edges and all text, code and links are readable, with the system in light and in dark. If you cannot see a browser, build it and tell me you have not looked.

Tell me what you changed and what I have to do myself. From here on, ask the tweensmith server for a component before you write one. To add it, unpack @tweensmith/mcp again at the version in _shared/release.json, so that all files are from one version. Copy the component's folder the same way, and whatever it imports that is not here yet, then install what is missing of the packages its install line names. Do not type its source out. If that version does not hold the component, ask me: the files here have to be updated with it. Take the component from a snippet, not the Theme around it.
\`\`\`

## What your project needs

\`\`\`bash
npm i motion react react-dom   # React 18 or 19, motion >= 11
\`\`\`

All three, whichever way you get the files: the layouts below import \`motion\` themselves. The registry adds it to \`package.json\` only with the first component that names it. A component that needs another package says so on its own page.

## Get the files

There are three ways. The first two give you the same files. The registry's import a package instead, so use one or the other in a project: each has its own Theme, and a component under the other one's Theme does not get its words, locale, direction or links.

### With your coding agent

Connect the [MCP server](/agents/mcp) and ask for a component by what it does. \`get_component\` returns its source and every file it imports, with their TypeScript declarations. They go in the folders below: an agent copies them out of the server's package, as under By hand.

### By hand

Unpack the server's package in a temporary folder, or take the files from [the repository](https://github.com/Tweensmith/tweensmith):

\`\`\`bash
npm pack @tweensmith/mcp@latest
tar -xzf tweensmith-mcp-*.tgz
\`\`\`

Copy two folders from \`package/components/\`, side by side, into \`components\`, inside \`src\` if the project has a \`src\` folder:

- \`components/<slug>/\`, the component
- \`components/_shared/\`, once and whole

A component can be built from others, and you need those folders too. **Files** on its page lists every file it takes, and [Composition](/foundations/composition) lists which components bring others. Each folder has its own TypeScript declarations, so a TypeScript project needs no other setting. A folder's \`meta.json\`, and its \`demo.jsx\` if it has one, are for these docs and the MCP server: an app needs neither. Put \`LICENSE\` and \`release.json\`, from the top of the package, in \`_shared\`: the licence asks for its text to stay with the code, and \`release.json\` records the version. Take the next component from that same version, with the version in place of \`latest\`. To move to a newer one, take \`_shared\` and the components you have from it together.

### From the registry

If the project has no \`components.json\`, save this one at its top first. \`css\` is the path of your stylesheet, \`src/index.css\` in a new Vite project. These components do not change it.

\`\`\`json
{
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
\`\`\`

Then add a component by its address:

\`\`\`bash
npx shadcn@latest add https://tweensmith.com/r/button.json
\`\`\`

The component, and every component it is built from, goes into \`components/tweensmith\`, inside \`src\` if the project has one. The packages it needs are installed with it, among them \`@tweensmith/runtime\`, which holds the Theme, the other shared files and the licence text.

Every add needs the network: the tool also fetches a colour file from its own site, for the \`baseColor\` above. An add that stops on a timeout can be run again.

Without the settings file the tool sets itself up first: it asks questions, rewrites your stylesheet and adds packages these components do not use.

## Import paths

The examples in these docs use the paths of copied files. From the registry they are different:

| What | Copied files | From the registry |
|---|---|---|
| Theme | \`./components/_shared/theme\` | \`@tweensmith/runtime/theme\` |
| Another shared file | \`./components/_shared/media\` | \`@tweensmith/runtime/media\` |
| A component | \`./components/button\` | \`./components/tweensmith/button\` |

A new Next.js project has the alias \`@\`. There, write \`@/components\` in place of \`./components\`.

## Vite

Import the component and wrap the app in a Theme. \`MotionConfig\` around it makes your own Motion animations follow the reader's reduced motion setting, as the components do by themselves:

\`\`\`tsx
import { MotionConfig } from "motion/react";
import { Theme } from "./components/_shared/theme";
import { Button } from "./components/button";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Theme mode="dark" page>
        <Button label="Save changes" />
      </Theme>
    </MotionConfig>
  );
}
\`\`\`

A new project's \`src/index.css\` styles the page, its headings and \`#root\`, and it shows through the Theme. Replace what is in it:

\`\`\`css
:root { color-scheme: dark; }   /* the Theme's mode */
body { margin: 0; }
\`\`\`

\`page\` makes the Theme the page: it paints the page colour and fills the screen. Without it the page stays the browser's white while a dark Theme turns the text light.

## Next.js

Put the Theme in the root layout, as the body, with \`page\`:

\`\`\`tsx
// app/layout.tsx
import { MotionConfig } from "motion/react";
import { Theme } from "@/components/_shared/theme";
import "./globals.css";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <MotionConfig reducedMotion="user">
        <Theme as="body" page>
          {children}
        </Theme>
      </MotionConfig>
    </html>
  );
}
\`\`\`

From the registry, the Theme's line is another:

\`\`\`tsx
import { Theme } from "@tweensmith/runtime/theme";
\`\`\`

Keep what else the starter's layout has: the \`metadata\` export and the font calls with their classes on \`<html>\`. Classes on \`<body>\` go on the Theme, which takes \`className\`.

The \`globals.css\` the app came with can stay: the Theme paints over the page colour it sets, in both of the reader's system modes. Its \`--background\` and \`--foreground\` still follow the system, so in your own pages use the Theme's \`--ts-*\` variables in their place. With another stylesheet, give \`body\` no margin. The Theme writes the stylesheet of every component the app imports as its first child, so a server-rendered page arrives styled. If you use [Toast Stack](/components/toast-stack), \`<ToastStack fixed />\` goes once inside the Theme, after \`{children}\`.

**Light or dark.** The page is dark until you pass \`mode\`. A page that follows the reader's system, or lets them choose, needs [two more files](/foundations/dark-mode#next-js-right-from-the-first-paint).

**A web font.** The Theme sets the font of everything inside it. To use the one the app loads, keep its call and its class on \`<html>\`, and name its variable on the Theme:

\`\`\`tsx
<Theme as="body" page style={{ "--ts-font": "var(--font-geist-sans, system-ui), sans-serif" } as React.CSSProperties}>
\`\`\`

**Server components.** A component's file starts with \`"use client"\`, so a server component imports it and renders it, with no wrapper file. The props it passes have to be values React can send, such as text, numbers, dates, and lists and objects of them. A function cannot cross, and neither can a list or an object that holds one: \`onClick\`, \`onChange\` or \`onConfirm\` there is an error, when the app is built or when the page is opened. The Theme's \`link\` is the same when you give it a router's link. Put those in a file of your own that starts with \`"use client"\`.

## Beside Tailwind

Tailwind and its reset can stay. A component's own rules are in no cascade layer, so they win over a utility in its \`className\`. For a colour or a corner, set the variable the component reads; [Customising](/foundations/customising) says how. To have one utility win, mark it with \`!\`:

\`\`\`tsx
<Button className="rounded-none!" label="Save changes" />
\`\`\`

Tailwind's \`dark:\` follows the reader's system, and the Theme's mode can differ. This line, under Tailwind's import, makes \`dark:\` follow the Theme:

\`\`\`css
@import "tailwindcss";
@custom-variant dark (&:where([data-ts-mode="dark"], [data-ts-mode="dark"] *));
\`\`\`

## Lint

A new project's lint reads the files you add and reports on their style; a build does not. They are \`.jsx\`, \`.js\` and \`.d.ts\` files, so a TypeScript project can leave them out and still check its own. With ESLint, in the list of \`globalIgnores\`:

\`\`\`js
"**/components/**/*.{js,jsx,d.ts}",
\`\`\`

With Oxlint, in \`.oxlintrc.json\`:

\`\`\`json
"ignorePatterns": ["**/components/**/*.{js,jsx,d.ts}"]
\`\`\`

Next: [Theme](/start/theme).
`;export{e as default};
