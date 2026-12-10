import React from 'react';
import {AbsoluteFill} from 'remotion';
import {InkDefs} from './ink';
import {Defs, Fog, Snow} from './kit';
import {Coat, Isle, Tower, Swell} from './scenes';

// Flannan Isles thumbnail: the lighthouse on its rock at left, one red-edged coat on a peg at right.
export const Thumb: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080">
			<InkDefs />
			<Defs />
			<rect width={1920} height={1080} fill="url(#storm)" />
			<Fog f={30} y={420} o={0.5} seed={4} />
			<Isle x={1500} y={860} s={0.9} f={20} />
			<Tower x={1480} y={610} s={0.85} dark />
			<Swell f={30} y={860} />
			<Snow f={50} n={70} wind={-4} speed={8} seed={3} size={2} />
			<rect x={70} y={120} width={14} height={420} fill="#4a3f35" />
			<rect x={70} y={150} width={420} height={26} fill="#4a3f35" stroke="#141414" strokeWidth={4} />
			<Coat x={380} y={170} s={1.6} red />
			<text x={560} y={300} fontFamily="Cardo, serif" fontSize={150} fill="#f2ede2">He left</text>
			<text x={560} y={460} fontFamily="Cardo, serif" fontSize={150} fill="#f2ede2">his <tspan fill="#d23a24">coat.</tspan></text>
			<rect x={560} y={520} width={640} height={66} fill="#f2ede2" />
			<text x={585} y={566} fontFamily="DM Sans, sans-serif" fontSize={34} fontWeight={700} letterSpacing={6} fill="#141414">FLANNAN ISLES · 1900</text>
		</svg>
	</AbsoluteFill>
);
