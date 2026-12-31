import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer({ 
  src = '/assets/Nyasha_David_-_Nokusingaperi__Official_Music_Video_(256k).mp3',
  autoPlay = false 
}) {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(src);
    audioRef.current = audio;
    audio.volume = muted ? 0 : volume;
    audio.loop = true;
    const onCanPlay = () => setReady(true);
    const onError = () => setReady(false);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('error', onError);
    return () => {
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('error', onError);
      audio.pause();
      audio.src = '';
    };
  }, [src, volume, muted]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = muted ? 0 : volume;
  }, [volume, muted]);

  useEffect(() => {
    if (!autoPlay) return;
    const audio = audioRef.current;
    if (!audio) return;
    if (ready) {
      audio.play().catch(() => {});
      setPlaying(true);
    }
    const onCanPlay = () => {
      audio.play().catch(() => {});
      setPlaying(true);
    };
    audio.addEventListener('canplay', onCanPlay);
    return () => audio.removeEventListener('canplay', onCanPlay);
  }, [autoPlay, ready]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) audio.pause();
    else audio.play().catch(() => {});
    setPlaying(!playing);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <button
        onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
        className="relative flex items-center justify-center w-12 h-12 rounded-full border border-blush/50 bg-white/70 backdrop-blur-md text-wine shadow-lg hover:bg-white transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-wine/40"
      >
        {playing ? (
          <Pause size={20} strokeWidth={2.5} strokeLinecap="round" />
        ) : (
          <Play size={20} strokeWidth={2.5} strokeLinecap="round" />
        )}
        <motion.div className="absolute -inset-1 rounded-full border border-wine/35 animate-pulse" />
      </button>
      {ready && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 w-36 bg-white/70 backdrop-blur-md border border-blush/50 rounded-full px-4 py-2 shadow-lg"
        >
          <button
            onClick={() => setMuted(!muted)}
            aria-label="Mute"
            className="p-1 text-wine/60 hover:text-wine transition-colors focus:outline-none"
          >
            {muted || volume === 0 ? (
              <VolumeX size={16} strokeWidth={2} strokeLinecap="round" />
            ) : (
              <Volume2 size={16} strokeWidth={2} strokeLinecap="round" />
            )}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-20 accent-wine cursor-pointer"
            aria-label="Volume"
          />
        </motion.div>
      )}
      {!ready && (
        <div className="text-[10px] text-dusty-rose/60 tracking-widest uppercase mt-1 leading-none">
          Place your audio in /public/assets
        </div>
      )}
    </div>
  );
}
