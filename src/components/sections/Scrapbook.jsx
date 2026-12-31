import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import PhotoFrame from '../ui/PhotoFrame';
import { loveData } from '../../data/loveData';

export default function Scrapbook({ id }) {
  const [lightbox, setLightbox] = useState(null);
  const items = loveData.gallery;

  return (
    <section id={id} className="section-spacer relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          heading="Our little universe"
          subheading="A scrapbook of moments, real and imagined"
          center
        />

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((photo) => (
            <PhotoFrame
              key={photo.id}
              src={photo.src}
              caption={photo.caption}
              date={photo.date}
              rotation={photo.rotation}
              className="cursor-pointer"
              alt={photo.caption}
              onClick={() => setLightbox(photo)}
            />
          ))}
        </div>

        {items.every((p) => !p.src) && (
          <div className="mt-12 text-center text-dusty-rose/50 text-sm leading-relaxed">
            Add your photographs to <code className="text-wine/70">/public/assets</code> and update their
            <code className="text-wine/70">src</code> in <code className="text-wine/70">src/data/loveData.js</code>
          </div>
        )}

        {lightbox && (
          <AnimatePresence>
            <Lightbox key={lightbox.id} photo={lightbox} onClose={() => setLightbox(null)} />
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}

function Lightbox({ photo, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-ivory/95 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-full max-w-2xl rounded-2xl border border-blush/60 bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-3 rounded-full bg-white/90 text-soft-charcoal hover:text-wine transition-colors focus:outline-none"
        >
          <span className="text-[22px] leading-none">✕</span>
        </button>

        <div className="aspect-[4/5] bg-blush/20 border-b border-blush/40 flex items-center justify-center">
          {photo.src ? (
            <img src={photo.src} alt={photo.caption} className="w-full h-full object-contain p-4" />
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-dusty-rose/40">
              <span className="text-sm font-medium tracking-widest">Your photo here</span>
            </div>
          )}
        </div>

        <div className="p-8">
          <h3 className="font-serif text-wine text-xl italic mb-2">{photo.caption}</h3>
          <p className="text-xs text-dusty-rose tracking-widest uppercase">{photo.date}</p>
        </div>
      </motion.div>

      <button
        onClick={onClose}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 px-6 py-2 rounded-full border border-wine/50 bg-white text-wine text-sm font-medium hover:bg-wine hover:text-white transition-all focus:outline-none"
      >
        Close
      </button>
    </motion.div>
  );
}
