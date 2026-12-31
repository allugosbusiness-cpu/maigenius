import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import { loveData } from '../../data/loveData';

export default function ReasonsGrid({ id }) {
  const [revealed, setRevealed] = useState(null);
  const reasons = loveData.reasons.slice(0, loveData.reasonsCount);

  return (
    <section id={id} className="section-spacer relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          heading="100 little things I love about you"
          subheading="One for every reason you're my favourite person"
          center
        />

        <p className="text-center text-soft-charcoal/60 mb-12 max-w-xl mx-auto text-sm leading-relaxed">
          Tap a card to flip it and reveal why.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {reasons.map((reason, i) => (
            <ReasonCard
              key={i}
              reason={reason}
              index={i}
              revealed={revealed}
              onToggle={() => setRevealed(revealed === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReasonCard({ reason, index, revealed, onToggle }) {
  const isRevealed = revealed === index;

  return (
    <Card
      className="aspect-square cursor-pointer rounded-2xl flex flex-col items-center justify-center p-4"
      onClick={onToggle}
    >
      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.div
            key="front"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-dusty-rose/45 text-[12px] font-sans font-bold tracking-widest"
          >
            {index + 1}
          </motion.div>
        ) : (
          <motion.div
            key="back"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-wine text-xs font-serif italic text-center leading-tight px-2"
          >
            “{reason}”
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
