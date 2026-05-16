# Portfolio Motion Template

React + Vite + Tailwind CSS + Framer Motion template for recording 1920x1080 video portfolio packaging layers.

## Install

```bash
npm install
```

## Preview

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

## Recording / Export URLs

Use capture mode to hide the preview UI and show only the real `1920x1080` canvas:

```text
http://localhost:5173/index.html?capture=1&scene=intro
```

Scene IDs:

- `intro`
- `shortform`
- `anime`
- `ai-anime`
- `ai-video`
- `ai-music`
- `workflow-tool`
- `template-workflow`
- `outro`

For overlay recording without the background:

```text
http://localhost:5173/index.html?capture=1&scene=intro&bg=0
```

## Build

```bash
npm run build
```

## Remotion Export

Open Remotion Studio:

```bash
npm run remotion:studio
```

Render transparent ProRes 4444 for Premiere Pro:

```bash
npm run render:mov
```

Render transparent WebM VP9:

```bash
npm run render:webm
```

Render transparent PNG sequence:

```bash
npm run render:png
```

Render with the dark tech background baked in:

```bash
npm run render:bg
```

Render separate layers:

```bash
npm run render:layer:bg
npm run render:layer:text
npm run render:layer:tools
npm run render:layer:frame
npm run render:layer:media-frame
npm run render:layer:meta
npm run render:layer:timeline
npm run render:layer:video-link
```

Layer outputs are intended for stacking in Premiere Pro:

```text
V6  layer-timeline.mov
V5  layer-meta-cards.mov
V4  layer-text.mov
V3  layer-media-frame.mov
V2  your portfolio footage
V1  layer-background.mp4
```

Single scene composition IDs are also available in Remotion Studio, for example:

```text
Scene-intro-Alpha
Scene-shortform-Alpha
Scene-anime-Alpha
Scene-ai-anime-Alpha
Scene-ai-video-Alpha
Scene-ai-music-Alpha
Scene-workflow-tool-Alpha
Scene-template-workflow-Alpha
Scene-outro-Alpha
```

## Editing Content

All scene text, section labels, accents, and durations live in:

```text
src/data/scenes.js
```

Use the scene selector buttons to switch between:

- `INTRO / Opening`
- `01 / Short-form`
- `02 / Anime Edit`
- `03-1 / AI Anime`
- `03-2 / AI Video`
- `03-3 / AI Music`
- `04-1 / AI Tools`
- `04-2 / Template`
- `OUTRO / Contact`

The canvas is designed at `1920x1080` and scaled only for browser preview. Toggle `BG ON / BG OFF` to record a background version or an overlay-friendly version that keeps text, lines, cards, and the persistent timeline.

## Remotion Migration Notes

The scene data is centralized and each visual layer is componentized, so a future Remotion version can reuse `scenes`, `SceneContent`, `BackgroundGrid`, and `PersistentTimeline`. Replace click-driven state with frame-driven scene sequencing using Remotion `Sequence`, `interpolate`, and composition props.
