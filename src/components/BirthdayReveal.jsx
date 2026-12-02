import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import CuteKitten from './CuteKitten';
import confetti from 'canvas-confetti';
import { Mail } from 'lucide-react';

export default function BirthdayReveal({ onNext }) {
  // Fire celebratory confetti on mount
  useEffect(() => {
    const end = Date.now() + 2.5 * 1000;
    const colors = ['#FF70C8', '#FFD76A', '#38BDF8', '#FFF8FF', '#A855F7'];
    let rafId = null;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const triggerMoreConfetti = () => {
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FF70C8', '#FFD76A', '#38BDF8', '#FFF8FF']
    });
  };

  return (
    <div className="section-wrapper">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-panel content-box"
        style={{
          padding: '45px 24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Decorative Golden Garland Ribbons */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '6px',
            background: 'linear-gradient(90deg, #FF70C8, #FFD76A, #38BDF8, #FF70C8)',
            boxShadow: '0 0 15px #FF70C8'
          }}
        />

        {/* Kitten wearing Birthday Hat */}
        <div style={{ marginBottom: '16px' }}>
          <CuteKitten
            withHat={true}
            accessory="heart"
            size={185}
            textBubble="Happy 20th Birthday Abhiiluuu! 🎉"
            onClick={triggerMoreConfetti}
          />
        </div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-cursive text-pink-glow"
          style={{
            fontSize: 'clamp(2.4rem, 6vw, 4rem)',
            lineHeight: 1.2,
            marginBottom: '10px'
          }}
        >
          Yay! Happy 20th Birthday Abhiiii!
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="text-gold-glow"
          style={{
            fontSize: 'clamp(1.15rem, 2.8vw, 1.6rem)',
            fontWeight: 700,
            marginBottom: '18px'
          }}
        >
          Finally 20 ah! Welcome to your twenties diii!
        </motion.h2>

        {/* Tanglish Birthday Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            maxWidth: '580px',
            margin: '0 auto 32px',
            fontSize: '1.05rem',
            color: 'rgba(255, 248, 255, 0.9)',
            lineHeight: 1.6
          }}
        >
          <p style={{ marginBottom: '8px' }}>
            Today is all about celebrating the wonderful, caring, silent and funny human you are.
          </p>
          <p style={{ fontStyle: 'italic', color: '#FFD76A' }}>
            "Unakku indha year romba special ah, unforgettable memories full ah irukkanum diii! 🌟"
          </p>
        </motion.div>

        {/* Button to Open Letter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.75 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-primary animate-pulse-glow"
            style={{
              fontSize: '1.2rem',
              padding: '16px 38px',
              cursor: 'pointer'
            }}
          >
            <Mail size={22} color="#FFD76A" />
            <span>Open Your Birthday Letter 💌</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}
