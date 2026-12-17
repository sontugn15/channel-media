import React from 'react';
import {AbsoluteFill} from 'remotion';
import {InkDefs} from './ink';
import {Defs, Fog} from './kit';
import {House, Tarn} from './scenes';

// House of Usher thumbnail: the mansion over its black tarn at right, a red zigzag crack from roof into the water.
export const Thumb: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		<svg width={1920} height={1080} viewBox="0 0 1920 1080">
			<InkDefs />
			<Defs />
			<rect width={1920} height={1080} fill="url(#storm)" />
			<circle cx={1430} cy={330} r={260} fill="url(#redGlow)" opacity={0.25} />
			<House x={1380} y={760} s={1.05} crack={1} red id="th1" />
			<Tarn y={760} f={10} o={0.4}><House x={1380} y={760} s={1.05} crack={1} red id="th2" /></Tarn>
			<Fog f={40} y={700} o={0.45} seed={4} />
			<rect width={760} height={1080} fill="#000" opacity={0.35} />
			<text x={70} y={300} fontFamily="Cardo, serif" fontSize={170} fill="#f2ede2">The</text>
			<text x={70} y={480} fontFamily="Cardo, serif" fontSize={190} fill="#d23a24">crack</text>
			<text x={70} y={640} fontFamily="Cardo, serif" fontSize={120} fill="#f2ede2">on page 2</text>
			<rect x={70} y={720} width={600} height={66} fill="#f2ede2" />
			<text x={95} y={766} fontFamily="DM Sans, sans-serif" fontSize={34} fontWeight={700} letterSpacing={6} fill="#141414">POE · HOUSE OF USHER</text>
		</svg>
	</AbsoluteFill>
);
