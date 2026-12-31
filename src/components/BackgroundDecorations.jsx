import { useEffect, useState } from 'react';

export default function BackgroundDecorations() {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const count = window.innerWidth < 768 ? 14 : 24;
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 16,
        duration: 11 + Math.random() * 12,
        size: 4 + Math.random() * 7,
        color: ['#65263B', '#C98C9E', '#F0D5DC'][Math.floor(Math.random() * 3)],
      });
    }
    setPetals(arr);
  }, []);

  const sparkles = Array.from({ length: 26 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 6,
    size: 2 + Math.random() * 3,
  }));

  return (
    <>
      <div className="ambient-glow" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      {petals.map((p) => (
        <div
          key={p.id}
          className="petal rounded-full drop-shadow-sm"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: 0.7 + 0.2 * Math.sin(p.id),
            animation: `petalFall ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="rounded-full"
          style={{
            position: 'fixed',
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            background: '#fff',
            opacity: 0.5 + 0.3 * Math.sin(s.id),
            boxShadow: '0 0 10px rgba(255,255,255,0.9)',
            animation: `sparkle ${2.5 + Math.random() * 4}s ease-in-out ${s.delay}s infinite`,
            zIndex: 12,
            pointerEvents: 'none',
          }}
        />
      ))}
    </>
  );
}
