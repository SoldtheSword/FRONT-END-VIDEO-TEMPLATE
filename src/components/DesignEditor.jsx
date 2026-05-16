import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Plus, Save, SlidersHorizontal, Trash2 } from 'lucide-react';
import { defaultLayout, scenes as originalScenes } from '../data/scenes';
import { TOOL_ICON_OPTIONS, normalizeTool } from './ToolIcon';

const getNested = (object, path) => path.split('.').reduce((current, key) => current?.[key], object);

const setNested = (object, path, value) => {
  const keys = path.split('.');
  const next = { ...object };
  let cursor = next;
  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      cursor[key] = value;
      return;
    }
    cursor[key] = { ...(cursor[key] || {}) };
    cursor = cursor[key];
  });
  return next;
};

const defaultVideoLinkLayout = defaultLayout.videoLink || {
  x: 1288,
  y: 842,
  width: 520,
  labelSize: 11,
  textSize: 18,
};

const mergeLayout = (layout) => ({
  ...defaultLayout,
  ...(layout || {}),
  mediaFrame: { ...defaultLayout.mediaFrame, ...(layout?.mediaFrame || {}) },
  project: { ...defaultLayout.project, ...(layout?.project || {}) },
  info: { ...defaultLayout.info, ...(layout?.info || {}) },
  videoLink: { ...defaultVideoLinkLayout, ...(layout?.videoLink || {}) },
});

const MODULES = [
  { id: 'eyebrow', label: 'Eyebrow / Info Block' },
  { id: 'title', label: 'Title' },
  { id: 'subtitle', label: 'Subtitle' },
  { id: 'description', label: 'Description' },
  { id: 'tools', label: 'Current Tools' },
  { id: 'cards', label: 'Cards' },
  { id: 'mediaFrame', label: 'Media Frame' },
  { id: 'videoLink', label: 'Full Video Link' },
  { id: 'timeline', label: 'Timeline' },
];

const NumberControl = ({ label, path, min, max, layout, updateLayout, resetValue }) => (
  <label className="grid gap-1">
    <span className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.18em] text-white/35">
      {label}
      <button
        className="editor-mini-reset"
        onClick={(event) => {
          event.preventDefault();
          updateLayout(path, resetValue);
        }}
        type="button"
      >
        Reset
      </button>
    </span>
    <input
      type="range"
      min={min}
      max={max}
      value={getNested(layout, path)}
      onChange={(event) => updateLayout(path, Number(event.target.value))}
    />
    <input
      className="editor-input h-8"
      type="number"
      value={getNested(layout, path)}
      onChange={(event) => updateLayout(path, Number(event.target.value))}
    />
  </label>
);

const TextControl = ({ label, value, onChange, onReset, multiline = false }) => (
  <label className="grid gap-1">
    <span className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.18em] text-white/35">
      {label}
      <button
        className="editor-mini-reset"
        onClick={(event) => {
          event.preventDefault();
          onReset();
        }}
        type="button"
      >
        Reset
      </button>
    </span>
    {multiline ? (
      <textarea className="editor-input min-h-[104px] resize-y" value={value} onChange={(event) => onChange(event.target.value)} />
    ) : (
      <input className="editor-input" value={value} onChange={(event) => onChange(event.target.value)} />
    )}
  </label>
);

const SelectControl = ({ label, value, options, onChange, onReset }) => (
  <label className="grid gap-1">
    <span className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.18em] text-white/35">
      {label}
      <button
        className="editor-mini-reset"
        onClick={(event) => {
          event.preventDefault();
          onReset();
        }}
        type="button"
      >
        Reset
      </button>
    </span>
    <select className="editor-input" value={value} onChange={(event) => onChange(event.target.value)}>
      {options.map((option) => (
        <option key={option.id} value={option.id}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
);

const EditorGroup = ({ title, children, defaultOpen = false, onReset, onRemove }) => (
  <details className="editor-group" open={defaultOpen}>
    <summary className="editor-summary">
      <span>{title}</span>
      <div className="flex items-center gap-2">
        {onRemove && (
          <button
            className="editor-icon-danger"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onRemove();
            }}
            type="button"
          >
            <Trash2 size={12} />
            Remove Module
          </button>
        )}
        {onReset && (
          <button
            className="editor-reset"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onReset();
            }}
            type="button"
          >
            Reset
          </button>
        )}
        <ChevronDown size={15} className="editor-chevron" />
      </div>
    </summary>
    <div className="grid gap-3 p-3">{children}</div>
  </details>
);

