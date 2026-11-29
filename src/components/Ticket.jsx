import { useEffect, useState } from 'react';
import { bakuNow } from '../lib/util';
import { cafe } from '../data/works';

function defaults() {
  const n = bakuNow();
  const h = (n.hour + 1) % 24;
  let date = n.date;
  if (h === 0) {
    // 23:xx-da növbəti saat sabahın 00:00-ıdır, tarix də bir gün irəli getməlidir
    const d = new Date(`${n.date}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + 1);
    date = d.toISOString().slice(0, 10);
  }
  return { name: '', date, time: `${String(h).padStart(2, '0')}:00`, people: 2 };
}

export default function Ticket({ works, drinkId, onDrinkChange }) {
  const [f, setF] = useState(defaults);
  const [error, setError] = useState('');
  const [serial] = useState(() => String(Math.floor(Date.now() / 1000) % 10000).padStart(4, '0'));
  const drink = works.find((w) => w.id === drinkId);

  useEffect(() => setError(''), [f.name]);

  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  function send(e) {
    e.preventDefault();
    if (!f.name.trim()) {
      setError('Adını yaz ki, kimi gözlədiyimizi bilək.');
      return;
    }
    const lines = [
      'Salam! Masa ayırmaq istəyirəm.',
      `Ad: ${f.name.trim()}`,
      `Tarix: ${f.date}`,
      `Saat: ${f.time}`,
      `Nəfər: ${f.people}`,
      drink ? `Seçdiyim əsər: ${drink.drink} «${drink.title}»` : null,
      `Bilet № ${serial}`,
    ].filter(Boolean);
    window.open(`https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  }

  return (
    <section id="masa" className="scroll-mt-4 overflow-x-clip bg-cloud py-16 md:py-24" aria-labelledby="masa-basliq">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:px-10">
        <form onSubmit={send} className="max-w-md" noValidate>
          <h2 id="masa-basliq" className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.05]">Masa ayır</h2>
          <p className="mt-4 font-sans text-[17px] leading-relaxed text-ink/80">
            Biletini doldur, biz WhatsApp-da təsdiqləyək. Gecə saat dörddə gəlmək istəyirsənsə, bu da olar.
          </p>

          <div className="mt-8 grid gap-5 font-sans text-[15px]">
            <label className="grid gap-2">
              Adın
              <input className="field" value={f.name} onChange={set('name')} autoComplete="given-name" aria-invalid={!!error} />
            </label>
            <div className="grid grid-cols-2 gap-4">
              <label className="grid min-w-0 gap-2">
                Tarix
                <input type="date" className="field w-full min-w-0" value={f.date} onChange={set('date')} />
              </label>
              <label className="grid min-w-0 gap-2">
                Saat
                <input type="time" className="field w-full min-w-0" value={f.time} onChange={set('time')} />
              </label>
            </div>
            <label className="grid gap-2">
              Neçə nəfər
              <select className="field" value={f.people} onChange={set('people')}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
            <label className="grid gap-2">
              Hansı əsəri içmək istəyirsən
              <select className="field" value={drinkId || ''} onChange={(e) => onDrinkChange(e.target.value || null)}>
                <option value="">Yerində seçəcəm</option>
                {works.map((w) => <option key={w.id} value={w.id}>{w.drink} «{w.title}»</option>)}
              </select>
            </label>
          </div>

          {error && <p className="mt-4 font-sans text-[15px] text-oxblood" role="alert">{error}</p>}

          <div className="mt-6 flex flex-wrap items-center gap-4 font-sans text-[15px]">
            <button type="submit" className="btn btn-dark">WhatsApp-da göndər</button>
            <a className="link-u" href={`tel:${cafe.phone}`}>və ya zəng et: {cafe.phoneDisplay}</a>
          </div>
        </form>

        <div className="self-center" aria-hidden="true">
          <div className="ticket mx-auto max-w-[26rem] -rotate-2">
            <div className="ticket-main">
              <p className="font-sans text-[13px] text-ink/60">Giriş bileti № {serial}</p>
              <p className="mt-2 font-serif text-[1.7rem] italic leading-tight">Fincanda portretlər</p>
              <p className="mt-2 font-sans text-[14px] text-ink/70">Daimi ekspozisiya, Cloud Coffee Bar</p>
              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 font-sans text-[14px]">
                <div><dt className="text-ink/55">Qonaq</dt><dd className="font-serif text-[17px]">{f.name.trim() || '...'}</dd></div>
                <div><dt className="text-ink/55">Nəfər</dt><dd className="font-serif text-[17px]">{f.people}</dd></div>
                <div><dt className="text-ink/55">Tarix</dt><dd className="font-serif text-[17px]">{f.date}</dd></div>
                <div><dt className="text-ink/55">Saat</dt><dd className="font-serif text-[17px]">{f.time}</dd></div>
                <div className="col-span-2"><dt className="text-ink/55">Əsər</dt><dd className="font-serif text-[17px]">{drink ? `${drink.drink} «${drink.title}»` : 'Yerində seçiləcək'}</dd></div>
              </dl>
            </div>
            <div className="ticket-stub">
              <span>Ağ Şəhər, Yaşıl Ada</span>
              <span>24 saat</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
