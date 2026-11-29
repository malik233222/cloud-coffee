import { useState } from 'react';
import { menu } from '../data/menu';
import { formatPrice } from '../lib/util';

const keyOf = (groupId, title) => `${groupId}:${title}`;

// Kompüterdə bütün bölmələr açıq başlayır, telefonda isə hər tabın yalnız birinci bölməsi.
function initialOpen() {
  const desktop = typeof window !== 'undefined' && window.matchMedia('(min-width: 48rem)').matches;
  const keys = menu.flatMap((g) =>
    (desktop ? g.sections : g.sections.slice(0, 1)).map((s) => keyOf(g.id, s.title)),
  );
  return new Set(keys);
}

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

function Section({ groupId, section, open, onToggle, onOpen }) {
  const panelId = `menyu-${groupId}-${section.title.replace(/\s+/g, '-')}`;
  return (
    <div className="mb-2 break-inside-avoid md:mb-8">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-4 border-b border-ink/25 py-3 text-left"
        >
          <span className="font-serif text-xl">{section.title}</span>
          <span className="flex shrink-0 items-center gap-3 font-sans text-[13px] text-ink/55">
            {!open && <span>{section.items.length} ad</span>}
            <svg
              viewBox="0 0 16 16"
              width="16"
              height="16"
              aria-hidden="true"
              className={`transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
            >
              <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </h3>
      <ul id={panelId} hidden={!open} className="pb-2">
        {section.items.map((item) => <Row key={item.name} item={item} onOpen={onOpen} />)}
      </ul>
    </div>
  );
}

export default function Catalogue({ onOpen }) {
  const [tab, setTab] = useState(menu[0].id);
  const [openKeys, setOpenKeys] = useState(initialOpen);
  const group = menu.find((g) => g.id === tab);
  const groupKeys = group.sections.map((s) => keyOf(group.id, s.title));
  const allOpen = groupKeys.every((k) => openKeys.has(k));

  const toggle = (key) =>
    setOpenKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const toggleAll = () =>
    setOpenKeys((prev) => {
      const next = new Set(prev);
      groupKeys.forEach((k) => (allOpen ? next.delete(k) : next.add(k)));
      return next;
    });

  return (
    <section id="menyu" className="scroll-mt-4 bg-cloud py-16 md:py-24" aria-labelledby="menyu-basliq">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="menyu-basliq" className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.05]">Menyu</h2>
            <p className="mt-3 max-w-md font-sans text-[15px] leading-relaxed text-ink/75">
              Bütün içkilər və mətbəx. Bölmənin adına toxunsanız, açılıb-bağlanır. Altından xətt çəkilmiş içkilər
              sərgidə də asılıb: adına toxunsanız, etiketi açılacaq. Qiymətlər manatladır.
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

        <div className="mt-10 flex justify-end">
          <button type="button" onClick={toggleAll} className="link-u font-sans text-[14px] text-ink/70">
            {allOpen ? 'Hamısını bağla' : 'Hamısını aç'}
          </button>
        </div>

        <div id={`menyu-${group.id}`} role="tabpanel" className="mt-2 gap-x-12 sm:columns-2 lg:columns-3">
          {group.sections.map((s) => {
            const key = keyOf(group.id, s.title);
            return (
              <Section
                key={key}
                groupId={group.id}
                section={s}
                open={openKeys.has(key)}
                onToggle={() => toggle(key)}
                onOpen={onOpen}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
