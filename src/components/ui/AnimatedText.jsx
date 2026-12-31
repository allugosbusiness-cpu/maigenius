import { motion } from 'framer-motion';

const variants = {
  'fade-up': {
    initial: { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -24 },
  },
  'fade-in': {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  'slide-left': {
    initial: { opacity: 0, x: -32 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 24 },
  },
};

export default function AnimatedText({ children, className = '', variant = 'fade-up', delay = 0 }) {
  return (
    <motion.span
      className={className}
      initial={variants[variant].initial}
      animate={variants[variant].animate}
      exit={variants[variant].exit}
      transition={{ duration: 0.7, ease: 'easeOut', delay }}
    >
      {children}
    </motion.span>
  );
}
