import React from 'react';
import { motion } from 'framer-motion';

const getTimelineItems = (scenes) =>
  scenes.map((scene, sceneIndex) => ({
    id: scene.id,
    scene,
    sceneIndex,
    indexLabel: scene.indexLabel,
    label: scene.timelineLabel,
  }));

export default function PersistentTimeline({ scenes, activeIndex, isPlaying, showBackground }) {
  const timelineItems = getTimelineItems(scenes);
  const activeTimelineIndex = Math.max(0, timelineItems.findIndex((item) => item.sceneIndex === activeIndex));
  const progress = ((activeTimelineIndex + (isPlaying ? 0.72 : 0.36)) / timelineItems.length) * 100;

  return (
    <div
      className={`absolute bottom-0 left-0 right-0 z-20 h-[154px] border-t border-white/8 px-[132px] pt-7 ${
        showBackground ? 'bg-black/42 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="relative h-[2px] bg-white/12">
        <motion.div
          className="absolute left-0 top-0 h-full"
          style={{
            background: `linear-gradient(90deg, ${scenes[activeIndex].accent}, rgba(255,255,255,0.85))`,
          }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <div className="mt-7 grid gap-7" style={{ gridTemplateColumns: `repeat(${timelineItems.length}, minmax(0, 1fr))` }}>
        {timelineItems.map((item, index) => {
          const active = index === activeTimelineIndex;
          const scene = item.scene;
          return (
            <div key={item.id} className={`relative min-w-0 ${active ? 'opacity-100' : 'opacity-35'}`}>
              <div
                className="absolute -top-[35px] h-4 w-[2px]"
                style={{ backgroundColor: active ? scene.accent : 'rgba(255,255,255,0.32)' }}
              />
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[17px] uppercase tracking-[0.28em] text-white">
                    {item.indexLabel}
                  </p>
                  <p className="mt-2 truncate text-[20px] uppercase tracking-[0.08em] text-white/72">
                    {item.label}
                  </p>
                </div>
                {active && (
                  <div className="flex flex-col items-end gap-3">
                    <motion.span
                      className="mt-1 h-3 w-3 rounded-full"
                      style={{ backgroundColor: scene.accent, boxShadow: `0 0 24px ${scene.accent}` }}
                      animate={{ opacity: [0.45, 1, 0.45] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
