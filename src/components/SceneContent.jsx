import React from 'react';
import { motion } from 'framer-motion';
import TechCard from './TechCard';
import ToolIcon from './ToolIcon';
import { defaultLayout } from '../data/scenes';

const defaultVideoLinkLayout = defaultLayout.videoLink || {
  x: 1288,
  y: 842,
  width: 520,
  labelSize: 11,
  textSize: 18,
};

const titleVariants = {
  hidden: { opacity: 0, y: 44, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

const ToolSlots = ({ tools = [], accent, size = 46 }) => (
  <div className="mt-4 flex flex-wrap items-center gap-3">
    {tools.filter((tool) => tool?.visible !== false).map((tool, index) => (
      <motion.div
        key={`${tool}-${index}`}
        initial={{ opacity: 0, y: 10, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.32, delay: 0.32 + index * 0.07, ease: 'easeOut' }}
      >
        <ToolIcon tool={tool} accent={accent} size={size} />
      </motion.div>
    ))}
  </div>
);

export default function SceneContent({ scene, isPlaying }) {
  const descriptionDelay = 1.9;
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

  return (
    <div className="absolute inset-0">
      <motion.div
        className="absolute right-[112px] top-[96px] h-[220px] w-[220px] border border-white/[0.06]"
        style={{ boxShadow: `0 0 80px ${contentScene.accent}18` }}
        initial={{ opacity: 0, rotate: -8, scale: 0.9 }}
        animate={{ opacity: 1, rotate: isPlaying ? 0 : -4, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <motion.div
          className="absolute inset-10 border border-white/[0.08]"
          animate={{ rotate: isPlaying ? 360 : 14 }}
          transition={{ duration: 18, repeat: isPlaying ? Infinity : 0, ease: 'linear' }}
        />
      </motion.div>

      <div className="relative z-10 h-full">
        <div>
          {moduleVisible('mediaFrame') && (
          <motion.div
            className="absolute overflow-hidden border border-white/[0.08]"
            style={{
              left: layout.mediaFrame.x,
              top: layout.mediaFrame.y,
              width: layout.mediaFrame.width,
              height: layout.mediaFrame.height,
            }}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 0.55, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.18, ease: 'easeOut' }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[length:80px_80px] opacity-40" />
            <motion.div
              className="absolute left-0 top-0 h-full w-24 opacity-25"
              style={{ background: `linear-gradient(90deg, transparent, ${contentScene.accent}, transparent)` }}
              animate={{ x: [-160, 1100] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="absolute right-5 top-5 flex items-center gap-2">
              <span className="tech-readout">Media Safe Area</span>
              <motion.span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: contentScene.accent, boxShadow: `0 0 18px ${contentScene.accent}` }}
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
            <span className="absolute -left-[1px] -top-[1px] h-16 w-16 border-l-2 border-t-2" style={{ borderColor: contentScene.accent }} />
            <span className="absolute -right-[1px] -top-[1px] h-16 w-16 border-r-2 border-t-2" style={{ borderColor: contentScene.accent }} />
            <span className="absolute -bottom-[1px] -left-[1px] h-16 w-16 border-b-2 border-l-2" style={{ borderColor: contentScene.accent }} />
            <span className="absolute -bottom-[1px] -right-[1px] h-16 w-16 border-b-2 border-r-2" style={{ borderColor: contentScene.accent }} />
          </motion.div>
          )}
          {moduleVisible('tools') && (
          <motion.div
            className="absolute flex items-center gap-5"
            style={{ left: layout.project.x, top: layout.project.y }}
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.18, ease: 'easeOut' }}
          >
            <span className="h-[56px] w-[4px]" style={{ backgroundColor: contentScene.accent }} />
            <div>
              <p className="font-mono uppercase tracking-[0.34em] text-white/32" style={{ fontSize: layout.project.labelSize }}>
                Current Tools
              </p>
              <p className="mt-3 uppercase tracking-[0.12em] text-white/72" style={{ fontSize: layout.project.titleSize }}>
                {contentScene.projectLabel}
              </p>
              <ToolSlots tools={contentScene.tools} accent={contentScene.accent} size={layout.project.toolIconSize} />
            </div>
          </motion.div>
          )}
        </div>

        {showRightInfo && (
        <div className="absolute flex flex-col" style={{ left: layout.info.x, top: layout.info.y, width: layout.info.width }}>
          {moduleVisible('eyebrow') && (
          <motion.div
            className="mb-6 flex items-center gap-4"
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <span className="h-[1px] w-16" style={{ backgroundColor: contentScene.accent }} />
            <span className="font-mono uppercase tracking-[0.36em] text-white/50" style={{ fontSize: layout.eyebrowSize }}>
              {contentScene.eyebrow}
            </span>
          </motion.div>
          )}

          {moduleVisible('title') && (
          <motion.h2
            className="max-w-[520px] font-semibold uppercase leading-[1.02] tracking-[0.01em] text-white"
            style={{ fontSize: layout.titleSize }}
            variants={titleVariants}
            initial="hidden"
            animate="visible"
          >
            {contentScene.title}
          </motion.h2>
          )}

          {moduleVisible('subtitle') && (
          <motion.p
            className="mt-5 max-w-[480px] font-medium uppercase tracking-[0.12em] text-white/55"
            style={{ fontSize: layout.subtitleSize }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.12, ease: 'easeOut' }}
          >
            {contentScene.subtitle}
          </motion.p>
          )}

          {(moduleVisible('cards') || moduleVisible('description')) && (
          <div className="relative mt-8 min-h-[294px]">
            {moduleVisible('cards') && (
            <div className="absolute inset-x-0 top-0 flex flex-col gap-3">
              {contentScene.meta.map((item, index) => (
              <TechCard
                  key={item}
                  label={`Layer ${String(index + 1).padStart(2, '0')}`}
                  value={item}
                  delay={0.24 + index * 0.12}
                accent={contentScene.accent}
                visibleSeconds={contentScene.metaDurationSeconds}
                labelSize={layout.cardTitleSize}
                valueSize={layout.cardValueSize}
              />
              ))}
            </div>
            )}

            {moduleVisible('description') && (
            <motion.div
              className="description-copy absolute inset-x-0 top-0 min-h-[190px] border-l border-white/12 pl-6 font-light text-white/62"
              style={{ fontSize: layout.descriptionSize }}
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.38, delay: descriptionDelay, ease: 'easeOut' }}
            >
              {contentScene.description}
            </motion.div>
            )}
          </div>
          )}

          <motion.div
            className="mt-7 h-[1px] w-full"
            style={{ background: `linear-gradient(90deg, transparent, ${contentScene.accent}, transparent)` }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.7 }}
            transition={{ duration: 0.35, delay: 0.28, ease: 'easeOut' }}
          />
        </div>
        )}

        {moduleVisible('videoLink') && contentScene.videoLink && (
          <motion.div
            className="video-link-panel absolute px-5 py-4 backdrop-blur-md"
            style={{
              left: layout.videoLink.x,
              top: layout.videoLink.y,
              width: layout.videoLink.width,
              '--accent': contentScene.accent,
            }}
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.38, delay: 0.32, ease: 'easeOut' }}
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
          </motion.div>
        )}
      </div>
    </div>
  );
}
