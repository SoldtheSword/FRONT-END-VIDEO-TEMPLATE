import React from 'react';
import { motion } from 'framer-motion';

export default function BackgroundGrid({ accent }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.055),transparent_32%),linear-gradient(180deg,#08090b_0%,#101318_56%,#07080a_100%)]" />
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '96px 96px',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 18%, black 78%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(circle at center, black 0%, transparent 62%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.11]"
        style={{
          backgroundImage:
            'linear-gradient(120deg, transparent 0 46%, rgba(255,255,255,0.28) 47%, transparent 48% 100%)',
          backgroundSize: '220px 220px',
          maskImage: 'radial-gradient(circle at 50% 50%, black 0%, transparent 64%)',
        }}
      />
      {[12, 26, 43, 64, 79].map((left, index) => (
        <motion.div
          key={left}
          className="absolute h-16 w-[2px]"
          style={{
            left: `${left}%`,
            top: `${18 + (index % 3) * 18}%`,
            background: `linear-gradient(180deg, transparent, ${accent}, transparent)`,
          }}
          animate={{ opacity: [0, 0.55, 0], y: [-18, 34, 82] }}
          transition={{ duration: 2.6 + index * 0.34, delay: index * 0.26, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      {[18, 35, 57, 72, 86].map((left, index) => (
        <motion.div
          key={`node-${left}`}
          className="absolute h-2 w-2 rounded-full"
          style={{
            left: `${left}%`,
            top: `${24 + (index % 4) * 13}%`,
            backgroundColor: accent,
            boxShadow: `0 0 24px ${accent}`,
          }}
          animate={{ opacity: [0.14, 0.72, 0.14], scale: [0.7, 1.15, 0.7] }}
          transition={{ duration: 2.8, delay: index * 0.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <motion.div
        className="absolute left-[9%] top-[16%] h-[1px] w-[82%]"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        animate={{ opacity: [0.12, 0.5, 0.12], scaleX: [0.92, 1, 0.92] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[20%] left-[12%] h-[1px] w-[76%]"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        animate={{ opacity: [0.08, 0.36, 0.08], x: [-36, 36, -36] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute left-0 top-[48%] h-[1px] w-full opacity-20"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, rgba(255,255,255,0.4), transparent)` }}
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: 'linear' }}
      />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/70 to-transparent" />
    </div>
  );
}
