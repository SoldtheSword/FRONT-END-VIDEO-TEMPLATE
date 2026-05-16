import React from 'react';

export default function SceneSelector({ scenes, activeIndex, onSelect }) {
  return (
    <nav className="flex w-full max-w-[1380px] items-center gap-2 overflow-x-auto pb-1">
      {scenes.map((scene, index) => (
        <button
          key={scene.id}
          className={`selector-btn ${index === activeIndex ? 'selector-btn-active' : ''}`}
          onClick={() => onSelect(index)}
          type="button"
        >
          <span className="font-mono text-[11px]">{scene.indexLabel}</span>
          <span>{scene.timelineLabel}</span>
        </button>
      ))}
    </nav>
  );
}
