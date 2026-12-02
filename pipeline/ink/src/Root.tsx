import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import {Thumb} from './Thumb';
import tl from './timeline.json';
export const Root: React.FC = () => (
	<>
		<Composition id="Video" component={Video} durationInFrames={tl.total} fps={30} width={1920} height={1080} />
		<Composition id="Thumb" component={Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />
	</>
);
