// Style text without our comments and line breaks in the built page.
//
// Every component writes its CSS as a template literal held in a constant whose name contains "CSS" (const CSS = `…`,
// BUTTON_CSS, G_CSS …) and hands it to useStyles(). The JavaScript minifier leaves the inside of a template as it is,
// so without this the page would ship each Pro piece's style text as written, comments included; a public Pro demo
// ships with no readable source (owner, 2026-12-09). This plugin rewrites those templates in the build only (the dev
// server and the kit's files are untouched), after the JSX has been compiled and before the JavaScript is minified.
// The page's build does it for the Pro pieces only (proComponentFile); free pieces are open source as they are.
//
// What it changes, and only outside quoted strings, url(…) and the ${…} values:
// - a /* comment */ goes; one that holds a ${…} value, or that sits between two characters it would join into one
//   word, stops the build instead of guessing;
// - each run of whitespace becomes one space, and that space goes where it can carry no meaning: next to { } ; , and
//   inside the edges of ( ). It stays after a colon, so a custom property set to a space (--x: ;) keeps its value,
//   and it stays before "(" so "and (" never becomes a function. Every other space stays, so calc(), selectors and
//   media queries read as before.
// Each ${…} value is carried through untouched and in order; the build stops if one would be lost.

import { existsSync, readFileSync } from "node:fs";

export const HOLD = "\u0001";   // brackets the number of a ${…} value while the text is minified; never in our CSS

