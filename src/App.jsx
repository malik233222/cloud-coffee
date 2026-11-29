import { useCallback, useState } from 'react';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Catalogue from './components/Catalogue';
import LabelModal from './components/LabelModal';
import Studio from './components/Studio';
import Ticket from './components/Ticket';
import Info from './components/Info';
import { works } from './data/works';

export default function App() {
  const [open, setOpen] = useState(null);
  const [drinkId, setDrinkId] = useState(null);

  const openWork = useCallback((id) => setOpen(works.findIndex((w) => w.id === id)), []);
  const close = useCallback(() => setOpen(null), []);
  const move = useCallback((d) => setOpen((i) => (i + d + works.length) % works.length), []);
  const reserve = useCallback((id) => {
    setDrinkId(id);
    setOpen(null);
    requestAnimationFrame(() => document.getElementById('masa')?.scrollIntoView({ behavior: 'smooth' }));
  }, []);

  return (
    <main className="bg-cloud text-ink">
      <Hero works={works} onOpenWork={openWork} />
      <Gallery works={works} onOpen={openWork} />
      <Catalogue works={works} onOpen={openWork} />
      <Studio />
      <Ticket works={works} drinkId={drinkId} onDrinkChange={setDrinkId} />
      <Info />
      {open !== null && (
        <LabelModal works={works} index={open} onClose={close} onMove={move} onReserve={reserve} />
      )}
    </main>
  );
}
