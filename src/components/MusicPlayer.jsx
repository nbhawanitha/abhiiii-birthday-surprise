import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [noteDisplay, setNoteDisplay] = useState({ char: '', step: 0 });
  const audioCtxRef = useRef(null);
  const timerRef = useRef(null);
  const noteIndexRef = useRef(0);
  const isPlayingRef = useRef(false);

  // Musical notes for dreamy birthday melody (Happy Birthday theme in music-box chime frequencies)
  const melodyNotes = [
    { freq: 261.63, dur: 0.35, char: '🎵' }, // C4
    { freq: 261.63, dur: 0.25, char: '✨' }, // C4
    { freq: 293.66, dur: 0.6, char: '🎶' },  // D4
    { freq: 261.63, dur: 0.6, char: '🌸' },  // C4
    { freq: 349.23, dur: 0.6, char: '💖' },  // F4
    { freq: 329.63, dur: 1.1, char: '🎂' },  // E4

    { freq: 261.63, dur: 0.35, char: '🎵' }, // C4
    { freq: 261.63, dur: 0.25, char: '✨' }, // C4
    { freq: 293.66, dur: 0.6, char: '🎶' },  // D4
    { freq: 261.63, dur: 0.6, char: '🌸' },  // C4
    { freq: 392.00, dur: 0.6, char: '🎀' },  // G4
    { freq: 349.23, dur: 1.1, char: '💫' },  // F4

    { freq: 261.63, dur: 0.35, char: '🎵' }, // C4
    { freq: 261.63, dur: 0.25, char: '✨' }, // C4
    { freq: 523.25, dur: 0.6, char: '⭐' },  // C5
    { freq: 440.00, dur: 0.6, char: '💗' },  // A4
    { freq: 349.23, dur: 0.6, char: '🎶' },  // F4
    { freq: 329.63, dur: 0.6, char: '🌸' },  // E4
    { freq: 293.66, dur: 1.0, char: '💖' },  // D4

    { freq: 466.16, dur: 0.35, char: '✨' }, // Bb4
    { freq: 466.16, dur: 0.25, char: '🎵' }, // Bb4
    { freq: 440.00, dur: 0.6, char: '💫' },  // A4
    { freq: 349.23, dur: 0.6, char: '🎀' },  // F4
    { freq: 392.00, dur: 0.6, char: '⭐' },  // G4
    { freq: 349.23, dur: 1.4, char: '🎂' }   // F4
  ];

  const playTone = (freq, duration) => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Celesta / Music Box sine + triangle blend
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    // Warm, gentle bell envelope
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  };

  const scheduleNextNote = () => {
    if (!audioCtxRef.current || !isPlayingRef.current) return;
    const note = melodyNotes[noteIndexRef.current];
    playTone(note.freq, note.dur + 0.3);
    setNoteDisplay((prev) => ({ char: note.char, step: prev.step + 1 }));

    noteIndexRef.current = (noteIndexRef.current + 1) % melodyNotes.length;
    timerRef.current = setTimeout(scheduleNextNote, (note.dur + 0.12) * 1000);
  };

  const toggleMusic = () => {
    if (!isPlaying) {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioContext();
      }
      isPlayingRef.current = true;
      setIsPlaying(true);
      noteIndexRef.current = 0;
      scheduleNextNote();
    } else {
      isPlayingRef.current = false;
      setIsPlaying(false);
      clearTimeout(timerRef.current);
      setNoteDisplay({ char: '', step: 0 });
    }
  };

  useEffect(() => {
    return () => {
      isPlayingRef.current = false;
      clearTimeout(timerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 99,
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}
    >
      {/* Floating Note Indicator */}
      <AnimatePresence>
        {isPlaying && noteDisplay.char && (
          <motion.div
            key={noteDisplay.step}
            initial={{ opacity: 0, y: 10, scale: 0.5 }}
            animate={{ opacity: 1, y: -20, scale: 1.2 }}
            exit={{ opacity: 0, y: -35 }}
            transition={{ duration: 0.7 }}
            style={{
              fontSize: '20px',
              filter: 'drop-shadow(0 0 8px #FF70C8)'
            }}
          >
            {noteDisplay.char}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Music Toggle Button */}
      <motion.button
        onClick={toggleMusic}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="glass-card"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 18px',
          borderRadius: '9999px',
          background: isPlaying
            ? 'linear-gradient(135deg, rgba(255, 112, 200, 0.4) 0%, rgba(40, 32, 91, 0.7) 100%)'
            : 'rgba(28, 24, 76, 0.65)',
          border: isPlaying ? '1px solid #FF70C8' : '1px solid rgba(255, 215, 106, 0.3)',
          boxShadow: isPlaying ? '0 0 20px rgba(255, 112, 200, 0.6)' : '0 4px 15px rgba(0,0,0,0.3)',
          color: '#FFF8FF',
          cursor: 'pointer',
          outline: 'none',
          fontSize: '0.9rem',
          fontWeight: 600
        }}
        title={isPlaying ? 'Pause Birthday Melody' : 'Play Magical Birthday Melody'}
      >
        {isPlaying ? (
          <>
            <Volume2 size={18} color="#FF70C8" />
            <span style={{ color: '#FF70C8' }}>Music On</span>
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            >
              <Music size={14} color="#FFD76A" />
            </motion.span>
          </>
        ) : (
          <>
            <VolumeX size={18} color="#FFD76A" />
            <span style={{ color: '#FFD76A' }}>Play Melody 🎵</span>
          </>
        )}
      </motion.button>
    </div>
  );
}
