import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { loveData } from '../../data/loveData';

const flowerColors = {
  rose: '#65263B',
  peony: '#C98C9E',
  lily: '#F0D5DC',
  tulip: '#DCC5A1',
  daisy: '#FFF8F1',
  orchid: '#a87ca3',
  jasmine: '#f3e1e8',
  camellia: '#b88aa2',
};

const FlowerSVG = ({ color }) => (
  <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none">
    <defs>
      <radialGradient id="petalGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={color} />
        <stop offset="100%" stopColor={color} />
      </radialGradient>
    </defs>
    <path
      d="M50 12 C 32 12, 20 30, 20 50 C 20 70, 32 88, 50 88 C 68 88, 80 70, 80 50 C 80 30, 68 12, 50 12 Z"
      fill={color}
      opacity={0.92}
    />
    <circle cx="50" cy="50" r="13" fill="#FFF8F1" />
    <path
      d="M50 34 Q 62 28, 50 22 Q 38 28, 50 34 M50 66 Q 62 72, 50 78 Q 38 72, 50 66 M34 50 Q 28 62, 22 50 Q 28 38, 34 50 M66 50 Q 72 38, 78 50 Q 72 62, 66 50"
      stroke={color}
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
    <path d="M50 88 L 50 100" stroke="#65263B" strokeWidth="3" strokeLinecap="round" />
    <path d="M46 70 Q 50 75, 54 70" stroke="#65263B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
  </svg>
);

export default function FlowerGarden({ id }) {
  const [active, setActive] = useState(null);
  const flower = loveData.flowers.find((f) => f.id === active);

  return (
    <section id={id} className="section-spacer relative">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          heading="A little garden for you"
          subheading="Each flower holds a compliment just for you"
          center
        />

        <div className="grid md:grid-cols-4 gap-8">
          {loveData.flowers.map((flower) => (
            <Flower
              key={flower.id}
              flower={flower}
              color={flowerColors[flower.id] || '#65263B'}
              isActive={active === flower.id}
              onClick={() => setActive(active === flower.id ? null : flower.id)}
            />
          ))}
        </div>

        {flower && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 p-8 rounded-2xl border border-blush/50 bg-white/80 backdrop-blur-md text-center shadow-lg"
          >
            <h3 className="font-serif text-wine text-xl italic mb-2">{flower.label}</h3>
            <p className="font-serif text-soft-charcoal/85 leading-relaxed italic">
              “{flower.message}”
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function Flower({ flower, color, isActive, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
      className="cursor-pointer flex flex-col items-center justify-center group"
      style={{
        animation: `float ${6 + Math.random() * 5}s ease-in-out infinite ${Math.random() * 3}s`,
      }}
    >
      <div className="relative">
        <FlowerSVG color={color} />
        {isActive && (
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-wine rounded-full animate-pulse" />
        )}
      </div>
      <span className="mt-3 text-[10px] text-dusty-rose/70 tracking-widest uppercase font-medium">
        {flower.label}
      </span>
    </motion.div>
  );
}