export default function DesignEditor({ scenes, activeIndex, onChangeScenes, onSelectScene, compact = false }) {
  const [status, setStatus] = useState('');
  const [pngIconOptions, setPngIconOptions] = useState([]);
  const activeScene = scenes[activeIndex];
  const originalScene = originalScenes.find((scene) => scene.id === activeScene.id) || originalScenes[activeIndex];
  const toolIconOptions = useMemo(() => [...TOOL_ICON_OPTIONS, ...pngIconOptions], [pngIconOptions]);
  const activeContent = activeScene;
  const originalContent = originalScene;
  const layout = mergeLayout(activeContent.layout);
  const hiddenModules = MODULES.filter((module) => activeContent.modules?.[module.id] === false);
  const moduleVisible = (key) => activeContent.modules?.[key] !== false;

  useEffect(() => {
    let cancelled = false;

    fetch('/api/icons')
      .then((response) => response.json())
      .then((result) => {
        if (!cancelled && result.ok) {
          setPngIconOptions(result.files || []);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPngIconOptions([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const updateActiveScene = (patch) => {
    const nextScenes = scenes.map((scene, index) => (index === activeIndex ? { ...scene, ...patch } : scene));
    onChangeScenes(nextScenes);
  };

  const setModuleVisibility = (key, visible) => {
    updateActiveScene({
      modules: {
        ...(activeScene.modules || {}),
        [key]: visible,
      },
    });
  };

  const updateContentFields = (patch) => updateActiveScene(patch);

  const setContentModuleVisibility = (key, visible) => setModuleVisibility(key, visible);

  const updateLayout = (path, value) => {
    const nextLayout = setNested(layout, path, value);
    updateContentFields({ layout: nextLayout });
  };

  const updateGlobalLayout = (path, value) => {
    const nextScenes = scenes.map((scene) => {
      const sceneLayout = mergeLayout(scene.layout);
      return { ...scene, layout: setNested(sceneLayout, path, value) };
    });
    onChangeScenes(nextScenes);
  };

  const updateMeta = (index, value) => {
    const nextMeta = [...(activeContent.meta || [])];
    nextMeta[index] = value;
    updateContentFields({ meta: nextMeta });
  };

  const getUniqueSceneId = (baseId, sceneList) => {
    let id = baseId;
    let index = 2;
    while (sceneList.some((scene) => scene.id === id)) {
      id = `${baseId}-${index}`;
      index += 1;
    }
    return id;
  };

  const addTimelineChapter = () => {
    const insertIndex = activeIndex + 1;
    const newScene = {
      id: getUniqueSceneId('new-chapter', scenes),
      indexLabel: 'NEW',
      timelineLabel: 'New Chapter',
      timelineModules: ['Text', 'Tools', 'Media Frame', 'Cards', 'Timeline'],
      eyebrow: 'New Section',
      title: 'New Chapter',
      subtitle: 'Standalone Scene',
      description: 'Describe this independent chapter here.',
      projectLabel: 'CUSTOM WORKFLOW',
      tools: [
        { icon: 'custom', label: 'NEW' },
        { icon: 'openai', label: 'GPT' },
      ],
      meta: ['Independent Chapter', 'Full Modules', 'Motion Scene'],
      videoLinkLabel: 'Full Video Link',
      videoLink: '',
      metaDurationSeconds: 2.6,
      accent: activeScene.accent || '#82f8ff',
      durationSeconds: 4,
    };
    const nextScenes = [...scenes.slice(0, insertIndex), newScene, ...scenes.slice(insertIndex)];
    onChangeScenes(nextScenes);
    onSelectScene?.(insertIndex);
  };

  const updateTool = (index, value) => {
    const nextTools = [...(activeContent.tools || [])];
    nextTools[index] = { ...normalizeTool(nextTools[index]), ...value };
    updateContentFields({ tools: nextTools });
  };

  const addTool = () => {
    const nextTools = [...(activeContent.tools || []), { icon: 'custom', label: 'NEW', visible: true }];
    updateContentFields({ tools: nextTools });
  };

  const removeTool = (index) => {
    const nextTools = [...(activeContent.tools || [])];
    nextTools.splice(index, 1);
    updateContentFields({ tools: nextTools });
  };

  const updateToolIcon = (index, value) => {
    if (value.startsWith('png:')) {
      updateTool(index, { icon: 'png', pngPath: value.replace(/^png:/, '') });
      return;
    }

    updateTool(index, { icon: value, pngPath: '' });
  };

  const resetFields = (patch) => {
    updateContentFields(patch);
  };

  const resetLayoutFields = (paths) => {
    let nextLayout = layout;
    paths.forEach((path) => {
      nextLayout = setNested(nextLayout, path, getNested(defaultLayout, path));
    });
    updateContentFields({ layout: nextLayout });
  };

  const resetGlobalLayoutFields = (paths) => {
    const nextScenes = scenes.map((scene) => {
      let nextLayout = mergeLayout(scene.layout);
      paths.forEach((path) => {
        nextLayout = setNested(nextLayout, path, getNested(defaultLayout, path));
      });
      return { ...scene, layout: nextLayout };
    });
    onChangeScenes(nextScenes);
  };

  const saveConfig = async () => {
    setStatus('Saving...');
    const response = await fetch('/api/save-scenes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scenes }),
    });
    const result = await response.json();
    setStatus(result.ok ? 'Saved to src/data/scenes.js' : result.error || 'Save failed');
    window.setTimeout(() => setStatus(''), 1800);
  };

  return (
    <section
      className={`w-full border border-white/10 bg-white/[0.035] p-5 text-white/78 ${
        compact ? 'h-full overflow-y-auto' : 'max-w-[1380px]'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <SlidersHorizontal size={18} className="text-signal" />
          <h2 className="text-base font-semibold uppercase tracking-[0.18em] text-white">Design Editor</h2>
        </div>
        <button className={`control-btn gap-2 ${compact ? 'h-9 px-3' : ''}`} onClick={saveConfig} type="button">
          {status.startsWith('Saved') ? <Check size={15} /> : <Save size={15} />}
          Save
        </button>
      </div>
      {status && <p className="mt-3 font-mono text-[12px] text-signal">{status}</p>}

      <div className="mt-5 grid gap-3">
        {hiddenModules.length > 0 && (
          <div className="editor-hidden-modules">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">Hidden Modules</p>
            <div className="mt-3 grid gap-2">
              {hiddenModules.map((module) => (
                <button className="editor-action-btn justify-between" key={module.id} onClick={() => setContentModuleVisibility(module.id, true)} type="button">
                  <span>{module.label}</span>
                  <Plus size={14} />
                </button>
              ))}
            </div>
          </div>
        )}

        {moduleVisible('timeline') && (
        <EditorGroup
          title="Timeline"
          onRemove={() => setModuleVisibility('timeline', false)}
          onReset={() => {
            resetFields({
              indexLabel: originalScene.indexLabel,
              timelineLabel: originalScene.timelineLabel,
            });
          }}
        >
          <div className="grid grid-cols-2 gap-3">
            <TextControl
              label="Index"
              value={activeScene.indexLabel}
              onChange={(value) => updateActiveScene({ indexLabel: value })}
              onReset={() => updateActiveScene({ indexLabel: originalScene.indexLabel })}
            />
            <TextControl
              label="Main Label"
              value={activeScene.timelineLabel}
              onChange={(value) => updateActiveScene({ timelineLabel: value })}
              onReset={() => updateActiveScene({ timelineLabel: originalScene.timelineLabel })}
            />
          </div>
          <button className="editor-action-btn" onClick={addTimelineChapter} type="button">
            <Plus size={14} />
            Add Independent Chapter
          </button>
        </EditorGroup>
        )}

        {moduleVisible('eyebrow') && (
        <EditorGroup
          title="Eyebrow / Info Block"
          defaultOpen
          onRemove={() => setContentModuleVisibility('eyebrow', false)}
          onReset={() => {
            resetFields({ eyebrow: originalContent.eyebrow });
            resetLayoutFields(['info.x', 'info.y', 'info.width', 'eyebrowSize']);
          }}
        >
          <TextControl
            label="Eyebrow"
            value={activeContent.eyebrow || ''}
            onChange={(value) => updateContentFields({ eyebrow: value })}
            onReset={() => updateContentFields({ eyebrow: originalContent.eyebrow })}
          />
          <div className="grid grid-cols-2 gap-3">
            <NumberControl label="Info X" path="info.x" min={0} max={1600} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.info.x} />
            <NumberControl label="Info Y" path="info.y" min={0} max={900} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.info.y} />
            <NumberControl label="Info W" path="info.width" min={280} max={800} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.info.width} />
            <NumberControl label="Eyebrow Size" path="eyebrowSize" min={8} max={28} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.eyebrowSize} />
          </div>
        </EditorGroup>
        )}

        {moduleVisible('title') && (
        <EditorGroup
          title="Title"
          onRemove={() => setContentModuleVisibility('title', false)}
          onReset={() => {
            resetFields({ title: originalContent.title });
            resetLayoutFields(['titleSize']);
          }}
        >
          <TextControl
            label="Title"
            value={activeContent.title || ''}
            onChange={(value) => updateContentFields({ title: value })}
            onReset={() => updateContentFields({ title: originalContent.title })}
          />
          <NumberControl label="Title Size" path="titleSize" min={24} max={96} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.titleSize} />
        </EditorGroup>
        )}

        {moduleVisible('subtitle') && (
        <EditorGroup
          title="Subtitle"
          onRemove={() => setContentModuleVisibility('subtitle', false)}
          onReset={() => {
            resetFields({ subtitle: originalContent.subtitle });
            resetLayoutFields(['subtitleSize']);
          }}
        >
          <TextControl
            label="Subtitle"
            value={activeContent.subtitle || ''}
            onChange={(value) => updateContentFields({ subtitle: value })}
            onReset={() => updateContentFields({ subtitle: originalContent.subtitle })}
          />
          <NumberControl label="Subtitle Size" path="subtitleSize" min={10} max={40} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.subtitleSize} />
        </EditorGroup>
        )}

        {moduleVisible('description') && (
        <EditorGroup
          title="Description"
          onRemove={() => setContentModuleVisibility('description', false)}
          onReset={() => {
            resetFields({ description: originalContent.description });
            resetLayoutFields(['descriptionSize']);
          }}
        >
          <TextControl
            label="Description"
            value={activeContent.description || ''}
            onChange={(value) => updateContentFields({ description: value })}
            onReset={() => updateContentFields({ description: originalContent.description })}
            multiline
          />
          <NumberControl
            label="Description Size"
            path="descriptionSize"
            min={10}
            max={36}
            layout={layout}
            updateLayout={updateLayout}
            resetValue={defaultLayout.descriptionSize}
          />
        </EditorGroup>
        )}

        {moduleVisible('tools') && (
        <EditorGroup
          title="Current Tools"
          onRemove={() => setContentModuleVisibility('tools', false)}
          onReset={() => {
            resetFields({ projectLabel: originalContent.projectLabel, tools: [...(originalContent.tools || [])] });
            resetLayoutFields(['project.x', 'project.y', 'project.labelSize', 'project.titleSize', 'project.toolIconSize']);
          }}
        >
          <TextControl
            label="Tools Title"
            value={activeContent.projectLabel || ''}
            onChange={(value) => updateContentFields({ projectLabel: value })}
            onReset={() => updateContentFields({ projectLabel: originalContent.projectLabel })}
          />
          <button className="editor-action-btn" onClick={addTool} type="button">
            <Plus size={14} />
            Add Icon
          </button>
          <div className="grid grid-cols-2 gap-3">
            {(activeContent.tools || []).map((tool, index) => {
              const normalizedTool = normalizeTool(tool);
              const originalTool = normalizeTool(originalContent.tools?.[index]);
              const toolIconValue = normalizedTool.icon === 'png' && normalizedTool.pngPath ? `png:${normalizedTool.pngPath}` : normalizedTool.icon;
              const originalIconValue = originalTool.icon === 'png' && originalTool.pngPath ? `png:${originalTool.pngPath}` : originalTool.icon;

              return (
                <div key={index} className="grid gap-2 border border-white/10 bg-white/[0.025] p-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                      Icon {index + 1}
                    </span>
                    <button className="editor-icon-danger" onClick={() => removeTool(index)} type="button">
                      <Trash2 size={13} />
                      Remove
                    </button>
                  </div>
                  <SelectControl
                    label={`Tool Icon ${index + 1}`}
                    value={toolIconValue}
                    options={toolIconOptions}
                    onChange={(value) => updateToolIcon(index, value)}
                    onReset={() => updateToolIcon(index, originalIconValue)}
                  />
                  <TextControl
                    label={`Tool Label ${index + 1}`}
                    value={normalizedTool.label}
                    onChange={(value) => updateTool(index, { label: value })}
                    onReset={() => updateTool(index, { label: originalTool.label })}
                  />
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <NumberControl label="Tools X" path="project.x" min={0} max={1600} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.project.x} />
            <NumberControl label="Tools Y" path="project.y" min={0} max={900} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.project.y} />
            <NumberControl label="Label Size" path="project.labelSize" min={8} max={24} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.project.labelSize} />
            <NumberControl label="Tools Text" path="project.titleSize" min={12} max={42} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.project.titleSize} />
            <NumberControl label="Icon Size" path="project.toolIconSize" min={28} max={76} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.project.toolIconSize} />
          </div>
        </EditorGroup>
        )}

        {moduleVisible('cards') && (
        <EditorGroup
          title="Cards"
          onRemove={() => setContentModuleVisibility('cards', false)}
          onReset={() => {
            resetFields({ meta: [...(originalContent.meta || [])] });
            resetLayoutFields(['cardTitleSize', 'cardValueSize']);
          }}
        >
          <div className="grid gap-3">
            {(activeContent.meta || []).map((item, index) => (
              <TextControl
                key={index}
                label={`Card ${index + 1}`}
                value={item}
                onChange={(value) => updateMeta(index, value)}
                onReset={() => updateMeta(index, originalContent.meta?.[index] || '')}
              />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <NumberControl label="Label Size" path="cardTitleSize" min={8} max={22} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.cardTitleSize} />
            <NumberControl label="Card Text" path="cardValueSize" min={10} max={34} layout={layout} updateLayout={updateLayout} resetValue={defaultLayout.cardValueSize} />
          </div>
        </EditorGroup>
        )}

        {moduleVisible('mediaFrame') && (
        <EditorGroup
          title="Media Frame / Global"
          onRemove={() => setContentModuleVisibility('mediaFrame', false)}
          onReset={() => resetGlobalLayoutFields(['mediaFrame.x', 'mediaFrame.y', 'mediaFrame.width', 'mediaFrame.height'])}
        >
          <p className="text-xs leading-relaxed text-white/42">
            Global safe area. Changes here apply to every scene.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <NumberControl label="Frame X" path="mediaFrame.x" min={0} max={1400} layout={layout} updateLayout={updateGlobalLayout} resetValue={defaultLayout.mediaFrame.x} />
            <NumberControl label="Frame Y" path="mediaFrame.y" min={0} max={900} layout={layout} updateLayout={updateGlobalLayout} resetValue={defaultLayout.mediaFrame.y} />
            <NumberControl label="Frame W" path="mediaFrame.width" min={300} max={1400} layout={layout} updateLayout={updateGlobalLayout} resetValue={defaultLayout.mediaFrame.width} />
            <NumberControl label="Frame H" path="mediaFrame.height" min={180} max={800} layout={layout} updateLayout={updateGlobalLayout} resetValue={defaultLayout.mediaFrame.height} />
          </div>
        </EditorGroup>
        )}

        {moduleVisible('videoLink') && (
        <EditorGroup
          title="Full Video Link"
          onRemove={() => setContentModuleVisibility('videoLink', false)}
          onReset={() => {
            resetFields({
              videoLinkLabel: originalContent.videoLinkLabel || 'Full Video Link',
              videoLink: originalContent.videoLink || '',
            });
            resetLayoutFields(['videoLink.x', 'videoLink.y', 'videoLink.width', 'videoLink.labelSize', 'videoLink.textSize']);
          }}
        >
          <TextControl
            label="Module Title"
            value={activeContent.videoLinkLabel || 'Full Video Link'}
            onChange={(value) => updateContentFields({ videoLinkLabel: value })}
            onReset={() => updateContentFields({ videoLinkLabel: originalContent.videoLinkLabel || 'Full Video Link' })}
          />
          <TextControl
            label="Current Video Full Link"
            value={activeContent.videoLink || ''}
            onChange={(value) => updateContentFields({ videoLink: value })}
            onReset={() => updateContentFields({ videoLink: originalContent.videoLink || '' })}
            multiline
          />
          <div className="grid grid-cols-2 gap-3">
            <NumberControl label="Link X" path="videoLink.x" min={0} max={1700} layout={layout} updateLayout={updateLayout} resetValue={defaultVideoLinkLayout.x} />
            <NumberControl label="Link Y" path="videoLink.y" min={0} max={980} layout={layout} updateLayout={updateLayout} resetValue={defaultVideoLinkLayout.y} />
            <NumberControl label="Link W" path="videoLink.width" min={240} max={760} layout={layout} updateLayout={updateLayout} resetValue={defaultVideoLinkLayout.width} />
            <NumberControl label="Title Size" path="videoLink.labelSize" min={8} max={48} layout={layout} updateLayout={updateLayout} resetValue={defaultVideoLinkLayout.labelSize} />
            <NumberControl label="Link Size" path="videoLink.textSize" min={10} max={32} layout={layout} updateLayout={updateLayout} resetValue={defaultVideoLinkLayout.textSize} />
          </div>
        </EditorGroup>
        )}
      </div>
    </section>
  );
}
