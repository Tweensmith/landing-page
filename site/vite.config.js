import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { writeFileSync } from "node:fs";
import { headersFile } from "./scripts/deploy-headers.mjs";
import { minifyStyles, proComponentFile } from "./scripts/minify-styles.mjs";
import { links } from "./src/links.js";
import { SPECIMEN_SLUGS, STATE_SLUGS, CATEGORY_ROWS, DOCS_MAP, DOCS_OTHER, PRO_IN_USE } from "./src/lists.js";

// The landing page lives in tweensmith/site and imports the kit's components straight from ../components.
// It is web only: no react-native-web, and no native component is listed or run.
const here = dirname(fileURLToPath(import.meta.url));
const kit = resolve(here, "..");

// What is free is recorded in each component's own meta.json as `tier` ("free" or "pro"), so the page cannot
// disagree with the kit. A component with no tier is treated as pro: nothing is called free by default.
/**
 * virtual:catalogue: one slim record per free component, read from the meta.json files at build time, so the page can
 * state counts and spec lines that are true by construction without shipping the metadata itself. Free ones only:
 * what is here is in the public page for anyone to read, and until 2026-11-30 it held a record of every Pro
 * component too. (The parked Showpiece section reads a Pro record from it and would need its own if it came back.)
 * `full` carries the complete meta.json for the few components the page shows in detail.
 */
function catalogue() {
  const id = "virtual:catalogue", rid = "\0" + id;
  const FULL = ["number-ticker"];
  const read = (dir, platform) =>
    (existsSync(dir) ? readdirSync(dir) : [])
      .filter((d) => !d.startsWith("_") && existsSync(resolve(dir, d, "meta.json")))
      .map((d) => {
        const m = JSON.parse(readFileSync(resolve(dir, d, "meta.json"), "utf8"));
        const controls = m.controls ?? [];
        return {
          slug: m.slug, name: m.name, export: m.export, category: m.category, subcategory: m.subcategory ?? null, platform, level: m.level ?? null, order: m.order ?? 999, added: m.added ?? null,
          hint: m.hint ?? "", intents: (m.intents ?? []).slice(0, 2),
          states: (m.states ?? []).length, controls: controls.length,
          ranges: controls.filter((c) => c.min != null && c.max != null).length,
          presets: Object.keys(m.presets ?? {}).length,
          tier: m.tier === "free" ? "free" : "pro", free: m.tier === "free",
          demo: m.demoProps ?? {},   // components show nothing invented by default; a specimen wants the gallery's sample content
        };
      })
      .filter((m) => m.free);
  return {
    name: "tweensmith-catalogue",
    resolveId: (s) => (s === id ? rid : null),
    load(s) {
      if (s !== rid) return null;
      const web = read(resolve(kit, "components"), "web");
      // The kit's structure file: kinds, their categories, and subcategories (research/product-structure). The page
      // takes the names of the Components kind's categories that its menu shows, in the kit's order.
      const structure = JSON.parse(readFileSync(resolve(kit, "categories.json"), "utf8"));
      const parts = structure.kinds?.find((k) => k.id === "components");
      if (!parts) throw new Error("categories.json has no `components` kind: the kit's structure file has changed shape. See catalogue() in site/vite.config.js.");
      const shown = new Set(CATEGORY_ROWS.map((r) => r.id)); // only those the menu shows: the kit's file names categories not announced yet
      const categories = parts.categories.filter((c) => shown.has(c.id)).map(({ id, name }) => ({ id, name }));
      const full = Object.fromEntries(FULL.map((s) => [s, JSON.parse(readFileSync(resolve(kit, "components", s, "meta.json"), "utf8"))]));
      const tokens = JSON.parse(readFileSync(resolve(kit, "tokens.json"), "utf8")).motion;
      // How many Expo app patterns there are: one number, for the one sentence that states it. They are the native pieces
      // in the kit's "mobile" category. The native core beside them is not released and not counted.
      const file = resolve(here, "totals.json"); // the public copy has no native records, so it carries the number (export-repo.mjs)
      const totals = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : { patterns: appPatterns() };
      return `export const totals = ${JSON.stringify(totals)};
export const web = ${JSON.stringify(web)};
export const categories = ${JSON.stringify(categories)};
export const full = ${JSON.stringify(full)};
export const motionTokens = ${JSON.stringify(tokens)};`;
    },
  };
}

