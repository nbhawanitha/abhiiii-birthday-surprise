import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Wind, ArrowRight } from 'lucide-react';

export default function BirthdayCake({ onCompleteWish, onNext }) {
  // State tracking which candles are blown out (20 candles, indexed 0 to 19)
  const [blownCandles, setBlownCandles] = useState(Array(20).fill(false));
  const [allBlown, setAllBlown] = useState(false);
  const audioCtxRef = useRef(null);
  const rafIdRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Soft puff sound effect via Web Audio API
  const playPuffSound = () => {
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

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.13);
    } catch {
      // Audio fallback
    }
  };

  const handleCandleClick = (index) => {
    if (blownCandles[index]) return;

    playPuffSound();

    const updated = [...blownCandles];
    updated[index] = true;
    setBlownCandles(updated);

    const count = updated.filter(Boolean).length;
    if (count === 20) {
      triggerAllBlownCelebration();
    }
  };

  const handleBlowAll = () => {
    playPuffSound();
    setBlownCandles(Array(20).fill(true));
    triggerAllBlownCelebration();
  };

  const triggerAllBlownCelebration = () => {
    setAllBlown(true);
    if (onCompleteWish) onCompleteWish();

    // Fireworks & confetti barrage
    const duration = 3.5 * 1000;
    const animationEnd = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FF70C8', '#FFD76A', '#FFF8FF']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#38BDF8', '#A855F7', '#FF70C8']
      });

      if (Date.now() < animationEnd) {
        rafIdRef.current = requestAnimationFrame(frame);
      }
    };
    rafIdRef.current = requestAnimationFrame(frame);
  };

  const blownCount = blownCandles.filter(Boolean).length;

  return (
    <div className="section-wrapper">
      <div className="content-box" style={{ maxWidth: '850px', textAlign: 'center' }}>
        {/* Header */}
        <h2
          className="font-cursive text-pink-glow"
          style={{
            fontSize: 'clamp(2.4rem, 5.5vw, 3.6rem)',
            marginBottom: '8px'
          }}
        >
          Make a Wish! 🎂
        </h2>
        <p
          style={{
            fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
            color: '#FFD76A',
            fontWeight: 600,
            marginBottom: '14px'
          }}
        >
          Tap each candle flame to blow it out.
        </p>

        {/* Tanglish prompt */}
        <p
          style={{
            fontSize: '0.98rem',
            color: 'rgba(255, 248, 255, 0.85)',
            fontStyle: 'italic',
            marginBottom: '22px'
          }}
        >
          "Kadavul kitta un special wish keludi... Then blow out all 20 candles!"
        </p>

        {/* Counter and quick blow button */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
            marginBottom: '30px',
            flexWrap: 'wrap'
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 18px',
              background: 'rgba(255, 112, 200, 0.15)',
              borderRadius: '9999px',
              border: '1px solid rgba(255, 112, 200, 0.3)',
              fontSize: '0.92rem',
              color: '#FFF8FF',
              fontWeight: 600
            }}
          >
            <span>Candles Blown: {blownCount} / 20</span>
            {allBlown && <Sparkles size={16} color="#FFD76A" />}
          </div>

          {!allBlown && (
            <button
              onClick={handleBlowAll}
              className="btn-outline"
              style={{
                fontSize: '0.85rem',
                padding: '6px 16px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Wind size={15} color="#FF70C8" />
              <span>Blow All Candles 💨</span>
            </button>
          )}
        </div>

        {/* Birthday Cake Container */}
        <div
          style={{
            position: 'relative',
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            margin: '0 auto 36px',
            userSelect: 'none'
          }}
        >
          {/* Candles Container - Two Rows of 10 Candles */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '-6px',
              zIndex: 10
            }}
          >
            {/* Row 1 (Back Row: 10 candles) */}
            <div
              style={{
                display: 'flex',
                gap: 'clamp(6px, 1.8vw, 16px)',
                justifyContent: 'center',
                transform: 'scale(0.92)'
              }}
            >
              {Array.from({ length: 10 }).map((_, i) => {
                const index = i;
                const isBlown = blownCandles[index];

                return (
                  <CandleItem
                    key={index}
                    index={index}
                    isBlown={isBlown}
                    onClick={() => handleCandleClick(index)}
                  />
                );
              })}
            </div>

            {/* Row 2 (Front Row: 10 candles) */}
            <div
              style={{
                display: 'flex',
                gap: 'clamp(6px, 1.8vw, 16px)',
                justifyContent: 'center'
              }}
            >
              {Array.from({ length: 10 }).map((_, i) => {
                const index = i + 10;
                const isBlown = blownCandles[index];

                return (
                  <CandleItem
                    key={index}
                    index={index}
                    isBlown={isBlown}
                    onClick={() => handleCandleClick(index)}
                  />
                );
              })}
            </div>
          </div>

          {/* CAKE LAYERS */}
          {/* Top Tier */}
          <div
            style={{
              width: 'clamp(260px, 60vw, 380px)',
              height: '55px',
              background: 'linear-gradient(180deg, #FFB7DC 0%, #FF70C8 100%)',
              borderRadius: '22px 22px 6px 6px',
              border: '2px solid rgba(255, 255, 255, 0.4)',
              boxShadow: '0 6px 20px rgba(255, 112, 200, 0.4), inset 0 4px 10px rgba(255, 255, 255, 0.5)',
              position: 'relative',
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'flex-start',
              paddingTop: '6px'
            }}
          >
            {/* White Cream Icing drips */}
            {Array.from({ length: 9 }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  width: '18px',
                  height: idx % 2 === 0 ? '22px' : '14px',
                  borderRadius: '0 0 10px 10px',
                  background: '#FFF8FF',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              />
            ))}
          </div>

          {/* Middle Frosting Ribbon */}
          <div
            style={{
              width: 'clamp(280px, 65vw, 420px)',
              height: '14px',
              background: 'linear-gradient(90deg, #FFD76A 0%, #F59E0B 50%, #FFD76A 100%)',
              borderRadius: '6px',
              boxShadow: '0 0 10px rgba(255, 215, 106, 0.6)',
              margin: '-2px 0'
            }}
          />

          {/* Bottom Tier */}
          <div
            style={{
              width: 'clamp(310px, 72vw, 470px)',
              height: '75px',
              background: 'linear-gradient(180deg, #FF70C8 0%, #D83196 60%, #9B22C4 100%)',
              borderRadius: '12px 12px 18px 18px',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 12px 30px rgba(0,0,0,0.5), 0 0 30px rgba(255, 112, 200, 0.35)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}
          >
            {/* Golden decorative piped pearls */}
            <div
              style={{
                display: 'flex',
                gap: '12px',
                alignItems: 'center'
              }}
            >
              {Array.from({ length: 11 }).map((_, idx) => (
                <div
                  key={idx}
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: '#FFD76A',
                    boxShadow: '0 0 8px #FFD76A'
                  }}
                />
              ))}
            </div>

            {/* "20" badge on cake body */}
            <div
              style={{
                position: 'absolute',
                background: 'rgba(8, 11, 53, 0.7)',
                padding: '4px 18px',
                borderRadius: '9999px',
                border: '1px solid #FFD76A',
                color: '#FFD76A',
                fontWeight: 800,
                fontSize: '1rem',
                letterSpacing: '1px',
                boxShadow: '0 0 14px rgba(255, 215, 106, 0.5)'
              }}
            >
              ABHIIII • 20
            </div>
          </div>

          {/* Plate / Cake Stand */}
          <div
            style={{
              width: 'clamp(340px, 80vw, 520px)',
              height: '18px',
              background: 'linear-gradient(180deg, #FFF8FF 0%, #D1D5DB 100%)',
              borderRadius: '9999px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
              marginTop: '-4px'
            }}
          />
        </div>

        {/* Celebration Banner when all 20 candles are blown */}
        <AnimatePresence>
          {allBlown && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="glass-panel"
              style={{
                padding: '24px',
                maxWidth: '560px',
                margin: '0 auto 28px',
                border: '2px solid #FFD76A',
                boxShadow: '0 0 35px rgba(255, 215, 106, 0.45)'
              }}
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{ fontSize: '38px', marginBottom: '8px' }}
              >
                🎉
              </motion.div>
              <h3
                className="font-cursive text-gold-glow"
                style={{ fontSize: '2.4rem', marginBottom: '8px' }}
              >
                Your wish is on its way! ✨
              </h3>
              <p
                style={{
                  fontSize: '1.05rem',
                  color: '#FFF8FF',
                  marginBottom: '18px',
                  fontStyle: 'italic'
                }}
              >
                "All 20 candles blown out! Un dreams ellame nija maaganum diii!"
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onNext}
                className="btn-primary animate-pulse-glow"
                style={{ fontSize: '1.1rem', padding: '14px 34px' }}
              >
                <span>Step into the Birthday Celebration! 🎈</span>
                <ArrowRight size={18} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Sub-component for individual candle with flame
