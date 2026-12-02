import { lazy } from "react";
import { Lazy } from "../lib/Lazy.jsx";
import "./pro/pro.css";

// Tweensmith Pro (owner, 2026-12-01: "our version of 'Tweensmith Pro' section on the landing page, designed with
// character"): pieces of interface drop on to one beam and come to rest over the name (pro/Balance.jsx). It sells
// nothing: no price, no list of what is in Pro, no offer, no count. No service takes addresses yet (src/links.js,
// `waitlist`), so the page shows no field until one does. Before it, parked in sections/parked/:
// ProPlates.jsx (chosen 2026-11-23), ProOpen.jsx, ProPill.jsx and ProCard.jsx.
const More = lazy(() => import("./pro/More.jsx").then((m) => ({ default: m.More })));

export function Pro({ mode }) {
  return (
    <section className="section pw" id="pro" aria-labelledby="pro-h">
      <Lazy minHeight={0} fallback={<div className="pw__wait" aria-hidden />}>
        <More mode={mode} />
      </Lazy>
    </section>
  );
}
