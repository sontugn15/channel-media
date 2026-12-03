import React from 'react';
import {AbsoluteFill} from 'remotion';
import {InkDefs} from './ink';
import {Defs} from './kit';
import {Head} from './scenes';

export const Thumb: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080">
			<InkDefs />
			<Defs />
			<rect width={1920} height={1080} fill="#1c1b19" />
			<circle cx={1330} cy={520} r={620} fill="url(#lampPool)" opacity={1.5} />
			<Head x={1160} y={1160} s={3.1} nose={18} fill="#0b0b0b" stroke="#6a655d" />
			<circle cx={1650} cy={728} r={80} fill="none" stroke="#c8321e" strokeWidth={10} />
			<text x={90} y={330} fontFamily="Cardo, serif" fontSize={150} fill="#f2ede2">Rejected</text>
			<text x={90} y={490} fontFamily="Cardo, serif" fontSize={150} fill="#f2ede2">for his</text>
			<text x={90} y={650} fontFamily="Cardo, serif" fontSize={150} fill="#d23a24">nose?</text>
			<rect x={90} y={720} width={640} height={66} fill="#f2ede2" />
			<text x={115} y={766} fontFamily="DM Sans, sans-serif" fontSize={34} fontWeight={700} letterSpacing={6} fill="#141414">DARWIN · FACE READING</text>
		</svg>
	</AbsoluteFill>
);
