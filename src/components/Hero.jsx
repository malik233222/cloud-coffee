import { useEffect, useMemo, useState } from 'react';
import { bakuNow, rng } from '../lib/util';
import { pickForHour } from '../data/works';

const phases = {
  night: { sky: '#1F2740', cloud: '#3A4566', shadow: '#151B2E', light: true, body: 'moon' },
  dawn: { sky: '#C5B9CF', cloud: '#F2E8EC', shadow: '#A898B2', light: false, body: 'sun-low' },
  day: { sky: '#9DB8D2', cloud: '#F5F7FA', shadow: '#7E9AB6', light: false, body: 'sun' },
  dusk: { sky: '#B98B86', cloud: '#EED3C8', shadow: '#94675F', light: false, body: 'sun-low' },
  late: { sky: '#2C3350', cloud: '#454E70', shadow: '#1B2038', light: true, body: 'moon' },
};

function phaseFor(h) {
  if (h < 5) return 'night';
  if (h < 8) return 'dawn';
  if (h < 17) return 'day';
  if (h < 20) return 'dusk';
  return 'late';
}

function CloudShape({ fill, shadow, scale = 1 }) {
  const puffs = [
    [60, 70, 38], [105, 52, 48], [158, 62, 40], [196, 80, 28], [30, 88, 24],
  ];
  const body = (
    <>
      {puffs.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}
      <rect x="12" y="78" width="206" height="34" rx="17" />
    </>
  );
  return (
    <svg viewBox="0 0 230 120" width={230 * scale} height={120 * scale} aria-hidden="true">
      <g fill={shadow} transform="translate(7 9)">{body}</g>
      <g fill={fill}>{body}</g>
    </svg>
  );
}

export default function Hero({ works, onOpenWork }) {
  const [now, setNow] = useState(bakuNow);
  useEffect(() => {
    const t = setInterval(() => setNow(bakuNow()), 15000);
    return () => clearInterval(t);
  }, []);

  const key = phaseFor(now.hour);
  const ph = phases[key];
  const pick = works.find((w) => w.id === pickForHour(now.hour));

  const stars = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: 46 }, () => ({ x: r() * 100, y: r() * 60, s: 1 + r() * 1.6, o: 0.35 + r() * 0.6 }));
  }, []);

  const clouds = [
    { top: '12%', scale: 1.5, dur: 140, delay: -30 },
    { top: '30%', scale: 0.9, dur: 190, delay: -120 },
    { top: '6%', scale: 0.7, dur: 230, delay: -60 },
    { top: '46%', scale: 1.15, dur: 165, delay: -150 },
  ];

  const text = ph.light ? 'text-cloud' : 'text-ink';

  return (
    <section
      className={`relative isolate flex min-h-[92svh] flex-col overflow-hidden transition-colors duration-[2000ms] ${text}`}
      style={{ backgroundColor: ph.sky }}
    >
      {ph.light && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          {stars.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-cloud"
              style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, opacity: s.o }}
            />
          ))}
        </div>
      )}

      <div
        aria-hidden="true"
        className="absolute -z-10 rounded-full"
        style={{
          right: '12%',
          top: ph.body === 'sun-low' ? '38%' : '12%',
          width: 'clamp(70px, 10vw, 140px)',
          aspectRatio: '1',
          background: ph.body === 'moon' ? '#E6E1D3' : '#F7E7B8',
          boxShadow: ph.body === 'moon' ? `inset -18px -6px 0 0 ${ph.sky}` : 'none',
        }}
      />

      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {clouds.map((c, i) => (
          <div key={i} className="cloud-drift absolute left-[-30vw]" style={{ top: c.top, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s`, '--rm-left': `${8 + i * 24}%` }}>
            <CloudShape fill={ph.cloud} shadow={ph.shadow} scale={c.scale} />
          </div>
        ))}
      </div>

      <nav className="mx-auto flex w-full max-w-6xl items-baseline justify-between gap-6 px-6 pt-6 md:px-10">
        <a href="#" className="whitespace-nowrap font-serif text-2xl italic leading-none">
          Cloud <span className="font-sans text-sm not-italic opacity-80">Coffee Bar<span className="hidden sm:inline">, Ağ Şəhər</span></span>
        </a>
        <div className="hidden gap-7 font-sans text-[15px] md:flex">
          <a className="link-u" href="#sergi">Sərgi</a>
          <a className="link-u" href="#menyu">Menyu</a>
          <a className="link-u" href="#emalatxana">Emalatxana</a>
          <a className="link-u" href="#masa">Masa ayır</a>
          <a className="link-u" href="#unvan">Ünvan</a>
        </div>
        <div className="flex gap-4 whitespace-nowrap font-sans text-[15px] md:hidden">
          <a href="#menyu" className="link-u">Menyu</a>
          <a href="#masa" className="link-u">Masa ayır</a>
        </div>
      </nav>

      <div className="mx-auto mt-auto w-full max-w-6xl px-6 pb-14 md:px-10 md:pb-20">
        <p className="font-serif text-[clamp(5.5rem,19vw,15rem)] font-light leading-[0.85] tracking-[-0.03em] tabular-nums">
          {now.hhmm}
        </p>
        <h1 className="mt-5 max-w-xl font-serif text-[clamp(1.6rem,3.4vw,2.4rem)] leading-tight">
          Bakı vaxtı. Biz açığıq, həmişəki kimi.
        </h1>
        <p className="mt-4 max-w-[34rem] font-sans text-[17px] leading-relaxed opacity-90">
          Ağ Şəhərdə, Yaşıl Adada gecə-gündüz işləyən kiçik qəhvə barı. Saat neçə olursa olsun, fincan hazırdır.
          İçkilərimiz isə aşağıda, sərgi zalında asılıb.
        </p>
        {pick && (
          <p className="mt-5 font-sans text-[15px]">
            Bu saat üçün kuratorun seçimi:{' '}
            <button type="button" onClick={() => onOpenWork(pick.id)} className="link-u font-serif text-[17px] italic">
              «{pick.title}», {pick.drink.toLowerCase()}
            </button>
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-3 font-sans text-[15px]">
          <a href="#sergi" className={`btn ${ph.light ? 'btn-light' : 'btn-dark'}`}>Sərgini gəz</a>
          <a href="#masa" className={`btn btn-ghost ${ph.light ? 'border-cloud/60' : 'border-ink/40'}`}>Masa ayır</a>
        </div>
      </div>
    </section>
  );
}
