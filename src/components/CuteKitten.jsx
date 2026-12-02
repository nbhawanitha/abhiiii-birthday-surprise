import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CuteKitten({
  withHat = false,
  accessory = 'heart',
  size = 180,
  textBubble = null,
  onClick = null
}) {
  const [clicked, setClicked] = useState(false);
  const [hearts, setHearts] = useState([]);

  const handleClick = (e) => {
    setClicked(true);
    setTimeout(() => setClicked(false), 800);
    const newHeart = {
      id: Date.now(),
      x: (Math.random() - 0.5) * 60,
      y: -30 - Math.random() * 40
    };
    setHearts((prev) => [...prev.slice(-4), newHeart]);
    if (onClick) onClick(e);
  };

  return (
    <div
      onClick={handleClick}
      style={{
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        cursor: 'pointer',
        userSelect: 'none'
      }}
    >
      {/* Speech Bubble if provided */}
      {textBubble && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="glass-card"
          style={{
            marginBottom: '8px',
            padding: '6px 14px',
            fontSize: '0.88rem',
            color: '#FFD76A',
            fontWeight: 600,
            borderRadius: '16px',
            border: '1px solid rgba(255, 112, 200, 0.4)',
            boxShadow: '0 4px 15px rgba(255, 112, 200, 0.25)',
            textAlign: 'center',
            maxWidth: '220px'
          }}
        >
          {textBubble}
        </motion.div>
      )}

      {/* Floating hearts on click */}
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.span
            key={h.id}
            initial={{ opacity: 1, scale: 0.6, x: h.x, y: 0 }}
            animate={{ opacity: 0, scale: 1.4, y: h.y }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              top: '20%',
              fontSize: '22px',
              pointerEvents: 'none',
              zIndex: 30
            }}
          >
            💖
          </motion.span>
        ))}
      </AnimatePresence>

      {/* Main Kitten SVG */}
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{
          y: clicked ? [0, -10, 0] : [0, -6, 0],
          rotate: clicked ? [0, -3, 3, 0] : [0, -1, 1, 0]
        }}
        transition={{
          duration: clicked ? 0.4 : 3,
          repeat: clicked ? 0 : Infinity,
          ease: 'easeInOut'
        }}
        style={{
          filter: 'drop-shadow(0 10px 22px rgba(255, 112, 200, 0.35))'
        }}
      >
        {/* Tail swishing behind */}
        <motion.path
          d="M 145 155 C 175 145, 185 110, 175 90 C 168 76, 155 85, 158 98 C 163 115, 150 135, 135 145 Z"
          fill="#FFF8FF"
          stroke="#E8DEEE"
          strokeWidth="2"
          animate={{
            rotate: [0, 8, -6, 0],
            originX: '145px',
            originY: '155px'
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Kitten Body */}
        <ellipse cx="100" cy="145" rx="55" ry="42" fill="#FFF8FF" stroke="#E8DEEE" strokeWidth="2.5" />

        {/* Kitten Left Ear */}
        <motion.g
          animate={{ rotate: [0, -5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ originX: '60px', originY: '85px' }}
        >
          <polygon points="52,85 40,32 78,60" fill="#FFF8FF" stroke="#E8DEEE" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="54,78 46,42 72,62" fill="#FFB7DC" />
        </motion.g>

        {/* Kitten Right Ear */}
        <motion.g
          animate={{ rotate: [0, 5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          style={{ originX: '140px', originY: '85px' }}
        >
          <polygon points="148,85 160,32 122,60" fill="#FFF8FF" stroke="#E8DEEE" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="146,78 154,42 128,62" fill="#FFB7DC" />
        </motion.g>

        {/* Kitten Head */}
        <ellipse cx="100" cy="95" rx="54" ry="46" fill="#FFF8FF" stroke="#E8DEEE" strokeWidth="2.5" />

        {/* Kitten Eyes (Sparkling Big Anime Eyes with blinking) */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
          style={{ originX: '100px', originY: '92px' }}
        >
          {/* Left Eye */}
          <ellipse cx="80" cy="92" rx="9" ry="12" fill="#201A4A" />
          <circle cx="77" cy="88" r="4" fill="#FFFFFF" />
          <circle cx="83" cy="96" r="2" fill="#FF70C8" />

          {/* Right Eye */}
          <ellipse cx="120" cy="92" rx="9" ry="12" fill="#201A4A" />
          <circle cx="117" cy="88" r="4" fill="#FFFFFF" />
          <circle cx="123" cy="96" r="2" fill="#FF70C8" />
        </motion.g>

        {/* Rosy Glowing Blushing Cheeks */}
        <circle cx="68" cy="104" r="9" fill="#FF70C8" opacity="0.45" />
        <circle cx="132" cy="104" r="9" fill="#FF70C8" opacity="0.45" />

        {/* Cute Little Pink Nose */}
        <polygon points="100,102 96,98 104,98" fill="#FF70C8" />

        {/* Cute Smiling Cat Mouth (w shape) */}
        <path
          d="M 94 104 Q 97 109 100 105 Q 103 109 106 104"
          fill="none"
          stroke="#42346B"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Cute Cat Whiskers */}
        <path d="M 64 96 L 44 92" stroke="#D1C4DB" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 62 102 L 40 104" stroke="#D1C4DB" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 64 108 L 46 114" stroke="#D1C4DB" strokeWidth="1.8" strokeLinecap="round" />

        <path d="M 136 96 L 156 92" stroke="#D1C4DB" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 138 102 L 160 104" stroke="#D1C4DB" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 136 108 L 154 114" stroke="#D1C4DB" strokeWidth="1.8" strokeLinecap="round" />

        {/* Paws */}
        <ellipse cx="78" cy="148" rx="14" ry="10" fill="#FFF8FF" stroke="#E8DEEE" strokeWidth="2" />
        <ellipse cx="122" cy="148" rx="14" ry="10" fill="#FFF8FF" stroke="#E8DEEE" strokeWidth="2" />

        {/* Paw pad details */}
        <circle cx="78" cy="148" r="4" fill="#FFB7DC" />
        <circle cx="122" cy="148" r="4" fill="#FFB7DC" />

        {/* Optional Birthday Party Hat */}
        {withHat && (
          <g>
            {/* Cone */}
            <polygon
              points="100,12 76,68 124,68"
              fill="url(#hatGradient)"
              stroke="#FFD76A"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Hat Stripes / Golden Stars */}
            <path d="M 83 52 Q 100 56 117 52" stroke="#FFD76A" strokeWidth="3" fill="none" />
            <path d="M 88 36 Q 100 40 112 36" stroke="#FFF8FF" strokeWidth="2.5" fill="none" />
            <polygon
              points="100,42 102,46 106,47 103,50 104,54 100,52 96,54 97,50 94,47 98,46"
              fill="#FFD76A"
            />
            {/* Fluffy Pompom at top */}
            <circle cx="100" cy="12" r="7" fill="#FFD76A" filter="drop-shadow(0 0 6px #FFD76A)" />
          </g>
        )}

        {/* Optional Accessory in hands */}
        {accessory === 'heart' && (
          <g transform="translate(100, 138) scale(0.9)">
            <path
              d="M 0 5 C -12 -12, -26 2, 0 24 C 26 2, 12 -12, 0 5 Z"
              fill="#FF70C8"
              stroke="#FFF8FF"
              strokeWidth="2"
              filter="drop-shadow(0 0 6px rgba(255, 112, 200, 0.8))"
            />
            <circle cx="-5" cy="-2" r="2.5" fill="#FFF8FF" opacity="0.8" />
          </g>
        )}

        {accessory === 'flower' && (
          /* Cute Malli Poo (Jasmine Flower) */
          <g transform="translate(100, 140) scale(0.9)">
            {/* Jasmine flower petals */}
            <ellipse cx="0" cy="-10" rx="4.5" ry="8" fill="#FFF8FF" stroke="#E2D9E8" strokeWidth="1" />
            <ellipse cx="10" cy="-3" rx="4.5" ry="8" transform="rotate(72 10 -3)" fill="#FFF8FF" stroke="#E2D9E8" strokeWidth="1" />
            <ellipse cx="6" cy="9" rx="4.5" ry="8" transform="rotate(144 6 9)" fill="#FFF8FF" stroke="#E2D9E8" strokeWidth="1" />
            <ellipse cx="-6" cy="9" rx="4.5" ry="8" transform="rotate(216 -6 9)" fill="#FFF8FF" stroke="#E2D9E8" strokeWidth="1" />
            <ellipse cx="-10" cy="-3" rx="4.5" ry="8" transform="rotate(288 -10 -3)" fill="#FFF8FF" stroke="#E2D9E8" strokeWidth="1" />
            {/* Golden center */}
            <circle cx="0" cy="0" r="4" fill="#FFD76A" />
          </g>
        )}

        {/* Gradients */}
        <defs>
          <linearGradient id="hatGradient" x1="76" y1="68" x2="100" y2="12" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF70C8" />
            <stop offset="0.5" stopColor="#9B22C4" />
            <stop offset="1" stopColor="#FFD76A" />
          </linearGradient>
        </defs>
      </motion.svg>
    </div>
  );
}
