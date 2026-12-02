import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MEMORIES_DATA } from '../data/birthdayData';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Maximize2,
  X
} from 'lucide-react';

export default function Memories({ onNext }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentMemory = MEMORIES_DATA[currentIndex];

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? MEMORIES_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === MEMORIES_DATA.length - 1 ? 0 : prev + 1));
  };

  // Organic polaroid tilts
  const rotations = [-2.5, 2, -1.8, 2.2, -2];
  const currentRotation = rotations[currentIndex % rotations.length];

  return (
    <div className="section-wrapper">
      <div className="content-box" style={{ maxWidth: '900px', textAlign: 'center' }}>
        {/* Header */}
        <h2
          className="font-cursive text-pink-glow"
          style={{
            fontSize: 'clamp(2.4rem, 5.5vw, 3.8rem)',
            marginBottom: '8px'
          }}
        >
          Three Years of Memories
        </h2>
        <p
          style={{
            fontSize: 'clamp(1.05rem, 2.2vw, 1.3rem)',
            color: '#FFD76A',
            fontWeight: 600,
            marginBottom: '32px'
          }}
        >
          Namma memories always special di!
        </p>

        {/* Polaroid Card Area */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '520px',
            marginBottom: '28px',
            padding: '10px 0'
          }}
        >
          {/* Previous Memory Button */}
          <motion.button
            whileHover={{ scale: 1.15, x: -4 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePrev}
            className="btn-outline"
            style={{
              position: 'absolute',
              left: 'clamp(0px, 2vw, 20px)',
              zIndex: 30,
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              background: 'rgba(18, 16, 58, 0.85)'
            }}
            title="Previous Memory"
          >
            <ChevronLeft size={26} color="#FFD76A" />
          </motion.button>

          {/* Next Memory Button */}
          <motion.button
            whileHover={{ scale: 1.15, x: 4 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
            className="btn-outline"
            style={{
              position: 'absolute',
              right: 'clamp(0px, 2vw, 20px)',
              zIndex: 30,
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              background: 'rgba(18, 16, 58, 0.85)'
            }}
            title="Next Memory"
          >
            <ChevronRight size={26} color="#FF70C8" />
          </motion.button>

          {/* Polaroid Frame */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMemory.id}
              initial={{ opacity: 0, x: direction * 50, rotate: currentRotation - 4, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, rotate: currentRotation, scale: 1 }}
              exit={{ opacity: 0, x: -direction * 50, rotate: currentRotation + 4, scale: 0.96 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              style={{
                width: '100%',
                maxWidth: '460px',
                background: '#FFFDFB',
                padding: '16px 16px 26px 16px',
                borderRadius: '20px',
                boxShadow:
                  '0 24px 60px rgba(0, 0, 0, 0.7), 0 0 35px rgba(255, 112, 200, 0.3)',
                color: '#1a103c',
                position: 'relative',
                userSelect: 'none'
              }}
            >
              {/* Golden Washi Tape at Top */}
              <div
                style={{
                  position: 'absolute',
                  top: '-14px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '95px',
                  height: '24px',
                  background: 'rgba(255, 215, 106, 0.8)',
                  backdropFilter: 'blur(4px)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                  borderRadius: '2px',
                  borderLeft: '2px dashed rgba(200, 160, 40, 0.4)',
                  borderRight: '2px dashed rgba(200, 160, 40, 0.4)',
                  zIndex: 20
                }}
              />

              {/* Memory Tag Badge */}
              <div
                style={{
                  position: 'absolute',
                  top: '26px',
                  right: '26px',
                  zIndex: 15,
                  background: 'rgba(8, 11, 53, 0.88)',
                  color: '#FFD76A',
                  padding: '5px 14px',
                  borderRadius: '9999px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 215, 106, 0.5)',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
                }}
              >
                {currentMemory.tag}
              </div>

              {/* Photo Viewport - Preserving Original Aspect Ratio Without Distortion */}
              <div
                style={{
                  width: '100%',
                  height: '380px',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  position: 'relative',
                  backgroundColor: '#120f2e',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'inset 0 0 15px rgba(0,0,0,0.3)'
                }}
              >
                {/* Dreamy Blurred Backdrop from the same photo */}
                <div
                  style={{
                    position: 'absolute',
                    inset: '-20px',
                    backgroundImage: `url(${currentMemory.image})`,
                    backgroundPosition: 'center',
                    backgroundSize: 'cover',
                    filter: 'blur(22px) brightness(0.65)',
                    transform: 'scale(1.2)'
                  }}
                />

                {/* Main Image with aspect ratio preserved */}
                <img
                  src={currentMemory.image}
                  alt={currentMemory.title}
                  style={{
                    position: 'relative',
                    zIndex: 5,
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    borderRadius: '10px',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.5)'
                  }}
                  loading="eager"
                />

                {/* Fullscreen Zoom Pill */}
                <button
                  onClick={() => setLightboxOpen(true)}
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    zIndex: 10,
                    background: 'rgba(8, 11, 53, 0.75)',
                    color: '#FFF8FF',
                    padding: '6px 12px',
                    borderRadius: '9999px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    backdropFilter: 'blur(6px)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: 'pointer'
                  }}
                  title="View full photo"
                >
                  <Maximize2 size={13} color="#FF70C8" />
                  <span>Full View</span>
                </button>
              </div>

              {/* Polaroid Caption Area */}
              <div style={{ marginTop: '18px', textAlign: 'center', padding: '0 8px' }}>
                <h3
                  className="font-cursive"
                  style={{
                    fontSize: '1.75rem',
                    color: '#1a103c',
                    lineHeight: 1.25,
                    marginBottom: '6px'
                  }}
                >
                  {currentMemory.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.92rem',
                    color: '#4a3f69',
                    fontWeight: 500,
                    marginBottom: '6px'
                  }}
                >
                  {currentMemory.english}
                </p>

                <p
                  style={{
                    fontSize: '0.94rem',
                    color: '#c026d3',
                    fontStyle: 'italic',
                    fontWeight: 600,
                    lineHeight: 1.45
                  }}
                >
                  "{currentMemory.tanglish}"
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thumbnail Strip Gallery */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '34px',
            overflowX: 'auto',
            padding: '10px 4px'
          }}
        >
          {MEMORIES_DATA.map((mem, idx) => {
            const isActive = idx === currentIndex;
            return (
              <motion.div
                key={mem.id}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: isActive ? '2px solid #FF70C8' : '2px solid rgba(255,255,255,0.2)',
                  boxShadow: isActive ? '0 0 15px #FF70C8' : 'none',
                  opacity: isActive ? 1 : 0.65,
                  transition: 'all 0.3s ease',
                  flexShrink: 0,
                  position: 'relative'
                }}
                title={mem.title}
              >
                <img
                  src={mem.image}
                  alt={mem.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Next Section Action */}
        <div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="btn-primary"
          >
            <span>Time to Make a Wish! 🎂</span>
            <ArrowRight size={18} />
          </motion.button>
        </div>

        {/* Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {lightboxOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 999,
                backgroundColor: 'rgba(8, 11, 53, 0.92)',
                backdropFilter: 'blur(12px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px'
              }}
            >
              <button
                onClick={() => setLightboxOpen(false)}
                style={{
                  position: 'absolute',
                  top: '25px',
                  right: '25px',
                  background: 'rgba(255, 255, 255, 0.15)',
                  border: 'none',
                  color: '#FFF8FF',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={24} />
              </button>

              <motion.img
                initial={{ scale: 0.85 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.85 }}
                src={currentMemory.image}
                alt={currentMemory.title}
                style={{
                  maxWidth: '90vw',
                  maxHeight: '80vh',
                  objectFit: 'contain',
                  borderRadius: '16px',
                  boxShadow: '0 0 40px rgba(255, 112, 200, 0.4)'
                }}
                onClick={(e) => e.stopPropagation()}
              />

              <div
                style={{
                  marginTop: '16px',
                  textAlign: 'center',
                  color: '#FFF8FF'
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="font-cursive text-gold-glow" style={{ fontSize: '1.8rem' }}>
                  {currentMemory.title}
                </h3>
                <p style={{ color: '#FF70C8', fontStyle: 'italic', fontSize: '1rem' }}>
                  "{currentMemory.tanglish}"
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
