import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { KINDS, shelves } from "./shelf.js";

/*
 * What is behind the Pro section: more shelves, standing with pieces in outline, in the hues of the page's beam. They
 * are there all the time and nobody sees them until something uncovers them: the pointer's trail, or the ripple a
 * piece sends out when it lands on the beam (`ref.ripple`). An uncovered piece settles on the kit's "playful" spring;
 * what was uncovered closes behind the pointer and comes to rest.
 *
 * Two canvases (the lines, and the hue on the ground), behind the words and the beam. Nothing is drawn under the words. The loop stops when nothing is moving,
 * even with the pointer resting on it, and while the section is off screen. It is not a Pro component (this page's
 * source is public); it is written for this section.
 *
 * Under reduced motion there is no trail, no ripple and no spring: the part under the pointer is simply shown.
 */
const LIFE = 2;                        // how long a place on the trail stays open, in seconds
const SPEED = 620;                     // how fast a ripple travels, px a second
const SPRING = [90, 9], OPEN = [220, 24];
const HUES = [55, 15, 320, 260, 150];  // the beam's five, in its order

const fade = (t) => 1 - t * t * (3 - 2 * t);

export const Hidden = forwardRef(function Hidden(_, ref) {
  const canvas = useRef(null), ground = useRef(null);
  const still = useReducedMotion();
  const api = useRef(null);
  useImperativeHandle(ref, () => ({ ripple: (...a) => api.current?.(...a) }), []);

  useEffect(() => {
    const el = canvas.current, host = el.closest("section");
    const c = el.getContext("2d");
    const ink = document.createElement("canvas"), k = ink.getContext("2d");   // what is hidden, before it is uncovered
    const wash = ground.current, g2 = wash.getContext("2d");      // the hue the trail leaves on the ground, whole here and faint in CSS
    let W = 0, H = 0, dpr = 1, set = null, raf = 0, last = 0, seen = false, R = 130;
    let trail = [], rings = [], hues = null, stroke = null;
    const head = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, r: 0, rv: 0, on: false };
    const client = [0, 0];

    const layout = () => {
      W = el.clientWidth; H = el.clientHeight;
      dpr = Math.min(2, devicePixelRatio || 1);
      wash.width = Math.round(W / 2); wash.height = Math.round(H / 2);
      for (const n of [el, ink]) { n.width = Math.round(W * dpr); n.height = Math.round(H * dpr); }
      R = W < 600 ? 96 : 175;
      const box = el.getBoundingClientRect();
      const say = host.querySelector(".pwsay"), piv = host.querySelector(".pwb__pivot");
      const inner = [...(say?.children ?? [])].map((n) => n.getBoundingClientRect());
      const range = document.createRange(), h = say?.querySelector(".section__title");
      if (h) { range.selectNodeContents(h); inner[0] = range.getBoundingClientRect(); }
      const pad = W < 600 ? 10 : 28;
      const clear = inner.length ? { left: Math.min(...inner.map((r) => r.left)) - box.left - pad, right: Math.max(...inner.map((r) => r.right)) - box.left + pad,
        top: Math.min(...inner.map((r) => r.top)) - box.top - 22, bottom: Math.max(...inner.map((r) => r.bottom)) - box.top + 16 } : null;
      const beam = piv ? piv.getBoundingClientRect().top - box.top - 3 : H * .55;
      const old = set?.pieces;
      set = shelves({ w: W, h: H, beam, gap: W < 600 ? 112 : 118, clear });
      if (old?.length === set.pieces.length) set.pieces.forEach((p, i) => { p.e = old[i].e; });
      colours();
    };
    const colours = () => {
      const css = getComputedStyle(host), l = css.getPropertyValue("--hl").trim() || ".7", ch = css.getPropertyValue("--hc").trim() || ".2";
      hues = k.createLinearGradient(0, 0, W, 0);
      stroke = css.color;
      try { [...HUES, ...HUES].forEach((h, i) => hues.addColorStop(i / 9, `oklch(${l} ${ch} ${h})`)); }
      catch { hues = stroke; }                                    // a browser without oklch shows it in ink
    };

    // how open the page is at a point, 0 to 1: the pointer's own circle, its trail, and the ripples
    const open = (x, y) => {
      let v = -1;
      if (head.r > 1) v = Math.max(v, 1 - Math.hypot(x - head.x, y - head.y) / head.r);
      for (const t of trail) v = Math.max(v, 1 - Math.hypot(x - t.x, y - t.y) / (R * fade(t.t / LIFE) + 1));
      for (const r of rings) v = Math.max(v, (1 - Math.abs(Math.hypot(x - r.x, y - r.y) - r.t * SPEED) / 70) * (1 - r.t / r.life));
      return v;
    };

    const draw = () => {
      k.setTransform(dpr, 0, 0, dpr, 0, 0);
      k.clearRect(0, 0, W, H);
      k.lineWidth = 1.5; k.lineJoin = "round"; k.strokeStyle = k.fillStyle = hues;
      k.globalAlpha = .5;
      for (const y of set.lines) {
        const cut = set.clear && y > set.clear.top && y < set.clear.bottom + 34;   // no line right under the words either
        for (const [a, b] of cut ? [[0, set.clear.left], [set.clear.right, W]] : [[0, W]]) { k.beginPath(); k.moveTo(a, y + .5); k.lineTo(b, y + .5); k.stroke(); }
      }
      k.globalAlpha = 1;
      // the hues run across the page, not across each piece, so a piece is drawn in page coordinates of the gradient
      for (const p of set.pieces) {
        if (!(p.seen > 0) && p.e < .01) continue;
        k.save(); k.translate(p.x, p.y);
        const g = shifted(p.x); k.strokeStyle = k.fillStyle = g;
        KINDS[p.id].draw(k, p.w, p.h, p.e);
        k.restore();
      }
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.globalCompositeOperation = "source-over";
      c.clearRect(0, 0, W, H);
      const blob = (x, y, r, a = 1) => {
        if (r < 1) return;
        const g = c.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(.62, `rgba(0,0,0,${a * .85})`); g.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
      };
      blob(head.x, head.y, head.r);
      for (const t of trail) blob(t.x, t.y, R * fade(t.t / LIFE), fade(t.t / LIFE));
      for (const r of rings) {
        const mid = r.t * SPEED, a = r.s * Math.pow(1 - r.t / r.life, 1.4), o = mid + 80, i = Math.max(0, mid - 90);
        const g = c.createRadialGradient(r.x, r.y, i, r.x, r.y, o);
        g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(.6, `rgba(0,0,0,${a})`); g.addColorStop(1, "rgba(0,0,0,0)");
        c.fillStyle = g; c.fillRect(r.x - o, r.y - o, o * 2, o * 2);
      }
      g2.setTransform(1, 0, 0, 1, 0, 0);
      g2.globalCompositeOperation = "source-over"; g2.clearRect(0, 0, wash.width, wash.height);
      g2.drawImage(el, 0, 0, wash.width, wash.height);
      g2.globalCompositeOperation = "source-in"; g2.setTransform(.5, 0, 0, .5, 0, 0); g2.fillStyle = hues; g2.fillRect(0, 0, W, H);
      if (set.clear) {                                            // thinner under the words, which keep their contrast
        const { left: l, right: r, top: t, bottom: b } = set.clear, x = (l + r) / 2, y = (t + b) / 2, rx = (r - l) * .72, ry = (b - t) * 1.05;
        g2.globalCompositeOperation = "destination-out"; g2.setTransform(.5 * rx, 0, 0, .5 * ry, .5 * x, .5 * y);
        const q = g2.createRadialGradient(0, 0, .7, 0, 0, 1);
        q.addColorStop(0, "rgba(0,0,0,.9)"); q.addColorStop(1, "rgba(0,0,0,0)");
        g2.fillStyle = q; g2.fillRect(-1, -1, 2, 2);
      }
      c.globalCompositeOperation = "source-in";
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.drawImage(ink, 0, 0);
    };
    const shift = new Map();
    const shifted = (x) => {
      if (hues === stroke) return stroke;
      const key = Math.round(x) + ":" + W + ":" + stamp;
      let g = shift.get(key);
      if (!g) {
        g = k.createLinearGradient(-x, 0, W - x, 0);
        [...HUES, ...HUES].forEach((h, i) => g.addColorStop(i / 9, `oklch(${tone[0]} ${tone[1]} ${h})`));
        if (shift.size > 400) shift.clear();
        shift.set(key, g);
      }
      return g;
    };
    let stamp = 0, tone = [".7", ".2"];
    const recolour = () => {
      const css = getComputedStyle(host);
      tone = [css.getPropertyValue("--hl").trim() || ".7", css.getPropertyValue("--hc").trim() || ".2"];
      stamp++; colours();
    };

    const step = (dt) => {
      let busy = false;
      const want = head.on ? R : 0;
      head.rv += (OPEN[0] * (want - head.r) - OPEN[1] * head.rv) * dt; head.r = Math.max(0, head.r + head.rv * dt);
      head.vx += (OPEN[0] * (head.tx - head.x) - OPEN[1] * head.vx) * dt; head.vy += (OPEN[0] * (head.ty - head.y) - OPEN[1] * head.vy) * dt;
      head.x += head.vx * dt; head.y += head.vy * dt;
      if (Math.abs(want - head.r) > .4 || Math.abs(head.rv) > 4 || Math.hypot(head.tx - head.x, head.ty - head.y) > .4 || Math.hypot(head.vx, head.vy) > 4) busy = true;
      for (const t of trail) t.t += dt;
      for (const r of rings) r.t += dt;
      trail = trail.filter((t) => t.t < LIFE); rings = rings.filter((r) => r.t < r.life);
      if (trail.length || rings.length) busy = true;
      for (const p of set.pieces) {
        p.seen = open(p.x + p.w / 2, p.y + p.h / 2) + .35;        // a piece wakes as its edge is reached, not its middle
        const goal = p.seen > 0 ? 1 : 0;
        p.v += (SPRING[0] * (goal - p.e) - SPRING[1] * p.v) * dt; p.e = Math.max(0, p.e + p.v * dt);
        if (Math.abs(goal - p.e) > .004 || Math.abs(p.v) > .02) busy = true;
      }
      return busy;
    };
    const loop = (now) => {
      raf = 0;
      const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000)); last = now;
      step(dt / 2);
      const busy = step(dt / 2);
      draw();
      if (busy) raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (raf || !seen || document.hidden || !W) return;
      last = performance.now(); raf = requestAnimationFrame(loop);
    };
    const snap = () => {                                          // reduced motion: shown where the pointer is, at once
      head.x = head.tx; head.y = head.ty; head.r = head.on ? R : 0;
      for (const p of set.pieces) { p.e = 1; p.seen = 1; }
      draw();
    };

    const place = () => {
      const b = el.getBoundingClientRect();
      head.tx = client[0] - b.left; head.ty = client[1] - b.top;
    };
    const mark = () => {
      const p = trail[trail.length - 1];
      if (!p || Math.hypot(p.x - head.tx, p.y - head.ty) > 14) { trail.push({ x: head.tx, y: head.ty, t: 0 }); if (trail.length > 90) trail.shift(); }
    };
    const move = (e) => {
      client[0] = e.clientX; client[1] = e.clientY;
      place();
      if (!head.on) { head.on = true; head.x = head.tx; head.y = head.ty; head.vx = head.vy = 0; }
      if (still) return snap();
      mark(); wake();
    };
    const tap = (e) => { move(e); if (e.pointerType !== "mouse") api.current?.(e.clientX, e.clientY, .8); };   // a finger leaves a ripple: most of its drags are the page's scroll
    const leave = () => { head.on = false; still ? snap() : wake(); };
    const scroll = () => { if (!head.on || !seen) return; place(); if (still) return snap(); mark(); wake(); };
    api.current = (cx, cy, s) => {
      if (still || !seen) return;
      const b = el.getBoundingClientRect();
      rings.push({ x: cx - b.left, y: cy - b.top, t: 0, s, life: .6 + s * .6 });
      wake();
    };

    layout(); recolour();
    const ro = new ResizeObserver(() => { layout(); recolour(); if (still) snap(); else if (!raf) draw(); });
    ro.observe(el); ro.observe(host);
    const mo = new MutationObserver(() => requestAnimationFrame(() => { recolour(); if (!raf) draw(); }));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (!seen) { cancelAnimationFrame(raf); raf = 0; trail = []; rings = []; head.on = false; head.r = 0; for (const p of set.pieces) { p.e = p.v = 0; p.seen = 0; } c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, el.width, el.height); g2.setTransform(1, 0, 0, 1, 0, 0); g2.globalCompositeOperation = "source-over"; g2.clearRect(0, 0, wash.width, wash.height); c.globalCompositeOperation = "source-over"; }
    });
    io.observe(el);
    host.addEventListener("pointermove", move); host.addEventListener("pointerdown", tap);
    host.addEventListener("pointerleave", leave); host.addEventListener("pointercancel", leave);
    const lift = (e) => { if (e.pointerType !== "mouse") leave(); };
    host.addEventListener("pointerup", lift);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect(); io.disconnect(); api.current = null;
      host.removeEventListener("pointermove", move); host.removeEventListener("pointerdown", tap);
      host.removeEventListener("pointerleave", leave); host.removeEventListener("pointercancel", leave);
      host.removeEventListener("pointerup", lift); window.removeEventListener("scroll", scroll);
    };
  }, [still]);

  return <><canvas ref={ground} className="pwhid pwhid--wash" aria-hidden /><canvas ref={canvas} className="pwhid" aria-hidden /></>;
});
