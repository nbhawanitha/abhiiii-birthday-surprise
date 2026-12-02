import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LOVE_CARDS } from '../data/birthdayData';
import {
  Smile,
  HeartHandshake,
  Sparkles,
  Laugh,
  Flower2,
  Trophy,
  Utensils,
  Moon,
  Heart,
  Crown,
  SunMedium,
  Gift,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';

const iconMap = {
  Smile,
  HeartHandshake,
  Sparkles,
  Laugh,
  Flower2,
  Trophy,
  Utensils,
  Moon,
  Heart,
  Crown,
  SunMedium,
  Gift
};

export default function LoveCards({ onNext }) {
  const [flippedCards, setFlippedCards] = useState({});

  const handleCardClick = (id) => {
    const isNowFlipped = !flippedCards[id];
    const newFlipped = { ...flippedCards, [id]: isNowFlipped };
    setFlippedCards(newFlipped);

    // If all 12 are flipped, celebrate!
    const count = Object.values(newFlipped).filter(Boolean).length;
    if (count === 12 && isNowFlipped) {
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#FF70C8', '#FFD76A', '#38BDF8', '#FFF8FF']
      });
    }
  };

  const flippedCount = Object.values(flippedCards).filter(Boolean).length;

  return (
    <div className="section-wrapper">
      <div className="content-box" style={{ maxWidth: '1050px' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2
            className="font-cursive text-pink-glow"
            style={{
              fontSize: 'clamp(2.3rem, 5.5vw, 3.5rem)',
              marginBottom: '10px'
            }}
          >
            12 Things I Love About You
          </h2>
          <p
            style={{
              fontSize: 'clamp(1.05rem, 2.2vw, 1.25rem)',
              color: '#FFD76A',
              fontWeight: 600,
              marginBottom: '14px'
            }}
          >
            Chinna chinna things dhaan unna special aakudhu!
          </p>

          {/* Progress Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 18px',
              background: 'rgba(255, 112, 200, 0.15)',
              borderRadius: '9999px',
              border: '1px solid rgba(255, 112, 200, 0.35)',
              fontSize: '0.9rem',
              color: '#FFF8FF',
              fontWeight: 600
            }}
          >
            <Sparkles size={16} color="#FFD76A" />
            <span>
              Discovered: {flippedCount} / {LOVE_CARDS.length} things
            </span>
            {flippedCount === 12 && <CheckCircle2 size={16} color="#34D399" />}
          </div>
        </div>

        {/* 12 Flip Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '18px',
            marginBottom: '38px',
            perspective: '1000px'
          }}
        >
          {LOVE_CARDS.map((card) => {
            const IconComponent = iconMap[card.icon] || Sparkles;
            const isFlipped = !!flippedCards[card.id];

            return (
              <div
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                style={{
                  height: '220px',
                  cursor: 'pointer',
                  perspective: '1000px'
                }}
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
                  style={{
                    width: '100%',
                    height: '100%',
                    position: 'relative',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  {/* FRONT SIDE */}
                  <div
                    className="glass-card"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '20px',
                      textAlign: 'center',
                      borderRadius: '20px',
                      background:
                        'linear-gradient(145deg, rgba(32, 26, 74, 0.75) 0%, rgba(18, 16, 58, 0.85) 100%)',
                      border: '1px solid rgba(255, 215, 106, 0.25)'
                    }}
                  >
                    {/* Badge number */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        background: 'rgba(255, 112, 200, 0.25)',
                        border: '1px solid #FF70C8',
                        color: '#FFF8FF',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {card.id}
                    </div>

                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${card.color}33 0%, transparent 70%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '14px'
                      }}
                    >
                      <IconComponent size={28} color={card.color} />
                    </div>

                    <h3
                      style={{
                        fontSize: '1.08rem',
                        fontWeight: 600,
                        color: '#FFF8FF',
                        marginBottom: '8px',
                        lineHeight: 1.3
                      }}
                    >
                      {card.title}
                    </h3>

                    <span
                      style={{
                        fontSize: '0.75rem',
                        color: '#FFD76A',
                        opacity: 0.85,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <span>Tap to reveal</span> ✨
                    </span>
                  </div>

                  {/* BACK SIDE */}
                  <div
                    className="glass-card"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '20px',
                      textAlign: 'center',
                      borderRadius: '20px',
                      background: `linear-gradient(145deg, rgba(40, 32, 91, 0.95) 0%, ${card.color}22 100%)`,
                      border: `1.5px solid ${card.color}88`,
                      boxShadow: `0 0 25px ${card.color}33`
                    }}
                  >
                    <IconComponent size={22} color={card.color} style={{ marginBottom: '8px' }} />

                    <h4
                      style={{
                        fontSize: '0.92rem',
                        fontWeight: 700,
                        color: '#FFF8FF',
                        marginBottom: '8px'
                      }}
                    >
                      {card.title}
                    </h4>

                    <p
                      style={{
                        fontSize: '0.85rem',
                        color: '#FFD76A',
                        lineHeight: 1.45,
                        fontStyle: 'italic'
                      }}
                    >
                      "{card.tanglish}"
                    </p>

                    <span
                      style={{
                        position: 'absolute',
                        bottom: '8px',
                        fontSize: '0.7rem',
                        color: 'rgba(255, 255, 255, 0.5)'
                      }}
                    >
                      Tap again to flip back
                    </span>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Bottom Action */}
        <div style={{ textAlign: 'center' }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-primary"
          >
            <span>Next: Pop the Balloons 🎈</span>
            <ArrowRight size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
