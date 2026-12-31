import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { loveData } from '../../data/loveData';

export default function PromiseSection({ id }) {
  const { promise } = loveData;

  return (
    <section id={id} className="section-spacer relative bg-burgundy text-ivory overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-wine/45 blur-[110px] animate-glow" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[320px] rounded-full bg-champagne/12 blur-[90px] animate-[float-slow]" />
        <div className="absolute top-20% right-10% w-[300px] h-[300px] rounded-full bg-dusty-rose/10 blur-[80px] animate-[float_10s_ease-in-out_infinite]" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-2 mb-10"
        >
          <div className="w-10 h-10 rounded-full border border-blush/40 flex items-center justify-center">
            <span className="text-dusty-rose text-[10px] font-bold">♡</span>
          </div>
          <h2 className="font-serif text-[clamp(2rem,6vw,3rem)] text-wine tracking-tighter italic leading-tight">
            {promise.heading}
          </h2>
          <div className="w-10 h-10 rounded-full border border-blush/40 flex items-center justify-center">
            <span className="text-dusty-rose text-[10px] font-bold">♡</span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-[clamp(1.15rem,2.2vw,1.5rem)] text-ivory/90 leading-relaxed italic mb-10"
        >
          {promise.message}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center gap-3"
        >
          <p className="font-sans text-blush/90 text-sm font-medium tracking-wide">
            {promise.thankYou}
          </p>
          <p className="font-serif text-champagne text-[clamp(1.25rem,3vw,1.7rem)] italic tracking-tighter leading-tight">
            {promise.signOff}
          </p>
        </motion.div>

        <div className="mt-14 flex justify-center">
          <AnimatedRose />
        </div>
      </div>
    </section>
  );
}

function AnimatedRose() {
  return (
    <svg className="w-14 h-14 text-wine/50 animate-[float_6s_ease-in-out_infinite]" viewBox="0 0 100 100" fill="none">
      <path d="M50 22 C 35 22, 24 36, 24 50 C 24 64, 35 78, 50 78 C 65 78, 76 64, 76 50 C 76 36, 65 22, 50 22 Z" stroke="#65263B" strokeWidth="6" strokeLinecap="round" />
      <circle cx="50" cy="50" r="11" fill="#FFF8F1" />
    </svg>
  );
}
