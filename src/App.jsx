import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Maximize2, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { CANVAS, scenes } from './data/scenes';
import BackgroundGrid from './components/BackgroundGrid';
import SceneContent from './components/SceneContent';
import PersistentTimeline from './components/PersistentTimeline';
import SceneSelector from './components/SceneSelector';
import ExportPanel from './components/ExportPanel';
import DesignEditor from './components/DesignEditor';

const clampScene = (index, sceneList = scenes) => (index + sceneList.length) % sceneList.length;

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const captureMode = params.get('capture') === '1';
  const sceneParam = params.get('scene');
  const [editableScenes, setEditableScenes] = useState(scenes);
  const initialSceneIndex = Math.max(
    0,
    editableScenes.findIndex((scene) => scene.id === sceneParam),
  );

  const [activeIndex, setActiveIndex] = useState(initialSceneIndex);
  const [showBackground, setShowBackground] = useState(params.get('bg') !== '0');
  const [isPlaying, setIsPlaying] = useState(captureMode || params.get('play') === '1');
  const [canvasScale, setCanvasScale] = useState(0.5);

  const activeScene = editableScenes[activeIndex];

  useEffect(() => {
    const updateScale = () => {
      if (captureMode) {
        setCanvasScale(1);
        return;
      }

      const sidebarWidth = window.innerWidth >= 1280 ? 456 : 0;
      const scaleX = (window.innerWidth - sidebarWidth - 72) / CANVAS.width;
      const scaleY = (window.innerHeight - 190) / CANVAS.height;
      setCanvasScale(Math.min(scaleX, scaleY, 1));
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [captureMode]);

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    const sceneDurationMs = Math.max(650, (activeScene.durationSeconds || 4) * 1000);
    const interval = window.setInterval(() => {
      setActiveIndex((index) => clampScene(index + 1, editableScenes));
    }, sceneDurationMs);

    return () => window.clearInterval(interval);
  }, [activeScene.durationSeconds, editableScenes, isPlaying]);

  const changeScene = (nextIndex) => {
    setActiveIndex(clampScene(nextIndex, editableScenes));
    setIsPlaying(false);
  };

  const canvas = (
    <section
      className={`${captureMode ? '' : 'origin-top overflow-hidden shadow-2xl ring-1 ring-white/10'}`}
      style={{
        width: CANVAS.width,
        height: CANVAS.height,
        transform: `scale(${canvasScale})`,
        marginBottom: captureMode ? 0 : `${(CANVAS.height * canvasScale - CANVAS.height) * -1}px`,
      }}
    >
      <div className={`relative h-full w-full overflow-hidden ${showBackground ? 'bg-carbon' : 'bg-transparent'}`}>
        {showBackground && <BackgroundGrid accent={activeScene.accent} />}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeScene.id}-${isPlaying ? 'play' : 'hold'}`}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
              <SceneContent scene={activeScene} isPlaying={isPlaying} />
          </motion.div>
        </AnimatePresence>
        {activeScene.modules?.timeline !== false && (
        <PersistentTimeline
              scenes={editableScenes}
          activeIndex={activeIndex}
          isPlaying={isPlaying}
          showBackground={showBackground}
        />
        )}
      </div>
    </section>
  );

  if (captureMode) {
    return <main className="h-[1080px] w-[1920px] overflow-hidden bg-transparent">{canvas}</main>;
  }

  return (
    <main className="min-h-screen bg-[#0b0d10] text-vapor">
      <div className="min-h-screen px-6 py-5">
        <div className="mx-auto flex w-full max-w-[1840px] items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-white/40">
              1920x1080 Portfolio Motion Template
            </p>
            <h1 className="mt-1 text-xl font-semibold tracking-wide text-white">
            FRONT-END VIDEO TEMPLATE
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="control-btn" onClick={() => changeScene(activeIndex - 1)} title="Previous scene">
              <SkipBack size={17} />
            </button>
            <button className="control-btn" onClick={() => setIsPlaying((value) => !value)} title="Preview animation">
              {isPlaying ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <button className="control-btn" onClick={() => changeScene(activeIndex + 1)} title="Next scene">
              <SkipForward size={17} />
            </button>
            <button
              className="control-btn min-w-[126px] gap-2 px-4"
              onClick={() => setShowBackground((value) => !value)}
              title="Toggle background for transparent overlay recording"
            >
              {showBackground ? <Eye size={17} /> : <EyeOff size={17} />}
              {showBackground ? 'BG ON' : 'BG OFF'}
            </button>
            <button className="control-btn" title="Record at 1920x1080 in browser or migrate to Remotion">
              <Maximize2 size={17} />
            </button>
          </div>
        </div>

        <div className="mx-auto mt-5 grid w-full max-w-[1840px] grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
          <div className="flex min-w-0 flex-col items-center gap-5">
            {canvas}
            <SceneSelector scenes={editableScenes} activeIndex={activeIndex} onSelect={changeScene} />
            <ExportPanel scenes={editableScenes} activeIndex={activeIndex} showBackground={showBackground} />
          </div>
          <aside className="min-w-0 xl:sticky xl:top-5 xl:h-[calc(100vh-40px)]">
            <DesignEditor
              scenes={editableScenes}
              activeIndex={activeIndex}
              onChangeScenes={setEditableScenes}
              onSelectScene={setActiveIndex}
              compact
            />
          </aside>
        </div>
      </div>
    </main>
  );
}
