import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Line, Wave, Grid, Dial, Wheel, Ticks, Toggle, Bars, Find } from "./pieces.jsx";

/*
 * The balance over the Pro section's words. Pieces of interface drop on to one beam that stands on one point; each
 * landing tips it, and when the last one is down everything comes to rest: the beam lies level and the point under
 * it turns the brand's rest green. Scrolling the page tips it a little; so does a piece that is pointed at (it hops
 * and lands) or tapped. It always comes back to level, and then nothing runs: the loop stops at rest and while the
 * section is off screen, so nothing here moves by itself for longer than it takes to settle.
 *
 * The pieces are drawings made for this page (pieces.jsx). They are unnamed and their number means nothing; no Pro
 * component's source is imported here, because this page's source is public.
 *
 * Under reduced motion it is drawn at rest and nothing moves it.
 */

// the kit's "playful" spring (stiffness, damping) holds the beam; "settle" brings a rolled disc back
const BEAM = [90, 9], ROLL = [220, 24];
const G = 2900;

// x: the middle of the piece, from the point. at: when it drops, in seconds. on: the piece it stands on. s: scale.
const WIDE = { half: 588, stage: 330, width: 1200, tilt: 2.4, pieces: [
  { id: "ticks", el: Ticks, w: 84, h: 172, x: -540, at: .34 },
  { id: "wave", el: Wave, w: 236, h: 72, x: -362, at: 0, r: 36 },
  { id: "toggle", el: Toggle, w: 120, h: 52, x: -396, at: .82, on: "wave", r: 26 },
  { id: "grid", el: Grid, w: 164, h: 124, x: -144, at: .5 },
  { id: "dial", el: Dial, w: 148, h: 148, x: 43, at: .98, round: true },
  { id: "wheel", el: Wheel, w: 78, h: 150, x: 187, at: .66 },
  { id: "line", el: Line, w: 224, h: 146, x: 354, at: .16 },
  { id: "find", el: Find, w: 136, h: 44, x: 326, at: 1.12, on: "line", r: 22 },
  { id: "bars", el: Bars, w: 96, h: 104, x: 532, at: .74 },
] };
const MID = { half: 352, stage: 320, width: 736, tilt: 3.6, pieces: [
  { id: "wave", el: Wave, w: 206, h: 64, x: -244, at: 0, r: 32 },
  { id: "toggle", el: Toggle, w: 108, h: 47, x: -268, at: .6, on: "wave", r: 24 },
  { id: "dial", el: Dial, w: 132, h: 132, x: -40, at: .78, round: true },
  { id: "wheel", el: Wheel, w: 74, h: 142, x: 94, at: .42 },
  { id: "line", el: Line, w: 200, h: 130, x: 246, at: .2 },
  { id: "find", el: Find, w: 124, h: 40, x: 226, at: .94, on: "line", r: 20 },
] };
const SLIM = { half: 172, stage: 270, width: 358, tilt: 6, pieces: [
  { id: "ticks", el: Ticks, w: 62, h: 127, x: -136, at: 0 },
  { id: "dial", el: Dial, w: 104, h: 104, x: -34, at: .62, round: true },
  { id: "grid", el: Grid, w: 140, h: 106, x: 98, at: .24 },
  { id: "toggle", el: Toggle, w: 102, h: 44, x: 96, at: .8, on: "grid", r: 22 },
] };
const pick = (w) => (w >= 1000 ? WIDE : w >= 600 ? MID : SLIM);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** `onHit(x, y, strength)`: a piece has landed, at this place on the screen. `onDown()`: they are all down. */
export function Balance({ onHit, onDown }) {
  const root = useRef(null), beam = useRef(null), sim = useRef(null);
  const still = useReducedMotion();
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const el = root.current;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const lay = useMemo(() => pick(width || 1200), [pick(width || 1200)]);   // eslint-disable-line react-hooks/exhaustive-deps
  const k = Math.min(1, (width || lay.width) / lay.width);
  const scale = useRef(k); scale.current = k;   // read by the loop; a change of scale alone must not rebuild the pieces
  // Where the pointer was when it last made a piece hop. A piece reacts only to a pointer that has moved since: one that
  // lies still while the page scrolls or the beam tips under it starts nothing. The areas that listen (.pwp__hit) stay
  // on the beam while a piece hops, so a piece cannot jump out from under the pointer and land into it again.
  const at = useRef([-99, -99]);
  const tell = useRef(onHit); tell.current = onHit;
  const downed = useRef(onDown); downed.current = onDown;
  const over = (id) => (e) => {
    if (e.pointerType === "mouse" && Math.hypot(e.clientX - at.current[0], e.clientY - at.current[1]) < 3) return;
    at.current = [e.clientX, e.clientY];
    sim.current?.(id);
  };
  const done = useRef(false);   // it has dropped once; a change of width afterwards just shows it at rest

  useEffect(() => {
    const el = root.current, max = (lay.tilt * Math.PI) / 180;
    const node = (id) => el.querySelector(`[data-id="${id}"]`);
    const ps = lay.pieces.map((p) => ({ ...p, node: node(p.id), m: (p.w * p.h) / 24000, y: 0, v: 0, roll: 0, rv: 0, state: "wait", a: 1 }));
    const by = Object.fromEntries(ps.map((p) => [p.id, p]));
    const b = { th: 0, w: 0, t: 0 };
    let raf = 0, last = 0, seen = false, ratio = 0;

    const up = (p, on) => p.node.toggleAttribute("data-up", on);
    const paint = () => {
      beam.current.style.transform = `rotate(${b.th}rad)`;
      for (const p of ps) {
        const base = p.on ? by[p.on].h + by[p.on].y : 0;
        p.node.style.transform = `translate(${p.x - p.w / 2 + p.roll}px, ${-(base + p.y)}px)` + (p.round ? ` rotate(${p.roll / (p.w / 2)}rad)` : "");
        p.node.style.opacity = p.a;
      }
    };
    const settle = () => { if (seen || still || done.current) downed.current?.();                                    // everything down, level, green
      for (const p of ps) { p.y = p.v = p.roll = p.rv = 0; p.a = 1; p.state = "down"; up(p, false); }
      b.th = b.w = 0; paint(); el.toggleAttribute("data-rest", true);
    };
    const hit = (p, speed) => { b.w += clamp((p.m * p.x * speed) / lay.half / 330, -1.1, 1.1) * max * 9; };

    const step = (dt) => {
      b.t += dt;
      let lean = 0, all = true;
      for (const p of ps) {
        if (p.state === "wait") { if (b.t >= p.at) { p.state = "air"; p.y = lay.stage - 30; p.v = -120; } else { all = false; continue; } }
        if (p.state === "air") {
          all = false;
          p.a = Math.min(1, p.a + dt * 7);
          p.v -= G * dt; p.y += p.v * dt;
          if (p.y <= 0) {
            p.y = 0; hit(p, -p.v);
            if (p.v < -200) { const r = beam.current.getBoundingClientRect(); tell.current?.(r.left + p.x * scale.current, r.top, clamp(-p.v / 1100, .25, 1)); }
            const back = -p.v * .24;
            if (back > 90) p.v = back; else { p.v = 0; p.state = "down"; }
            up(p, false);
          }
        }
        if (p.state === "down" || (p.state === "air" && p.landed)) lean += p.m * p.x;
        if (p.state === "down") p.landed = true;
        if (p.round) {
          const a = -ROLL[0] * .34 * p.roll - ROLL[1] * .28 * p.rv + Math.sin(b.th) * 9000;
          p.rv += a * dt; p.roll = clamp(p.roll + p.rv * dt, -15, 15);
        }
      }
      const landedAll = ps.every((p) => p.landed);
      if (landedAll && !b.told) { b.told = true; downed.current?.(); }
      const goal = landedAll ? 0 : clamp(lean / (lay.half * 1.6), -1, 1) * max;     // it leans to what is on it so far
      b.w += (-BEAM[0] * (b.th - goal) - BEAM[1] * b.w) * dt;
      b.th += b.w * dt;
      if (Math.abs(b.th) > max) { b.th = Math.sign(b.th) * max; b.w *= -.3; }         // an end touches the ground
      const quiet = all && Math.abs(b.th) < .0006 && Math.abs(b.w) < .006 && ps.every((p) => Math.abs(p.roll) < .15 && Math.abs(p.rv) < 2);
      return quiet;
    };
    const loop = (now) => {
      raf = 0;
      const dt = clamp((now - last) / 1000, 1 / 240, 1 / 30); last = now;   // a frame's own time can be earlier than the wake
      let quiet = false;
      for (let n = 0; n < 2; n++) quiet = step(dt / 2);
      if (quiet) { done.current = true; settle(); return; }
      paint();
      raf = requestAnimationFrame(loop);
    };
    const wake = () => { if (raf || !seen || document.hidden) return; el.toggleAttribute("data-rest", false); last = performance.now(); raf = requestAnimationFrame(loop); };

    if (still || done.current) settle();
    else { for (const p of ps) { p.a = 0; p.y = lay.stage - 30; up(p, true); } paint(); }
    sim.current = null;
    if (still) return;

    sim.current = (id) => {                                    // a piece that is pointed at hops and lands again
      const p = by[id];
      if (p.state !== "down") return;
      p.state = "air"; p.v = 430; p.y = .01; up(p, true);
      b.w += clamp((p.m * p.x) / lay.half, -1, 1) * max * 2;        // it pushes off
      wake();
    };
    const started = () => done.current || ps.some((p) => p.state !== "wait");
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting; ratio = e.intersectionRatio;
      if (!seen) { cancelAnimationFrame(raf); raf = 0; if (started()) { done.current = true; settle(); } return; }
      if (!started() && e.intersectionRatio >= .45) wake();
    }, { threshold: [0, .45] });
    io.observe(el);

    let y = window.scrollY;
    const onScroll = () => {
      const d = window.scrollY - y; y = window.scrollY;
      if (!seen || !ps.every((p) => p.landed || done.current)) return;
      b.w = clamp(b.w + clamp(d, -60, 60) * max * .07, -max * 9, max * 9);
      wake();
    };
    // hidden: stop and show it at rest. Back again: if it was waiting to drop when the tab was hidden (the section came on
    // screen while the tab was away, so wake() refused), drop now; it is never left waiting with the pieces unseen.
    const onHide = () => {
      if (document.hidden) { if (raf) { cancelAnimationFrame(raf); raf = 0; if (started()) { done.current = true; settle(); } } }
      else if (seen && ratio >= .45 && !started()) wake();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onHide);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("scroll", onScroll); document.removeEventListener("visibilitychange", onHide); };
  }, [lay, still]);

  return (
    <div className="pwb" ref={root} aria-hidden style={{ "--k": k, "--half": lay.half + "px", "--stage": lay.stage + "px" }}>
      <div className="pwb__in">
        <div className="pwb__ground" />
        <div className="pwb__pivot" />
        <div className="pwb__beam" ref={beam}>
          <div className="pwb__bar" />
          {lay.pieces.map((p) => (
            <div key={p.id} className="pwp" data-id={p.id} data-round={p.round || undefined}
              style={{ width: p.w, height: p.h, "--r": p.r ? p.r + "px" : undefined }}>
              <p.el />
            </div>
          ))}
          {lay.pieces.map((p) => (
            <div key={p.id} className="pwp__hit" style={{ width: p.w, height: p.h, left: p.x - p.w / 2, bottom: 5 + (p.on ? lay.pieces.find((q) => q.id === p.on).h : 0) }}
              onPointerEnter={(e) => e.pointerType === "mouse" && over(p.id)(e)}
              onPointerMove={(e) => e.pointerType === "mouse" && (at.current = [e.clientX, e.clientY])}
              onPointerDown={over(p.id)} />
          ))}
        </div>
      </div>
    </div>
  );
}
