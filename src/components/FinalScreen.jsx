import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CuteKitten from './CuteKitten';
import confetti from 'canvas-confetti';
import { Heart, RotateCcw } from 'lucide-react';

export default function FinalScreen({ onRestart }) {
  const [hugSent, setHugSent] = useState(false);

  const handleSendHug = () => {
    setHugSent(true);
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#FF70C8', '#FFD76A', '#38BDF8', '#FFF8FF']
    });

    setTimeout(() => {
      setHugSent(false);
    }, 2500);
  };

  return (
    <div className="section-wrapper">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-panel content-box"
        style={{
          padding: 'clamp(32px, 6vw, 50px) 24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Cute Kitten */}
        <div style={{ marginBottom: '18px' }}>
          <CuteKitten
            withHat={true}
            accessory="flower"
            size={180}
            textBubble="Thank you for being my Abhiiluuu! 🌸"
            onClick={handleSendHug}
          />
        </div>

        {/* Heading */}
        <h1
          className="font-cursive text-pink-glow"
          style={{
            fontSize: 'clamp(2.4rem, 6vw, 3.8rem)',
            lineHeight: 1.2,
            marginBottom: '16px'
          }}
        >
          Thank You For Being In My Life!
        </h1>

        {/* Message Card */}
        <div
          className="glass-card"
          style={{
            maxWidth: '620px',
            margin: '0 auto 28px',
            padding: '28px 24px',
            lineHeight: 1.8,
            fontSize: 'clamp(1.05rem, 2.3vw, 1.2rem)',
            color: '#FFF8FF',
            background: 'rgba(28, 24, 76, 0.75)',
            border: '1.5px solid rgba(255, 112, 200, 0.35)',
            boxShadow: '0 8px 30px rgba(0,0,0,0.45)'
          }}
        >
          <p style={{ marginBottom: '14px' }}>
            Hope this little birthday world made you smile today.
          </p>

          <p style={{ color: '#FFD76A', fontStyle: 'italic', marginBottom: '14px' }}>
            Unakku indha birthday romba special ah irukkanum.
          </p>

          <p style={{ fontWeight: 700, color: '#FF70C8', marginBottom: '14px' }}>
            Happy Birthday once again, Abhiiii!
          </p>

          <p style={{ marginBottom: '18px' }}>
            Keep smiling, keep shining.
          </p>

          <p
            className="font-handwriting"
            style={{
              fontSize: '1.6rem',
              color: '#FFD76A',
              fontWeight: 700
            }}
          >
            With love, Bow.
          </p>
        </div>

        {/* Ending Text */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            fontSize: 'clamp(1.2rem, 3vw, 1.7rem)',
            fontWeight: 800,
            color: '#FF70C8',
            textShadow: '0 0 20px rgba(255, 112, 200, 0.8)',
            marginBottom: '34px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span>Three years down, forever to go. ❤️</span>
        </motion.div>

        {/* Interaction Actions */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap'
          }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSendHug}
            className="btn-primary"
            style={{ fontSize: '1rem', padding: '12px 26px' }}
          >
            <Heart size={18} fill="#FFF8FF" />
            <span>{hugSent ? 'Virtual Hug Sent! 🤗' : 'Send Virtual Hug 🤗'}</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRestart}
            className="btn-outline"
            style={{ fontSize: '1rem', padding: '12px 26px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <RotateCcw size={18} />
            <span>Experience Again 🔄</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
