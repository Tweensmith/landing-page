// What stands on the beam in the Pro section. Drawn here, for this page: small pictures of kinds of interface, not
// components and not a list of any. None is named. Colours come from the .pwb variables (pro.css). A part marked
// data-s is empty while its piece is in the air and settles once it lands (pro.css).

const S = ({ w, h, children }) => <svg viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden focusable="false">{children}</svg>;
const ink = "var(--stroke)", faint = "var(--faint)";

const LINE = "M20 104 C42 98 50 62 74 66 S104 96 126 84 S164 46 178 44 S198 38 204 34";
export const Line = () => (
  <S w={224} h={146}>
    {[40, 72, 104].map((y) => <path key={y} d={`M20 ${y}H204`} stroke={faint} strokeWidth="1" />)}
    <path data-s="draw" d={LINE} pathLength="1" strokeDasharray="1 1" stroke={ink} strokeWidth="3" strokeLinecap="round" />
    <circle data-s="pop" style={{ "--i": 16 }} cx="204" cy="34" r="6.5" fill={ink} stroke="var(--plate)" strokeWidth="3" />
    {[20, 66, 112, 158].map((x, i) => <rect key={x} x={x} y="122" width={i === 3 ? 46 : 28} height="5" rx="2.5" fill={faint} />)}
  </S>
);

export const Wave = () => (
  <S w={236} h={72}>
    <circle cx="36" cy="36" r="20" fill={ink} />
    <path d="M31.5 27.6v16.8a1 1 0 0 0 1.5.86l13.6-8.4a1 1 0 0 0 0-1.72L33 26.74a1 1 0 0 0-1.5.86Z" fill="var(--plate)" />
    {[10, 20, 32, 18, 26, 38, 24, 14, 30, 36, 20, 28, 16, 34, 22, 12, 24, 14, 18, 10].map((v, i) =>
      <rect key={i} data-s="grow" style={{ "--i": i }} x={72 + i * 7.4} y={36 - v / 2} width="3.4" height={v} rx="1.7" fill={i < 9 ? ink : faint} />)}
  </S>
);

const ON = [0, 3, 4, 8, 9, 10, 13, 15, 16, 17, 20, 22, 23, 24, 25, 26];
export const Grid = () => (
  <S w={164} h={124}>
    {Array.from({ length: 28 }, (_, i) => {
      const x = 16 + (i % 7) * 19.2, y = 17 + Math.floor(i / 7) * 23.4, on = ON.includes(i);
      return <g key={i}><rect x={x} y={y} width="15.6" height="19" rx="5" fill={faint} />{on && <rect data-s="pop" style={{ "--i": i * 1.1 }} x={x} y={y} width="15.6" height="19" rx="5" fill={ink} />}</g>;
    })}
  </S>
);

export const Dial = () => (
  <S w={148} h={148}>
    {Array.from({ length: 48 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2, major = i % 4 === 0, r1 = 64, r2 = major ? 54 : 59;
      return <path key={i} d={`M${74 + Math.sin(a) * r1} ${74 - Math.cos(a) * r1}L${74 + Math.sin(a) * r2} ${74 - Math.cos(a) * r2}`} stroke={major ? ink : faint} strokeWidth={major ? 2.4 : 1.6} strokeLinecap="round" />;
    })}
    <circle cx="74" cy="74" r="37" fill={faint} />
    <path d="M74 74V31" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    <circle cx="74" cy="74" r="8" fill={ink} />
  </S>
);

export const Wheel = () => (
  <S w={78} h={150}>
    <defs><clipPath id="pw-wheel"><rect x="8" y="10" width="62" height="130" rx="12" /></clipPath></defs>
    <rect x="10" y="56" width="58" height="38" rx="11" fill={faint} />
    <g clipPath="url(#pw-wheel)"><g data-s="roll" style={{ "--by": 74 }} fill={ink} fontSize="23" fontWeight="650" textAnchor="middle" letterSpacing="-.5" fontFamily="inherit">
      {[6, 7, 8, 9, 10, 11].map((n, i) => <text key={n} x="39" y={83 + (i - 4) * 37} opacity={i === 4 ? 1 : .3}>{String(n).padStart(2, "0")}</text>)}
    </g></g>
  </S>
);

export const Ticks = () => (
  <S w={84} h={172}>
    {Array.from({ length: 17 }, (_, i) => {
      const on = i >= 6, y = 18 + i * 8.5;
      return <g key={i}><rect x="20" y={y} width="44" height="3.6" rx="1.8" fill={faint} />{on && <rect data-s="pop" style={{ "--i": 17 - i }} x="20" y={y} width="44" height="3.6" rx="1.8" fill={ink} />}</g>;
    })}
  </S>
);

export const Toggle = () => (
  <S w={120} h={52}>
    <rect x="6" y="6" width="108" height="40" rx="20" fill={faint} />
    <rect data-s="slide" style={{ "--by": -54 }} x="62" y="8" width="50" height="36" rx="18" fill={ink} />
    <path d="M26 26h14M33 19v14" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
    <path d="m79 26 5 5 10-10" stroke="var(--plate)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </S>
);

export const Bars = () => (
  <S w={96} h={104}>
    {[34, 58, 44, 70].map((v, i) => <rect key={i} data-s="grow" data-foot style={{ "--i": i * 3 }} x={17 + i * 17} y={87 - v} width="11" height={v} rx="5.5" fill={i === 3 ? ink : faint} />)}
  </S>
);

export const Find = () => (
  <S w={136} h={44}>
    <circle cx="24" cy="21" r="7" stroke={ink} strokeWidth="2.6" /><path d="m29.2 26.2 5 5" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
    <rect x="46" y="19" width="42" height="6" rx="3" fill={faint} /><rect x="100" y="11" width="24" height="22" rx="7" fill={faint} />
    <path d="m114.5 16.5-5 11" stroke={ink} strokeWidth="2" strokeLinecap="round" />
  </S>
);
