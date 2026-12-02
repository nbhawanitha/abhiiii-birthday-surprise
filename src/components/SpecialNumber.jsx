import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Moon, Star, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SpecialNumber({ onNext, hasCounted = false, onCountComplete }) {
  const [count, setCount] = useState(hasCounted ? 20 : 1);
  const [flipped, setFlipped] = useState(false);
  const onCountCompleteRef = useRef(onCountComplete);

  useEffect(() => {
    onCountCompleteRef.current = onCountComplete;
  }, [onCountComplete]);

  useEffect(() => {
    if (hasCounted) {
      return;
    }

    let current = 1;
    let timerId = null;

    const scheduleNext = () => {
      current += 1;
      setCount(current);

      if (current >= 20) {
        if (onCountCompleteRef.current) onCountCompleteRef.current();
        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.5 },
          colors: ['#FFD76A', '#FF70C8', '#FFF8FF']
        });
      } else {
        // Fast start then gentle deceleration to build anticipation
        const delay = current < 12 ? 65 : current < 16 ? 90 : current < 18 ? 130 : 190;
        timerId = setTimeout(scheduleNext, delay);
      }
    };

    // Start counting shortly after mounting
    timerId = setTimeout(scheduleNext, 250);

    return () => clearTimeout(timerId);
  }, [hasCounted]);

  const handleCardClick = () => {
    setFlipped(!flipped);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.5 },
      colors: ['#FFD76A', '#FF70C8', '#FFF8FF']
    });
  };

  const tens = Math.floor(count / 10);
  const units = count % 10;

  return (
    <div className="section-wrapper">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-panel content-box"
        style={{
          padding: '45px 24px',
          textAlign: 'center',
          position: 'relative'
        }}
      >
        {/* Decorative Golden Stars & Moon Animations */}
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.15, 1]
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            top: '25px',
            left: '25px',
            color: '#FFD76A',
            filter: 'drop-shadow(0 0 10px #FFD76A)'
          }}
        >
          <Moon size={36} fill="#FFD76A" />
        </motion.div>

        <motion.div
          animate={{
            scale: [0.8, 1.3, 0.8],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '25px',
            right: '25px',
            color: '#FFD76A',
            filter: 'drop-shadow(0 0 8px #FFD76A)'
          }}
        >
          <Star size={34} fill="#FFD76A" />
        </motion.div>

        {/* Heading */}
        <h2
          className="font-cursive text-gold-glow"
          style={{
            fontSize: 'clamp(2.4rem, 5.5vw, 3.6rem)',
            marginBottom: '10px'
          }}
        >
          A Special Number ✨
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
            color: '#FF70C8',
            fontWeight: 600,
            marginBottom: '32px'
          }}
        >
          Let's see how many wonderful years you've collected!
        </p>

        {/* Flip-Number Cards Showing animated count up to 20 */}
        <div
          onClick={handleCardClick}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '20px',
            marginBottom: '32px',
            cursor: 'pointer'
          }}
        >
          {/* Card Tens */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            whileTap={{ scale: 0.95 }}
            animate={{ rotateY: flipped ? 360 : 0 }}
            transition={{ duration: 0.7 }}
            className="glass-card"
            style={{
              width: 'clamp(100px, 25vw, 150px)',
              height: 'clamp(140px, 32vw, 200px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '24px',
              border: '2px solid rgba(255, 215, 106, 0.5)',
              boxShadow: '0 0 35px rgba(255, 215, 106, 0.35), inset 0 0 20px rgba(255, 112, 200, 0.2)',
              background: 'linear-gradient(145deg, rgba(40, 32, 91, 0.8) 0%, rgba(18, 16, 58, 0.9) 100%)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Split line for flip-clock style */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: 0,
                right: 0,
                height: '2px',
                background: 'rgba(8, 11, 53, 0.8)',
                zIndex: 2
              }}
            />
            <span
              style={{
                fontSize: 'clamp(4.5rem, 12vw, 7.5rem)',
                fontWeight: 800,
                fontFamily: 'var(--font-main)',
                background: 'linear-gradient(180deg, #FFF8FF 20%, #FFD76A 60%, #FF70C8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 4px 15px rgba(255, 215, 106, 0.5))',
                lineHeight: 1
              }}
            >
              {tens}
            </span>
          </motion.div>

          {/* Card Units */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            animate={{ rotateY: flipped ? 360 : 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="glass-card"
            style={{
              width: 'clamp(100px, 25vw, 150px)',
              height: 'clamp(140px, 32vw, 200px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '24px',
              border: '2px solid rgba(255, 112, 200, 0.5)',
              boxShadow: '0 0 35px rgba(255, 112, 200, 0.35), inset 0 0 20px rgba(255, 215, 106, 0.2)',
              background: 'linear-gradient(145deg, rgba(40, 32, 91, 0.8) 0%, rgba(18, 16, 58, 0.9) 100%)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Split line */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: 0,
                right: 0,
                height: '2px',
                background: 'rgba(8, 11, 53, 0.8)',
                zIndex: 2
              }}
            />
            <span
              style={{
                fontSize: 'clamp(4.5rem, 12vw, 7.5rem)',
                fontWeight: 800,
                fontFamily: 'var(--font-main)',
                background: 'linear-gradient(180deg, #FFF8FF 20%, #FF70C8 60%, #FFD76A 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 4px 15px rgba(255, 112, 200, 0.5))',
                lineHeight: 1
              }}
            >
              {units}
            </span>
          </motion.div>
        </div>

        {/* Informative Tap Hint */}
        <p style={{ fontSize: '0.85rem', color: 'rgba(255, 215, 106, 0.7)', marginBottom: '20px' }}>
          ✨ Tap the cards to spin them with sparkles!
        </p>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ maxWidth: '580px', margin: '0 auto 28px' }}
        >
          <p
            style={{
              fontSize: 'clamp(1.2rem, 2.8vw, 1.55rem)',
              fontWeight: 700,
              color: '#FFF8FF',
              marginBottom: '10px'
            }}
          >
            20 years of being beautiful, cute and amazing!
          </p>
          <p
            style={{
              fontSize: '1.05rem',
              color: '#FF70C8',
              fontStyle: 'italic'
            }}
          >
            "Finally 20 ah! Welcome to your twenties diii! Time flies, but you remain the cutest!"
          </p>
        </motion.div>

        {/* Button to Next Section */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="btn-primary"
        >
          <span>Discover 12 Things I Love About You</span>
          <ArrowRight size={18} />
        </motion.button>
      </motion.div>
    </div>
  );
}
