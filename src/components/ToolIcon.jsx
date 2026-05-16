import React, { useState } from 'react';
import AceStudio from '@lobehub/icons/es/Ace/components/Mono';
import Adobe from '@lobehub/icons/es/Adobe/components/Color';
import AdobeFirefly from '@lobehub/icons/es/AdobeFirefly/components/Color';
import Bilibili from '@lobehub/icons/es/Bilibili/components/Color';
import CapCut from '@lobehub/icons/es/CapCut/components/Mono';
import Claude from '@lobehub/icons/es/Claude/components/Color';
import Figma from '@lobehub/icons/es/Figma/components/Color';
import Gemini from '@lobehub/icons/es/Gemini/components/Color';
import Jimeng from '@lobehub/icons/es/Jimeng/components/Color';
import Kling from '@lobehub/icons/es/Kling/components/Color';
import Midjourney from '@lobehub/icons/es/Midjourney/components/Mono';
import NanoBanana from '@lobehub/icons/es/NanoBanana/components/Color';
import Notion from '@lobehub/icons/es/Notion/components/Mono';
import OpenAI from '@lobehub/icons/es/OpenAI/components/Mono';
import Pika from '@lobehub/icons/es/Pika/components/Mono';
import Runway from '@lobehub/icons/es/Runway/components/Mono';

const iconRegistry = {
  acestudio: { Component: AceStudio, color: '#ffffff', tint: '#6f7cff' },
  adobe: { Component: Adobe, tint: '#eb1000' },
  'adobe-firefly': { Component: AdobeFirefly, tint: '#ff6a00' },
  bilibili: { Component: Bilibili, tint: '#00aeec' },
  capcut: { Component: CapCut, color: '#ffffff', tint: '#ffffff' },
  claude: { Component: Claude, tint: '#d97757' },
  figma: { Component: Figma, tint: '#a259ff' },
  gemini: { Component: Gemini, tint: '#8ab4f8' },
  jimeng: { Component: Jimeng, tint: '#ffffff' },
  kling: { Component: Kling, tint: '#8b5cf6' },
  midjourney: { Component: Midjourney, color: '#ffffff', tint: '#ffffff' },
  'nano-banana': { Component: NanoBanana, tint: '#fcd53f' },
  notion: { Component: Notion, color: '#ffffff', tint: '#ffffff' },
  openai: { Component: OpenAI, color: '#ffffff', tint: '#10a37f' },
  pika: { Component: Pika, color: '#ffd74a', tint: '#ffd74a' },
  runway: { Component: Runway, color: '#ffffff', tint: '#ffffff' },
};

export const TOOL_ICON_OPTIONS = [
  { id: 'custom', label: 'Text Only' },
  { id: 'acestudio', label: 'AceStudio' },
  { id: 'adobe', label: 'Adobe' },
  { id: 'adobe-firefly', label: 'Adobe Firefly' },
  { id: 'capcut', label: 'CapCut' },
  { id: 'openai', label: 'OpenAI / GPT' },
  { id: 'runway', label: 'Runway' },
  { id: 'jimeng', label: '即梦 / Jimeng' },
  { id: 'kling', label: 'Kling' },
  { id: 'nano-banana', label: 'Nano Banana' },
  { id: 'pika', label: 'Pika' },
  { id: 'midjourney', label: 'Midjourney' },
  { id: 'gemini', label: 'Gemini' },
  { id: 'claude', label: 'Claude' },
  { id: 'figma', label: 'Figma' },
  { id: 'bilibili', label: 'Bilibili' },
  { id: 'notion', label: 'Notion' },
];

const legacyIconMap = {
  AE: 'adobe',
  AU: 'adobe',
  BILI: 'bilibili',
  CAPCUT: 'capcut',
  ACE: 'acestudio',
  ACESTUDIO: 'acestudio',
  CLAUDE: 'claude',
  CUT: 'capcut',
  FIGMA: 'figma',
  GEMINI: 'gemini',
  JIMENG: 'jimeng',
  GPT: 'openai',
  即梦: 'jimeng',
  KL: 'kling',
  KLING: 'kling',
  MJ: 'midjourney',
  NANO: 'nano-banana',
  NANOBANANA: 'nano-banana',
  OPENAI: 'openai',
  PIKA: 'pika',
  PR: 'adobe',
  PS: 'adobe',
  RUNWAY: 'runway',
  RW: 'runway',
};

export const normalizeTool = (tool) => {
  if (typeof tool === 'string') {
    const label = tool;
    return { icon: legacyIconMap[label.toUpperCase()] || 'custom', label };
  }

  return {
    icon: tool?.icon || 'custom',
    label: tool?.label || '',
    pngPath: tool?.pngPath || '',
    visible: tool?.visible !== false,
  };
};

export default function ToolIcon({ tool, size, accent, ImageComponent = 'img' }) {
  const normalized = normalizeTool(tool);
  const [imageFailed, setImageFailed] = useState(false);
  const iconConfig = iconRegistry[normalized.icon];
  const Icon = iconConfig?.Component;
  const imagePath = normalized.icon === 'png' && !imageFailed ? normalized.pngPath : '';
  const iconSize = Math.max(22, size * 0.74);
  const tint = iconConfig?.tint || accent;
  const hasBrightMonoIcon = iconConfig?.color === '#ffffff';
  const hasImage = Boolean(imagePath);

  return (
    <div
      className={`tool-slot ${hasBrightMonoIcon ? 'tool-slot-bright' : ''} ${hasImage ? 'tool-slot-png' : ''}`}
      style={{
        width: size,
        height: size,
        borderColor: `${tint}66`,
        boxShadow: `0 0 18px ${tint}18`,
      }}
    >
      {imagePath ? (
        <ImageComponent className="tool-slot-image" src={imagePath} alt="" onError={() => setImageFailed(true)} />
      ) : Icon ? (
        <Icon size={iconSize} style={{ color: iconConfig.color }} />
      ) : (
        <span className="tool-slot-fallback" style={{ fontSize: Math.max(10, size * 0.28) }}>
          {normalized.label}
        </span>
      )}
    </div>
  );
}
