export default function Catalogue({ works, onOpen }) {
  const fmt = (p) => (Number.isInteger(p) ? `${p}` : p.toFixed(2).replace('.', ','));
  return (
    <section className="bg-cloud py-16 md:py-20" aria-labelledby="kataloq-basliq">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[18rem_1fr] md:px-10">
        <div>
          <h2 id="kataloq-basliq" className="font-serif text-[2rem] leading-tight">Sərgi kataloqu</h2>
          <p className="mt-3 max-w-xs font-sans text-[15px] leading-relaxed text-ink/75">
            Tələsənlər üçün eyni əsərlər, adi menyu kimi. Adın üstünə toxunsanız, etiketi açılacaq.
          </p>
        </div>
        <ul className="divide-y divide-ink/15 border-y border-ink/15">
          {works.map((w) => (
            <li key={w.id}>
              <button
                type="button"
                onClick={() => onOpen(w.id)}
                className="grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 py-3.5 text-left hover:bg-cloud-deep/50 md:grid-cols-[1fr_12rem_5rem_4rem]"
              >
                <span className="font-serif text-lg">
                  {w.drink} <span className="text-ink/60 italic">«{w.title}»</span>
                </span>
                <span className="hidden font-sans text-[14px] text-ink/65 md:block">{w.medium}</span>
                <span className="hidden font-sans text-[14px] text-ink/65 md:block">{w.size}</span>
                <span className="text-right font-sans text-[15px] tabular-nums">{fmt(w.price)} ₼</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
