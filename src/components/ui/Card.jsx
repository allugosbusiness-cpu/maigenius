import { motion } from 'framer-motion';

export default function Card({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      layout
      whileHover={hover ? { y: -6, scale: 1.01 } : {}}
      whileTap={{ scale: 0.98 }}
      className={`glass-card overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
