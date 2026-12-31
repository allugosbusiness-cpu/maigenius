import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import { X } from 'lucide-react';
import { loveData } from '../../data/loveData';

export default function LoveLetters({ id }) {
  const [openId, setOpenId] = useState(null);
  const letter = loveData.letters.find((l) => l.id === openId);

  return (
    <section id={id} className="section-spacer relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          heading="Open when…"
          subheading="Little letters for you, whenever you need them"
          center
        />

        <div className="grid md:grid-cols-3 gap-6">
          {loveData.letters.map((l) => (
            <Envelope key={l.id} letter={l} onOpen={() => setOpenId(l.id)} />
          ))}
        </div>

        {letter && (
          <AnimatePresence>
            <LetterModal key={letter.id} letter={letter} onClose={() => setOpenId(null)} />
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}

function Envelope({ letter, onOpen }) {
  const [opened, setOpened] = useState(false);

  return (
    <Card
      className="cursor-pointer group relative"
      onClick={() => {
        setOpened(true);
        onOpen();
      }}
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-blush/20 border border-blush/40">
        <div className="absolute inset-0 bg-wine/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center">
          <span className="text-ivory text-sm font-medium tracking-widest">Open letter</span>
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-t-[110px] border-l-[55px] border-r-[55px] border-transparent border-t-wine rotate-0 origin-top group-hover:-rotate-[8deg] transition-transform duration-500" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-b-[90px] border-l-[45px] border-r-[45px] border-transparent border-b-dusty-rose/60" />
        <div className="absolute inset-0 bg-white/10 mix-blend-overlay" />
        {opened && (
          <div className="absolute inset-0 bg-white/40 animate-pulse" />
        )}
      </div>
      <h3 className="mt-4 font-serif text-wine text-lg italic">{letter.title}</h3>
      <p className="text-xs text-dusty-rose/70 tracking-widest uppercase">A letter for you</p>
    </Card>
  );
}

function LetterModal({ letter, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-soft-charcoal/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-blush/50 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-8 py-6 flex justify-between items-start border-b border-blush/30">
          <h3 className="font-serif text-wine text-xl italic">{letter.title}</h3>
          <button onClick={onClose} className="p-2 text-dusty-rose hover:text-wine transition-colors focus:outline-none">
            <X size={20} strokeWidth={2.5} strokeLinecap="round" />
          </button>
        </div>
        <div className="px-8 pb-10">
          <p className="font-serif text-soft-charcoal/85 leading-relaxed italic text-[clamp(1rem,2vw,1.2rem)]">
            {letter.message}
          </p>
        </div>
        <div className="px-8 pb-10 text-right">
          <span className="text-[10px] text-dusty-rose tracking-widest uppercase font-medium">
            With love ♡
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
