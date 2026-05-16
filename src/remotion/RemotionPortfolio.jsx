import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import ToolIcon from '../components/ToolIcon';
import { CANVAS, defaultLayout, scenes } from '../data/scenes';

const defaultVideoLinkLayout = defaultLayout.videoLink || {
  x: 1288,
  y: 842,
  width: 520,
  labelSize: 11,
  textSize: 18,
};

const sceneRanges = () => {
  let cursor = 0;
  return scenes.map((scene, index) => {
    const duration = scene.durationSeconds * CANVAS.fps;
    const range = { scene, index, start: cursor, end: cursor + duration, duration };
    cursor += duration;
    return range;
  });
};

const ranges = sceneRanges();

const getActiveRange = (frame, singleSceneId) => {
  if (singleSceneId) {
    const range = ranges.find((item) => item.scene.id === singleSceneId) || ranges[0];
    return { ...range, localFrame: frame };
  }

  const range = ranges.find((item) => frame >= item.start && frame < item.end) || ranges[ranges.length - 1];
  return { ...range, localFrame: frame - range.start };
};

const BackgroundGrid = ({ accent, frame }) => {
  const lineOpacity = interpolate(Math.sin(frame / 18), [-1, 1], [0.1, 0.48]);

  return (
    <AbsoluteFill className="overflow-hidden bg-carbon">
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
        className="absolute inset-0 opacity-[0.11]"
        style={{
          backgroundImage:
            'linear-gradient(120deg, transparent 0 46%, rgba(255,255,255,0.28) 47%, transparent 48% 100%)',
          backgroundSize: '220px 220px',
          maskImage: 'radial-gradient(circle at 50% 50%, black 0%, transparent 64%)',
        }}
      />
      {[12, 26, 43, 64, 79].map((left, index) => (
        <div
          key={left}
          className="absolute h-16 w-[2px]"
          style={{
            left: `${left}%`,
            top: `${18 + (index % 3) * 18}%`,
            opacity: interpolate(Math.sin(frame / (12 + index * 2) + index), [-1, 1], [0, 0.55]),
            transform: `translateY(${interpolate((frame + index * 8) % 82, [0, 82], [-18, 82])}px)`,
            background: `linear-gradient(180deg, transparent, ${accent}, transparent)`,
          }}
        />
      ))}
      {[18, 35, 57, 72, 86].map((left, index) => (
        <div
          key={`node-${left}`}
          className="absolute h-2 w-2 rounded-full"
          style={{
            left: `${left}%`,
            top: `${24 + (index % 4) * 13}%`,
            opacity: interpolate(Math.sin(frame / 11 + index), [-1, 1], [0.14, 0.72]),
            transform: `scale(${interpolate(Math.sin(frame / 11 + index), [-1, 1], [0.7, 1.15])})`,
            backgroundColor: accent,
            boxShadow: `0 0 24px ${accent}`,
          }}
        />
      ))}
      <div
        className="absolute left-[9%] top-[16%] h-[1px] w-[82%]"
        style={{ opacity: lineOpacity, background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />
      <div
        className="absolute bottom-[20%] left-[12%] h-[1px] w-[76%]"
        style={{
          opacity: 0.28,
          transform: `translateX(${Math.sin(frame / 28) * 34}px)`,
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />
      <div
        className="absolute left-0 top-[48%] h-[1px] w-full opacity-20"
        style={{
          transform: `translateX(${interpolate(frame % 174, [0, 174], [-1920, 1920])}px)`,
          background: `linear-gradient(90deg, transparent, ${accent}, rgba(255,255,255,0.4), transparent)`,
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/70 to-transparent" />
    </AbsoluteFill>
  );
};

const TechCard = ({ label, value, accent, delay, frame, labelSize = 11, valueSize = 18 }) => {
  const visibleUntil = 70;
  const opacity = interpolate(frame, [delay, delay + 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(frame, [visibleUntil, visibleUntil + 16], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = interpolate(frame, [delay, delay + 18], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const reveal = interpolate(frame, [delay, delay + 20], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      className="liquid-glass relative min-h-[86px] px-5 py-4"
      style={{ opacity: opacity * exitOpacity, transform: `translateY(${y}px)`, clipPath: `inset(0 ${reveal}% 0 0)` }}
    >
      <div
        className="absolute inset-y-0 w-24 opacity-40 blur-sm"
        style={{
          transform: `translateX(${interpolate((frame + delay) % 126, [0, 126], [-120, 560])}px)`,
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />
      <div className="absolute left-0 top-0 h-[2px] w-20" style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />
      <div className="absolute right-4 top-4 flex gap-1">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="h-1.5 w-1.5 rounded-full"
            style={{
              opacity: interpolate(Math.sin(frame / 7 + dot), [-1, 1], [0.28, 1]),
              backgroundColor: accent,
            }}
          />
        ))}
      </div>
      <div className="relative z-10">
        <p className="font-mono uppercase tracking-[0.24em] text-white/40" style={{ fontSize: labelSize }}>
          {label}
        </p>
        <p className="mt-3 font-medium uppercase tracking-[0.08em] text-white/90" style={{ fontSize: valueSize }}>
          {value}
        </p>
      </div>
      <div className="absolute bottom-3 left-5 h-[1px] w-[72%] bg-white/10" />
      <div className="absolute bottom-3 left-5 h-[1px] w-[28%]" style={{ backgroundColor: accent }} />
    </div>
  );
};

const getRemotionTool = (tool) => {
  if (tool?.icon !== 'png' || !tool.pngPath) {
    return tool;
  }

  const staticPath = tool.pngPath.replace(/^\/+/, '');
  return {
    ...tool,
    pngPath: staticFile(staticPath),
  };
};

const ToolSlots = ({ tools = [], accent, frame, size = 46 }) => (
  <div className="mt-4 flex flex-wrap items-center gap-3">
    {tools.filter((tool) => tool?.visible !== false).map((tool, index) => {
      const resolvedTool = getRemotionTool(tool);
      const opacity = interpolate(frame, [10 + index * 4, 20 + index * 4], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const y = interpolate(frame, [10 + index * 4, 20 + index * 4], [10, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

      return (
        <div
          key={`${tool}-${index}`}
          style={{
            opacity,
            transform: `translateY(${y}px)`,
          }}
        >
          <ToolIcon tool={resolvedTool} accent={accent} size={size} ImageComponent={Img} />
        </div>
      );
    })}
  </div>
);

const getTimelineItems = () =>
  scenes.map((scene, sceneIndex) => ({
    id: scene.id,
    scene,
    sceneIndex,
    indexLabel: scene.indexLabel,
    label: scene.timelineLabel,
  }));

const SceneContent = ({ scene, localFrame, layerMode }) => {
  const { fps } = useVideoConfig();
  const contentScene = scene;
  const moduleVisible = (key) => contentScene.modules?.[key] !== false;
  const showRightInfo =
    moduleVisible('eyebrow') || moduleVisible('title') || moduleVisible('subtitle') || moduleVisible('cards') || moduleVisible('description');
  const layout = {
    ...defaultLayout,
    ...(contentScene.layout || {}),
    mediaFrame: { ...defaultLayout.mediaFrame, ...(contentScene.layout?.mediaFrame || {}) },
    project: { ...defaultLayout.project, ...(contentScene.layout?.project || {}) },
    info: { ...defaultLayout.info, ...(contentScene.layout?.info || {}) },
    videoLink: { ...defaultVideoLinkLayout, ...(contentScene.layout?.videoLink || {}) },
  };
  const showAll = layerMode === 'all';
  const showText = showAll || layerMode === 'text';
  const showTools = showAll || layerMode === 'tools';
  const showFrame = showAll || layerMode === 'frame';
  const showMediaFrame = showFrame || layerMode === 'media-frame';
  const showMeta = showAll || layerMode === 'meta';
  const showVideoLink = showAll || layerMode === 'video-link';
  const entrance = spring({ frame: localFrame, fps, config: { damping: 200, stiffness: 120, mass: 0.9 } });
  const titleY = interpolate(entrance, [0, 1], [44, 0]);
  const titleOpacity = interpolate(localFrame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sideRotate = interpolate(localFrame, [0, 90], [-8, 0], { extrapolateRight: 'clamp' });
  const descriptionOpacity = interpolate(localFrame, [58, 74], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const descriptionY = interpolate(localFrame, [58, 74], [12, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const videoLinkOpacity = interpolate(localFrame, [18, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const videoLinkY = interpolate(localFrame, [18, 30], [18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      {showFrame && (
        <div
          className="absolute right-[112px] top-[96px] h-[220px] w-[220px] border border-white/[0.06]"
          style={{
            opacity: titleOpacity,
            transform: `rotate(${sideRotate}deg) scale(${interpolate(entrance, [0, 1], [0.92, 1])})`,
            boxShadow: `0 0 80px ${contentScene.accent}18`,
          }}
        >
          <div
            className="absolute inset-10 border border-white/[0.08]"
            style={{ transform: `rotate(${localFrame * 0.35}deg)` }}
          />
        </div>
      )}

      <div className="relative z-10 h-full">
        <div>
          {showMediaFrame && moduleVisible('mediaFrame') && (
          <div
            className="absolute overflow-hidden border border-white/[0.08]"
            style={{
              left: layout.mediaFrame.x,
              top: layout.mediaFrame.y,
              width: layout.mediaFrame.width,
              height: layout.mediaFrame.height,
              opacity: interpolate(localFrame, [6, 28], [0, 0.55], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              transform: `scale(${interpolate(localFrame, [6, 28], [0.985, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })})`,
            }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[length:80px_80px] opacity-40" />
            <div
              className="absolute left-0 top-0 h-full w-24 opacity-25"
              style={{
                transform: `translateX(${interpolate(localFrame % 126, [0, 126], [-160, 1100])}px)`,
                background: `linear-gradient(90deg, transparent, ${contentScene.accent}, transparent)`,
              }}
            />
            <div className="absolute right-5 top-5 flex items-center gap-2">
              <span className="tech-readout">Media Safe Area</span>
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  opacity: interpolate(Math.sin(localFrame / 7), [-1, 1], [0.35, 1]),
                  backgroundColor: contentScene.accent,
                  boxShadow: `0 0 18px ${contentScene.accent}`,
                }}
              />
            </div>
            <span className="absolute -left-[1px] -top-[1px] h-16 w-16 border-l-2 border-t-2" style={{ borderColor: contentScene.accent }} />
            <span className="absolute -right-[1px] -top-[1px] h-16 w-16 border-r-2 border-t-2" style={{ borderColor: contentScene.accent }} />
            <span className="absolute -bottom-[1px] -left-[1px] h-16 w-16 border-b-2 border-l-2" style={{ borderColor: contentScene.accent }} />
            <span className="absolute -bottom-[1px] -right-[1px] h-16 w-16 border-b-2 border-r-2" style={{ borderColor: contentScene.accent }} />
          </div>
          )}
          {showTools && moduleVisible('tools') && (
          <div
            className="absolute flex items-center gap-5"
            style={{
              left: layout.project.x,
              top: layout.project.y,
              opacity: interpolate(localFrame, [8, 18], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              transform: `translateX(${interpolate(localFrame, [8, 18], [-28, 0], {
                extrapolateRight: 'clamp',
              })}px)`,
            }}
          >
            <span className="h-[56px] w-[4px]" style={{ backgroundColor: contentScene.accent }} />
            <div>
              <p className="font-mono uppercase tracking-[0.34em] text-white/35" style={{ fontSize: layout.project.labelSize }}>
                Current Tools
              </p>
              <p className="mt-3 uppercase tracking-[0.12em] text-white/75" style={{ fontSize: layout.project.titleSize }}>
                {contentScene.projectLabel}
              </p>
              <ToolSlots tools={contentScene.tools} accent={contentScene.accent} frame={localFrame} size={layout.project.toolIconSize} />
            </div>
          </div>
          )}
        </div>

        {showRightInfo && (
        <div className="absolute flex flex-col" style={{ left: layout.info.x, top: layout.info.y, width: layout.info.width }}>
          {showText && (
          <>
          {moduleVisible('eyebrow') && (
          <div
            className="mb-6 flex items-center gap-4"
            style={{
              opacity: titleOpacity,
              transform: `translateX(${interpolate(localFrame, [0, 10], [-28, 0], {
                extrapolateRight: 'clamp',
              })}px)`,
            }}
          >
            <span className="h-[1px] w-16" style={{ backgroundColor: contentScene.accent }} />
            <span className="font-mono uppercase tracking-[0.36em] text-white/55" style={{ fontSize: layout.eyebrowSize }}>
              {contentScene.eyebrow}
            </span>
          </div>
          )}

          {moduleVisible('title') && (
          <h2
            className="max-w-[520px] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-white"
            style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, fontSize: layout.titleSize }}
          >
            {contentScene.title}
          </h2>
          )}

          {moduleVisible('subtitle') && (
          <p
            className="mt-5 max-w-[480px] font-medium uppercase tracking-[0.12em] text-white/60"
            style={{
              fontSize: layout.subtitleSize,
              opacity: interpolate(localFrame, [7, 17], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              transform: `translateY(${interpolate(localFrame, [7, 17], [24, 0], {
                extrapolateRight: 'clamp',
              })}px)`,
            }}
          >
            {contentScene.subtitle}
          </p>
          )}

          </>
          )}

          {(moduleVisible('cards') || moduleVisible('description')) && (
          <div className="relative mt-8 min-h-[294px]">
            {showMeta && moduleVisible('cards') && (
            <div className="absolute inset-x-0 top-0 flex flex-col gap-3">
              {contentScene.meta.map((item, index) => (
                <TechCard
                  key={item}
                  label={`Layer ${String(index + 1).padStart(2, '0')}`}
                  value={item}
                  delay={18 + index * 5}
                  accent={contentScene.accent}
                  frame={localFrame}
                  labelSize={layout.cardTitleSize}
                  valueSize={layout.cardValueSize}
                />
              ))}
            </div>
            )}
            {showText && moduleVisible('description') && (
            <div
              className="description-copy absolute inset-x-0 top-0 min-h-[190px] border-l border-white/12 pl-6 font-light text-white/65"
              style={{
                fontSize: layout.descriptionSize,
                opacity: descriptionOpacity,
                transform: `translateY(${descriptionY}px)`,
              filter: `blur(${interpolate(descriptionOpacity, [0, 1], [6, 0])}px)`,
              }}
            >
              {contentScene.description}
            </div>
            )}
          </div>
          )}
          {((showText && (moduleVisible('eyebrow') || moduleVisible('title') || moduleVisible('subtitle') || moduleVisible('description'))) ||
            (showMeta && moduleVisible('cards'))) && (
          <div
            className="mt-7 h-[1px] w-full"
            style={{
              opacity: interpolate(localFrame, [18, 32], [0, 0.7], { extrapolateRight: 'clamp' }),
              transform: `scaleX(${interpolate(localFrame, [18, 32], [0, 1], { extrapolateRight: 'clamp' })})`,
              background: `linear-gradient(90deg, transparent, ${contentScene.accent}, transparent)`,
            }}
          />
          )}
        </div>
        )}
        {showVideoLink && moduleVisible('videoLink') && contentScene.videoLink && (
          <div
            className="video-link-panel absolute px-5 py-4"
            style={{
              left: layout.videoLink.x,
              top: layout.videoLink.y,
              width: layout.videoLink.width,
              opacity: videoLinkOpacity,
              transform: `translateY(${videoLinkY}px)`,
              '--accent': contentScene.accent,
            }}
          >
            <span className="video-link-corner video-link-corner-tl" />
            <span className="video-link-corner video-link-corner-br" />
            <div className="video-link-rail" />
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="text-left">
                <p
                  className="video-link-label font-mono uppercase"
                  style={{ fontSize: layout.videoLink.labelSize }}
                >
                  {contentScene.videoLinkLabel || 'Full Video Link'}
                </p>
              </div>
              <div className="video-link-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>
            <p
              className="video-link-url relative z-10 mt-3 break-all font-mono leading-snug"
              style={{ fontSize: layout.videoLink.textSize }}
            >
              {contentScene.videoLink}
            </p>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const Timeline = ({ activeIndex, frame, showBackground }) => {
  const timelineItems = getTimelineItems();
  const activeTimelineIndex = Math.max(0, timelineItems.findIndex((item) => item.sceneIndex === activeIndex));
  const progress = ((activeTimelineIndex + 0.72) / timelineItems.length) * 100;

  return (
    <div
      className={`absolute bottom-0 left-0 right-0 z-20 h-[154px] border-t border-white/10 px-[132px] pt-7 ${
        showBackground ? 'bg-black/42 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="relative h-[2px] bg-white/12">
        <div
          className="absolute left-0 top-0 h-full"
          style={{
            width: `${progress}%`,
            background: `linear-gradient(90deg, ${scenes[activeIndex].accent}, rgba(255,255,255,0.85))`,
          }}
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
                  <p className="mt-2 truncate text-[20px] uppercase tracking-[0.08em] text-white/75">
                    {item.label}
                  </p>
                </div>
                {active && (
                  <div className="flex flex-col items-end gap-3">
                    <span
                      className="mt-1 h-3 w-3 rounded-full"
                      style={{
                        opacity: interpolate(Math.sin(frame / 5), [-1, 1], [0.45, 1]),
                        backgroundColor: scene.accent,
                        boxShadow: `0 0 24px ${scene.accent}`,
                      }}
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
};

export const RemotionPortfolio = ({ showBackground = false, singleSceneId = null, layerMode = 'all' }) => {
  const frame = useCurrentFrame();
  const active = getActiveRange(frame, singleSceneId);
  const fadeIn = interpolate(active.localFrame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(active.localFrame, [active.duration - 12, active.duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = Math.min(fadeIn, fadeOut);

  const backgroundOnly = layerMode === 'background';
  const showTimeline = (layerMode === 'all' || layerMode === 'timeline') && active.scene.modules?.timeline !== false;
  const shouldShowBackground = showBackground || backgroundOnly;

  return (
    <AbsoluteFill style={{ backgroundColor: shouldShowBackground ? '#07080a' : 'transparent' }}>
      {shouldShowBackground && <BackgroundGrid accent={active.scene.accent} frame={frame} />}
      {!backgroundOnly && (
        <AbsoluteFill style={{ opacity }}>
          <SceneContent scene={active.scene} localFrame={active.localFrame} layerMode={layerMode} />
        </AbsoluteFill>
      )}
      {showTimeline && (
        <Timeline
          activeIndex={active.index}
          frame={frame}
          showBackground={showBackground}
        />
      )}
    </AbsoluteFill>
  );
};
