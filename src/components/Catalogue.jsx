import { useState } from 'react';
import { menu } from '../data/menu';
import { formatPrice } from '../lib/util';

function Row({ item, onOpen }) {
  const content = (
    <>
      <span className={item.work ? 'link-u decoration-ink/30' : ''}>{item.name}</span>
      <span className="shrink-0 tabular-nums">{formatPrice(item.price)}</span>
    </>
  );
  const cls = 'flex w-full items-baseline justify-between gap-4 py-2 text-left font-sans text-[15px]';
  return (
    <li className="border-b border-ink/10 last:border-b-0">
      {item.work ? (
        <button type="button" onClick={() => onOpen(item.work)} className={`${cls} hover:bg-cloud-deep/50`} title="Sərgidəki etiketini aç">
          {content}
        </button>
      ) : (
        <div className={cls}>{content}</div>
      )}
    </li>
  );
}

export default function Catalogue({ onOpen }) {
  const [tab, setTab] = useState(menu[0].id);
  const group = menu.find((g) => g.id === tab);

  return (
    <section id="menyu" className="scroll-mt-4 bg-cloud py-16 md:py-24" aria-labelledby="menyu-basliq">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="menyu-basliq" className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.05]">Menyu</h2>
            <p className="mt-3 max-w-md font-sans text-[15px] leading-relaxed text-ink/75">
              Bütün içkilər və mətbəx. Altından xətt çəkilmiş içkilər sərgidə də asılıb: adına toxunsanız, etiketi açılacaq.
              Qiymətlər manatladır.
            </p>
          </div>
          <div className="flex gap-2 font-sans text-[15px]" role="tablist" aria-label="Menyu bölmələri">
            {menu.map((g) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={tab === g.id}
                aria-controls={`menyu-${g.id}`}
                onClick={() => setTab(g.id)}
                className={`btn ${tab === g.id ? 'btn-dark' : 'btn-ghost border-ink/35'}`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div id={`menyu-${group.id}`} role="tabpanel" className="mt-12 gap-x-12 sm:columns-2 lg:columns-3">
          {group.sections.map((s) => (
            <div key={s.title} className="mb-10 break-inside-avoid">
              <h3 className="border-b border-ink/25 pb-2 font-serif text-xl">{s.title}</h3>
              <ul>
                {s.items.map((item) => <Row key={item.name} item={item} onOpen={onOpen} />)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
