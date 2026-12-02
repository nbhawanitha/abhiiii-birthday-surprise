import React from 'react';
import { motion } from 'framer-motion';
import { Gift, ArrowRight } from 'lucide-react';

export default function MysteryGift({ onNext }) {
  return (
    <div className="section-wrapper">
      <div className="content-box" style={{ maxWidth: '800px', textAlign: 'center' }}>
        {/* Header */}
        <h2
          className="font-cursive text-pink-glow"
          style={{
            fontSize: 'clamp(2.4rem, 5.5vw, 3.6rem)',
            marginBottom: '8px'
          }}
        >
          One Last Thing For You... ✨
        </h2>
        <p
          style={{
            fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
            color: '#FFD76A',
            fontWeight: 600,
            marginBottom: '36px'
          }}
        >
          A brand-new interactive surprise is reserved here!
        </p>

        {/* Clean Interactive Surprise Placeholder Card */}
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="glass-panel"
          style={{
            padding: 'clamp(32px, 6vw, 48px) 24px',
            maxWidth: '680px',
            margin: '0 auto 36px',
            border: '2px dashed rgba(255, 112, 200, 0.45)',
            boxShadow:
              '0 15px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 112, 200, 0.2)',
            background:
              'linear-gradient(160deg, rgba(28, 24, 76, 0.8) 0%, rgba(18, 16, 58, 0.9) 100%)',
            borderRadius: '24px',
            position: 'relative'
          }}
        >
          {/* Glowing Animated Icon */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 4, -4, 0]
            }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255, 112, 200, 0.3) 0%, rgba(40, 32, 91, 0.6) 70%)',
              border: '1.5px solid #FF70C8',
              boxShadow: '0 0 25px rgba(255, 112, 200, 0.45)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px'
            }}
          >
            <Gift size={38} color="#FFD76A" />
          </motion.div>

          <h3
            className="font-cursive text-gold-glow"
            style={{
              fontSize: 'clamp(2rem, 4.5vw, 2.8rem)',
              marginBottom: '12px'
            }}
          >
            ✨ Interactive Surprise Spot ✨
          </h3>

          <p
            style={{
              fontSize: 'clamp(1rem, 2.2vw, 1.15rem)',
              color: '#FFF8FF',
              lineHeight: 1.7,
              marginBottom: '16px',
              maxWidth: '520px',
              margin: '0 auto 16px'
            }}
          >
            This special space is ready and reserved for a brand-new interactive birthday surprise being created especially for <strong>Abhiiii</strong>.
          </p>

          <p
            style={{
              fontSize: '1rem',
              color: '#FF70C8',
              fontStyle: 'italic',
              fontWeight: 600
            }}
          >
            "Indha surprise seekiram unakku reveal aagum diii! Stay tuned! 💖"
          </p>
        </motion.div>

        {/* Action Button to Next Section */}
        <div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-primary"
          >
            <span>Final Message From My Heart ❤️</span>
            <ArrowRight size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
