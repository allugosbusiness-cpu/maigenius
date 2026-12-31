import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function BackToTop({ visible, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: visible ? 1 : 0, scale: 1, y: visible ? 0 : 10 }}
      transition={{ duration: 0.3 }}
      className="fixed bottom-6 left-6 z-40 flex items-center justify-center w-12 h-12 rounded-full border border-blush/50 bg-white/70 backdrop-blur-md text-wine shadow-md hover:bg-white transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-wine/40"
    >
      <ArrowUpRight size={18} strokeWidth={2.5} strokeLinecap="round" />
    </motion.button>
  );
}
