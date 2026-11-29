import { useId, useMemo } from 'react';
import { rng, shade } from '../lib/util';

const W = 400;

function through(pts, start) {
  let d = `${start}${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i];
    const [nx, ny] = pts[i + 1];
    d += ` Q${x.toFixed(1)},${y.toFixed(1)} ${((x + nx) / 2).toFixed(1)},${((y + ny) / 2).toFixed(1)}`;
  }
  const l = pts[pts.length - 1];
  return `${d} L${l[0].toFixed(1)},${l[1].toFixed(1)}`;
}

function edge(r, x0, x1, y, amp, steps = 8) {
  const pts = [];
  for (let i = 0; i <= steps; i++) pts.push([x0 + ((x1 - x0) * i) / steps, y + (r() - 0.5) * amp]);
  return pts;
}

function bandPath(r, x0, x1, y0, y1, amp) {
  const top = edge(r, x0, x1, y0, amp);
  const bot = edge(r, x0, x1, y1, amp).reverse();
  return `${through(top, 'M')} ${through(bot, 'L')} Z`;
}

function strokes(r, x0, x1, y0, y1, color, key) {
  const out = [];
  const n = 4 + Math.floor(r() * 4);
  for (let i = 0; i < n; i++) {
    const y = y0 + (y1 - y0) * (0.1 + r() * 0.8);
    const a = x0 + 4 + r() * 20;
    const b = x1 - 4 - r() * 20;
    const pts = edge(r, a, b, y, Math.min(10, (y1 - y0) * 0.2), 5);
    out.push(
      <path
        key={`${key}-s${i}`}
        d={through(pts, 'M')}
        fill="none"
        stroke={shade(color, r() > 0.5 ? 0.14 : -0.12)}
        strokeWidth={5 + r() * 14}
        strokeLinecap="round"
        opacity={0.16 + r() * 0.18}
      />,
    );
  }
  return out;
}

function field(p, H, r) {
  const m = p.margin * W;
  const gap = p.gap * W;
  const avail = H - 2 * m - gap * (p.blocks.length - 1);
  let y = m;
  const els = [];
  p.blocks.forEach((b, i) => {
    const h = b.f * avail;
    const x0 = m === 0 ? -12 : m;
    const x1 = m === 0 ? W + 12 : W - m;
    const y0 = i === 0 && m === 0 ? -12 : y;
    const y1 = i === p.blocks.length - 1 && m === 0 ? H + 12 : y + h;
    els.push(<path key={`b${i}`} d={bandPath(r, x0, x1, y0, y1, m === 0 ? 7 : 5)} fill={b.c} />);
    els.push(...strokes(r, x0, x1, y0, y1, b.c, `b${i}`));
    y += h + gap;
  });
  return els;
}

function point(p, H, r) {
  const x0 = W * 0.37, x1 = W * 0.64, y0 = H * 0.36, y1 = H * 0.66;
  return [
    <path key="sh" d={bandPath(r, x0 + 6, x1 + 10, y0 + 10, y1 + 12, 4)} fill="#000" opacity="0.08" />,
    <path key="b" d={bandPath(r, x0, x1, y0, y1, 4)} fill={p.block} />,
    <path key="c" d={bandPath(r, x0, x1, y0 - 2, y0 + (y1 - y0) * 0.22, 4)} fill={p.crema} />,
    ...strokes(r, x0, x1, y0 + 20, y1, p.block, 'p'),
  ];
}

function ice(p, H, r) {
  const els = field(p, H, r);
  const m = p.margin * W;
  for (let i = 0; i < 4; i++) {
    const s = 46 + r() * 34;
    const cx = m + 30 + r() * (W - 2 * m - 90);
    const cy = H * 0.28 + i * H * 0.14 + r() * 30;
    els.push(
      <rect
        key={`ice${i}`}
        x={cx}
        y={cy}
        width={s}
        height={s * (0.85 + r() * 0.3)}
        rx="7"
        transform={`rotate(${(r() - 0.5) * 40} ${cx + s / 2} ${cy + s / 2})`}
        fill="#C9DCEA"
        fillOpacity="0.1"
        stroke="#A9C1D3"
        strokeOpacity="0.45"
        strokeWidth="3"
      />,
    );
  }
  return els;
}

function cup(H) {
  const cx = W / 2, cy = H / 2;
  return [
    <ellipse key="sau-sh" cx={cx + 8} cy={cy + 12} rx={W * 0.44} ry={W * 0.44} fill="#000" opacity="0.18" />,
    <circle key="sau" cx={cx} cy={cy} r={W * 0.44} fill="#ECE9E3" />,
    <circle key="sau-ring" cx={cx} cy={cy} r={W * 0.38} fill="none" stroke="#D7D2CA" strokeWidth="3" />,
    <rect key="handle" x={cx + W * 0.33} y={cy - 16} width={W * 0.13} height="32" rx="16" fill="#F7F5F1" />,
    <circle key="cup" cx={cx} cy={cy} r={W * 0.35} fill="#F7F5F1" />,
  ];
}

function heart(p, H, r) {
  const cx = W / 2, cy = H / 2, s = W * 0.17;
  const els = cup(H);
  els.push(<circle key="crema" cx={cx} cy={cy} r={W * 0.3} fill="#9A6339" />);
  els.push(<circle key="crema-in" cx={cx} cy={cy} r={W * 0.25} fill="#B07444" opacity="0.6" />);
  els.push(
    <path
      key="heart"
      d={`M${cx},${cy + 0.62 * s} C${cx - 1.15 * s},${cy - 0.02 * s} ${cx - 0.6 * s},${cy - 0.85 * s} ${cx},${cy - 0.32 * s} C${cx + 0.6 * s},${cy - 0.85 * s} ${cx + 1.15 * s},${cy - 0.02 * s} ${cx},${cy + 0.62 * s} Z`}
      fill="#F6EFE3"
    />,
  );
  els.push(
    <path key="tail" d={`M${cx},${cy - 1.05 * s} L${cx + 2},${cy + 0.75 * s}`} stroke="#F6EFE3" strokeWidth="4" strokeLinecap="round" />,
  );
  for (let i = 0; i < 3; i++) {
    els.push(
      <circle key={`ring${i}`} cx={cx} cy={cy + s * 0.15} r={s * (1.35 + i * 0.22)} fill="none" stroke="#F6EFE3" strokeWidth={3 - i * 0.7} opacity={0.5 - i * 0.12} strokeDasharray={`${40 + r() * 60} ${20 + r() * 30}`} />,
    );
  }
  return els;
}

function grounds(p, H, r) {
  const cx = W / 2, cy = H / 2, R = W * 0.33;
  const els = cup(H);
  els.push(<circle key="inner" cx={cx} cy={cy} r={R} fill="#F1EDE6" />);
  const clusters = 4;
  let k = 0;
  for (let c = 0; c < clusters; c++) {
    const ang = r() * Math.PI * 2;
    const dist = R * (0.15 + r() * 0.55);
    const ox = cx + Math.cos(ang) * dist;
    const oy = cy + Math.sin(ang) * dist;
    const n = 26 + Math.floor(r() * 26);
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2;
      const d = Math.pow(r(), 1.6) * R * 0.45;
      const x = ox + Math.cos(a) * d;
      const y = oy + Math.sin(a) * d;
      if ((x - cx) ** 2 + (y - cy) ** 2 > (R - 4) ** 2) continue;
      els.push(<circle key={`g${k++}`} cx={x} cy={y} r={1 + r() * 6} fill={r() > 0.4 ? '#3B2A20' : '#6A4A34'} opacity={0.5 + r() * 0.45} />);
    }
  }
  for (let i = 0; i < 70; i++) {
    const a = r() * Math.PI * 2;
    const d = R * (0.86 + r() * 0.12);
    els.push(<circle key={`rim${i}`} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d} r={0.8 + r() * 3.5} fill="#3B2A20" opacity={0.35 + r() * 0.5} />);
  }
  return els;
}

const kinds = { field, point, ice, heart, grounds };

export default function Painting({ work, className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = work.painting;
  const H = Math.round(W / p.aspect);
  const content = useMemo(() => kinds[p.kind](p, H, rng(work.seed)), [p, H, work.seed]);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`block h-auto w-full ${className}`}
      role="img"
      aria-label={`${work.title}. ${work.drink}`}
    >
      <defs>
        <filter id={`rough${uid}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed={work.seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
        <filter id={`grain${uid}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={work.seed + 5} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.3 0 0 0 -0.5" />
        </filter>
      </defs>
      <rect width={W} height={H} fill={p.ground} />
      <g filter={`url(#rough${uid})`}>{content}</g>
      <rect width={W} height={H} filter={`url(#grain${uid})`} opacity="0.16" />
    </svg>
  );
}