/** How many native pieces are app patterns (the kit's "mobile" category). */
export function appPatterns() {
  const dir = resolve(kit, "native/components");
  return readdirSync(dir).filter((d) => !d.startsWith("_")).map((d) => resolve(dir, d, "meta.json"))
    .filter((f) => existsSync(f) && JSON.parse(readFileSync(f, "utf8")).category === "mobile").length;
}

/** Every web component's meta.json whose tier is free, by folder. */
const freeMetas = () => readdirSync(resolve(kit, "components"))
  .filter((d) => !d.startsWith("_") && existsSync(resolve(kit, "components", d, "meta.json")))
  .map((d) => JSON.parse(readFileSync(resolve(kit, "components", d, "meta.json"), "utf8")))
  .filter((m) => m.tier === "free");

/**
 * virtual:free-set: a loader for each free web component, written from its tier, each its own chunk. Nothing that is
 * not free is named, so nothing that is not free can be bundled. Where a component's sample content is a file of
 * its own (demo.jsx), it is loaded before the component is shown, as the docs do it.
 */
function freeSet() {
  const id = "virtual:free-set", rid = "\0" + id;
  return {
    name: "tweensmith-free-set",
    resolveId: (s) => (s === id ? rid : null),
    load(s) {
      if (s !== rid) return null;
      const file = (slug, f) => resolve(kit, "components", slug, f);
      const line = ({ slug }) => `  ${JSON.stringify(slug)}: () => import(${JSON.stringify(file(slug, "index.jsx"))})${existsSync(file(slug, "demo.jsx")) ? `.then((m) => import(${JSON.stringify(file(slug, "demo.jsx"))}).then(() => m))` : ""},`;
      return `export const load = {\n${freeMetas().map(line).join("\n")}\n};`;
    },
  };
}

/**
 * Holds what the page names by hand (src/lists.js) against the kit, the captured brief and the docs' map, and stops
 * the build when one has fallen behind. The docs' map is checked only where it is there: the public repository of
 * this page has no docs/ folder.
 */
