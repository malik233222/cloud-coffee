import { useEffect, useRef, useState } from 'react';
import Frame from './Frame';
import Painting from './Painting';

const WALL_H = 76;

export default function Gallery({ works, onOpen }) {
  const wallRef = useRef(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const el = wallRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setLit(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLit(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="sergi" className="wall-bg scroll-mt-4 overflow-x-clip py-16 text-cloud md:py-24" aria-labelledby="sergi-basliq">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div
          ref={wallRef}
          className={`wall grid grid-cols-2 gap-x-6 gap-y-14 md:block md:aspect-[100/76] ${lit ? 'is-lit' : ''}`}
        >
          <div className="wall-text col-span-2 mb-2 md:mb-0" style={{ '--x': '28%', '--y': '74%', '--w': '36%' }}>
            <h2 id="sergi-basliq" className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.05]">
              Fincanda portretlər
            </h2>
            <p className="mt-3 max-w-[30rem] font-sans text-[15px] leading-relaxed text-cloud/85">
              Daimi ekspozisiya. Doqquz əsər salon üslubunda, köhnə sərgilərdəki kimi sıx asılıb və hamısı menyudadır.
              İstədiyiniz əsərə toxunun, etiketini oxuyun, bəyənsəniz yerində sifariş edin.
            </p>
          </div>

          {works.map((w, i) => (
            <figure
              key={w.id}
              className={`hung m-0 ${w.mobile}`}
              style={{
                '--x': `${w.hang.x}%`,
                '--y': `${(w.hang.y / WALL_H) * 100}%`,
                '--w': `${w.hang.w}%`,
                '--delay': `${i * 140}ms`,
              }}
            >
              <button
                type="button"
                onClick={() => onOpen(w.id)}
                className="block w-full cursor-zoom-in text-left"
                aria-label={`${w.title}, ${w.drink}. Etiketi aç`}
              >
                <Frame type={w.frame} mat={w.mat}>
                  <Painting work={w} />
                </Frame>
              </button>
              <figcaption className="wall-label">
                <span className="font-serif italic">{w.title}</span>, {w.year}
                <span className="block text-ink/60">{w.drink}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
