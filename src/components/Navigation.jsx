import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation({
  currentSection,
  totalSections,
  onPrev,
  onNext
}) {
  const isFirst = currentSection === 0;
  const isLast = currentSection === totalSections - 1;
  const progressPercent = ((currentSection + 1) / totalSections) * 100;

  return (
    <>
      {/* Top Floating Ambient Progress Line */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'rgba(255, 255, 255, 0.08)',
          zIndex: 90
        }}
      >
        <motion.div
          initial={{ width: '10%' }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, #FF70C8 0%, #FFD76A 50%, #38BDF8 100%)',
            boxShadow: '0 0 12px #FF70C8'
          }}
        />
      </div>

      {/* Clean Dual Navigation Buttons: "← Previous" and "Next →" */}
      <div
        style={{
          position: 'fixed',
          bottom: '22px',
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 clamp(16px, 4vw, 42px)',
          pointerEvents: 'none',
          zIndex: 85
        }}
      >
        {/* Previous Button Container */}
        <div>
          <AnimatePresence>
            {!isFirst && (
              <motion.button
                key="prev-btn"
                initial={{ opacity: 0, x: -20, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                whileHover={{ scale: 1.06, x: -3 }}
                whileTap={{ scale: 0.94 }}
                onClick={onPrev}
                style={{
                  pointerEvents: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(18, 16, 58, 0.88)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1.5px solid rgba(255, 112, 200, 0.45)',
                  color: '#FFF8FF',
                  padding: '12px 24px',
                  borderRadius: '9999px',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  fontWeight: 600,
                  boxShadow:
                    '0 10px 25px rgba(0, 0, 0, 0.5), 0 0 20px rgba(255, 112, 200, 0.25)',
                  cursor: 'pointer',
                  userSelect: 'none'
                }}
              >
                ← Previous
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Next Button Container */}
        <div>
          <AnimatePresence>
            {!isLast && (
              <motion.button
                key="next-btn"
                initial={{ opacity: 0, x: 20, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                whileHover={{ scale: 1.06, x: 3 }}
                whileTap={{ scale: 0.94 }}
                onClick={onNext}
                className="btn-primary"
                style={{
                  pointerEvents: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 28px',
                  borderRadius: '9999px',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  fontWeight: 700,
                  boxShadow:
                    '0 0 25px rgba(255, 112, 200, 0.65), 0 8px 25px rgba(0, 0, 0, 0.4)',
                  cursor: 'pointer',
                  userSelect: 'none'
                }}
              >
                Next →
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
