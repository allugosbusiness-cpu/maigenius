import { motion } from 'framer-motion';

export default function SectionHeading({ heading, subheading, tagline, center = false }) {
  const wrap = `mb-12 max-w-3xl ${center ? 'text-center mx-auto' : 'text-left'}`;
  const main = 'text-[clamp(3rem,9vw,5rem)] font-serif text-wine tracking-tighter italic leading-tight';
  const sub = 'mt-4 text-[clamp(1.15rem,2.2vw,1.6rem)] font-sans text-soft-charcoal/85 leading-relaxed';
  const tag = 'mt-6 block text-sm font-sans text-dusty-rose tracking-widest uppercase opacity-85';

  return (
    <div className={wrap}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="block"
      >
        <h2 className={main}>{heading}</h2>
      </motion.div>
      {subheading && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="block"
        >
          <p className={sub}>{subheading}</p>
        </motion.div>
      )}
      {tagline && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="block"
        >
          <span className={tag}>{tagline}</span>
        </motion.div>
      )}
    </div>
  );
}
