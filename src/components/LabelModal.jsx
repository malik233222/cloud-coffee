import { useEffect, useRef, useState } from 'react';
import Frame from './Frame';
import Painting from './Painting';
import { fortunes } from '../data/works';

function pickVoice() {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang?.toLowerCase().startsWith('az')) ||
    voices.find((v) => v.lang?.toLowerCase().startsWith('tr')) ||
    null
  );
}

export default function LabelModal({ works, index, onClose, onMove, onReserve }) {
  const w = works[index];
  const closeRef = useRef(null);
  const [speaking, setSpeaking] = useState(false);
  const [fortune, setFortune] = useState(null);
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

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

  useEffect(() => {
    setFortune(null);
    if (canSpeak) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [index, canSpeak]);

  useEffect(() => () => canSpeak && window.speechSynthesis.cancel(), [canSpeak]);

  function toggleGuide() {
    const s = window.speechSynthesis;
    if (speaking) {
      s.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(`${w.title}. ${w.drink}, ${w.year}. ${w.medium}. ${w.note}`);
    const v = pickVoice();
    if (v) {
      u.voice = v;
      u.lang = v.lang;
    } else {
      u.lang = 'az-AZ';
    }
    u.rate = 0.92;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    s.speak(u);
    setSpeaking(true);
  }

  function readFortune() {
    let next = fortunes[Math.floor(Math.random() * fortunes.length)];
    if (next === fortune) next = fortunes[(fortunes.indexOf(next) + 1) % fortunes.length];
    setFortune(next);
  }

  const price = Number.isInteger(w.price) ? `${w.price}` : w.price.toFixed(2).replace('.', ',');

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
            <dt className="text-ink/60">Ölçü</dt>
            <dd>{w.size}</dd>
            <dt className="text-ink/60">Qiymət</dt>
            <dd>{price} ₼</dd>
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
            {canSpeak && (
              <button type="button" onClick={toggleGuide} className="btn btn-ghost border-ink/35" aria-pressed={speaking}>
                {speaking ? 'Audio-gidi dayandır' : 'Audio-gidi dinlə'}
              </button>
            )}
          </div>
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
