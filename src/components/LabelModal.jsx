import { useEffect, useRef, useState } from 'react';
import Frame from './Frame';
import Painting from './Painting';
import { fortunes } from '../data/works';
import { music } from '../data/music';
import { formatPrice } from '../lib/util';

const CLIP_SECONDS = 15;

export default function LabelModal({ works, index, onClose, onMove, onReserve }) {
  const w = works[index];
  const track = music[w.id];
  const closeRef = useRef(null);
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fortune, setFortune] = useState(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove(1);
      if (e.key === 'ArrowLeft') onMove(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onMove]);

  // Əsər dəyişəndə və ya pəncərə bağlananda musiqi dayanır.
  function stopAudio() {
    const a = audioRef.current;
    if (a) {
      a.pause();
      a.removeAttribute('src');
      a.load();
      audioRef.current = null;
    }
    setPlaying(false);
    setProgress(0);
  }

  useEffect(() => {
    setFortune(null);
    stopAudio();
  }, [index]);

  useEffect(() => () => stopAudio(), []);

  function toggleAudio() {
    if (playing) {
      stopAudio();
      return;
    }
    const a = new Audio(track.src);
    audioRef.current = a;
    a.ontimeupdate = () => {
      setProgress(Math.min(a.currentTime / CLIP_SECONDS, 1));
      if (a.currentTime >= CLIP_SECONDS) stopAudio();
    };
    a.onended = stopAudio;
    a.onerror = stopAudio;
    a.play().then(() => setPlaying(true), stopAudio);
  }

  function readFortune() {
    let next = fortunes[Math.floor(Math.random() * fortunes.length)];
    if (next === fortune) next = fortunes[(fortunes.indexOf(next) + 1) % fortunes.length];
    setFortune(next);
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-oxblood-deep text-cloud"
      role="dialog"
      aria-modal="true"
      aria-labelledby="etiket-ad"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="mx-auto grid min-h-full max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.15fr_1fr] md:gap-16 md:px-10">
        <div className="mx-auto w-full max-w-[30rem]">
          <Frame type={w.frame} mat={w.mat}>
            <Painting work={w} />
          </Frame>
        </div>

        <article className="museum-card max-w-[30rem] text-ink">
          <p className="font-sans text-[13px] text-ink/60">
            Əsər {index + 1} / {works.length}
          </p>
          <h3 id="etiket-ad" className="mt-3 font-serif text-[2rem] italic leading-tight">{w.title}</h3>
          <p className="mt-1 font-serif text-lg">{w.drink}, {w.year}</p>

          <dl className="mt-6 grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-2 font-sans text-[15px]">
            <dt className="text-ink/60">Müəllif</dt>
            <dd>Cloud Coffee Bar baristaları</dd>
            <dt className="text-ink/60">Texnika</dt>
            <dd>{w.medium}</dd>
            <dt className="text-ink/60">Qiymət</dt>
            <dd className="tabular-nums">{formatPrice(w.price)}</dd>
          </dl>

          <p className="mt-6 border-t border-ink/15 pt-5 font-serif text-[17px] leading-[1.65]">{w.note}</p>

          {w.fortune && (
            <div className="mt-5 rounded-sm bg-[#EFE9DF] p-4">
              <button type="button" onClick={readFortune} className="btn btn-dark text-[15px]">
                {fortune ? 'Yenə bax' : 'Falıma bax'}
              </button>
              {fortune && <p className="mt-3 font-serif text-[17px] italic leading-relaxed" aria-live="polite">{fortune}</p>}
              <p className="mt-2 font-sans text-[12px] text-ink/55">Fal əyləncə üçündür, qəhvə isə ciddi.</p>
            </div>
          )}

          <div className="mt-7 flex flex-wrap gap-3 font-sans text-[15px]">
            <button type="button" onClick={() => onReserve(w.id)} className="btn btn-dark">
              Bu əsərlə masa ayır
            </button>
            {track && (
              <button type="button" onClick={toggleAudio} className="btn btn-ghost border-ink/35" aria-pressed={playing}>
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                  {playing ? (
                    <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" />
                  ) : (
                    <path d="M4 2.5v11l9.5-5.5z" fill="currentColor" />
                  )}
                </svg>
                {playing ? 'Dayandır' : 'Audio dinlə'}
              </button>
            )}
          </div>

          {track && (
            <div className="mt-4 font-sans">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
                <div className="h-full bg-oxblood transition-[width] duration-200 ease-linear" style={{ width: `${progress * 100}%` }} />
              </div>
              <p className="mt-2 text-[13px] text-ink/70">
                <span className="font-serif text-[15px] italic text-ink">{track.title}</span>, {track.artist}
                <span className="text-ink/50"> · {track.kind === 'milli' ? 'milli musiqi' : 'klassik musiqi'}, 15 san.</span>
              </p>
              <p className="mt-0.5 text-[11px] text-ink/50">
                {track.license},{' '}
                <a href={track.source} target="_blank" rel="noopener" className="link-u">Wikimedia Commons</a>
              </p>
            </div>
          )}
        </article>
      </div>

      <div className="fixed inset-x-0 top-0 flex items-center justify-between px-5 py-4 font-sans text-[15px]">
        <div className="flex gap-2">
          <button type="button" onClick={() => onMove(-1)} className="btn btn-ghost border-cloud/40">Əvvəlki</button>
          <button type="button" onClick={() => onMove(1)} className="btn btn-ghost border-cloud/40">Növbəti</button>
        </div>
        <button ref={closeRef} type="button" onClick={onClose} className="btn btn-light">Bağla</button>
      </div>
    </div>
  );
}
