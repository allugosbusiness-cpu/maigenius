import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function OpeningExperience({ onEnter }) {
  const [step, setStep] = React.useState(0);

  React.useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 1200);
    const t2 = setTimeout(() => setStep(2), 4800);
    const t3 = setTimeout(() => setStep(3), 8400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const lineStyle =
    'font-serif text-[clamp(1.5rem,5vw,2.2rem)] leading-relaxed italic text-blush/90 tracking-tight';

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-burgundy text-ivory">
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-wine/25 blur-[120px] animate-glow" />
        <div className="absolute top-30% left-20% w-[500px] h-[500px] rounded-full bg-dusty-rose/12 blur-[90px] animate-[glow_10s_ease-in-out_infinite_alternate_reverse]" />
        <div className="absolute bottom-20% right-25% w-[420px] h-[420px] rounded-full bg-champagne/10 blur-[80px] animate-[float-slow]" />
      </div>
      <div className="relative z-10 px-6 text-center max-w-xl">
        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              key="line1"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.8 }}
            >
              <p className={lineStyle}>Somewhere in this beautiful, chaotic world…</p>
            </motion.div>
          )}
          {step >= 2 && (
            <motion.div
              key="line2"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.8 }}
            >
              <p className={lineStyle}>
                I found someone who makes it all feel a little more beautiful.
              </p>
            </motion.div>
          )}
          {step >= 3 && (
            <>
              <motion.div
                key="line3"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <p className={lineStyle}>That someone is you, Baby.</p>
              </motion.div>
              <motion.button
                key="cta"
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                onClick={onEnter}
                className="mt-14 inline-flex items-center gap-2 rounded-full border border-blush/70 bg-white/15 px-10 py-4 text-blush font-sans text-sm font-semibold tracking-widest uppercase transition-all hover:bg-white/30 hover:border-blush hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blush/50"
              >
                Enter our little world <span aria-hidden="true">♡</span>
              </motion.button>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
