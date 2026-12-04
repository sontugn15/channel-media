import React from 'react';
import {AbsoluteFill} from 'remotion';
import {InkDefs} from './ink';
import {Defs, Fog} from './kit';
import {Brig, Sea, Rowboat, HullShadow} from './scenes';

export const Thumb: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080">
			<InkDefs />
			<Defs />
			<rect width={1920} height={1080} fill="url(#storm)" />
			<Fog f={40} y={520} o={0.6} seed={2} />
			<Brig x={1340} y={712} s={1.0} f={0} boat={false} torn={0.5} ghost={1} />
			<Sea f={30} y={720} dark rows={7} />
			<HullShadow x={1340} y={720} w={720} f={30} />
			<Rowboat x={520} y={930} s={0.9} f={10} n={6} />
			<text x={80} y={230} fontFamily="Cardo, serif" fontSize={140} fill="#f2ede2">The ship</text>
			<text x={80} y={380} fontFamily="Cardo, serif" fontSize={140} fill="#f2ede2">wasn't</text>
			<text x={80} y={530} fontFamily="Cardo, serif" fontSize={140} fill="#d23a24">sinking.</text>
			<rect x={80} y={590} width={560} height={66} fill="#f2ede2" />
			<text x={105} y={636} fontFamily="DM Sans, sans-serif" fontSize={34} fontWeight={700} letterSpacing={6} fill="#141414">MARY CELESTE · 1872</text>
		</svg>
	</AbsoluteFill>
);
