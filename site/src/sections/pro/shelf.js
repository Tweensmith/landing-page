// The pieces on the hidden shelves of the Pro section, as outlines drawn on a canvas (Hidden.jsx). Small pictures of
// kinds of interface, like pieces.jsx: unnamed, not components and not a list of any. Each takes its box (w, h, its
// top left at 0,0) and `e`, 0 to 1 and a little past: how far what is on it has settled.

const box = (c, w, h, r) => { c.beginPath(); c.roundRect(0.5, 0.5, w - 1, h - 1, Math.min(r, h / 2, w / 2)); c.stroke(); };
const line = (c, ...p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); };
const disc = (c, x, y, r, fill) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); fill ? c.fill() : c.stroke(); };
const bar = (c, x, y, w, h, fill) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.min(w, h) / 2); fill ? c.fill() : c.stroke(); };
const hold = (v) => Math.max(0, Math.min(1, v));

export const KINDS = {
  chart: { w: 148, h: 92, draw(c, w, h, e) {
    box(c, w, h, 16);
    const n = 34, f = hold(e) * n;
    c.beginPath();
    let x = 0, y = 0;
    for (let i = 0; i <= f; i++) { x = 16 + ((w - 32) * i) / n; y = h * .62 - Math.sin(i / 5) * 11 - (i / n) * 24; i ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke(); disc(c, x, y, 4 * e, true);
  } },
  dial: { w: 92, h: 92, draw(c, w, h, e) {
    disc(c, w / 2, h / 2, w / 2 - .5);
    for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.2832, s = Math.sin(a), k = -Math.cos(a), o = i % 6 ? 4 : 9; line(c, w / 2 + s * 39, h / 2 + k * 39, w / 2 + s * (39 - o), h / 2 + k * (39 - o)); }
    const a = -2.2 + e * 2.9;
    line(c, w / 2, h / 2, w / 2 + Math.sin(a) * 25, h / 2 - Math.cos(a) * 25); disc(c, w / 2, h / 2, 4, true);
  } },
  toggle: { w: 78, h: 40, draw(c, w, h, e) { box(c, w, h, 20); disc(c, 20 + e * (w - 40), h / 2, 13, true); } },
  bars: { w: 104, h: 84, draw(c, w, h, e) { box(c, w, h, 16); [.4, .72, .52, .9, .62].forEach((v, i) => { const t = (h - 30) * v * (.12 + .88 * e); bar(c, 17 + i * 15, h - 15 - t, 9, t, i === 3); }); } },
  ticks: { w: 58, h: 112, draw(c, w, h, e) { box(c, w, h, 16); for (let i = 0; i < 12; i++) bar(c, 16, h - 18 - i * 7, 26, 3, i < e * 8); } },
  grid: { w: 124, h: 88, draw(c, w, h, e) { box(c, w, h, 16); for (let i = 0; i < 24; i++) { const x = 15 + (i % 6) * 16.4, y = 15 + Math.floor(i / 6) * 15.4; bar(c, x, y, 12, 11, (i * 7) % 5 < 2 && i / 24 < e); } } },
  wave: { w: 156, h: 48, draw(c, w, h, e) { box(c, w, h, 24); disc(c, 24, h / 2, 13); for (let i = 0; i < 15; i++) { const t = 3 + Math.abs(Math.sin(i * 1.7) * 20) * e; bar(c, 48 + i * 6.4, h / 2 - t / 2, 2.4, t, true); } } },
  wheel: { w: 56, h: 104, draw(c, w, h, e) {
    box(c, w, h, 16); bar(c, 9, h / 2 - 15, w - 18, 30);
    for (let i = -2; i <= 2; i++) { const y = h / 2 + i * 26 + (1 - e) * 26; if (y > 12 && y < h - 12) bar(c, w / 2 - 9, y - 2.5, 18, 5, true); }
  } },
  row: { w: 176, h: 60, draw(c, w, h, e) { box(c, w, h, 18); disc(c, 31, h / 2, 14); bar(c, 56, 19, 74 * hold(e), 6, true); bar(c, 56, 34, 46, 5); disc(c, w - 24, h / 2, 5 * e, true); } },
  slide: { w: 138, h: 40, draw(c, w, h, e) { const x = 20 + (w - 40) * .64 * e; box(c, w, h, 20); line(c, 20, h / 2, w - 20, h / 2); disc(c, x, h / 2, 9, true); } },
  ring: { w: 76, h: 76, draw(c, w, h, e) { disc(c, w / 2, h / 2, w / 2 - .5); c.save(); c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.arc(w / 2, h / 2, 24, -1.5708, -1.5708 + Math.max(.01, 4.4 * e)); c.stroke(); c.restore(); } },
  week: { w: 132, h: 104, draw(c, w, h, e) { box(c, w, h, 16); line(c, 0, 28, w, 28); disc(c, 18, 14, 3, true); for (let i = 0; i < 21; i++) { const x = 19 + (i % 7) * 15.7, y = 46 + Math.floor(i / 7) * 20; i === 9 ? disc(c, x, y, 8 * e, true) : disc(c, x, y, 1.6, true); } } },
  keys: { w: 84, h: 100, draw(c, w, h, e) { box(c, w, h, 16); for (let i = 0; i < 12; i++) { const on = i === 4; disc(c, 20 + (i % 3) * 22, 18 + Math.floor(i / 3) * 21.5, on ? 5 + 2.5 * e : 7, on); } } },
  chat: { w: 144, h: 78, draw(c, w, h, e) { bar(c, w - 88, 1, 87, 30); bar(c, 1, 42, 40 + 76 * e, 34); for (let i = 0; i < 3; i++) disc(c, 20 + i * 11, 59, 2.6, true); } },
};

const ORDER = ["dial", "row", "ticks", "chart", "toggle", "week", "wave", "bars", "ring", "keys", "slide", "grid", "wheel", "chat"];

/**
 * Where everything stands: shelves above and below the beam's own line, filled from the left to past the right edge.
 * `clear` is a box nothing may touch (the words and the form). Nothing here is counted or named; the order only has to
 * look unplanned, and is the same every time.
 */
export function shelves({ w, h, beam, gap, clear }) {
  const out = [], lines = [];
  let n = 0, seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ys = [];
  for (let y = beam - gap; y > 60; y -= gap) ys.unshift(y);
  for (let y = beam + gap; y < h - 6; y += gap) ys.push(y);
  ys.forEach((y, r) => {
    n += 3 + r * 2;
    lines.push(y);
    let x = -30 - rnd() * 70;
    while (x < w + 20) {
      const id = ORDER[n++ % ORDER.length], k = KINDS[id];
      const hit = clear && x < clear.right && x + k.w > clear.left && y > clear.top && y - k.h < clear.bottom;
      if (hit) { x += 24; n--; continue; }
      out.push({ id, x, y: y - k.h, w: k.w, h: k.h, e: 0, v: 0 });
      x += k.w + 12 + rnd() * 16;
    }
  });
  return { pieces: out, lines, clear };
}
