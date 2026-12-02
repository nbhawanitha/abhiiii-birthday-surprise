import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BALLOONS_DATA } from '../data/birthdayData';
import { Sparkles, RefreshCw, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BalloonGame({ onNext }) {
  const [poppedBalloons, setPoppedBalloons] = useState({});
  const [activeMessage, setActiveMessage] = useState(null);
  const audioCtxRef = useRef(null);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Play subtle cute bubble pop tone via Web Audio API
  const playPopSound = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioContext();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch {
      // Audio fallback
    }
  };

  const handlePop = (balloon) => {
    if (poppedBalloons[balloon.id]) {
      // Already popped, show message again
      setActiveMessage(balloon);
      return;
    }

    playPopSound();

    setPoppedBalloons((prev) => ({ ...prev, [balloon.id]: true }));
    setActiveMessage(balloon);

    // Mini confetti burst for each balloon
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { y: 0.55 },
      colors: [balloon.color, '#FFF8FF', '#FFD76A']
    });
  };

  const resetBalloons = () => {
    setPoppedBalloons({});
    setActiveMessage(null);
  };

  const poppedCount = Object.keys(poppedBalloons).length;

  return (
    <div className="section-wrapper">
      <div className="content-box" style={{ maxWidth: '900px', textAlign: 'center' }}>
        {/* Header */}
        <h2
          className="font-cursive text-pink-glow"
          style={{
            fontSize: 'clamp(2.4rem, 5.5vw, 3.6rem)',
            marginBottom: '10px'
          }}
        >
          Pop the Balloons 🎈
        </h2>
        <p
          style={{
            fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
            color: '#FFD76A',
            fontWeight: 600,
            marginBottom: '16px'
          }}
        >
          Tap each balloon to discover what I think about you!
        </p>

        {/* Counter */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 18px',
            background: 'rgba(255, 112, 200, 0.15)',
            borderRadius: '9999px',
            border: '1px solid rgba(255, 112, 200, 0.3)',
            fontSize: '0.9rem',
            color: '#FFF8FF',
            marginBottom: '36px'
          }}
        >
          <span>Balloons popped: {poppedCount} / {BALLOONS_DATA.length}</span>
          {poppedCount === BALLOONS_DATA.length && <Sparkles size={16} color="#FFD76A" />}
        </div>

        {/* Balloons Area */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 'clamp(14px, 3vw, 28px)',
            minHeight: '260px',
            marginBottom: '36px',
            padding: '20px 10px'
          }}
        >
          {BALLOONS_DATA.map((balloon, index) => {
            const isPopped = !!poppedBalloons[balloon.id];

            return (
              <div
                key={balloon.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  cursor: 'pointer',
                  userSelect: 'none'
                }}
                onClick={() => handlePop(balloon)}
              >
                <AnimatePresence mode="wait">
                  {!isPopped ? (
                    <motion.div
                      key="balloon"
                      whileHover={{ scale: 1.12, y: -8 }}
                      whileTap={{ scale: 0.9 }}
                      animate={{
                        y: [0, -14, 0],
                        rotate: [index % 2 === 0 ? -3 : 3, index % 2 === 0 ? 3 : -3, index % 2 === 0 ? -3 : 3]
                      }}
                      transition={{
                        duration: 3 + (index % 3) * 0.5,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center'
                      }}
                    >
                      {/* Balloon Shape */}
                      <div
                        style={{
                          width: '84px',
                          height: '106px',
                          borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
                          background: `radial-gradient(circle at 35% 30%, #FFF8FF 0%, ${balloon.color} 45%, ${balloon.accent} 100%)`,
                          boxShadow: `0 10px 24px ${balloon.color}55, inset -4px -6px 12px rgba(0,0,0,0.25)`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'relative'
                        }}
                      >
                        {/* Shimmer reflection */}
                        <div
                          style={{
                            position: 'absolute',
                            top: '14px',
                            left: '18px',
                            width: '18px',
                            height: '10px',
                            borderRadius: '50%',
                            background: 'rgba(255, 255, 255, 0.75)',
                            transform: 'rotate(-35deg)'
                          }}
                        />
                        <span
                          style={{
                            color: '#FFF8FF',
                            fontWeight: 700,
                            fontSize: '0.82rem',
                            textShadow: '0 1px 4px rgba(0,0,0,0.6)'
                          }}
                        >
                          {balloon.label}
                        </span>
                      </div>

                      {/* Balloon Knot */}
                      <div
                        style={{
                          width: '10px',
                          height: '8px',
                          background: balloon.accent,
                          clipPath: 'polygon(0 0, 100% 0, 70% 100%, 30% 100%)',
                          marginTop: '-1px'
                        }}
                      />

                      {/* Balloon String */}
                      <svg width="20" height="45" viewBox="0 0 20 45" fill="none">
                        <path
                          d="M 10 0 Q 5 15, 12 25 T 10 45"
                          stroke="rgba(255, 255, 255, 0.45)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </motion.div>
                  ) : (
                    /* Popped State */
                    <motion.div
                      key="popped"
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      style={{
                        width: '84px',
                        height: '150px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        style={{
                          width: '54px',
                          height: '54px',
                          borderRadius: '50%',
                          background: `radial-gradient(circle, ${balloon.color}44 0%, transparent 70%)`,
                          border: `1.5px solid ${balloon.color}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '24px'
                        }}
                      >
                        💖
                      </motion.div>
                      <span
                        style={{
                          fontSize: '0.78rem',
                          color: balloon.color,
                          fontWeight: 600,
                          marginTop: '8px'
                        }}
                      >
                        Revealed!
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Revealed Message Card Display */}
        <AnimatePresence>
          {activeMessage && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card"
              style={{
                maxWidth: '620px',
                margin: '0 auto 30px',
                padding: '24px',
                border: `1.5px solid ${activeMessage.color}`,
                boxShadow: `0 0 30px ${activeMessage.color}44`,
                background: 'linear-gradient(145deg, rgba(32, 26, 74, 0.9) 0%, rgba(18, 16, 58, 0.95) 100%)'
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: activeMessage.color,
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  marginBottom: '8px'
                }}
              >
                <span>About {activeMessage.label}</span>
                <Sparkles size={16} />
              </div>

              <p
                style={{
                  fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)',
                  color: '#FFF8FF',
                  fontWeight: 600,
                  lineHeight: 1.5,
                  marginBottom: '10px'
                }}
              >
                "{activeMessage.message}"
              </p>

              <span style={{ fontSize: '0.85rem', color: '#FFD76A', fontStyle: 'italic' }}>
                Tap other balloons to unlock all sweet thoughts!
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          {poppedCount > 0 && (
            <button
              onClick={resetBalloons}
              className="btn-outline"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              <RefreshCw size={16} />
              <span>Reset Balloons</span>
            </button>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-primary"
          >
            <span>Our Little Memories 📷</span>
            <ArrowRight size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
