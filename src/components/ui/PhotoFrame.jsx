import { motion } from 'framer-motion';

export default function PhotoFrame({ src, caption, date, rotation, className = '', onClick, alt }) {
  const hasImage = Boolean(src);

  return (
    <motion.div
      whileHover={{ rotate: rotation ? rotation * 0.4 : 0, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`relative rounded-2xl border border-blush/55 bg-white/70 p-3 md:p-4 shadow-md ${className}`}
      style={{ transform: rotation ? `rotate(${rotation}deg)` : undefined }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-blush/20 border border-blush/30">
        {hasImage ? (
          <motion.img
            src={src}
            alt={alt || caption || 'A memory'}
            className="w-full h-full object-cover"
            initial={{ scale: 1 }}
            animate={{ scale: 1.04 }}
            transition={{ duration: 5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center rounded-xl bg-white/45 border border-dashed border-blush/40">
            <span className="text-dusty-rose text-xs font-medium tracking-widest">Your photo here</span>
          </div>
        )}
      </div>
      {caption && (
        <div className="mt-3">
          <div className="text-[clamp(0.95rem,2vw,1.15rem)] font-serif italic text-wine leading-tight">{caption}</div>
          {date && (
            <div className="text-xs font-sans text-dusty-rose tracking-widest uppercase mt-1 leading-none">
              {date}
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