export function listProblems() {
  const out = [], read = (f) => JSON.parse(readFileSync(f, "utf8"));
  const free = freeMetas(), slugs = new Set(free.map((m) => m.slug)), rows = new Set(CATEGORY_ROWS.map((r) => r.id));
  for (const s of SPECIMEN_SLUGS) if (!slugs.has(s)) out.push(`SPECIMEN_SLUGS: ${s} is not a free component`);
  const brief = read(resolve(here, "src/data/mcp-brief.json")).components;
  for (const s of STATE_SLUGS) {
    if (!slugs.has(s)) out.push(`STATE_SLUGS: ${s} is not a free component`);
    if (!brief[s]) out.push(`STATE_SLUGS: no captured brief for ${s} (run node scripts/capture-brief.mjs)`);
  }
  const known = new Set((read(resolve(kit, "categories.json")).kinds?.find((k) => k.id === "components")?.categories ?? []).map((c) => c.id));
  for (const id of rows) {
    if (!known.has(id)) out.push(`CATEGORY_ROWS: ${id} is not one of the kit's categories`);
    else if (!free.some((m) => m.category === id)) out.push(`CATEGORY_ROWS: nothing free in ${id}`);
  }
  for (const m of free) if (!rows.has(m.category)) out.push(`CATEGORY_ROWS: ${m.slug} is free, and its category ${m.category} has no row`);
  const map = resolve(kit, "docs/generated/site.json");
  if (existsSync(map)) {
    const site = read(map), pages = new Set([...site.pages.map((p) => p.path), ...site.nav.flatMap((g) => (g.items ?? []).map((i) => i.path))]);
    for (const p of [...DOCS_MAP.flatMap((g) => g.links.map((l) => l.path)), ...DOCS_OTHER]) if (!pages.has(p)) out.push(`DOCS_MAP: the docs have no page at ${p}`);
    for (const { heading, links: mine } of DOCS_MAP) {
      const theirs = site.nav.find((g) => g.group === heading)?.items;
      const flat = (l) => JSON.stringify(l.map((x) => [x.label ?? x.title, x.path]));
      if (theirs && flat(theirs) !== flat(mine)) out.push(`DOCS_MAP: ${heading} is not the docs' own list, which is ${theirs.map((t) => `${t.title} (${t.path})`).join(", ")}`);
    }
  }
  return out;
}
function checkLists() {
  return {
    name: "tweensmith-check-lists",
    apply: "build",
    buildStart() {
      const bad = listProblems();
      if (bad.length) this.error(`src/lists.js is out of step:\n  ${bad.join("\n  ")}`);
    },
    // The page is public, source and all. A free component's sample file, or anything else the page imports, may lead
    // to a Pro component; this is where it stops.
    buildEnd(failed) {
      if (failed) return;
      const free = new Set(freeMetas().map((m) => m.slug)), root = resolve(kit, "components") + sep, from = new Map();
      for (const id of this.getModuleIds()) {
        const f = id.replace(/[?#].*$/, "");
        const slug = f.startsWith(root) ? f.slice(root.length).split(sep)[0] : "";
        if (slug && !slug.startsWith("_") && !free.has(slug) && !PRO_IN_USE.includes(slug)) from.set(slug, [...(this.getModuleInfo(id)?.importers ?? []), ...(this.getModuleInfo(id)?.dynamicImporters ?? [])].map((i) => relative(kit, i)));
      }
      if (from.size) this.error(`Pro components in the public page: ${[...from].map(([s, by]) => `${s} (imported by ${by.join(", ")})`).join("; ")}`);
    },
  };
}

// Pro components reach the public copy of this page only as built, minified files (owner, 2026-12-02, through planning:
// "ship it as a prebuilt, minified file … no readable Pro source enters the public repository. Make this the rule for every
// live Pro demo"). scripts/export-repo.mjs builds them into pro/ at the copy's top, with pro/index.json naming the file for
// each Pro module the page imports, and leaves the Pro folders out. This sends those imports to the built files. In the
// kit there is no pro/ folder, so it does nothing here.
function prebuiltPro() {
  const dir = resolve(kit, "pro"), list = resolve(dir, "index.json");
  if (!existsSync(list)) return { name: "tweensmith-prebuilt-pro" };
  const map = JSON.parse(readFileSync(list, "utf8"));
  return {
    name: "tweensmith-prebuilt-pro",
    enforce: "pre",
    resolveId(source, importer) {
      if (!importer || !source.startsWith(".")) return null;
      const f = relative(kit, resolve(dirname(importer.replace(/[?#].*$/, "")), source)).split(sep).join("/");
      return map[f] ? resolve(dir, map[f]) : null;
    },
  };
}

// The browser-tab icon is the brand's own file (brand/book/icons/favicon.svg: the logo's small master, which
// switches its ink with the colour scheme). It is read here and written into the page's head, so the page never
// carries a copy that can fall behind the logo. The build stops if the file is missing.
function brandIcon() {
  const file = resolve(kit, "brand/book/icons/favicon.svg");
  return {
    name: "tweensmith-brand-icon",
    transformIndexHtml() {
      const svg = readFileSync(file, "utf8").trim();
      return [{ tag: "link", attrs: { rel: "icon", type: "image/svg+xml", href: "data:image/svg+xml," + encodeURIComponent(svg) }, injectTo: "head" }];
    },
  };
}

// What a link to the page shows when it is pasted into a chat or a post: its title, its line and a picture (share/og.png,
// the hero as it stands, in dark, without the agent tools' marks or the dated "New" pill; made from the page). Those
// apps need the picture's whole address, so the build writes the address it is served at: Netlify's URL while the
// preview is on Netlify, Cloudflare Pages' while it is there, else tweensmith.com. The picture is copied into the build
// at that name; the build stops if it is missing.
function share() {
  const file = resolve(here, "share/og.png");
  const origin = (process.env.URL || process.env.CF_PAGES_URL || "https://tweensmith.com").replace(/\/$/, "");
  return {
    name: "tweensmith-share",
    generateBundle() { this.emitFile({ type: "asset", fileName: "og.png", source: readFileSync(file) }); },
    transformIndexHtml(html, ctx) {
      if (!existsSync(file)) throw new Error("share: site/share/og.png is missing");
      // each page's own address: the landing page at the root, the MCP page at /mcp/ (mcp/index.html)
      const path = (ctx?.path ?? "/index.html").replace(/index\.html$/, "");
      const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "Tweensmith";
      const text = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
      const meta = (attrs) => ({ tag: "meta", attrs, injectTo: "head" });
      return [
        meta({ property: "og:type", content: "website" }), meta({ property: "og:site_name", content: "Tweensmith" }),
        { tag: "link", attrs: { rel: "canonical", href: origin + path }, injectTo: "head" },
        meta({ property: "og:url", content: origin + path }), meta({ property: "og:title", content: title }), meta({ property: "og:description", content: text }),
        meta({ property: "og:image", content: origin + "/og.png" }), meta({ property: "og:image:width", content: "1200" }), meta({ property: "og:image:height", content: "630" }),
        meta({ property: "og:image:alt", content: "Tweensmith: Make what your AI builds feel finished." }),
        meta({ name: "twitter:card", content: "summary_large_image" }),
      ];
    },
  };
}

/**
 * virtual:stars: the repository's star count, asked of GitHub once when the build (or the dev server) starts, so
 * no visitor's browser contacts GitHub (owner, 2026-11-28). It asks only when `links.repo.slug` is set. If GitHub
 * does not answer, or refuses (it allows 60 unsigned requests an hour from one address, and a build machine's
 * address is shared), the count is 0 and the build goes on with a warning. A `GITHUB_TOKEN` in the build's
 * environment, if there is one, is sent with the request and lifts that limit; none is needed.
 */
function starCount() {
  const id = "virtual:stars", rid = "\0" + id;
  let count = 0;
  return {
    name: "tweensmith-stars",
    async buildStart() {
      count = 0;
      const slug = links.repo.slug;
      if (!slug) return;
      try {
        const headers = { Accept: "application/vnd.github+json", "User-Agent": "tweensmith-site-build" };
        if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
        const r = await fetch(`https://api.github.com/repos/${slug}`, { headers, signal: AbortSignal.timeout(8000) });
        const d = r.ok ? await r.json() : null;
        if (d && Number.isFinite(d.stargazers_count)) count = d.stargazers_count;
        else this.warn(`GitHub did not give a star count for ${slug} (${r.status}); the page shows 0`);
      } catch (e) {
        this.warn(`Could not ask GitHub for the star count (${e.message}); the page shows 0`);
      }
    },
    resolveId: (s) => (s === id ? rid : null),
    load: (s) => (s === rid ? `export const stars = ${count};` : null),
  };
}

/**
 * The not-found page, from the template not-found.html: the landing page's mode script and tab icon are copied in
 * from the built index.html, and the brand's lockup and outline-rings pictures are inlined, so the page needs no
 * other file and works at any address. Read from brand/ at build time: system/marks/lockup-black.svg and
 * outline/animated/outline-rings-{dark,light}.svg (export-repo.mjs copies them).
 */
export function notFoundHtml(indexHtml) {
  const take = (re, what) => { const m = indexHtml.match(re); if (!m) throw new Error(`notFoundPage: no ${what} in index.html`); return m[0]; };
  const svg = (f) => readFileSync(resolve(kit, "brand", f), "utf8").trim();
  const lockup = svg("system/marks/lockup-black.svg")
    .replace(/\s(color|width|height|role|aria-label)="[^"]*"/g, "")
    .replace(/<title>[^<]*<\/title>/, "")
    .replace("<svg ", '<svg aria-hidden="true" focusable="false" ');
  const data = (f) => "data:image/svg+xml;base64," + Buffer.from(svg(f)).toString("base64");
  return readFileSync(resolve(here, "not-found.html"), "utf8")
    .replace(/<!--\s*The not-found page\.[\s\S]*?-->\n/, "")
    .replace("<!-- @mode-script -->", take(/<script>[\s\S]*?<\/script>/, "mode script"))
    .replace("<!-- @icon -->", take(/<link rel="icon"[^>]*>/, "tab icon"))
    .replace("<!-- @lockup -->", lockup)
    .replace("<!-- @rings-dark -->", data("outline/animated/outline-rings-dark.svg"))
    .replace("<!-- @rings-light -->", data("outline/animated/outline-rings-light.svg"));
}

/**
 * Writes the deploy files next to the built page, after the build has written it:
 * - 404.html, the not-found page (notFoundHtml above);
 * - _headers, the response headers Cloudflare Pages (and Netlify) serve the page with, including a content security
 *   policy that allows both pages' inline script by its hash (scripts/deploy-headers.mjs). The same file serves the
 *   page alone and as the landing page's part of tweensmith.com, merged by packaging's assembly.
 * One plugin, in this order, because the headers need the finished 404 page (Rollup runs writeBundle hooks together).
 */
// Only in the public copy of this page, and only when it was exported with the docs (export-repo.mjs --docs): the built
// docs and llms.txt are then in site/public, which the build copies as they are, and this file holds the docs' own header
// rules. It is the preview on Netlify, so the whole site also asks search engines to leave it out.
const PREVIEW_HEADERS = resolve(here, "preview.headers");
function deployFiles() {
  return {
    name: "tweensmith-deploy-files",
    apply: "build",
    writeBundle(options, bundle) {
      const html = bundle["index.html"]?.source, mcp = bundle["mcp/index.html"]?.source;
      if (typeof html !== "string") throw new Error("deployFiles: no index.html in the build");
      if (typeof mcp !== "string") throw new Error("deployFiles: no mcp/index.html in the build");
      const notFound = notFoundHtml(html);
      writeFileSync(resolve(options.dir, "404.html"), notFound);
      let headers = headersFile([html, notFound, mcp]);
      if (existsSync(PREVIEW_HEADERS)) {
        if (!headers.startsWith("/*\n")) throw new Error("deployFiles: no /* rule to add noindex to");
        headers = headers.replace("/*\n", "/*\n  X-Robots-Tag: noindex\n") + "\n" + readFileSync(PREVIEW_HEADERS, "utf8");
      }
      writeFileSync(resolve(options.dir, "_headers"), headers);
    },
  };
}

export default defineConfig({
  root: here,
  base: "./",
  // Whether the docs are served beside this build of the page (src/links.js): in the kit the deploy puts them there, and
  // in the public copy they are when it was exported with them (PREVIEW_HEADERS below).
  define: { __DOCS_BESIDE__: JSON.stringify(existsSync(resolve(kit, "docs/generated/site.json")) || existsSync(PREVIEW_HEADERS)) },
  plugins: [prebuiltPro(), react(), checkLists(), catalogue(), freeSet(), brandIcon(), share(), starCount(), deployFiles(), minifyStyles({ only: proComponentFile(kit), expect: !existsSync(resolve(kit, "pro/index.json")) })],
  server: { fs: { allow: [kit] } },
  // The kit's Select and Tooltip sit on Base UI and are loaded lazily, so the dev server would only find the package
  // when one is first shown, re-bundle, and leave the open page asking for a stale file. Bundle it at start instead.
  optimizeDeps: { include: ["@base-ui/react/select", "@base-ui/react/tooltip"] },
  // Two documents: the landing page, and the MCP page at /mcp/ (owner, 2026-12-09), a real file there so a direct load of
  // tweensmith.com/mcp is answered by Cloudflare Pages and Netlify alike, with no rewrite rule.
  build: { outDir: resolve(here, "dist"), emptyOutDir: true, target: "es2020", chunkSizeWarningLimit: 700,
    rollupOptions: { input: { main: resolve(here, "index.html"), mcp: resolve(here, "mcp/index.html") } } },
});
