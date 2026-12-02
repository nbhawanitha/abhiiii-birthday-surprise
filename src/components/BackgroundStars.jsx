import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STARS = Array.from({ length: 65 }).map((_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1.5,
  delay: Math.random() * 4,
  duration: Math.random() * 3 + 2,
  opacity: Math.random() * 0.7 + 0.3
}));

const FLOATING_HEARTS = Array.from({ length: 16 }).map((_, i) => ({
  id: i,
  x: Math.random() * 96 + 2,
  delay: Math.random() * 10,
  duration: Math.random() * 8 + 10,
  size: Math.random() * 18 + 14,
  color: i % 3 === 0 ? '#FF70C8' : i % 3 === 1 ? '#FFD76A' : '#A78BFA'
}));

export default function BackgroundStars({ isDecorated }) {

  return (
    <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {/* Deep Midnight Navy & Violet Nebula Gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 20%, #1e174a 0%, #0d0f36 50%, #060824 100%)'
        }}
      />

      {/* Nebula glowing blobs */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '15%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 112, 200, 0.15) 0%, rgba(40, 32, 91, 0) 70%)',
          filter: 'blur(60px)'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 215, 106, 0.12) 0%, rgba(40, 32, 91, 0) 70%)',
          filter: 'blur(50px)'
        }}
      />

      {/* Crescent Moon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        style={{
          position: 'absolute',
          top: '35px',
          right: '5%',
          width: '65px',
          height: '65px',
          borderRadius: '50%',
          boxShadow: '10px 10px 0 0 #FFD76A',
          filter: 'drop-shadow(0 0 15px rgba(255, 215, 106, 0.75))',
          transform: 'rotate(-25deg)',
          zIndex: 1
        }}
      />

      {/* Golden Twinkling Stars */}
      {STARS.map((star) => (
        <div
          key={star.id}
          style={{
            position: 'absolute',
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            borderRadius: '50%',
            backgroundColor: '#FFD76A',
            opacity: star.opacity,
            boxShadow: star.size > 2.8 ? '0 0 8px #FFD76A, 0 0 14px #FFF8FF' : '0 0 4px #FFD76A',
            animation: `twinkle ${star.duration}s infinite ease-in-out`,
            animationDelay: `${star.delay}s`
          }}
        />
      ))}

      {/* Floating Gentle Hearts in the background */}
      {FLOATING_HEARTS.map((heart) => (
        <div
          key={heart.id}
          className="animate-float-up"
          style={{
            position: 'absolute',
            left: `${heart.x}%`,
            fontSize: `${heart.size}px`,
            color: heart.color,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            opacity: 0.6,
            filter: 'drop-shadow(0 0 6px rgba(255, 112, 200, 0.5))'
          }}
        >
          {heart.id % 2 === 0 ? '💗' : '✨'}
        </div>
      ))}

      {/* Extra Magical Decorations when "Let's Decorate" is triggered */}
      <AnimatePresence>
        {isDecorated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            style={{ position: 'absolute', inset: 0 }}
          >
            {/* Hanging fairy light garland at top */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'space-around',
                padding: '8px 12px',
                zIndex: 2
              }}
            >
              {Array.from({ length: 18 }).map((_, idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    opacity: [0.4, 1, 0.4],
                    scale: [0.9, 1.25, 0.9]
                  }}
                  transition={{
                    duration: 1.8 + (idx % 4) * 0.4,
                    repeat: Infinity,
                    delay: idx * 0.15
                  }}
                  style={{
                    width: '12px',
                    height: '16px',
                    borderRadius: '50% 50% 60% 60%',
                    backgroundColor: idx % 3 === 0 ? '#FF70C8' : idx % 3 === 1 ? '#FFD76A' : '#60A5FA',
                    boxShadow:
                      idx % 3 === 0
                        ? '0 0 14px #FF70C8, 0 0 24px #FF70C8'
                        : idx % 3 === 1
                        ? '0 0 14px #FFD76A, 0 0 24px #FFD76A'
                        : '0 0 14px #60A5FA, 0 0 24px #60A5FA'
                  }}
                />
              ))}
            </div>

            {/* Glowing fairy dust streams */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(circle at 50% 30%, rgba(255, 112, 200, 0.12) 0%, transparent 60%), radial-gradient(circle at 20% 70%, rgba(255, 215, 106, 0.12) 0%, transparent 50%)'
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
