import React from 'react';
import {AbsoluteFill} from 'remotion';
import {InkDefs} from './ink';
import {InkOpenScene} from './InkOpen';
export const Thumb2: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080">
			<InkDefs />
			<g transform="translate(300 -20) scale(1.04)"><InkOpenScene f={392} /></g>
			<rect width={1920} height={1080} fill="url(#fadeL)" />
			<defs><linearGradient id="fadeL" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0.85" /><stop offset="0.55" stopColor="#000" stopOpacity="0" /></linearGradient></defs>
			<text x={80} y={330} fontFamily="Cardo, serif" fontSize={150} fill="#f2ede2">Why cut</text>
			<text x={80} y={490} fontFamily="Cardo, serif" fontSize={150} fill="#d23a24">their way</text>
			<text x={80} y={650} fontFamily="Cardo, serif" fontSize={150} fill="#d23a24">out?</text>
			<rect x={80} y={720} width={500} height={66} fill="#f2ede2" />
			<text x={105} y={766} fontFamily="DM Sans, sans-serif" fontSize={36} fontWeight={700} letterSpacing={6} fill="#141414">DYATLOV PASS · 1959</text>
		</svg>
	</AbsoluteFill>
);
