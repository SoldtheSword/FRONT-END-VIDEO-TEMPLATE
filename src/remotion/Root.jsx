import React from 'react';
import { Composition } from 'remotion';
import { CANVAS, scenes } from '../data/scenes';
import { RemotionPortfolio } from './RemotionPortfolio';
import '../styles.css';
import './remotion.css';

const totalDuration = scenes.reduce((sum, scene) => sum + scene.durationSeconds * CANVAS.fps, 0);

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="PortfolioAlpha"
        component={RemotionPortfolio}
        durationInFrames={totalDuration}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
        defaultProps={{ showBackground: false, singleSceneId: null, layerMode: 'all' }}
      />
      <Composition
        id="PortfolioBackground"
        component={RemotionPortfolio}
        durationInFrames={totalDuration}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
        defaultProps={{ showBackground: true, singleSceneId: null, layerMode: 'all' }}
      />
      <Composition
        id="Layer-Background"
        component={RemotionPortfolio}
        durationInFrames={totalDuration}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
        defaultProps={{ showBackground: true, singleSceneId: null, layerMode: 'background' }}
      />
      <Composition
        id="Layer-Text"
        component={RemotionPortfolio}
        durationInFrames={totalDuration}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
        defaultProps={{ showBackground: false, singleSceneId: null, layerMode: 'text' }}
      />
      <Composition
        id="Layer-Frame"
        component={RemotionPortfolio}
        durationInFrames={totalDuration}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
        defaultProps={{ showBackground: false, singleSceneId: null, layerMode: 'frame' }}
      />
      <Composition
        id="Layer-CurrentTools"
        component={RemotionPortfolio}
        durationInFrames={totalDuration}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
        defaultProps={{ showBackground: false, singleSceneId: null, layerMode: 'tools' }}
      />
      <Composition
        id="Layer-MediaFrame"
        component={RemotionPortfolio}
        durationInFrames={totalDuration}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
        defaultProps={{ showBackground: false, singleSceneId: null, layerMode: 'media-frame' }}
      />
      <Composition
        id="Layer-MetaCards"
        component={RemotionPortfolio}
        durationInFrames={totalDuration}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
        defaultProps={{ showBackground: false, singleSceneId: null, layerMode: 'meta' }}
      />
      <Composition
        id="Layer-Timeline"
        component={RemotionPortfolio}
        durationInFrames={totalDuration}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
        defaultProps={{ showBackground: false, singleSceneId: null, layerMode: 'timeline' }}
      />
      <Composition
        id="Layer-VideoLink"
        component={RemotionPortfolio}
        durationInFrames={totalDuration}
        fps={CANVAS.fps}
        width={CANVAS.width}
        height={CANVAS.height}
        defaultProps={{ showBackground: false, singleSceneId: null, layerMode: 'video-link' }}
      />
      {scenes.map((scene) => (
        <Composition
          key={`${scene.id}-alpha`}
          id={`Scene-${scene.id}-Alpha`}
          component={RemotionPortfolio}
          durationInFrames={scene.durationSeconds * CANVAS.fps}
          fps={CANVAS.fps}
          width={CANVAS.width}
          height={CANVAS.height}
          defaultProps={{ showBackground: false, singleSceneId: scene.id, layerMode: 'all' }}
        />
      ))}
      {scenes.map((scene) => (
        <Composition
          key={`${scene.id}-bg`}
          id={`Scene-${scene.id}-Background`}
          component={RemotionPortfolio}
          durationInFrames={scene.durationSeconds * CANVAS.fps}
          fps={CANVAS.fps}
          width={CANVAS.width}
          height={CANVAS.height}
          defaultProps={{ showBackground: true, singleSceneId: scene.id, layerMode: 'all' }}
        />
      ))}
      {scenes.flatMap((scene) =>
        ['text', 'tools', 'frame', 'media-frame', 'meta', 'timeline', 'video-link'].map((layerMode) => (
          <Composition
            key={`${scene.id}-${layerMode}`}
            id={`Scene-${scene.id}-${layerMode}`}
            component={RemotionPortfolio}
            durationInFrames={scene.durationSeconds * CANVAS.fps}
            fps={CANVAS.fps}
            width={CANVAS.width}
            height={CANVAS.height}
            defaultProps={{ showBackground: false, singleSceneId: scene.id, layerMode }}
          />
        )),
      )}
    </>
  );
};