/** Minifies CSS text whose ${…} values stand as HOLD n HOLD. Throws on anything it will not guess about. */
export function minifyCss(src, where = "") {
  if (!src.includes("/*") && !/\s/.test(src)) return src;
  let out = "", space = false, i = 0;
  const n = src.length;
  const last = () => out[out.length - 1];
  const DROP_BEFORE = new Set(["{", "}", ";", ",", ")"]);
  const DROP_AFTER = new Set(["{", "}", ";", ",", "("]);
  const emit = (s) => {
    if (space) {
      const prev = last(), next = s[0];
      const drop = out === "" ? false
        : DROP_AFTER.has(prev) || (DROP_BEFORE.has(next) && prev !== ":");
      if (!drop) out += " ";
      space = false;
    }
    out += s;
  };
  while (i < n) {
    const c = src[i];
    if (c === "\\") {                                                   // an escape in the template's own text
      // \\ is one backslash in the CSS, which escapes the character after it; \" or \' is a quote the JavaScript
      // escaped. Both read differently to CSS than to this scan, so where it could matter, stop rather than guess.
      const next = src[i + 1], after = src[i + 2];
      if (next === '"' || next === "'" || (next === "\\" && after !== undefined && /[\s"'/\\]/.test(after)))
        throw new Error(`minify-styles: an escape this scan does not follow (${JSON.stringify(src.slice(i, i + 4))})${where}`);
      emit(src.slice(i, next === "\\" ? i + 3 : i + 2)); i += next === "\\" ? 3 : 2; continue;
    }
    if (c === '"' || c === "'") {                                        // a string: as written, up to its closing quote
      let j = i + 1;
      while (j < n && src[j] !== c) {
        if (src[j] !== "\\") { j++; continue; }
        // \\x in the template's text is \x in the CSS: an escaped character, a quote included; \" alone is a quote
        if (src[j + 1] === "\\") j += 3;
        else if (src[j + 1] === c) throw new Error(`minify-styles: a quote the JavaScript escaped inside a string${where}`);
        else j += 2;
      }
      emit(src.slice(i, j + 1)); i = j + 1; continue;
    }
    if (c === "/" && src[i + 1] === "*") {                               // a comment: gone
      const end = src.indexOf("*/", i + 2);
      if (end < 0) throw new Error(`minify-styles: a comment with no end${where}`);
      const body = src.slice(i, end + 2);
      if (body.includes(HOLD)) throw new Error(`minify-styles: a comment holds a \${…} value${where}: ${body.slice(0, 80)}`);
      const before = out[out.length - 1], after = src[end + 2];
      // between two characters with no space beside it, a comment may only touch { } ; , : taking it out could
      // otherwise join two words, turn a word and "(" into a function, or make a new /* out of / and *
      const safe = (ch) => ch === undefined || /[\s{};,]/.test(ch);
      if (!space && !safe(before) && !safe(after)) throw new Error(`minify-styles: a comment between two characters${where}: ${body.slice(0, 80)}`);
      i = end + 2; continue;
    }
    if (/\s/.test(c)) { space = true; i++; continue; }
    if ((c === "u" || c === "U") && /^url\(\s*[^\s"')]/i.test(src.slice(i, i + 64)) && !/[\w-]/.test(src[i - 1] ?? "")) {
      const end = src.indexOf(")", i);                                   // an unquoted url(…): as written
      if (end < 0) throw new Error(`minify-styles: url( with no end${where}`);
      emit(src.slice(i, end + 1)); i = end + 1; continue;
    }
    let j = i + 1;                                                       // anything else, up to the next thing above
    while (j < n && !/[\s\\"'/uU]/.test(src[j])) j++;
    emit(src.slice(i, j)); i = j;
  }
  if (space) out += " ";   // whitespace at the very end stays as one space: the text may be joined to more
  return out;
}

/**
 * Rewrites the quasis of every untagged template literal inside the value of a constant named *CSS*, in compiled
 * JavaScript. `parse` gives an ESTree program with start and end offsets. `onTemplate(before, after, where)` sees each
 * template's text, ${…} values as HOLD n HOLD, for the proof script. Returns the new code, or null when nothing changed.
 */
export function rewrite(code, id, parse, onTemplate) {
  const ast = parse(code);
  const edits = [];
  const templates = (node, out = []) => {
    if (!node || typeof node.type !== "string") return out;
    if (node.type === "TaggedTemplateExpression") { for (const e of node.quasi.expressions) templates(e, out); return out; }
    if (node.type === "TemplateLiteral") out.push(node);
    for (const k in node) {
      if (k === "parent") continue;
      const v = node[k];
      if (Array.isArray(v)) v.forEach((x) => templates(x, out));
      else if (v && typeof v.type === "string") templates(v, out);
    }
    return out;
  };
  const visit = (node) => {
    if (!node || typeof node.type !== "string") return;
    if (node.type === "VariableDeclarator" && node.id?.type === "Identifier" && /CSS/.test(node.id.name) && node.init) {
      for (const t of templates(node.init)) {
        const raws = t.quasis.map((q) => {
          const raw = code.slice(q.start, q.end);
          if (raw !== q.value.raw) throw new Error(`minify-styles: template positions do not match the text in ${id}`);
          return raw;
        });
        const where = ` in ${id} (${node.id.name})`;
        const text = raws.map((r, k) => (k ? HOLD + k + HOLD : "") + r).join("");
        const min = minifyCss(text, where);
        const parts = min.split(new RegExp(`${HOLD}(\\d+)${HOLD}`));
        const back = parts.filter((_, k) => k % 2 === 0), order = parts.filter((_, k) => k % 2 === 1).map(Number);
        if (back.length !== raws.length || order.some((v, k) => v !== k + 1)) throw new Error(`minify-styles: a \${…} value would be lost${where}`);
        onTemplate?.(text, min, where);
        t.quasis.forEach((q, k) => { if (back[k] !== raws[k]) edits.push([q.start, q.end, back[k]]); });
      }
      return;
    }
    for (const k in node) {
      const v = node[k];
      if (Array.isArray(v)) v.forEach(visit);
      else if (v && typeof v.type === "string") visit(v);
    }
  };
  visit(ast);
  if (!edits.length) return null;
  edits.sort((a, b) => b[0] - a[0]);
  let s = code;
  for (const [a, b, text] of edits) s = s.slice(0, a) + text + s.slice(b);
  return s;
}

/**
 * Whether a module belongs to a Pro component: a file in components/<slug>/ whose meta.json does not say tier "free".
 * The shared files and the page's own files are not components and are left alone.
 */
export function proComponentFile(kit) {
  const tier = new Map();
  const root = (kit.replace(/\/$/, "") + "/components/").split("\\").join("/");
  return (id) => {
    const f = id.replace(/[?#].*$/, "").split("\\").join("/");
    if (!f.startsWith(root)) return false;
    const slug = f.slice(root.length).split("/")[0];
    if (!slug || slug.startsWith("_")) return false;
    if (!tier.has(slug)) {
      const meta = root + slug + "/meta.json";
      tier.set(slug, existsSync(meta) ? JSON.parse(readFileSync(meta, "utf8")).tier ?? null : null);
    }
    return tier.get(slug) !== "free";
  };
}

/**
 * The plugin: rewrite() on compiled modules of ours that mention CSS, in the build only. `only(id)` picks the modules;
 * by default every one. The page's build passes proComponentFile (the Pro pieces it shows); the export's Pro build
 * takes every module, since all of what it folds into pro/*.js is closed source.
 */
export function minifyStyles({ only = () => true, expect = false } = {}) {
  let rewritten = 0;
  return {
    name: "tweensmith-minify-styles",
    apply: "build",
    enforce: "post",
    buildStart() { rewritten = 0; },
    transform(code, id) {
      if (!/\.(jsx?|mjs)$/.test(id.replace(/[?#].*$/, "")) || id.includes("/node_modules/") || !/CSS/.test(code) || !only(id)) return null;
      const out = rewrite(code, id, (c) => this.parse(c));
      if (out === null) return null;
      rewritten++;
      return { code: out, map: null };
    },
    // Two checks on the written chunks, so a miss stops the build instead of shipping: a chunk holding one of the modules
    // picked here has no /* … */ left but a library's licence (style text held under another name would show here),
    // and when `expect` is set at least one module was rewritten (a filter that matches nothing would show here).
    generateBundle(_, bundle) {
      if (expect && !rewritten) this.error("minify-styles: no module's style text was rewritten; is the filter's path right?");
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== "chunk" || !Object.keys(chunk.modules).some((m) => only(m))) continue;
        const left = (chunk.code.match(/\/\*[\s\S]*?\*\//g) ?? []).filter((c) => !/^\/\*[*!][\s\S]*@license/.test(c) && !/^\/\*[#@]__(PURE|NO_SIDE_EFFECTS)__\*\/$/.test(c));
        if (left.length) this.error(`minify-styles: ${chunk.fileName} still holds ${left.length} comment(s), first: ${left[0].slice(0, 80)}`);
      }
    },
  };
}
