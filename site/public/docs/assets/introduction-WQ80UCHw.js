const e=`# Introduction

Tweensmith is a motion-first component library for React and Expo. Its movement starts from named springs. Each component publishes its props, states, presets and tested ranges as data, and a local MCP server hands that data to your coding agent.

These docs cover the 56 free components for the web. [See them all](/components).

## Who it is for

**You build with a coding agent.** It asks for what the screen needs in plain words and gets the component, what it can be set to, and the rules for using it.

**You build for clients.** Colours, corners and the typeface are variables, so a component takes the client's look without an edit to its file.

**You write it yourself.** They are React components with props. Nothing here needs an agent.

## What is free

**Core** is everything in these docs: the components, the files they share, their types, the design tokens, the guidelines and the MCP server. It is open source under the MIT licence, in [the repository](https://github.com/Tweensmith/tweensmith).

**Pro** is a larger set of components that comes after this release. It is not out yet, and no component in Core needs it.

## You own the source

A component arrives as source in your project. You can read it, fix it and ship it, and no release changes your app until you take it.

Code copied into a project has one real cost: a fix made somewhere else does not reach it by itself. This is how a Tweensmith component stays current.

- **You can see what moved.** Changes are recorded by version in the [changelog](/changelog) and on the component's own page. An entry says what kind of change it is, and motion and accessibility are kinds of their own.
- **Your agent can do the update.** If you copied the files, ask it to unpack the newest \`@tweensmith/mcp\` and compare its shared files and the components you have with your copies, together. What it changes is a diff you review.
- **The registry sends the current file.** Add the item again to replace the component. The shared files come as a package, \`@tweensmith/runtime\`, which you update like any other.
- **Most changes never touch the file.** Props, the Theme and the variables a component reads change how it looks. If a variable is renamed, the old name goes on working. [Customising](/foundations/customising) has the places to make a change, in order.

Nothing updates on its own. A component you have not edited is replaced whole, together with the shared files. If you have edited a component's source, taking a newer one is a merge, and that merge is yours.

## Questions

### Can I use it in client and commercial work?

Yes. The MIT licence allows it, as long as the licence text stays with the code.

### Which React does it need?

React 18 or 19. The other packages a project needs are on [Install](/start/install).

### Does it need Tailwind?

No. Each component brings its own CSS and reads its colours and corners from variables. It also works [beside Tailwind](/start/install#beside-tailwind).

### Is it written in TypeScript?

The components are JavaScript, and each one comes with its TypeScript declarations.

### Will my product look like everyone else's?

Colours and corners come from variables, set once on the Theme. Start from a preset and bring your own accent. The Theme does not change the motion.

### How accessible is it?

Each component's page says what a screen reader says, and which keys it answers to if it takes any. [Accessibility](/foundations/accessibility) has what every component holds to.

### Does it work in Expo?

These components are for the web. A native core for Expo comes after this release.

Next: [Components](/components).
`;export{e as default};
