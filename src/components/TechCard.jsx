import React from 'react';
import { motion } from 'framer-motion';

export default function TechCard({
  label,
  value,
  delay = 0,
  accent = '#82f8ff',
  visibleSeconds = 2.6,
  labelSize = 11,
  valueSize = 18,
}) {
  const cardDuration = Math.max(visibleSeconds, 2.4);

  return (
    <motion.div
      className="liquid-glass relative min-h-[86px] px-5 py-4"
      initial={{ opacity: 0, y: 24, clipPath: 'inset(0 100% 0 0)' }}
      animate={{
        opacity: [0, 1, 1, 0],
        y: [24, 0, 0, -12],
        clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)'],
        backgroundPosition: ['0% 50%', '100% 50%', '120% 50%', '140% 50%'],
      }}
      transition={{
        duration: cardDuration + 0.22,
        delay,
        times: [0, 0.14, 0.74, 1],
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ '--accent': accent }}
    >
      <motion.div
        className="absolute inset-y-0 w-24 opacity-40 blur-sm"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        animate={{ x: [-120, 560] }}
        transition={{ duration: 2.4, delay: delay + 0.2, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
      />
      <div className="absolute left-0 top-0 h-[2px] w-20" style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />
      <div className="absolute right-4 top-4 flex gap-1">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accent }}
            animate={{ opacity: [0.28, 1, 0.28] }}
            transition={{ duration: 1.2, delay: dot * 0.18, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
      <div className="relative z-10">
        <p className="font-mono uppercase tracking-[0.24em] text-white/40" style={{ fontSize: labelSize }}>
          {label}
        </p>
        <p className="mt-3 font-medium uppercase tracking-[0.08em] text-white/88" style={{ fontSize: valueSize }}>
          {value}
        </p>
      </div>
      <div className="absolute bottom-3 left-5 h-[1px] w-[72%] bg-white/10" />
      <div className="absolute bottom-3 left-5 h-[1px] w-[28%]" style={{ backgroundColor: accent }} />
    </motion.div>
  );
}
