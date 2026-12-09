# MCP server

A local server your coding agent asks for components. It comes as one npm package, `@tweensmith/mcp`, with every free web component inside it, and needs Node 20 or newer. It answers from the same files these docs are generated from and makes no network requests of its own.

Here is one job an agent took, in the order given [below](#the-order-to-call-them-in), with what the server answered:

```session
ask: Let people choose a plan.
call: search_components {"query": "let people choose a plan", "tier": "free"}
answer: 13 KB · 5 matches, best first: Choice Cards, Liquid Tabs, Radio Group, Mode Switch, Select
call: get_component {"slug": "choice-cards", "detail": "reference"}
answer: 10 KB · 24 props, 5 states, presets Interests and Stacked, the source left out
call: get_component {"slug": "choice-cards"}
answer: 90 KB · 5 files and their declarations: choice-cards/index.jsx, _shared/field.jsx, _shared/icons.jsx, _shared/theme.jsx, _shared/themes.js
```

## Connect it

### Claude Code

```bash
claude mcp add tweensmith -- npx -y @tweensmith/mcp@latest
```

It is added for the folder you run this in. With `--scope user` after `add`, it is there in every project. `claude mcp list` says whether it is connected.

### Cursor

Save this as `.cursor/mcp.json` in the project, or as `~/.cursor/mcp.json` for every project:

```json
{
  "mcpServers": {
    "tweensmith": {
      "command": "npx",
      "args": ["-y", "@tweensmith/mcp@latest"]
    }
  }
}
```

A server in the project's file has to be approved before Cursor loads it. In a terminal, in the project, the first line approves it and the second lists its tools:

```bash
cursor-agent mcp enable tweensmith
cursor-agent mcp list-tools tweensmith
```

### Codex

```bash
codex mcp add tweensmith -- npx -y @tweensmith/mcp@latest
```

It goes into `~/.codex/config.toml`, for every project.

### OpenCode

```bash
opencode mcp add tweensmith -- npx -y @tweensmith/mcp@latest
```

It goes into OpenCode's own settings, for every project. `opencode mcp list` says whether it is connected.

### Other clients

Most take this block in their MCP settings:

```json
{
  "mcpServers": {
    "tweensmith": {
      "command": "npx",
      "args": ["-y", "@tweensmith/mcp@latest"]
    }
  }
}
```

### Offline

`@latest` has npm look for a newer version each time the server starts. Without a connection that can take longer than a client waits. Once the server has run before, `--prefer-offline` in front of the package name starts it without a connection, and npm then stops looking for newer versions.

### From a clone

The server also runs from a clone of [the repository](https://github.com/Tweensmith/tweensmith). Run `npm install` in it, then give your client `node` as the command and the full path to `mcp/server.mjs`.

## Tools

| Tool | What it answers | Arguments |
|---|---|---|
| `list_categories` | The library's structure: every category with its kind (components: the parts you compose; bands: page sections; screens: whole-screen recipes), a description, its subcategories, counts and the slugs in each. Start here to see the shape of the library. |  |
| `list_components` | List Tweensmith components with purpose, intents, usage guidance, designed states, preset names and tier (free or pro). Filter by kind, category, subcategory, platform, tier or level (hero, primitive, composite, section, screen). The full list is long; pass brief: true to choose from a short form first. | `kind`, `category`, `subcategory`, `platform`, `tier`, `level`, `brief` |
| `search_components` | Find components for a UI need described in plain words ('submit button that shows it is saving', 'browse an art collection', 'dashboard section switcher'). Ranked, with the fields that matched and each match's tier (free or pro). Pass platform:'native' when building a React Native app, tier:'free' to search the free Core only. | `query`, `kind`, `category`, `subcategory`, `platform`, `tier` |
| `get_component` | Full source code plus every shared file it imports (each with its TypeScript declaration, a .d.ts beside it, where the library has one: copy both), the props schema with tested ranges, designed states, presets, tier (free or pro), keyboard keys and screen-reader notes where recorded, install line and a ready-to-paste usage snippet. Use the source as-is and customise through props. Where the answer has a `styling` field, it is the whole list of what may be restyled from outside: `styling.root` is the element `className` and the attributes land on; each of `styling.states` is written as a bare `data-‹name›` attribute while that state is on (on the part its `on` names, else on the root); each of `styling.options` is an attribute under the prop's own name; each of `styling.variables` is a CSS variable read with the prefix (`kbd-fill` is `--ts-kbd-fill`), set in `style`, by a class on the component or on any element around it. Write selectors and overrides only from that list: inner class names and anything not listed are private and may change. The source is most of the answer: pass detail: 'reference' for everything but the source (props, data shapes, example, states, keys) when the component is already in the project or you are still choosing, and shared: false after your first call so the shared files (theme, icons, helpers) are not sent again. | `slug`, `preset`, `detail`, `shared` |
| `get_preview` | A screenshot of a component at its default settings, so you can see what it looks like before choosing it. | `slug`, `mode` |
| `get_recipe` | Screen recipes: whole screens assembled only from library components, with layout, props and copy slots. Call without a slug to list recipes, each with its tier (free or pro) and the Pro components it needs; with a slug to get one, including summaries of the components it uses. A recipe's theme is the look it was drawn in: use the app's own preset and mode when it has them. | `slug` |
| `get_design_tokens` | Design tokens: type scale, radii, spacing, named motion springs, glass recipe, shadows, plus every theme preset (light and dark) as the exact --ts-* CSS variables. Use these whenever writing UI that is not a library component. |  |
| `get_guidelines` | The rules for building with Tweensmith: library-first workflow, theming, tuning components, hero placement, motion, accessibility and what never to do. Read before designing a screen. |  |

## The order to call them in

1. `search_components` with what the screen needs, in plain words. Pass `tier: "free"` when the project uses the free components only. `list_components` with `brief: true` gives the whole catalogue in one short answer.
2. `get_component` with `detail: "reference"` for the match's props: every prop with its type, default and tested range, and the presets, states and keys, without the source (26 KB at most). The component's page here, with `.md` added to its address, holds the same facts.
3. `get_component` in full for the source and every shared file it imports, with their TypeScript declarations. Its reply runs from 59 to 252 KB, which a client may save to a file instead of showing. To add the component, [copy its files](/docs/start/install#get-the-files). Do not type them out. Use the source as it is and tune it through props, inside the tested ranges.
4. `get_recipe` when the job is a whole screen.
5. `get_design_tokens` for anything that is not a component, and `get_guidelines` before designing a screen.
