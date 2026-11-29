import { useCallback, useEffect, useRef, useState } from 'react';
import Frame from './Frame';
import { bakuNow, storageGet, storageSet } from '../lib/util';

const SIZE = 340;
const C = SIZE / 2;
const CREMA_R = 122;
const KEY = 'cloud-ziyaretci-divari';

function drawCup(g) {
  g.clearRect(0, 0, SIZE, SIZE);
  g.fillStyle = '#CDD1D8';
  g.fillRect(0, 0, SIZE, SIZE);
  g.fillStyle = 'rgba(0,0,0,0.14)';
  g.beginPath(); g.arc(C + 6, C + 9, 164, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#EEEBE6';
  g.beginPath(); g.arc(C, C, 164, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#FAF9F6';
  g.beginPath(); g.arc(C, C, 140, 0, Math.PI * 2); g.fill();
  const grad = g.createRadialGradient(C - 20, C - 25, 10, C, C, CREMA_R);
  grad.addColorStop(0, '#B27A48');
  grad.addColorStop(0.7, '#8A5631');
  grad.addColorStop(1, '#5E3A22');
  g.fillStyle = grad;
  g.beginPath(); g.arc(C, C, CREMA_R, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 260; i++) {
    const a = Math.random() * Math.PI * 2;
    const d = Math.sqrt(Math.random()) * CREMA_R;
    g.fillStyle = `rgba(${Math.random() > 0.5 ? '70,40,22' : '205,160,110'},${0.15 + Math.random() * 0.2})`;
    g.fillRect(C + Math.cos(a) * d, C + Math.sin(a) * d, 1.5, 1.5);
  }
}

function dab(g, x, y, r) {
  g.save();
  g.beginPath(); g.arc(C, C, CREMA_R, 0, Math.PI * 2); g.clip();
  const grad = g.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, 'rgba(249,243,232,0.98)');
  grad.addColorStop(0.72, 'rgba(246,238,224,0.9)');
  grad.addColorStop(1, 'rgba(240,228,208,0)');
  g.fillStyle = grad;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  g.restore();
}

export default function Studio() {
  const canvasRef = useRef(null);
  const st = useRef({ down: false, x: 0, y: 0, r: 5, raf: 0, touched: false });
  const [name, setName] = useState('');
  const [wall, setWall] = useState(() => {
    const saved = storageGet(KEY, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [msg, setMsg] = useState('');

  const ctx = () => canvasRef.current.getContext('2d');

  const reset = useCallback(() => {
    const c = canvasRef.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = SIZE * dpr;
    c.height = SIZE * dpr;
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawCup(g);
    st.current.touched = false;
  }, []);

  useEffect(() => {
    reset();
    return () => cancelAnimationFrame(st.current.raf);
  }, [reset]);

  function pos(e) {
    const rect = canvasRef.current.getBoundingClientRect();
    return [((e.clientX - rect.left) / rect.width) * SIZE, ((e.clientY - rect.top) / rect.height) * SIZE];
  }

  function loop() {
    const s = st.current;
    if (!s.down) return;
    s.r = Math.min(s.r + 0.55, 38);
    dab(ctx(), s.x, s.y, s.r);
    s.raf = requestAnimationFrame(loop);
  }

  function onDown(e) {
    e.currentTarget.setPointerCapture(e.pointerId);
    const [x, y] = pos(e);
    Object.assign(st.current, { down: true, x, y, r: 6, touched: true });
    setMsg('');
    st.current.raf = requestAnimationFrame(loop);
  }

  function onMove(e) {
    const s = st.current;
    if (!s.down) return;
    const [x, y] = pos(e);
    const dist = Math.hypot(x - s.x, y - s.y);
    const steps = Math.max(1, Math.ceil(dist / 2));
    s.r = Math.max(3.5, s.r * (dist > 6 ? 0.86 : 0.97));
    const g = ctx();
    for (let i = 1; i <= steps; i++) {
      dab(g, s.x + ((x - s.x) * i) / steps, s.y + ((y - s.y) * i) / steps, s.r);
    }
    s.x = x;
    s.y = y;
  }

  function onUp() {
    st.current.down = false;
    cancelAnimationFrame(st.current.raf);
  }

  function snapshot(type = 'image/jpeg', size = 260) {
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    off.getContext('2d').drawImage(canvasRef.current, 0, 0, size, size);
    return off.toDataURL(type, 0.82);
  }

  function hang() {
    if (!st.current.touched) {
      setMsg('Fincan hələ boşdur. Əvvəlcə krema üzərinə süd tök.');
      return;
    }
    const title = name.trim() || 'Adsız əsər';
    const item = { id: Date.now(), title, date: bakuNow().date, img: snapshot() };
    const next = [item, ...wall].slice(0, 12);
    setWall(next);
    const ok = storageSet(KEY, next);
    setMsg(ok ? `«${title}» divara asıldı.` : `«${title}» divara asıldı, amma bu brauzer onu yadda saxlamır. Səhifəni bağlayanda itəcək.`);
    setName('');
    reset();
  }

  function download() {
    const a = document.createElement('a');
    a.href = snapshot('image/png', 680);
    a.download = `cloud-latte-${(name.trim() || 'eser').toLowerCase().replace(/\s+/g, '-')}.png`;
    a.click();
  }

  function remove(id) {
    const next = wall.filter((w) => w.id !== id);
    setWall(next);
    storageSet(KEY, next);
  }

  return (
    <section id="emalatxana" className="scroll-mt-4 bg-cloud-deep py-16 md:py-24" aria-labelledby="studio-basliq">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1fr_auto] md:items-start md:px-10">
        <div className="max-w-md">
          <h2 id="studio-basliq" className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.05]">Emalatxana</h2>
          <p className="mt-4 font-sans text-[17px] leading-relaxed text-ink/80">
            İndi rəssam sənsən. Barmağınla və ya siçanla fincana süd tök: bir yerdə saxlasan, süd yayılır,
            tez çəksən, nazik xətt qalır. Sonra əsərinə ad qoy və ziyarətçi divarına as.
          </p>
          <label className="mt-8 block font-sans text-[15px]" htmlFor="eser-adi">Əsərin adı</label>
          <input
            id="eser-adi"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            placeholder="Məsələn: Çərşənbə axşamı, 03:10"
            className="field mt-2 w-full"
          />
          <div className="mt-5 flex flex-wrap gap-3 font-sans text-[15px]">
            <button type="button" onClick={hang} className="btn btn-dark">Divara as</button>
            <button type="button" onClick={download} className="btn btn-ghost border-ink/35">Şəkli yüklə</button>
            <button type="button" onClick={reset} className="btn btn-ghost border-ink/35">Fincanı boşalt</button>
          </div>
          <p className="mt-4 min-h-6 font-sans text-[15px] text-ink/80" aria-live="polite">{msg}</p>
        </div>

        <div className="mx-auto w-full max-w-[340px]">
          <canvas
            ref={canvasRef}
            className="block aspect-square w-full touch-none cursor-crosshair rounded-full shadow-[0_18px_30px_-14px_rgba(30,36,48,0.55)]"
            style={{ width: '100%' }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onPointerLeave={onUp}
            aria-label="Latte-art çəkmək üçün fincan. Basıb saxlayın və ya çəkin."
          />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-6 md:px-10">
        <h3 className="font-serif text-2xl">Ziyarətçi divarı</h3>
        {wall.length === 0 ? (
          <p className="mt-3 max-w-md font-sans text-[15px] text-ink/70">
            Divar hələ boşdur. İlk əsəri sən as.
          </p>
        ) : (
          <>
            <p className="mt-2 font-sans text-[14px] text-ink/60">Əsərlər yalnız bu brauzerdə saxlanılır.</p>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
              {wall.map((v, i) => (
                <li key={v.id} className={i % 2 ? 'mt-6' : ''}>
                  <Frame type="black" mat>
                    <img src={v.img} alt={`Ziyarətçi əsəri: ${v.title}`} className="block w-full" />
                  </Frame>
                  <p className="mt-3 font-serif text-[15px] italic leading-snug">{v.title}</p>
                  <p className="font-sans text-[13px] text-ink/60">Ziyarətçi, {v.date}</p>
                  <button type="button" onClick={() => remove(v.id)} className="link-u mt-1 font-sans text-[13px] text-ink/70">
                    Divardan götür
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
