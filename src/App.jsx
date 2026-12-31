import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import OpeningExperience from './components/OpeningExperience';
import MusicPlayer from './components/MusicPlayer';
import SectionNav from './components/SectionNav';
import BackToTop from './components/BackToTop';
import BackgroundDecorations from './components/BackgroundDecorations';
import HeroMessage from './components/sections/HeroMessage';
import Timeline from './components/sections/Timeline';
import LoveLetters from './components/sections/LoveLetters';
import ReasonsGrid from './components/sections/ReasonsGrid';
import Scrapbook from './components/sections/Scrapbook';
import FlowerGarden from './components/sections/FlowerGarden';
import PromiseSection from './components/sections/Promise';

const SECTIONS = [
  { id: 'hero', label: 'Message' },
  { id: 'story', label: 'Our Story' },
  { id: 'letters', label: 'Letters' },
  { id: 'reasons', label: '100 Things' },
  { id: 'scrapbook', label: 'Scrapbook' },
  { id: 'garden', label: 'Garden' },
  { id: 'promise', label: 'Promise' },
];

export default function App() {
  const [opened, setOpened] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      setScrolled(window.scrollY > 200);
      if (!ticking) {
        window.requestAnimationFrame(() => {
          let active = 'hero';
          for (const { id } of SECTIONS) {
            const el = document.getElementById(id);
            if (el) {
              const rect = el.getBoundingClientRect();
              if (rect.top <= 160 && rect.bottom >= 160) active = id;
            }
          }
          setActiveSection(active);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden text-soft-charcoal selection:bg-wine/50 selection:text-ivory">
      <BackgroundDecorations />
      <AnimatePresence>
        {!opened ? (
          <OpeningExperience key="opening" onEnter={() => setOpened(true)} />
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <MusicPlayer autoPlay={opened} />
            <SectionNav sections={SECTIONS} active={activeSection} onScroll={scrollTo} />
            <HeroMessage id="hero" />
            <Timeline id="story" />
            <LoveLetters id="letters" />
            <ReasonsGrid id="reasons" />
            <Scrapbook id="scrapbook" />
            <FlowerGarden id="garden" />
            <PromiseSection id="promise" />
          </motion.main>
        )}
      </AnimatePresence>
      <BackToTop visible={scrolled} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
    </div>
  );
}
