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

---

# 中文说明

这是一个用于视频作品集包装层的前端动效模板，技术栈为 React + Vite + Tailwind CSS + Framer Motion，并包含 Remotion 导出配置。

它不是用来承载完整作品视频的，而是用来制作开场标题、分区转场、项目标题卡、常驻时间线、工具图标、联系方式等动效包装层。真正的作品视频素材可以在 Premiere Pro、DaVinci Resolve 或其他剪辑软件里放在中间展示区域。

## 安装

```bash
npm install
```

## 本地预览

```bash
npm run dev
```

启动后打开 Vite 输出的地址，通常是：

```text
http://localhost:5173/
```

## 修改文字和页面内容

主要内容配置在：

```text
src/data/scenes.js
```

可以修改的内容包括：

- 每个页面的主标题、副标题、描述文字
- 时间线章节名称
- 工具图标和工具名称
- 卡片内容
- 联系方式占位文字
- 每个页面的强调色和持续时间

也可以直接在网页右侧的编辑面板里调整内容、位置、字号、模块显示状态，然后点击保存。

## 页面 / 场景

默认模板包含：

- `INTRO / Opening`
- `01 / Short-form`
- `02 / Anime Edit`
- `03-1 / AI Anime`
- `03-2 / AI Video`
- `03-3 / AI Music`
- `04-1 / AI Tools`
- `04-2 / Template`
- `OUTRO / Contact`

## 画布尺寸

实际设计尺寸固定为：

```text
1920 x 1080
```

网页里看到的画布会自动缩放，只是为了方便预览。录制或导出时仍然按 1920x1080 制作。

## 背景开关

页面右上角有 `BG ON / BG OFF`。

- `BG ON`：显示黑灰科技感背景，适合直接录制完整包装画面
- `BG OFF`：关闭背景，只保留文字、线条、卡片、时间线等叠加元素，适合做透明叠加层

## 录制用干净预览地址

隐藏编辑界面，只显示 1920x1080 画布：

```text
http://localhost:5173/index.html?capture=1&scene=intro
```

关闭背景的叠加版本：

```text
http://localhost:5173/index.html?capture=1&scene=intro&bg=0
```

把 `scene=intro` 改成其他场景 ID 即可录制对应页面。

## Remotion 导出

打开 Remotion Studio：

```bash
npm run remotion:studio
```

导出透明 ProRes 4444 MOV，适合导入 Premiere Pro：

```bash
npm run render:mov
```

导出透明 WebM：

```bash
npm run render:webm
```

导出透明 PNG 序列：

```bash
npm run render:png
```

导出带黑灰科技背景的 MP4：

```bash
npm run render:bg
```

## 分层导出

可以分别导出背景、文字、工具、线框、媒体占位框、卡片、时间线和视频链接层：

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

在剪辑软件中可以按类似顺序叠放：

```text
V6  layer-timeline.mov
V5  layer-meta-cards.mov
V4  layer-text.mov
V3  layer-media-frame.mov
V2  your portfolio footage
V1  layer-background.mp4
```

## 自定义 PNG 图标

如果要自己导入 PNG 图标，放到：

```text
public/icons/
```

然后重新运行开发服务器，编辑面板里的工具图标下拉列表会自动显示这些图片。

注意：默认仓库只保留 `public/icons/.gitkeep`，不会上传你的个人图标素材。

## 默认模板说明

当前 GitHub 版本使用的是通用占位文案，不包含个人作品内容、联系方式或私人图标。你可以把它作为公开模板使用，再在本地替换成自己的作品集内容。
