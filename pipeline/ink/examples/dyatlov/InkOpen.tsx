import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {W, H, INK, RED, InkDefs, DeadTree, InkPine, InkHiker, InkSnow, FilmLayer, ip, rng} from './ink';
import tl from '../dyatlov/timeline.json';

const SY = (x: number) => 610 + x * 0.16;
const TX = 1750;

// camera keyframes
const K = {f: [0, 150, 320, 400, 425, 450, 590], cx: [900, 1480, 1760, 1800, 1800, 1950, 2350], cy: [560, 720, 820, 835, 835, 880, 960], z: [1.0, 1.15, 1.9, 2.7, 2.7, 1.45, 1.3]};
const cam = (f: number) => ({cx: ip(f, K.f, K.cx, true), cy: ip(f, K.f, K.cy, true), z: ip(f, K.f, K.z, true)});

const Tent: React.FC<{f: number; light: number; cut: number}> = ({f, light, cut}) => {
	const y = SY(TX);
	const body = 'M -170 0 L -128 -120 L 130 -126 L 172 0 Z';
	return (
		<g transform={`translate(${TX} ${y - 4}) rotate(9)`}>
			<ellipse cx={0} cy={-50} rx={420} ry={300} fill="url(#lamp)" opacity={0.75 * light} />
			<path d={body} fill={light > 0.05 ? '#e9d7ad' : '#3a3833'} />
			<path d={body} fill="#2f2c27" opacity={1 - light} />
			{/* shadows of people inside */}
			<g fill="#3d3424" opacity={0.55 * light}>
				{[-80, -20, 45].map((sx, i) => (
					<g key={i} transform={`translate(${sx + Math.sin(f * 0.03 + i * 2) * 4} ${-6})`}>
						<ellipse cx={0} cy={-66} rx={13} ry={15} />
						<path d="M -24 0 Q -26 -40 -10 -50 L 10 -50 Q 26 -40 24 0 Z" />
					</g>
				))}
			</g>
			<path d="M -128 -120 L 130 -126" stroke={INK} strokeWidth={7} />
			<path d={body} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" filter="url(#rough)" />
			{[-90, -30, 30, 90].map((sx, i) => <path key={i} d={`M ${sx} -122 L ${sx * 1.2} -4`} stroke={INK} strokeWidth={1.5} opacity={0.5} />)}
			<path d="M -170 0 L -230 18 M 172 0 L 236 20 M -128 -120 L -200 6 M 130 -126 L 206 8" stroke={INK} strokeWidth={2} />
			<rect x={-180} y={-2} width={360} height={16} fill="url(#hatch)" opacity={0.7} />
			{cut > 0 && (
				<g>
					<ellipse cx={58} cy={-60} rx={120 * cut} ry={90 * cut} fill="url(#redHalo)" opacity={0.6} />
					<path d="M 46 -110 L 60 -76 L 52 -48 L 70 -12" stroke="#fff3dc" strokeWidth={10 * cut} fill="none" strokeLinecap="round" strokeDasharray="130" strokeDashoffset={130 * (1 - cut)} />
					<path d="M 46 -110 L 60 -76 L 52 -48 L 70 -12" stroke={RED} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="130" strokeDashoffset={130 * (1 - cut)} />
				</g>
			)}
		</g>
	);
};

const Fog: React.FC<{f: number; y: number; o: number; seed: number}> = ({f, y, o, seed}) => {
	const r = rng(seed);
	return (
		<g filter="url(#soft)" opacity={o}>
			{Array.from({length: 6}, (_, i) => {
				const x = ((r() * 4200 + f * (0.8 + i * 0.25)) % 4600) - 600;
				return <ellipse key={i} cx={x} cy={y + r() * 80} rx={320 + r() * 260} ry={40 + r() * 30} fill="#e8e4dc" />;
			})}
		</g>
	);
};

const Caption: React.FC = () => {
	const f = useCurrentFrame();
	const caps = tl.scenes[0].caps;
	const c = caps.find((x) => f >= x.from && f < x.to + 4);
	if (!c) return null;
	return (
		<div style={{position: 'absolute', left: 200, right: 200, bottom: 70, textAlign: 'center', opacity: ip(f - c.from, [0, 5], [0, 1])}}>
			<span style={{fontFamily: 'Cardo, serif', fontSize: 48, color: '#f6f2e8', textShadow: '0 2px 10px #000, 0 0 30px rgba(0,0,0,0.9)', lineHeight: 1.25}}>{c.text}</span>
		</div>
	);
};

export const InkOpenScene: React.FC<{f: number}> = ({f}) => {
	const {cx, cy, z} = cam(f);
	const light = f < 395 ? 1 : ip(f, [395, 425], [1, 0.25]);
	const cut = ip(f, [345, 395], [0, 1]);
	const wind = Math.sin(f * 0.05) * 0.6 + Math.sin(f * 0.13) * 0.3;
	const camT = `translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`;
	const farT = `translate(${W / 2} ${H / 2}) scale(${1 + (z - 1) * 0.15}) translate(${-(900 + (cx - 900) * 0.25)} ${-(560 + (cy - 560) * 0.25)})`;
	const title = ip(f, [585, 600], [0, 1]);
	return (<>
				<rect width={W} height={H} fill="url(#inkSky)" />
				<g transform={farT}>
					<circle cx={420} cy={170} r={240} fill="url(#moonHalo)" />
					<circle cx={420} cy={170} r={52} fill="#f2efe6" />
					<circle cx={420} cy={170} r={52} fill="url(#hatchFine)" opacity={0.18} />
					<path d="M -600 560 L -300 420 L -120 470 L 180 300 L 420 430 L 640 340 L 900 470 L 1180 280 L 1460 420 L 1700 330 L 2000 450 L 2300 360 L 2700 480 L 2700 900 L -600 900 Z" fill="#5d5a55" filter="url(#roughBig)" />
					<path d="M -600 560 L -300 420 L -120 470 L 180 300 L 420 430 L 640 340 L 900 470 L 1180 280 L 1460 420 L 1700 330 L 2000 450 L 2300 360 L 2700 480 L 2700 900 L -600 900 Z" fill="url(#hatchFine)" opacity={0.35} />
					<Fog f={f} y={470} o={0.35} seed={2} />
				</g>
				<g transform={camT}>
					{/* mid ridge */}
					<path d={`M -800 ${SY(-800) - 120} Q 400 420 1400 600 T 3800 700 L 3800 1600 L -800 1600 Z`} fill="#3b3935" filter="url(#roughBig)" />
					{[2300, 2420, 2500, 2650, 2780, 2900, 3050].map((x, i) => <InkPine key={i} x={x} y={SY(x) - 40 - (i % 2) * 20} s={0.55 + (i % 3) * 0.08} />)}
					{/* main slope */}
					<path d={`M -800 ${SY(-800)} L 3800 ${SY(3800)} L 3800 1800 L -800 1800 Z`} fill="url(#snowShade)" />
					<path d={`M -800 ${SY(-800) + 120} L 3800 ${SY(3800) + 120} L 3800 1800 L -800 1800 Z`} fill="url(#hatch)" opacity={0.35} mask="url(#mDown)" />
					<path d={`M -800 ${SY(-800)} L 3800 ${SY(3800)}`} stroke={INK} strokeWidth={5} fill="none" filter="url(#rough)" />
					{Array.from({length: 26}, (_, i) => {
						const r = rng(50 + i); const x = -600 + r() * 4200; const y = SY(x) + 40 + r() * 320;
						return <path key={i} d={`M ${x} ${y} q 50 -6 110 2`} stroke="#6b6862" strokeWidth={2.5} fill="none" />;
					})}
					{/* tent platform */}
					<path d={`M ${TX - 210} ${SY(TX - 210)} L ${TX - 210} ${SY(TX - 210) + 18} L ${TX + 230} ${SY(TX) + 30}`} stroke={INK} strokeWidth={4} fill="none" />
					<Tent f={f} light={light} cut={cut} />
					{Array.from({length: 9}, (_, i) => {
						const t = ip(f, [430 + i * 14, 640], [0, 1]);
						if (t <= 0) return null;
						const x = TX + 120 + t * 1000;
						return <InkHiker key={i} x={x} y={SY(x) + 6} s={0.6} phase={f * 0.17 + i * 1.3} lean={-10} f={f} o={ip(t, [0, 0.06], [0, 1])} />;
					})}
					<Fog f={f} y={SY(1800) + 40} o={0.25} seed={7} />
				</g>
				{/* foreground dead trees, screen-space parallax */}
				<g transform={`translate(${-(cx - 900) * 0.6} ${-(cy - 560) * 0.4})`}>
					<DeadTree x={-40} y={1200} s={3.4} seed={11} sway={wind} />
				</g>
				<InkSnow f={f} n={260} wind={8 + wind * 3} speed={5} />
				</>);
};

export const InkOpen: React.FC = () => {
	const f = useCurrentFrame();
	const {cx, cy, z} = cam(f);
	const light = f < 395 ? 1 : ip(f, [395, 425], [1, 0.25]);
	const cut = ip(f, [345, 395], [0, 1]);
	const wind = Math.sin(f * 0.05) * 0.6 + Math.sin(f * 0.13) * 0.3;
	const camT = `translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`;
	const farT = `translate(${W / 2} ${H / 2}) scale(${1 + (z - 1) * 0.15}) translate(${-(900 + (cx - 900) * 0.25)} ${-(560 + (cy - 560) * 0.25)})`;
	const title = ip(f, [585, 600], [0, 1]);
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
				<InkDefs />
				<rect width={W} height={H} fill="url(#inkSky)" />
				<g transform={farT}>
					<circle cx={420} cy={170} r={240} fill="url(#moonHalo)" />
					<circle cx={420} cy={170} r={52} fill="#f2efe6" />
					<circle cx={420} cy={170} r={52} fill="url(#hatchFine)" opacity={0.18} />
					<path d="M -600 560 L -300 420 L -120 470 L 180 300 L 420 430 L 640 340 L 900 470 L 1180 280 L 1460 420 L 1700 330 L 2000 450 L 2300 360 L 2700 480 L 2700 900 L -600 900 Z" fill="#5d5a55" filter="url(#roughBig)" />
					<path d="M -600 560 L -300 420 L -120 470 L 180 300 L 420 430 L 640 340 L 900 470 L 1180 280 L 1460 420 L 1700 330 L 2000 450 L 2300 360 L 2700 480 L 2700 900 L -600 900 Z" fill="url(#hatchFine)" opacity={0.35} />
					<Fog f={f} y={470} o={0.35} seed={2} />
				</g>
				<g transform={camT}>
					{/* mid ridge */}
					<path d={`M -800 ${SY(-800) - 120} Q 400 420 1400 600 T 3800 700 L 3800 1600 L -800 1600 Z`} fill="#3b3935" filter="url(#roughBig)" />
					{[2300, 2420, 2500, 2650, 2780, 2900, 3050].map((x, i) => <InkPine key={i} x={x} y={SY(x) - 40 - (i % 2) * 20} s={0.55 + (i % 3) * 0.08} />)}
					{/* main slope */}
					<path d={`M -800 ${SY(-800)} L 3800 ${SY(3800)} L 3800 1800 L -800 1800 Z`} fill="url(#snowShade)" />
					<path d={`M -800 ${SY(-800) + 120} L 3800 ${SY(3800) + 120} L 3800 1800 L -800 1800 Z`} fill="url(#hatch)" opacity={0.35} mask="url(#mDown)" />
					<path d={`M -800 ${SY(-800)} L 3800 ${SY(3800)}`} stroke={INK} strokeWidth={5} fill="none" filter="url(#rough)" />
					{Array.from({length: 26}, (_, i) => {
						const r = rng(50 + i); const x = -600 + r() * 4200; const y = SY(x) + 40 + r() * 320;
						return <path key={i} d={`M ${x} ${y} q 50 -6 110 2`} stroke="#6b6862" strokeWidth={2.5} fill="none" />;
					})}
					{/* tent platform */}
					<path d={`M ${TX - 210} ${SY(TX - 210)} L ${TX - 210} ${SY(TX - 210) + 18} L ${TX + 230} ${SY(TX) + 30}`} stroke={INK} strokeWidth={4} fill="none" />
					<Tent f={f} light={light} cut={cut} />
					{Array.from({length: 9}, (_, i) => {
						const t = ip(f, [430 + i * 14, 640], [0, 1]);
						if (t <= 0) return null;
						const x = TX + 120 + t * 1000;
						return <InkHiker key={i} x={x} y={SY(x) + 6} s={0.6} phase={f * 0.17 + i * 1.3} lean={-10} f={f} o={ip(t, [0, 0.06], [0, 1])} />;
					})}
					<Fog f={f} y={SY(1800) + 40} o={0.25} seed={7} />
				</g>
				{/* foreground dead trees, screen-space parallax */}
				<g transform={`translate(${-(cx - 900) * 0.6} ${-(cy - 560) * 0.4})`}>
					<DeadTree x={-40} y={1200} s={3.4} seed={11} sway={wind} />
				</g>
				<InkSnow f={f} n={260} wind={8 + wind * 3} speed={5} />
				<rect width={W} height={H} fill="#000" opacity={ip(f, [0, 18], [1, 0]) + title * 0.85} />
				<g opacity={title}>
					<text x={W / 2} y={560} textAnchor="middle" fontFamily="Cardo, serif" fontSize={170} fill="#efeae0" letterSpacing={10}>THE CUT</text>
					<line x1={W / 2 - 40} y1={600} x2={W / 2 + 30} y2={640} stroke={RED} strokeWidth={6} />
				</g>
			</svg>
			<FilmLayer />
			<Caption />
		</AbsoluteFill>
	);
};
