import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import CuteKitten from './CuteKitten';
import { Sparkles } from 'lucide-react';

export default function Welcome({ onDecorate, isDecorated, onNext }) {
  const handleDecorateClick = () => {
    onDecorate();

    // Trigger sweet sparkle confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF70C8', '#FFD76A', '#FFF8FF', '#A855F7']
    });
  };

  return (
    <div className="section-wrapper">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="glass-panel content-box"
        style={{
          padding: '40px 24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle decorative glow orb behind */}
        <div
          style={{
            position: 'absolute',
            top: '20%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '280px',
            height: '280px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 112, 200, 0.25) 0%, transparent 70%)',
            filter: 'blur(40px)',
            pointerEvents: 'none'
          }}
        />

        {/* Cute Animated Kitten inside Card */}
        <div style={{ marginBottom: '20px' }}>
          <CuteKitten
            withHat={isDecorated}
            accessory="flower"
            size={170}
          />
        </div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-cursive text-pink-glow"
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 3.8rem)',
            marginBottom: '12px',
            lineHeight: 1.2
          }}
        >
          Hello Abhiiii! 💗
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          style={{
            fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)',
            color: '#FFD76A',
            fontWeight: 600,
            marginBottom: '16px'
          }}
        >
          I made this little world especially for you!
        </motion.p>

        {/* Additional Text & Tanglish Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            fontSize: '1.05rem',
            color: 'rgba(255, 248, 255, 0.9)',
            lineHeight: 1.6,
            maxWidth: '560px',
            margin: '0 auto 28px'
          }}
        >
          <p style={{ marginBottom: '8px' }}>
            Today is your special day! But wait... this place is missing a little magic.
          </p>
          <p style={{ fontStyle: 'italic', color: '#FF70C8', fontSize: '1rem' }}>
            "Innaiku un special day diii! Let's bring all the stars and magic to life!"
          </p>
        </motion.div>

        {/* Decorate Button or Next Section Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.75 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '14px'
          }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDecorateClick}
            className="btn-primary animate-pulse-glow"
            style={{
              fontSize: '1.15rem',
              padding: '16px 36px',
              cursor: 'pointer'
            }}
          >
            <Sparkles size={20} color="#FFD76A" />
            <span>{isDecorated ? '✨ Magic Activated!' : "✨ Let's Decorate"}</span>
          </motion.button>

          {isDecorated && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onNext}
              className="btn-gold"
              style={{
                fontSize: '1rem',
                padding: '12px 28px',
                borderRadius: '9999px',
                cursor: 'pointer',
                border: 'none',
                marginTop: '4px'
              }}
            >
              Continue to Your Special Number ➔
            </motion.button>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