function CandleItem({ index, isBlown, onClick }) {
  // Pastel candle colors
  const candleColors = ['#FF70C8', '#38BDF8', '#FFD76A', '#A855F7', '#34D399'];
  const color = candleColors[index % candleColors.length];

  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        cursor: isBlown ? 'default' : 'pointer',
        padding: '2px',
        position: 'relative'
      }}
      title={isBlown ? 'Candle blown out' : `Tap to blow candle #${index + 1}`}
    >
      {/* Flame or Smoke */}
      <div style={{ height: '22px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
        {!isBlown ? (
          <motion.div
            className="animate-flame"
            style={{
              width: '10px',
              height: '16px',
              borderRadius: '50% 50% 35% 35% / 60% 60% 40% 40%',
              background: 'radial-gradient(ellipse at 50% 70%, #FFF8FF 0%, #FFD76A 40%, #FF70C8 95%)',
              boxShadow: '0 0 10px #FFD76A, 0 0 18px #FF70C8',
              cursor: 'pointer'
            }}
          />
        ) : (
          <div
            className="animate-smoke"
            style={{
              fontSize: '12px',
              color: 'rgba(255, 255, 255, 0.6)',
              lineHeight: 1
            }}
          >
            💨
          </div>
        )}
      </div>

      {/* Candle Wick */}
      <div
        style={{
          width: '2px',
          height: '4px',
          background: isBlown ? '#6B7280' : '#1F2937'
        }}
      />

      {/* Candle Body */}
      <div
        style={{
          width: '10px',
          height: '32px',
          borderRadius: '3px 3px 0 0',
          background: `repeating-linear-gradient(45deg, ${color}, ${color} 4px, #FFF8FF 4px, #FFF8FF 8px)`,
          boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
          border: '1px solid rgba(255,255,255,0.4)'
        }}
      />
    </div>
  );
}
