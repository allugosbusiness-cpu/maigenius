import { motion } from 'framer-motion';

export default function SectionNav({ sections, active, onScroll }) {
  return (
    <nav className="fixed right-6 top-24 z-40 hidden md:flex flex-col gap-3">
      {sections.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => onScroll(id)}
          aria-label={`Go to ${label}`}
          className="flex items-center gap-3 px-3.5 py-2 rounded-full transition-all duration-300 border border-transparent bg-white/60 backdrop-blur-md shadow-sm hover:bg-white hover:border-blush/60"
        >
          <div
            className={`rounded-full transition-all duration-300 ${
              active === id ? 'bg-wine w-5 h-5' : 'bg-blush/50 w-2 h-2'
            }`}
          />
          <span
            className={`text-xs font-medium tracking-wide transition-colors ${
              active === id ? 'text-wine font-bold' : 'text-soft-charcoal/70'
            }`}
          >
            {label}
          </span>
        </button>
      ))}
    </nav>
  );
}
