import { freeWeb } from "./counts.js";

/*
 * The newest free components, for the hero's pill. Read from the `added` date in each component's own record, never
 * written by hand, and by the same rule the gallery's New capsule follows (src/parts.jsx in the kit): added in the last
 * 30 days, and one of the twelve that arrived last. Asked in the visitor's browser, so a page built two months ago
 * does not call anything new. Newest first; within a day, the later place in the catalogue first.
 */
const DAYS = 30, MOST = 12;
export const freshSet = (now = Date.now()) => freeWeb
  .filter((m) => { const t = Date.parse(m.added); return Number.isFinite(t) && t <= now && now - t < DAYS * 864e5; })
  .sort((a, b) => Date.parse(b.added) - Date.parse(a.added) || b.order - a.order)
  .slice(0, MOST);
