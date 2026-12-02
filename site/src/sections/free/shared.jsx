import { lazy, Suspense } from "react";
import { load } from "virtual:free-set";
import { freeWeb } from "../../lib/counts.js";
import { Theme } from "../../../../components/_shared/theme.jsx";
import { Fit } from "../../lib/Fit.jsx";

// One loader for each free web component. The build writes them from each component's own tier (virtual:free-set,
// freeSet in vite.config.js), so a component that becomes free joins the row by itself, and one that is not free
// cannot get into this public page. They were a list kept here by hand until 2026-11-30.
/** Every free web component, A to Z, each with a lazy loader (its own chunk, fetched when first shown). */
export const FREE = [...freeWeb].sort((a, b) => a.name.localeCompare(b.name)).map((m) => ({
  ...m,
  C: lazy(() => load[m.slug]().then((mod) => ({ default: mod[m.export] }))),
}));
export const BY = Object.fromEntries(FREE.map((m) => [m.slug, m]));

// The gallery's sample content, with one change: Breadcrumbs' sample is 640px wide, which a phone would shrink to half.
const TWEAK = { breadcrumbs: { width: 420 } };

/** One free component, live, in the kit's default theme, with the sample content its gallery card uses. */
export function Stage({ item, mode, className = "" }) {
  return (
    <Theme preset="tweensmith" mode={mode} buttonShape="pill" className={"fstage" + (className ? " " + className : "")}>
      <Fit key={item.slug}>
        <Suspense fallback={<span className="cell__wait mono" aria-hidden>loading…</span>}>
          <item.C {...item.demo} {...TWEAK[item.slug]} />
        </Suspense>
      </Fit>
    </Theme>
  );
}
