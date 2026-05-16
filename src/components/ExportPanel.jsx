import React, { useMemo, useState } from 'react';
import {
  Check,
  Clapperboard,
  Copy,
  ExternalLink,
  Film,
  Image,
  Layers,
  Loader2,
  MonitorPlay,
  Play,
  Terminal,
} from 'lucide-react';
import { CANVAS } from '../data/scenes';

const formatOptions = [
  {
    id: 'mov',
    label: 'ProRes 4444',
    extension: 'mov',
    description: 'Best for Premiere Pro alpha import',
    flags: '--image-format=png --pixel-format=yuva444p10le --codec=prores --prores-profile=4444',
    icon: Film,
  },
  {
    id: 'webm',
    label: 'WebM VP9',
    extension: 'webm',
    description: 'Transparent browser video',
    flags: '--image-format=png --pixel-format=yuva420p --codec=vp9',
    icon: MonitorPlay,
  },
  {
    id: 'png',
    label: 'PNG Sequence',
    extension: '',
    description: 'Frame-by-frame transparent images',
    flags: '--image-format=png --sequence',
    icon: Image,
  },
  {
    id: 'mp4',
    label: 'MP4 Background',
    extension: 'mp4',
    description: 'Dark background baked in',
    flags: '--codec=h264',
    icon: Clapperboard,
  },
];

const scopeOptions = [
  { id: 'full', label: 'Full Reel' },
  { id: 'scene', label: 'Current Scene' },
];

const layerOptions = [
  { id: 'all', label: 'All Overlay' },
  { id: 'background', label: 'Background' },
  { id: 'text', label: 'Text' },
  { id: 'tools', label: 'Current Tools' },
  { id: 'frame', label: 'Frame' },
  { id: 'media-frame', label: 'Media Frame' },
  { id: 'meta', label: 'Meta Cards' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'video-link', label: 'Video Link' },
];

const getCompositionId = ({ scope, layer, scene }) => {
  if (scope === 'full') {
    if (layer === 'all') return 'PortfolioAlpha';
    if (layer === 'background') return 'Layer-Background';
    if (layer === 'text') return 'Layer-Text';
    if (layer === 'tools') return 'Layer-CurrentTools';
    if (layer === 'frame') return 'Layer-Frame';
    if (layer === 'media-frame') return 'Layer-MediaFrame';
    if (layer === 'meta') return 'Layer-MetaCards';
    if (layer === 'timeline') return 'Layer-Timeline';
    if (layer === 'video-link') return 'Layer-VideoLink';
  }

  if (layer === 'all') return `Scene-${scene.id}-Alpha`;
  if (layer === 'background') return `Scene-${scene.id}-Background`;
  return `Scene-${scene.id}-${layer}`;
};

const getOutputPath = ({ scope, layer, scene, format }) => {
  const base = scope === 'full' ? 'portfolio' : scene.id;
  const suffix = layer === 'all' ? 'alpha' : layer;
  if (format.id === 'png') return `out/${base}-${suffix}-png-sequence`;
  return `out/${base}-${suffix}.${format.extension}`;
};

