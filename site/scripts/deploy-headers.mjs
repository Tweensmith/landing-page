// The response headers the landing page is served with, written into the build as `dist/_headers`.
//
// Cloudflare Pages reads `_headers` from the build output and applies it to every file it serves (Netlify reads the
// same file the same way). It is written by the build, not kept by hand, for one reason: the page has one inline
// script (index.html: it picks light or dark before the first paint), and the content security policy allows that
// script by the hash of its exact text. Worked out from the built index.html each time, the hash cannot go stale
// when someone edits the script.
//
// What the policy allows was measured, not guessed: the built page was served with these headers and every
// section, the four menu panels and all of the free set's previews were run in headless Chrome, with no
// violation reported (site/NOTES.md, "Ready for Cloudflare Pages"). If a component the page shows starts loading
// something new (a font from elsewhere, an image from another host), that check is what finds it.
//
// Every file in assets/ has its content's hash in its name, so a browser may keep it for a year.
//
// Syntax: a path, then the headers for it indented by two spaces. A request matching several paths gets the
// headers of all of them. Up to 100 rules, 2,000 characters a line. Cloudflare's `! Name` (remove a header) is not
// used, so the file means the same to Netlify.
import { createHash } from "node:crypto";
import { waitlist } from "../src/links.js";

const origin = (href) => { try { return href ? new URL(href).origin : null; } catch { return null; } };

/** sha256 of every inline <script> in the built page, in CSP form. */
export function inlineScriptHashes(html) {
  return [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => `'sha256-${createHash("sha256").update(m[1], "utf8").digest("base64")}'`);
}

/**
 * The whole `_headers` file.
 *
 * `htmls`: every built HTML page whose inline scripts the policy must allow (index.html, 404.html and mcp/index.html).
 *
 * One form, the same whether the landing page is served alone (Netlify, or its own Pages project) or as one part of
 * tweensmith.com, merged with the docs' and the registry's parts by packaging's assembly (scripts/assemble-deploy.mjs;
 * the format agreed with packaging on 2026-11-28, under the plan the owner approved). So:
 * - the headers every page on the domain shares (HSTS, nosniff, frame, referrer, opener, permissions) are on `/*`,
 *   set by this part alone; the docs and the registry set none of them;
 * - the landing page's content security policy is on its own documents only, `/`, `/index.html` and `/404.html`, and
 *   the MCP page's, `/mcp/` and `/mcp/index.html` (the page is a folder's index, so it is served at /mcp/), and `/mcp`
 *   for a host that answers that address with the page rather than a redirect; so it never reaches /docs/ or /r/,
 *   whose parts bring their own;
 * - the year's cache is on `/assets/*` (the docs' files are under /docs/assets/, so it cannot reach them).
 * A not-found answer at some other address carries the shared headers but no policy; the page has no script but the
 * mode picker, and nothing it loads comes from elsewhere.
 */
export function headersFile(htmls) {
  const connect = [
    "'self'",
    origin(waitlist.live && waitlist.endpoint), // the Pro waitlist's address, once it has one (links.js)
  ].filter(Boolean);
  const hashes = [...new Set(htmls.flatMap(inlineScriptHashes))];
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(" ")}`.trim(),
    // React and Motion set style attributes, and the outline logo ships its rules in a <style> element
    "style-src 'self' 'unsafe-inline'",
    // data: the tab icon, the CSS masks and the 404 page's picture are SVG data addresses; blob: a component's own generated images
    "img-src 'self' data: blob:",
    // the footer's word is set in the brand's font, inlined into the stylesheet by the build
    "font-src 'self' data:",
    `connect-src ${connect.join(" ")}`,
    "media-src 'self' data: blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
  const shared = `  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Cross-Origin-Opener-Policy: same-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()`;
  const cache = `/assets/*
  Cache-Control: public, max-age=31536000, immutable
`;
  // No comment lines in the file itself: Netlify reads them, and Cloudflare's documentation does not promise to.
  const policy = ["/", "/index.html", "/404.html", "/mcp", "/mcp/", "/mcp/index.html"].map((path) => `${path}
  Content-Security-Policy: ${csp}
`).join("\n");
  return `/*
${shared}

${policy}
${cache}`;
}
