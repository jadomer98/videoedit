import React from 'react';
import {Composition} from 'remotion';
import {CollageFilm, SC} from './Collage';
import {useT} from './anim';

const FPS = 25;
const CollagePreview: React.FC<{H: number}> = ({H}) => {
  const {t} = useT();
  return <CollageFilm t={t} W={1080} H={H} timeline />;
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="PaperCollageVertical" component={CollagePreview} durationInFrames={Math.round(SC.end * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{H: 1920}} />
    <Composition id="PaperCollage" component={CollagePreview} durationInFrames={Math.round(SC.end * FPS)} fps={FPS} width={1080} height={960} defaultProps={{H: 960}} />
  </>
);
