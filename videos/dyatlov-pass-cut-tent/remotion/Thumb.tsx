import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Defs, Sky, Ridge, Tent, Snow, SERIF, SANS, RED, CREAM} from './kit';
export const Thumb: React.FC = () => (
	<AbsoluteFill>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080">
			<Defs />
			<Sky id="night" />
			<Ridge seed={3} base={600} amp={170} fill="#1b2944" cap="#3f5276" />
			<path d="M -100 760 L 2100 1000 L 2100 1200 L -100 1200 Z" fill="url(#nightsnow)" />
			<circle cx={1430} cy={700} r={420} fill="url(#redGlow)" opacity={0.55} />
			<Tent x={1330} y={930} s={2.2} cut={1} canvas="#9a8f77" />
			<Snow f={40} n={160} wind={5} speed={3} seed={2} size={4} />
			<text x={90} y={330} fontFamily={SERIF} fontSize={150} fill={CREAM} style={{filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.8))'}}>Why cut</text>
			<text x={90} y={490} fontFamily={SERIF} fontSize={150} fill={RED} style={{filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.8))'}}>their way out?</text>
			<rect x={90} y={560} width={470} height={64} rx={8} fill="#0b1220" opacity={0.85} />
			<text x={115} y={605} fontFamily={SANS} fontSize={34} fill={CREAM} letterSpacing={6} fontWeight={700}>DYATLOV PASS · 1959</text>
		</svg>
	</AbsoluteFill>
);
