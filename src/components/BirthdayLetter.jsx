import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LETTER_CONTENT } from '../data/birthdayData';
import { FastForward, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BirthdayLetter({ onNext }) {
  const [displayedLength, setDisplayedLength] = useState(0);
  const isTypingDone = displayedLength >= LETTER_CONTENT.length;

  useEffect(() => {
    if (displayedLength < LETTER_CONTENT.length) {
      const timer = setTimeout(() => {
        // Type 2 characters at a time for smooth readability
        setDisplayedLength((prev) => Math.min(prev + 2, LETTER_CONTENT.length));
      }, 16);
      return () => clearTimeout(timer);
    }
  }, [displayedLength]);

  const handleSkipTyping = () => {
    setDisplayedLength(LETTER_CONTENT.length);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#FF70C8', '#FFD76A', '#FFF8FF']
    });
  };

  return (
    <div className="section-wrapper">
      <div className="content-box" style={{ maxWidth: '780px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2
            className="font-cursive text-pink-glow"
            style={{
              fontSize: 'clamp(2.4rem, 5.5vw, 3.6rem)',
              marginBottom: '6px'
            }}
          >
            My Dear Abhiiii ❤️
          </h2>
          <p style={{ color: '#FFD76A', fontWeight: 600, fontSize: '1rem' }}>
            A heartfelt letter from Bow to Abhiiluuu
          </p>
        </div>

        {/* Letter Card with typing effect */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass-panel"
          style={{
            padding: 'clamp(24px, 5vw, 42px)',
            background:
              'linear-gradient(160deg, rgba(28, 24, 76, 0.85) 0%, rgba(18, 16, 58, 0.95) 100%)',
            border: '1.5px solid rgba(255, 112, 200, 0.35)',
            boxShadow:
              '0 15px 45px rgba(0, 0, 0, 0.65), 0 0 30px rgba(255, 112, 200, 0.2)',
            position: 'relative',
            borderRadius: '24px',
            marginBottom: '28px'
          }}
        >
          {/* Golden Seal Badge */}
          <div
            style={{
              position: 'absolute',
              top: '18px',
              right: '24px',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #FFD76A 0%, #D97706 100%)',
              boxShadow: '0 0 15px rgba(255, 215, 106, 0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#080B35',
              fontWeight: 800,
              fontSize: '18px'
            }}
            title="Sealed with Love"
          >
            💌
          </div>

          {/* Letter Body Text */}
          <div
            style={{
              fontFamily: 'var(--font-main)',
              fontSize: 'clamp(1rem, 2.2vw, 1.15rem)',
              lineHeight: 1.85,
              color: '#FFF8FF',
              whiteSpace: 'pre-wrap',
              minHeight: '280px'
            }}
          >
            {LETTER_CONTENT.slice(0, displayedLength)}

            {/* Blinking typing cursor */}
            {!isTypingDone && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                style={{
                  display: 'inline-block',
                  width: '3px',
                  height: '1.2em',
                  background: '#FF70C8',
                  marginLeft: '4px',
                  verticalAlign: 'text-bottom'
                }}
              />
            )}
          </div>

          {/* Skip / Complete Typing Option */}
          {!isTypingDone && (
            <div style={{ textAlign: 'right', marginTop: '16px' }}>
              <button
                onClick={handleSkipTyping}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#FFD76A',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  opacity: 0.85
                }}
              >
                <FastForward size={14} />
                <span>Read Full Letter</span>
              </button>
            </div>
          )}
        </motion.div>

        {/* Action Button to Next Section */}
        <div style={{ textAlign: 'center' }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-primary"
          >
            <span>One Last Surprise For You... 🎁</span>
            <ArrowRight size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
