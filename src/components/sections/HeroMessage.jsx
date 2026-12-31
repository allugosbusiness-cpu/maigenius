import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import PhotoFrame from '../ui/PhotoFrame';
import { loveData } from '../../data/loveData';

export default function HeroMessage({ id }) {
  const { hero } = loveData;
  const images = hero.images || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (images.length <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [images.length]);

  return (
    <section id={id} className="section-spacer relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          heading={hero.heading}
          subheading={hero.subheading}
          tagline="A digital love letter"
        />

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-[clamp(1.05rem,2vw,1.35rem)] font-sans text-soft-charcoal/85 leading-relaxed"
            >
              {hero.body}
            </motion.p>

            <div className="mt-10 flex flex-wrap gap-4">
              <span className="px-5 py-2 rounded-full border border-wine/30 bg-white/60 text-wine text-sm font-medium">
                Made for Prisca
              </span>
              <span className="px-5 py-2 rounded-full border border-wine/30 bg-white/60 text-wine text-sm font-medium">
                With all my heart
              </span>
            </div>
          </div>

          <Card className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-blush/20 border border-blush/30">
              <AnimatePresence mode="wait">
                <motion.img
                  key={images[currentIndex]}
                  src={images[currentIndex]}
                  alt={hero.caption || 'A memory'}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.7, ease: 'easeInOut' }}
                />
              </AnimatePresence>
            </div>
            <div className="mt-3">
              <div className="text-[clamp(0.95rem,2vw,1.15rem)] font-serif italic text-wine leading-tight">
                {hero.imageCaption}
              </div>
              <div className="text-xs font-sans text-dusty-rose tracking-widest uppercase mt-1 leading-none">
                A moment just for us
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
