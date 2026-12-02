import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Background & Navigation
import BackgroundStars from './components/BackgroundStars';
import MusicPlayer from './components/MusicPlayer';
import Navigation from './components/Navigation';

// 10 Interactive Sections in exact order
import Welcome from './components/Welcome';
import SpecialNumber from './components/SpecialNumber';
import LoveCards from './components/LoveCards';
import BalloonGame from './components/BalloonGame';
import Memories from './components/Memories';
import BirthdayCake from './components/BirthdayCake';
import BirthdayReveal from './components/BirthdayReveal';
import BirthdayLetter from './components/BirthdayLetter';
import MysteryGift from './components/MysteryGift';
import FinalScreen from './components/FinalScreen';

const SECTION_TITLES = [
  'Welcome',
  'Special Number',
  '12 Things I Love',
  'Pop Balloons',
  'Little Memories',
  'Make a Wish',
  'Happy 20th Birthday',
  'A Letter From Bow',
  'One Last Thing',
  'Thank You'
];

export default function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isDecorated, setIsDecorated] = useState(false);
  const [direction, setDirection] = useState(1);
  const [hasCountedAge, setHasCountedAge] = useState(false);

  const navigateTo = useCallback((newIndex) => {
    setCurrentSection((prev) => {
      if (newIndex >= 0 && newIndex < SECTION_TITLES.length) {
        setDirection(newIndex > prev ? 1 : -1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return newIndex;
      }
      return prev;
    });
  }, []);

  const nextSection = useCallback(() => {
    setCurrentSection((prev) => {
      const next = prev + 1;
      if (next < SECTION_TITLES.length) {
        setDirection(1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return next;
      }
      return prev;
    });
  }, []);

  const prevSection = useCallback(() => {
    setCurrentSection((prev) => {
      const target = prev - 1;
      if (target >= 0) {
        setDirection(-1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return target;
      }
      return prev;
    });
  }, []);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextSection();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        prevSection();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSection, prevSection]);

  // Section transition variants
  const variants = {
    initial: (dir) => ({
      opacity: 0,
      x: dir > 0 ? 60 : -60,
      scale: 0.98
    }),
    animate: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir > 0 ? -60 : 60,
      scale: 0.98,
      transition: {
        duration: 0.4,
        ease: 'easeIn'
      }
    })
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', overflowX: 'hidden' }}>
      {/* Background with Stars, Moon, Nebulas and Decorations */}
      <BackgroundStars isDecorated={isDecorated} />

      {/* Floating Background Music Player */}
      <MusicPlayer />

      {/* Top Progress & Clean Dual Navigation Buttons ("← Previous" and "Next →") */}
      <Navigation
        currentSection={currentSection}
        totalSections={SECTION_TITLES.length}
        onPrev={prevSection}
        onNext={nextSection}
      />

      {/* Main Active Section with AnimatePresence */}
      <main style={{ position: 'relative', zIndex: 10, width: '100%' }}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSection}
            custom={direction}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ width: '100%' }}
          >
            {currentSection === 0 && (
              <Welcome
                isDecorated={isDecorated}
                onDecorate={() => setIsDecorated(true)}
                onNext={nextSection}
              />
            )}

            {currentSection === 1 && (
              <SpecialNumber
                onNext={nextSection}
                hasCounted={hasCountedAge}
                onCountComplete={() => setHasCountedAge(true)}
              />
            )}

            {currentSection === 2 && <LoveCards onNext={nextSection} />}

            {currentSection === 3 && <BalloonGame onNext={nextSection} />}

            {currentSection === 4 && <Memories onNext={nextSection} />}

            {currentSection === 5 && (
              <BirthdayCake
                onCompleteWish={() => setIsDecorated(true)}
                onNext={nextSection}
              />
            )}

            {currentSection === 6 && <BirthdayReveal onNext={nextSection} />}

            {currentSection === 7 && <BirthdayLetter onNext={nextSection} />}

            {currentSection === 8 && <MysteryGift onNext={nextSection} />}

            {currentSection === 9 && (
              <FinalScreen onRestart={() => navigateTo(0)} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