export default function ExportPanel({ scenes, activeIndex, showBackground }) {
  const [scope, setScope] = useState('scene');
  const [layer, setLayer] = useState(showBackground ? 'background' : 'all');
  const [formatId, setFormatId] = useState('mov');
  const [copied, setCopied] = useState(false);
  const [renderState, setRenderState] = useState({ status: 'idle', message: '' });

  const activeScene = scenes[activeIndex];
  const selectedFormat = formatOptions.find((item) => item.id === formatId) || formatOptions[0];
  const effectiveLayer = selectedFormat.id === 'mp4' ? 'background' : layer;

  const exportData = useMemo(() => {
    const composition = getCompositionId({ scope, layer: effectiveLayer, scene: activeScene });
    const output = getOutputPath({ scope, layer: effectiveLayer, scene: activeScene, format: selectedFormat });
    const command = `npx remotion render src/remotion/index.jsx ${composition} ${output} ${selectedFormat.flags}`;
    const captureUrl = `${window.location.origin}/index.html?capture=1&scene=${activeScene.id}&bg=${
      effectiveLayer === 'background' ? '1' : '0'
    }`;

    return { composition, output, command, captureUrl };
  }, [activeScene, effectiveLayer, scope, selectedFormat]);

  const copyCommand = async () => {
    try {
      setRenderState({ status: 'running', message: 'Syncing current editor state before copying command...' });
      await syncConfig('Synced current editor state before copying command.');
      await navigator.clipboard.writeText(exportData.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch (error) {
      setRenderState({ status: 'error', message: error.message });
    }
  };

  const syncConfig = async (message = 'Synced current editor state.') => {
    const response = await fetch('/api/save-scenes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scenes }),
    });
    const result = await response.json();

    if (!response.ok || !result.ok) {
      throw new Error(result.error || 'Sync failed');
    }

    setRenderState({ status: 'done', message });
  };

  const openCleanPreview = async () => {
    try {
      setRenderState({ status: 'running', message: 'Syncing current editor state before opening preview...' });
      await syncConfig('Synced current editor state for clean preview.');
      window.open(exportData.captureUrl, '_blank', 'noopener,noreferrer');
    } catch (error) {
      setRenderState({ status: 'error', message: error.message });
    }
  };

  const startExport = async () => {
    setRenderState({ status: 'running', message: `Rendering ${exportData.output}...` });

    try {
      const response = await fetch('/api/render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          composition: exportData.composition,
          output: exportData.output,
          formatId: selectedFormat.id,
          scenes,
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        setRenderState({
          status: 'error',
          message: result.error || result.stderr || `Render failed with code ${result.code}`,
        });
        return;
      }

      setRenderState({ status: 'done', message: `Export complete: ${result.output}` });
    } catch (error) {
      setRenderState({
        status: 'error',
        message: `${error.message}. If the dev server was already running before this fix, stop it and run npm run dev again.`,
      });
    }
  };

  return (
    <section className="w-full max-w-[1380px] border border-white/10 bg-white/[0.035] p-5 text-white/78">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <Terminal size={18} className="text-signal" />
            <h2 className="text-base font-semibold uppercase tracking-[0.18em] text-white">Export Console</h2>
          </div>
          <p className="mt-2 text-sm text-white/45">
            Generate Remotion render commands for {CANVAS.width}x{CANVAS.height} output.
          </p>
        </div>
        <button className="control-btn gap-2" onClick={openCleanPreview} type="button">
          <ExternalLink size={16} />
          Sync & Open Preview
        </button>
      </div>

      <div className="mt-5 grid grid-cols-[1fr_1fr_1.35fr] gap-4">
        <div className="export-block">
          <p className="export-label">Range</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {scopeOptions.map((item) => (
              <button
                key={item.id}
                className={`export-choice ${scope === item.id ? 'export-choice-active' : ''}`}
                onClick={() => setScope(item.id)}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="export-block">
          <p className="export-label">Layer</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {layerOptions.map((item) => (
              <button
                key={item.id}
                className={`export-choice ${effectiveLayer === item.id ? 'export-choice-active' : ''}`}
                onClick={() => setLayer(item.id)}
                disabled={formatId === 'mp4' && item.id !== 'background'}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="export-block">
          <p className="export-label">Format</p>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {formatOptions.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={`export-choice gap-2 ${formatId === item.id ? 'export-choice-active' : ''}`}
                  onClick={() => setFormatId(item.id)}
                  type="button"
                  title={item.description}
                >
                  <Icon size={15} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 overflow-hidden border border-white/10 bg-white/[0.018]">
        <div className="grid gap-3 border-b border-white/10 px-4 py-3 lg:grid-cols-2">
          <div className="flex min-w-0 items-center gap-3 font-mono text-[13px] uppercase tracking-[0.12em]">
            <Layers size={15} className="shrink-0 text-white/35" />
            <span className="shrink-0 text-white/42">Composition</span>
            <span className="min-w-0 truncate text-white">{exportData.composition}</span>
          </div>
          <div className="flex min-w-0 items-center gap-3 font-mono text-[13px] uppercase tracking-[0.12em]">
            <Film size={15} className="shrink-0 text-white/35" />
            <span className="shrink-0 text-white/42">Output</span>
            <span className="min-w-0 truncate text-white">{exportData.output}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <p className="export-label">Direct Export</p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              className="control-btn h-9 gap-2"
              onClick={startExport}
              disabled={renderState.status === 'running'}
              type="button"
            >
              {renderState.status === 'running' ? <Loader2 className="animate-spin" size={15} /> : <Play size={15} />}
              {renderState.status === 'running' ? 'Rendering' : 'Start Export'}
            </button>
            <button className="control-btn h-9 gap-2" onClick={copyCommand} type="button">
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Copied' : 'Copy Command'}
            </button>
          </div>
        </div>

        {renderState.message && (
          <p
            className={`border-b border-white/10 px-4 py-3 font-mono text-[12px] ${
              renderState.status === 'error'
                ? 'text-red-300'
                : renderState.status === 'done'
                  ? 'text-signal'
                  : 'text-white/55'
            }`}
          >
            {renderState.message}
          </p>
        )}

        <div className="grid gap-2 px-4 py-3">
          <p className="export-label">Command</p>
          <pre className="overflow-x-auto border border-white/10 bg-black/20 px-3 py-2 font-mono text-[12px] leading-6 text-white/72">
            {exportData.command}
          </pre>
        </div>
      </div>
    </section>
  );
}
