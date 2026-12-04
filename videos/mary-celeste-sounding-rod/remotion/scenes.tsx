import React, {useMemo} from 'react';
import {W, H, INK, CREAM, RED, AMBER, SERIF, SANS, ip, rng, Sky, Snow, Label, Cam, Card, Fog} from './kit';

// Mary Celeste (1872) — ink scenes. Settings: open Atlantic, deck planks, New York quay, ship's hold,
// Gibraltar court, a writer's study, chart table, Santa Maria island.
type P = {f: number; D: number};
const PAPER = '#e8e2d4';
const MONO = '"Courier Prime", "Courier New", monospace';

// ---------- helpers ----------
// Rolling sea: stacked swell bands; far bands move slower (parallax)
export const Sea: React.FC<{f: number; y: number; dark?: boolean; rows?: number; speed?: number}> = ({f, y, dark, rows = 9, speed = 1}) => {
	const base = dark ? '#262523' : '#7e7a73';
	const crest = dark ? '#77736b' : '#dcd7cc';
	return (
		<g>
			<rect x={-600} y={y} width={W + 1200} height={H + 600} fill={base} />
			<rect x={-600} y={y} width={W + 1200} height={H + 600} fill="url(#hatchFine)" opacity={0.3} />
			<defs>
				<linearGradient id={`seaDeep${y}`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#000" stopOpacity={dark ? 0.55 : 0.45} />
					<stop offset="0.35" stopColor="#000" stopOpacity={0.12} />
					<stop offset="1" stopColor="#000" stopOpacity={0} />
				</linearGradient>
				<linearGradient id={`seaNear${y}`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#fff" stopOpacity={0} />
					<stop offset="1" stopColor="#efe9dc" stopOpacity={dark ? 0.08 : 0.16} />
				</linearGradient>
			</defs>
			<rect x={-600} y={y} width={W + 1200} height={Math.max(60, (H - y) * 0.45)} fill="url(#hatch)" opacity={0.22} />
			{Array.from({length: rows}, (_, i) => {
				const k = (i + 1) / rows;
				const yy = y + 10 + k * k * (H - y + 120);
				const amp = 4 + k * 16, wl = 90 + k * 170;
				const off = ((f * speed * (0.3 + k * 1.4) + i * 131) % (wl * 2));
				const n = Math.ceil((W + 1200) / wl) + 2;
				let d = `M ${-600 - off} ${yy}`;
				for (let j = 0; j < n; j++) d += ` q ${wl / 2} ${-amp} ${wl} 0`;
				return (
					<g key={i}>
						<path d={d + ` L ${W + 800} ${yy + 60} L -800 ${yy + 60} Z`} fill={base} opacity={0.6} />
						<path d={d} stroke={crest} strokeWidth={1.2 + k * 2.6} fill="none" opacity={0.35 + k * 0.45} />
						<path d={d} transform="translate(0 7)" stroke={INK} strokeWidth={0.8 + k * 1.5} fill="none" opacity={0.35} />
					</g>
				);
			})}
			<rect x={-600} y={y} width={W + 1200} height={H - y + 40} fill={`url(#seaDeep${y})`} />
			<rect x={-600} y={y} width={W + 1200} height={H - y + 40} fill={`url(#seaNear${y})`} />
		</g>
	);
};

// Dark band where a hull sits in the water (draw after Sea). x = ship centre, w = hull length in px
export const HullShadow: React.FC<{x: number; y: number; w: number; f?: number}> = ({x, y, w, f = 0}) => (
	<g>
		<ellipse cx={x} cy={y + 6} rx={w * 0.56} ry={Math.max(6, w * 0.035)} fill="#000" opacity={0.45} />
		{[0, 1, 2].map((k) => <path key={k} d={`M ${x - w * (0.48 - k * 0.08)} ${y + 16 + k * 10} q ${w * 0.12} ${-4} ${w * 0.24} 0 t ${w * 0.24} 0 t ${w * (0.48 - k * 0.16)} 0`} transform={`translate(${Math.sin(f * 0.04 + k) * 6} 0)`} stroke="#000" strokeWidth={4 - k} fill="none" opacity={0.35 - k * 0.08} />)}
	</g>
);

// Brigantine: square-rigged foremast, fore-and-aft main. torn = ragged sails, boat = boat over main hatch
export const Brig: React.FC<{x: number; y: number; s?: number; f?: number; torn?: number; boat?: boolean; yaw?: number; o?: number; hatches?: boolean; flip?: boolean; lamp?: number; ghost?: number}> = ({x, y, s = 1, f = 0, torn = 0, boat = true, yaw = 0, o = 1, flip, lamp = 0, ghost = 0}) => {
	const roll = Math.sin(f * 0.035) * 2.2 + yaw;
	const heave = Math.sin(f * 0.035 + 1) * 6;
	const sail = '#ddd7ca';
	const rag = (w: number, yy: number) => (torn > 0 ? ` L ${170 + w * 0.35} ${yy + 82 - 22 * torn} L ${170 + w * 0.1} ${yy + 82 - 6 * torn} L ${170 - w * 0.25} ${yy + 82 - 26 * torn}` : '');
	return (
		<g transform={`translate(${x} ${y + heave}) scale(${flip ? -s : s} ${s}) rotate(${roll})`} opacity={o}>
			{/* hull */}
			<path d="M -330 -60 L 300 -60 Q 345 -55 380 -95 L 360 -30 Q 330 40 260 46 L -280 46 Q -330 30 -340 -10 Z" fill={INK} />
			<path d="M -330 -60 L 300 -60" stroke="#5c5953" strokeWidth={3} />
			<path d="M -320 -20 L 330 -20" stroke="#4a4844" strokeWidth={2} />
			<path d="M 380 -95 L 520 -150" stroke={INK} strokeWidth={7} />
			{lamp > 0 && <circle cx={-250} cy={-40} r={70} fill="url(#amberGlow)" opacity={0.6 * lamp} />}
			{lamp > 0 && <rect x={-258} y={-48} width={16} height={12} fill={AMBER} opacity={lamp} />}
			{/* boat over main hatch */}
			{boat && <path d="M -110 -66 L 10 -66 Q 0 -86 -20 -88 L -100 -88 Q -116 -84 -110 -66 Z" fill="#3b3935" stroke={INK} strokeWidth={3} />}
			{!boat && ghost > 0 && <path d="M -110 -66 L 10 -66 Q 0 -86 -20 -88 L -100 -88 Q -116 -84 -110 -66 Z" fill="none" stroke={RED} strokeWidth={4 / s} strokeDasharray="10 7" opacity={ghost} />}
			{/* jibs, drawn under the square sails */}
			<path d="M 180 -470 L 505 -152 L 300 -96 Z" fill="#cfc9bb" stroke={INK} strokeWidth={3} opacity={torn > 0.6 ? 0.7 : 1} />
			<path d="M 180 -470 L 505 -152 L 300 -96 Z" fill="url(#hatchLight)" opacity={0.3} />
			{/* foremast, square sails */}
			<g stroke={INK}>
				<line x1={170} y1={-60} x2={170} y2={-560} strokeWidth={9} />
				{[0, 1, 2, 3].map((k) => {
					const yy = -190 - k * 92, w = 150 - k * 24;
					const show = !(torn > 0.5 && k === 3);
					return (
						<g key={k}>
							<line x1={170 - w} y1={yy} x2={170 + w} y2={yy} strokeWidth={5} />
							{show && <path d={`M ${170 - w + 6} ${yy} L ${170 + w - 6} ${yy} Q ${170 + w * 0.8} ${yy + 70} ${170 + w * 0.85} ${yy + (k === 0 && torn > 0 ? 40 : 82)}${rag(w, yy)} L ${170 - w * 0.85} ${yy + 82} Q ${170 - w * 0.8} ${yy + 70} ${170 - w + 6} ${yy} Z`} fill={sail} strokeWidth={3} opacity={k === 0 && torn > 0 ? 0.55 : 1} />}
							{show && <path d={`M ${170 - w + 6} ${yy} Q ${170} ${yy + 40} ${170 - w * 0.85} ${yy + 82}`} fill="none" stroke="#8d8a84" strokeWidth={1.2} />}
						</g>
					);
				})}
				{/* mainmast fore-and-aft sail */}
				<line x1={-120} y1={-60} x2={-120} y2={-600} strokeWidth={9} />
				<line x1={-120} y1={-110} x2={-360} y2={-90} strokeWidth={6} />
				<line x1={-120} y1={-420} x2={-320} y2={-360} strokeWidth={5} />
				{torn < 0.8 && <path d={`M -126 -412 L -312 -356 Q -330 -230 -350 -98 L -130 -116 Z`} fill={sail} strokeWidth={3} />}
				{torn >= 0.8 && <path d="M -126 -412 L -312 -356 L -290 -300 L -240 -330 L -200 -270 L -130 -300 Z" fill={sail} strokeWidth={3} opacity={0.8} />}
				{/* stays */}
				<line x1={170} y1={-560} x2={-120} y2={-600} strokeWidth={2} opacity={0.6} />
				<line x1={-120} y1={-600} x2={-330} y2={-60} strokeWidth={2} opacity={0.6} />
				<line x1={170} y1={-560} x2={300} y2={-60} strokeWidth={2} opacity={0.6} />
			</g>
		</g>
	);
};

// Small open boat with seated figures, oars dipping
export const Rowboat: React.FC<{x: number; y: number; s?: number; f?: number; n?: number; o?: number}> = ({x, y, s = 1, f = 0, n = 5, o = 1}) => {
	const st = Math.sin(f * 0.12);
	return (
		<g transform={`translate(${x} ${y + Math.sin(f * 0.05) * 4}) scale(${s}) rotate(${Math.sin(f * 0.05 + 2) * 3})`} opacity={o}>
			{Array.from({length: n}, (_, i) => {
				const px = -70 + i * (140 / Math.max(1, n - 1));
				const h = i === 2 ? 22 : 34 - (i % 2) * 4;
				return (
					<g key={i} fill={INK}>
						<path d={`M ${px - 7} 0 L ${px - 5} ${-h} Q ${px} ${-h - 6} ${px + 5} ${-h} L ${px + 7} 0 Z`} />
						<circle cx={px} cy={-h - 9} r={i === 2 ? 5 : 7} />
					</g>
				);
			})}
			<ellipse cx={4} cy={24} rx={112} ry={9} fill="#000" opacity={0.4} />
			<path d={`M -40 -14 L ${-70 + st * 20} 26 M 40 -14 L ${70 - st * 20} 26`} stroke={INK} strokeWidth={4} />
			<path d="M -100 -6 L 100 -6 Q 90 18 60 20 L -64 20 Q -94 16 -100 -6 Z" fill="#2b2a27" stroke={INK} strokeWidth={4} />
		</g>
	);
};

// Gorey sailor / figures
const Sailor: React.FC<{x: number; y: number; s?: number; flip?: boolean; o?: number; color?: string}> = ({x, y, s = 1, flip, o = 1, color = INK}) => (
	<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o} fill={color}>
		<ellipse cx={8} cy={2} rx={40} ry={7} fill="#000" opacity={0.45} />
		<path d="M -12 0 L -8 -84 L 8 -84 L 12 0 L 2 0 L 0 -60 L -2 0 Z" />
		<path d="M -30 -76 Q -32 -150 -18 -176 Q 0 -186 18 -176 Q 32 -150 30 -76 Q 0 -66 -30 -76 Z" />
		<ellipse cx={2} cy={-196} rx={14} ry={17} />
		<path d="M -16 -204 Q 2 -224 20 -204 L 24 -200 L -18 -200 Z" />
		<path d="M 22 -160 Q 34 -126 28 -98" stroke={color} strokeWidth={9} strokeLinecap="round" fill="none" />
	</g>
);
const Lady: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill={INK}>
		<ellipse cx={8} cy={2} rx={58} ry={8} fill="#000" opacity={0.45} />
		<path d="M -46 0 Q -30 -60 -16 -120 L 16 -120 Q 30 -60 46 0 Z" />
		<path d="M -16 -116 Q -20 -160 -10 -176 L 10 -176 Q 20 -160 16 -116 Z" />
		<ellipse cx={0} cy={-192} rx={13} ry={16} />
		<path d="M -20 -196 Q 0 -226 22 -196 Q 0 -204 -20 -196 Z" />
	</g>
);
const Child: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill={INK}>
		<ellipse cx={5} cy={2} rx={26} ry={5} fill="#000" opacity={0.45} />
		<path d="M -18 0 Q -12 -36 -8 -56 L 8 -56 Q 12 -36 18 0 Z" />
		<circle cx={0} cy={-68} r={12} />
	</g>
);

// Barrel, front view
const Barrel: React.FC<{x: number; y: number; s?: number; mark?: number; o?: number}> = ({x, y, s = 1, mark = 0, o = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
		<ellipse cx={8} cy={52} rx={50} ry={8} fill="#000" opacity={0.5} />
		<path d="M -36 -50 Q -46 0 -36 50 L 36 50 Q 46 0 36 -50 Z" fill="#5a5650" stroke={INK} strokeWidth={4} />
		<path d="M -36 -50 Q -46 0 -36 50 L 36 50 Q 46 0 36 -50 Z" fill="url(#hatch)" opacity={0.35} />
		{[-30, 30].map((yy) => <path key={yy} d={`M -42 ${yy} Q 0 ${yy + 6} 42 ${yy}`} stroke={INK} strokeWidth={5} fill="none" />)}
		{[-16, 0, 16].map((xx) => <line key={xx} x1={xx} y1={-48} x2={xx * 1.15} y2={48} stroke="#2d2b28" strokeWidth={1.5} />)}
		{mark > 0 && <path d="M -36 -50 Q -46 0 -36 50 L 36 50 Q 46 0 36 -50 Z" fill="none" stroke={RED} strokeWidth={5} opacity={mark} />}
	</g>
);

// Deck planks in perspective
const Deck: React.FC<{y?: number; shade?: number}> = ({y = 420, shade = 0.4}) => (
	<g>
		<rect x={-400} y={y} width={W + 800} height={H} fill="#4d4a45" />
		{Array.from({length: 26}, (_, i) => {
			const x0 = -1400 + i * 180;
			return <line key={i} x1={W / 2 + (x0 - W / 2) * 0.25} y1={y} x2={x0} y2={H + 300} stroke={INK} strokeWidth={3} />;
		})}
		{Array.from({length: 9}, (_, i) => {
			const yy = y + Math.pow(i / 8, 1.8) * (H - y + 300);
			return <line key={i} x1={-400} y1={yy} x2={W + 400} y2={yy} stroke="#2b2926" strokeWidth={1 + i * 0.4} opacity={0.5} />;
		})}
		<rect x={-400} y={y} width={W + 800} height={H} fill="url(#hatchFine)" opacity={shade} />
	</g>
);

// Sounding rod with line; wet = 0..1 how far up it's darkened
const SoundingRod: React.FC<{x: number; y: number; s?: number; rot?: number; wet?: number; mark?: number}> = ({x, y, s = 1, rot = 0, wet = 0.4, mark = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<path d="M -40 0 Q -200 -60 -380 10 Q -520 60 -640 -20" stroke="#c9c2b2" strokeWidth={5} fill="none" />
		<path d="M -40 0 Q -200 -60 -380 10 Q -520 60 -640 -20" stroke={INK} strokeWidth={1.5} fill="none" strokeDasharray="6 6" />
		<rect x={-40} y={-9} width={560} height={18} rx={4} fill="#8f8b83" stroke={INK} strokeWidth={4} />
		<rect x={520 - 560 * wet} y={-9} width={560 * wet} height={18} fill="#2a2926" />
		{Array.from({length: 11}, (_, i) => <line key={i} x1={i * 52} y1={-9} x2={i * 52} y2={i % 2 ? -1 : 4} stroke={INK} strokeWidth={2} />)}
		<circle cx={-48} cy={0} r={12} fill="none" stroke={INK} strokeWidth={5} />
		{mark > 0 && <line x1={520 - 560 * wet} y1={-30} x2={520 - 560 * wet} y2={30} stroke={RED} strokeWidth={6} opacity={mark} />}
	</g>
);

const Tag: React.FC<{x: number; y: number; text: string; o?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, text, o = 1, anchor = 'start'}) => (
	<Label x={x} y={y} text={text} o={o} size={28} anchor={anchor} spacing={6} />
);

// ---------- 1. the rod ----------
export const Rod: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const wide = ip(p, [0.56, 0.68], [0, 1]);
	return (
		<>
			<g opacity={1 - wide}>
				<rect width={W} height={H} fill="#1b1a18" />
				<Cam z={ip(p, [0, 0.6], [1.0, 1.22], true)} cx={1000} cy={600} px={ip(p, [0, 0.6], [-30, 40])}>
					<Deck y={-200} shade={0.5} />
					<circle cx={980} cy={560} r={700} fill="url(#lampPool)" opacity={0.6} />
					<SoundingRod x={640} y={640} rot={-8} s={1.3} wet={0.38} mark={ip(p, [0.2, 0.3], [0, 1])} />
					<Label x={1035} y={530} text="WATER LINE" size={24} o={ip(p, [0.24, 0.32, 0.5, 0.56], [0, 1, 1, 0])} color={CREAM} />
					{[0, 1, 2, 3].map((i) => {
						const t = ((f + i * 23) % 90) / 90;
						return <ellipse key={i} cx={1140 + i * 36} cy={560 + i * 6 + t * 40} rx={4} ry={6} fill="#cfc9bb" opacity={(1 - t) * 0.7} />;
					})}
				</Cam>
			</g>
			<g opacity={wide}>
				<Sky id="storm" />
				<Cam z={ip(p, [0.6, 1], [1.08, 1], true)}>
					<Fog f={f} y={520} o={0.5} seed={2} />
					<Brig x={760} y={592} s={0.62} f={f} boat={false} torn={0.3} />
					<Sea f={f} y={600} dark />
					<HullShadow x={760} y={600} w={440} f={f} />
					<Rowboat x={ip(p, [0.6, 1], [1300, 1520])} y={720} s={0.55} f={f} n={6} />
				</Cam>
				<Snow f={f} n={90} wind={1} speed={8} seed={5} size={2} color="#cfccc4" />
			</g>
		</>
	);
};

// ---------- 2. thesis ----------
export const Thesis: React.FC<P> = ({f, D}) => {
	const p = f / D;
	return (
		<>
			<rect width={W} height={H} fill="#1a1918" />
			<Cam z={1 + 0.06 * p} px={ip(p, [0, 1], [0, 60])}>
				<Fog f={f} y={430} o={0.6} seed={8} />
				<Brig x={520} y={624} s={0.7} f={f} boat={false} torn={0.4} o={0.85} />
				<Sea f={f} y={630} dark rows={7} speed={0.6} />
				<HullShadow x={520} y={630} w={500} f={f} />
				<Fog f={f * 1.4} y={640} o={0.55} seed={4} />
			</Cam>
			{[['PIRATES', 0.14], ['MUTINY', 0.19], ['SEA MONSTER', 0.24]].map(([t, a], i) => (
				<g key={i} opacity={ip(p, [a as number, (a as number) + 0.04, 0.38, 0.42], [0, 1, 1, 0])}>
					<Label x={1260} y={300 + i * 80} text={t as string} size={40} anchor="start" />
					<line x1={1250} y1={288 + i * 80} x2={1260 + (t as string).length * 30} y2={288 + i * 80} stroke={RED} strokeWidth={5} opacity={ip(p, [0.32, 0.35], [0, 1])} />
				</g>
			))}
			<Label x={1200} y={400} text="They fled a danger" serif size={76} anchor="start" o={ip(p, [0.5, 0.58], [0, 1])} />
			<text x={1200} y={500} fontFamily={SERIF} fontSize={76} fill={CREAM} opacity={ip(p, [0.58, 0.66], [0, 1])}>that <tspan fill={RED}>never</tspan> came.</text>
		</>
	);
};

// ---------- 3. New York quay ----------
export const Voyage: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const r = useMemo(() => rng(11), []);
	const roofs = useMemo(() => Array.from({length: 14}, (_, i) => ({x: -200 + i * 170, h: 180 + r() * 200, w: 150 + r() * 40})), [r]);
	return (
		<>
			<Sky id="dawn" />
			<Cam z={ip(p, [0, 1], [1.12, 1.0], true)} px={ip(p, [0, 1], [80, -60])}>
				<g>{roofs.map((b, i) => <g key={i}><rect x={b.x} y={560 - b.h} width={b.w} height={b.h} fill="#3a3835" stroke={INK} strokeWidth={2} /><path d={`M ${b.x - 6} ${560 - b.h} L ${b.x + b.w / 2} ${520 - b.h} L ${b.x + b.w + 6} ${560 - b.h} Z`} fill="#2d2b29" />{[0, 1].map((k) => <rect key={k} x={b.x + 30 + k * 60} y={600 - b.h} width={22} height={30} fill={AMBER} opacity={0.35 + 0.1 * Math.sin(f * 0.02 + i + k)} />)}</g>)}</g>
				<Fog f={f} y={520} o={0.35} seed={6} />
				<Brig x={720} y={754} s={0.85} f={f * 0.3} />
				<Sea f={f} y={760} rows={6} speed={0.3} />
				<HullShadow x={720} y={760} w={600} f={f} />
				<rect x={1000} y={800} width={1300} height={400} fill="#363431" />
				<rect x={1000} y={800} width={1300} height={400} fill="url(#hatch)" opacity={0.35} />
				<line x1={1000} y1={800} x2={2300} y2={800} stroke={INK} strokeWidth={6} />
				{Array.from({length: 12}, (_, i) => <Barrel key={i} x={1400 + (i % 6) * 66 + (i > 5 ? 33 : 0)} y={i > 5 ? 690 : 752} s={0.62} o={ip(p, [0.15 + i * 0.01, 0.2 + i * 0.01], [0, 1])} />)}
				<path d="M 960 760 L 1080 800" stroke={INK} strokeWidth={8} />
				<Sailor x={1130} y={800} s={1.0} flip />
				<Lady x={1220} y={800} s={1.0} o={ip(p, [0.5, 0.58], [0, 1])} />
				<Child x={1280} y={800} s={1.0} o={ip(p, [0.55, 0.62], [0, 1])} />
			</Cam>
			<Tag x={W - 110} y={170} text="NEW YORK · 7 NOVEMBER 1872" anchor="end" o={ip(p, [0.03, 0.1, 0.5, 0.56], [0, 1, 1, 0])} />
			<Tag x={W - 110} y={220} text="1,701 BARRELS OF ALCOHOL" anchor="end" o={ip(p, [0.2, 0.27, 0.5, 0.56], [0, 1, 1, 0])} />
			<Label x={W - 110} y={220} text="10 PEOPLE ON BOARD" anchor="end" size={34} color={RED} o={ip(p, [0.8, 0.86], [0, 1])} />
		</>
	);
};

// ---------- 4. the derelict ----------
export const Found: React.FC<P> = ({f, D}) => {
	const p = f / D;
	return (
		<>
			<Sky id="grey" />
			<Cam z={ip(p, [0, 1], [1, 1.18], true)} cx={1100} cy={560}>
				<Fog f={f} y={480} o={0.5} seed={9} />
				<Brig x={1180} y={556} s={0.42} f={f} torn={1} boat={false} yaw={Math.sin(f * 0.012) * 7} />
				<Sea f={f} y={560} rows={10} />
				<HullShadow x={1180} y={560} w={300} f={f} />
				<Rowboat x={ip(p, [0.35, 1], [520, 1000])} y={800} s={0.6} f={f} n={3} o={ip(p, [0.32, 0.4], [0, 1])} />
			</Cam>
			{/* foreground rail of the Dei Gratia, nearer = moves more */}
			<g transform={`translate(${ip(p, [0, 1], [0, -90])} ${Math.sin(f * 0.04) * 8})`}>
				<path d={`M -200 ${H - 120} L ${W + 300} ${H - 190}`} stroke={INK} strokeWidth={26} />
				{Array.from({length: 14}, (_, i) => <line key={i} x1={-100 + i * 170} y1={H - 128 - i * 4.5} x2={-100 + i * 170} y2={H + 20} stroke={INK} strokeWidth={14} />)}
				<path d={`M 100 ${H - 126} Q 260 ${H - 60} 400 ${H - 140}`} stroke="#c9c2b2" strokeWidth={6} fill="none" />
			</g>
			<Tag x={W - 110} y={170} text="DECEMBER 1872 · EAST OF THE AZORES" anchor="end" o={ip(p, [0.04, 0.12, 0.55, 0.62], [0, 1, 1, 0])} />
			<Label x={W - 110} y={230} text="NO ONE ON BOARD" anchor="end" size={34} color={RED} o={ip(p, [0.78, 0.85], [0, 1])} />
		</>
	);
};

// ---------- 5. inventory ledger ----------
export const Inventory: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const rows: [string, boolean, number][] = [
		['CARGO', true, 0.14], ['FOOD & WATER, 6 MONTHS', true, 0.22], ["CREW'S CLOTHES & CHESTS", true, 0.32],
		["SHIP'S PAPERS", false, 0.56], ['NAVIGATION INSTRUMENTS', false, 0.66], ['THE BOAT', false, 0.78],
	];
	return (
		<>
			<rect width={W} height={H} fill="#22201d" />
			<rect width={W} height={H} fill="url(#hatchFine)" opacity={0.2} />
			<circle cx={900} cy={420} r={800} fill="url(#lampPool)" />
			<Cam z={1.02 + 0.05 * p} px={ip(p, [0, 1], [-30, 30])} py={ip(p, [0, 1], [-10, 20])}>
				<Card x={900} y={430} w={980} h={640} rot={-1.5} fill={PAPER}>
					<text x={0} y={-250} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={INK}>Found on board the Mary Celeste</text>
					<line x1={-400} y1={-225} x2={400} y2={-225} stroke={INK} strokeWidth={2} />
					{rows.map(([t, ok, a], i) => (
						<g key={i} opacity={ip(p, [a, a + 0.05], [0, 1])} transform={`translate(-380 ${-170 + i * 78})`}>
							<text x={0} y={0} fontFamily={MONO} fontSize={34} fill={ok ? INK : RED}>{t}</text>
							{ok ? <path d="M 720 -14 L 736 2 L 766 -30" stroke={INK} strokeWidth={6} fill="none" /> : <path d="M 720 -30 L 760 6 M 760 -30 L 720 6" stroke={RED} strokeWidth={6} />}
							<line x1={0} y1={18} x2={780} y2={18} stroke="#9c978d" strokeWidth={1} />
						</g>
					))}
				</Card>
			</Cam>
			<Tag x={1500} y={170} text="GIBRALTAR · EVIDENCE" anchor="start" o={ip(p, [0.02, 0.1, 0.4, 0.46], [0, 1, 1, 0])} />
		</>
	);
};

// ---------- 6. the wet hold (cutaway) ----------
export const Water: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const lvl = ip(p, [0.08, 0.3], [0, 1], true);
	const wy = 800 - 170 * lvl;
	const rodY = ip(p, [0.5, 0.62, 0.72, 0.84], [260, 640, 640, 300], true);
	return (
		<>
			<rect width={W} height={H} fill="#1d1c1a" />
			<Cam z={ip(p, [0, 1], [1.0, 1.08])} cy={520}>
				{/* hull section */}
				<path d="M 300 260 L 1620 260 L 1560 700 Q 960 900 360 700 Z" fill="#3a3834" stroke={INK} strokeWidth={8} />
				<path d="M 300 260 L 1620 260 L 1560 700 Q 960 900 360 700 Z" fill="url(#hatch)" opacity={0.3} />
				{Array.from({length: 18}, (_, i) => <Barrel key={i} x={470 + (i % 9) * 125} y={i < 9 ? 690 - (i === 0 || i === 8 ? -20 : 0) : 580} s={0.9} />)}
				<clipPath id="hullClip"><path d="M 300 260 L 1620 260 L 1560 700 Q 960 900 360 700 Z" /></clipPath>
				<g clipPath="url(#hullClip)">
					<rect x={280} y={wy + Math.sin(f * 0.08) * 4} width={1400} height={400} fill="#8c887f" opacity={0.55} />
					<path d={`M 280 ${wy} ${Array.from({length: 16}, () => 'q 45 -8 90 0').join(' ')}`} transform={`translate(${(f * 0.8) % 90 - 90} ${Math.sin(f * 0.08) * 4})`} stroke="#e2ddd1" strokeWidth={3} fill="none" />
				</g>
				{/* deck line, open hatches */}
				<line x1={260} y1={260} x2={1660} y2={260} stroke={INK} strokeWidth={10} />
				<rect x={640} y={220} width={120} height={20} fill="#5a5650" stroke={INK} strokeWidth={3} transform="rotate(-14 640 230)" />
				<rect x={1180} y={220} width={120} height={20} fill="#5a5650" stroke={INK} strokeWidth={3} transform="rotate(12 1300 230)" />
				{/* pump in pieces */}
				<rect x={1430} y={150} width={26} height={110} fill={INK} />
				<rect x={1470} y={216} width={60} height={14} fill={INK} transform="rotate(30 1470 216)" />
				<circle cx={1550} cy={244} r={12} fill="none" stroke={INK} strokeWidth={5} />
				{/* sounding pipe and rod */}
				<line x1={1050} y1={240} x2={1050} y2={700} stroke="#555149" strokeWidth={14} />
				<rect x={1044} y={rodY - 200} width={12} height={200} fill="#9a968d" stroke={INK} strokeWidth={2} />
				<line x1={1050} y1={rodY - 200} x2={1050} y2={120} stroke="#c9c2b2" strokeWidth={3} />
				{/* 3½ ft marker */}
				<g opacity={ip(p, [0.28, 0.34], [0, 1])}>
					<line x1={1650} y1={630} x2={1650} y2={800} stroke={RED} strokeWidth={4} />
					<path d="M 1636 630 L 1664 630 M 1636 800 L 1664 800" stroke={RED} strokeWidth={4} />
					<text x={1680} y={728} fontFamily={SERIF} fontSize={54} fill={RED}>3½ ft</text>
				</g>
			</Cam>
			<Tag x={300} y={180} text="ONE PUMP TAKEN APART · SOUNDING ROD NEARBY" o={ip(p, [0.4, 0.46, 0.84, 0.9], [0, 1, 1, 0])} />
			<Label x={W / 2} y={140} text="SEAWORTHY" size={46} color={CREAM} o={ip(p, [0.88, 0.93], [0, 1])} />
		</>
	);
};

// ---------- 7. Gibraltar court ----------
export const Suspicion: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const tested = ip(p, [0.72, 0.78], [0, 1]);
	return (
		<>
			<rect width={W} height={H} fill="#2a2825" />
			<Cam z={ip(p, [0, 1], [1.0, 1.15], true)} cx={980} cy={560}>
				{/* tall windows with the Rock outside */}
				{[0, 1, 2].map((i) => (
					<g key={i} transform={`translate(${380 + i * 520} 120)`}>
						<rect x={0} y={0} width={240} height={420} fill="#bdb8ad" />
						<path d="M 0 300 L 70 210 L 120 160 L 160 190 L 240 260 L 240 420 L 0 420 Z" fill="#6d6a63" />
						<rect x={0} y={0} width={240} height={420} fill="none" stroke={INK} strokeWidth={10} />
						<line x1={120} y1={0} x2={120} y2={420} stroke={INK} strokeWidth={6} />
						<line x1={0} y1={210} x2={240} y2={210} stroke={INK} strokeWidth={6} />
						<path d="M 0 0 L 240 0 L 240 420 L 0 420 Z" fill="url(#hatchLight)" opacity={0.25} />
					</g>
				))}
				<rect x={-200} y={620} width={W + 400} height={500} fill="#3b3935" />
				<rect x={-200} y={620} width={W + 400} height={500} fill="url(#hatch)" opacity={0.4} />
				{/* bench */}
				<rect x={640} y={560} width={640} height={140} fill={INK} />
				<Sailor x={960} y={560} s={0.9} color="#0d0d0d" />
				<Sailor x={380} y={900} s={1.4} flip />
				<Sailor x={1770} y={900} s={1.4} />
				{/* the sword on the table */}
				<g transform="translate(960 820)">
					<rect x={-360} y={-20} width={720} height={60} fill="#56524c" stroke={INK} strokeWidth={4} />
					<path d="M -240 0 L 220 0 L 250 6 L 220 12 L -240 12 Z" fill="#c9c4b8" stroke={INK} strokeWidth={3} />
					<rect x={-290} y={-6} width={50} height={24} fill={INK} />
					<circle cx={60} cy={6} r={10} fill={RED} opacity={ip(p, [0.48, 0.54], [0, 1]) * (1 - tested)} />
				</g>
			</Cam>
			<Label x={1480} y={720} text="MURDER?" serif size={80} color={RED} o={ip(p, [0.18, 0.26, 0.66, 0.72], [0, 1, 1, 0])} anchor="middle" />
			<Label x={1480} y={700} text="NO BLOOD" size={50} color={CREAM} o={tested} />
			<Label x={1480} y={760} text="NO STRUGGLE" size={50} color={CREAM} o={ip(p, [0.84, 0.9], [0, 1])} />
		</>
	);
};

// ---------- 8. a writer's study, 1884 ----------
export const Doyle: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const flick = 0.9 + 0.08 * Math.sin(f * 0.07);
	return (
		<>
			<rect width={W} height={H} fill="#141312" />
			<Cam z={ip(p, [0, 1], [1.15, 1.0], true)} cx={900} cy={600}>
				<circle cx={760} cy={520} r={620} fill="url(#amberGlow)" opacity={0.35 * flick} />
				{/* bookshelves */}
				{[0, 1, 2].map((r) => (
					<g key={r}>
						<line x1={1200} y1={200 + r * 160} x2={1800} y2={200 + r * 160} stroke="#4a4642" strokeWidth={10} />
						{Array.from({length: 16}, (_, i) => <rect key={i} x={1210 + i * 36} y={200 + r * 160 - 90 - ((i * 7 + r) % 4) * 10} width={28} height={90 + ((i * 7 + r) % 4) * 10} fill={i % 3 ? '#2b2926' : '#3a3733'} stroke={INK} strokeWidth={2} />)}
					</g>
				))}
				{/* desk */}
				<rect x={200} y={700} width={1300} height={40} fill="#2e2c29" stroke={INK} strokeWidth={4} />
				<rect x={240} y={740} width={40} height={400} fill="#2e2c29" />
				<rect x={1420} y={740} width={40} height={400} fill="#2e2c29" />
				{/* lamp */}
				<path d="M 560 700 L 600 560 L 640 700 Z" fill={INK} />
				<ellipse cx={600} cy={540} rx={60} ry={34} fill={AMBER} opacity={flick} />
				{/* writer: back view, frock coat */}
				<g transform="translate(920 700)" fill={INK}>
					<path d="M -110 0 Q -120 -170 -70 -250 Q 0 -280 70 -250 Q 120 -170 110 0 Z" />
					<ellipse cx={0} cy={-300} rx={46} ry={54} />
					<path d={`M 80 -180 Q 140 -120 ${150 + Math.sin(f * 0.3) * 6} -20`} stroke={INK} strokeWidth={26} strokeLinecap="round" fill="none" />
				</g>
				{/* manuscript pages */}
				<Card x={1170} y={680} w={220} h={60} rot={-4} fill={PAPER} />
			</Cam>
			<Card x={1460} y={560} w={560} h={300} rot={2} o={ip(p, [0.18, 0.26], [0, 1])} fill={PAPER}>
				<text x={0} y={-90} textAnchor="middle" fontFamily={SANS} fontSize={24} letterSpacing={5} fill={INK}>THE CORNHILL MAGAZINE · 1884</text>
				<text x={0} y={-10} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={INK}>J. Habakuk Jephson's</text>
				<text x={0} y={46} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={INK}>Statement</text>
				<text x={0} y={112} textAnchor="middle" fontFamily={SERIF} fontSize={32} fill={RED} opacity={ip(p, [0.7, 0.78], [0, 1])}>the “Marie Celeste”</text>
			</Card>
			<Tag x={W - 110} y={170} text="ARTHUR CONAN DOYLE, AGED 24" anchor="end" o={ip(p, [0.42, 0.5, 0.9, 0.96], [0, 1, 1, 0])} />
		</>
	);
};

// ---------- 9. the quote ----------
export const Quote: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const lines = ['“The boats were intact, and slung upon the', 'davits, and the cargo, consisting of tallow', 'and American clocks, was untouched.”'];
	return (
		<>
			<rect width={W} height={H} fill="#1f1d1b" />
			<rect width={W} height={H} fill="url(#hatchFine)" opacity={0.18} />
			<Cam z={1 + 0.07 * p} px={ip(p, [0, 1], [20, -20])}>
				<Card x={W / 2} y={460} w={1340} h={600} rot={-0.8} fill={PAPER}>
					{lines.map((l, i) => <text key={i} x={-600} y={-170 + i * 74} fontFamily={SERIF} fontSize={52} fill={INK} opacity={ip(p, [0.05 + i * 0.1, 0.12 + i * 0.1], [0, 1])}>{i === 0 ? <>“The boats were <tspan fill={RED}>intact</tspan>, and slung upon the</> : l}</text>)}
					<text x={-600} y={110} fontFamily={SERIF} fontSize={60} fill={INK} opacity={ip(p, [0.72, 0.8], [0, 1])}>“She is perfectly <tspan fill={RED}>water-tight</tspan>.”</text>
					<text x={600} y={240} textAnchor="end" fontFamily={SANS} fontSize={24} letterSpacing={4} fill="#55514a">CONAN DOYLE, 1884 · FICTION</text>
				</Card>
			</Cam>
		</>
	);
};

// ---------- 10. what fiction deleted: split comparison ----------
export const Deleted: React.FC<P> = ({f, D}) => {
	const p = f / D;
	return (
		<>
			<rect width={W} height={H} fill="#1b1a18" />
			<g>
				<rect x={0} y={0} width={W / 2} height={H} fill="#55524c" />
				<Brig x={500} y={594} s={0.6} f={f} boat={false} torn={0.4} ghost={ip(p, [0.08, 0.14], [0, 1])} />
				<Sea f={f} y={600} rows={6} />
				<HullShadow x={500} y={600} w={430} f={f} />
				<Label x={W / 4} y={170} text="THE REAL SHIP" size={34} />
				<Label x={W / 4} y={230} text="boat gone · hold wet" serif size={44} color={CREAM} o={ip(p, [0.08, 0.14], [0, 1])} />
			</g>
			<g>
				<rect x={W / 2} y={0} width={W / 2} height={H} fill="#8a867e" />
				<Brig x={1460} y={594} s={0.6} f={f} boat />
				<g transform={`translate(${W / 2} 0)`}><Sea f={f} y={600} rows={6} /></g>
				<HullShadow x={1460} y={600} w={430} f={f} />
				<Label x={W * 0.75} y={170} text="THE STORY" size={34} />
				<Label x={W * 0.75} y={230} text="boats intact · water-tight" serif size={44} color={CREAM} o={ip(p, [0.16, 0.22], [0, 1])} />
			</g>
			<line x1={W / 2} y1={0} x2={W / 2} y2={H} stroke={INK} strokeWidth={10} />
			<g opacity={ip(p, [0.42, 0.5], [0, 1])}>
				<rect x={W / 2 - 330} y={380} width={660} height={120} fill="#141414" stroke={RED} strokeWidth={4} />
				<text x={W / 2} y={460} textAnchor="middle" fontFamily={SERIF} fontSize={60} fill={CREAM}>a <tspan fill={RED}>ghost</tspan> story</text>
			</g>
			<Label x={W / 2} y={560} text="WARM TEA · HALF-EATEN BREAKFAST: ADDED LATER" size={26} o={ip(p, [0.76, 0.82], [0, 1])} />
		</>
	);
};

// ---------- 11. how a sounding works (paper diagram) ----------
export const Measure: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const down = ip(p, [0.42, 0.56], [0, 1], true), up = ip(p, [0.62, 0.74], [0, 1], true);
	const ry = 300 + 330 * down - 330 * up;
	return (
		<>
			<rect width={W} height={H} fill="#24221f" />
			<Cam z={1.04 + 0.04 * p} px={ip(p, [0, 1], [-20, 20])}>
				<Card x={720} y={480} w={1040} h={700} rot={-1} fill={PAPER}>
					<g transform="translate(-520 -350)">
						<text x={60} y={80} fontFamily={SERIF} fontSize={44} fill={INK}>Sounding the well</text>
						<path d="M 120 220 L 920 220 L 860 560 Q 520 680 180 560 Z" fill="none" stroke={INK} strokeWidth={5} />
						<path d="M 160 520 Q 520 640 880 520 L 880 600 L 160 600 Z" fill="url(#hatch)" opacity={0.5} />
						<line x1={520} y1={160} x2={520} y2={600} stroke={INK} strokeWidth={14} opacity={0.25} />
						<rect x={512} y={ry - 160} width={16} height={160} fill="#9a968d" stroke={INK} strokeWidth={2} />
						<rect x={512} y={ry - 160 * 0.42 * Math.max(down > 0.98 ? 1 : 0, up)} width={16} height={160 * 0.42 * Math.max(down > 0.98 ? 1 : 0, up)} fill="#2a2926" />
						<line x1={520} y1={ry - 160} x2={520} y2={110} stroke={INK} strokeWidth={2} />
						<g opacity={ip(p, [0.08, 0.14], [0, 1])}><text x={150} y={190} fontFamily={MONO} fontSize={26} fill={INK}>DECK</text></g>
						<g opacity={ip(p, [0.2, 0.26], [0, 1])}><text x={700} y={500} fontFamily={MONO} fontSize={26} fill={INK}>THE WELL</text></g>
						<text x={560} y={ry - 80} fontFamily={MONO} fontSize={28} fill={RED} opacity={up}>how wet?</text>
					</g>
				</Card>
			</Cam>
			<g opacity={ip(p, [0.8, 0.86], [0, 1])}>
				<Label x={1640} y={420} text="PUMP BROKEN" size={34} color={RED} />
				<Label x={1640} y={480} text="water rising?" serif size={52} color={CREAM} />
				<Label x={1640} y={540} text="how fast?" serif size={52} color={CREAM} />
			</g>
		</>
	);
};

// ---------- 12. chart table: the chronometer error ----------
const Isle: React.FC<{x: number; y: number; s?: number; seed: number; fill?: string}> = ({x, y, s = 1, seed, fill = '#8c887f'}) => {
	const d = useMemo(() => {
		const r = rng(seed);
		const n = 14;
		return Array.from({length: n}, (_, i) => {
			const a = (i / n) * Math.PI * 2, rr = 40 + r() * 26;
			return `${i ? 'L' : 'M'} ${Math.cos(a) * rr * 1.6} ${Math.sin(a) * rr}`;
		}).join(' ') + ' Z';
	}, [seed]);
	return <path d={d} transform={`translate(${x} ${y}) scale(${s})`} fill={fill} stroke={INK} strokeWidth={3} />;
};
export const Chrono: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const sep = ip(p, [0.3, 0.45], [0, 1], true);
	const hand = f * 0.6;
	return (
		<>
			<rect width={W} height={H} fill="#1e1c1a" />
			<Cam z={ip(p, [0, 1], [1.0, 1.1], true)} cx={760} cy={520}>
				<Card x={800} y={500} w={1320} h={760} rot={0.8} fill="#d9d3c4">
					<g transform="translate(-660 -380)">
						{Array.from({length: 12}, (_, i) => <line key={i} x1={i * 120} y1={0} x2={i * 120} y2={760} stroke="#9c978d" strokeWidth={1} />)}
						{Array.from({length: 7}, (_, i) => <line key={i} x1={0} y1={i * 120} x2={1320} y2={i * 120} stroke="#9c978d" strokeWidth={1} />)}
						<Isle x={900} y={380} s={1.1} seed={3} />
						<Isle x={640} y={240} s={0.6} seed={5} />
						<Isle x={1080} y={210} s={0.5} seed={7} />
						<text x={900} y={480} textAnchor="middle" fontFamily={MONO} fontSize={26} fill={INK}>SANTA MARIA</text>
						<text x={60} y={60} fontFamily={SANS} fontSize={22} letterSpacing={5} fill={INK}>THE AZORES</text>
						{/* where he thought he was vs where he was */}
						<g transform={`translate(${720 - 0} 520)`}>
							<circle r={14} fill="none" stroke={INK} strokeWidth={4} />
							<text x={0} y={52} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={INK}>WHERE HE THOUGHT</text>
						</g>
						<g transform={`translate(${720 - 420 * sep} 520)`} opacity={sep}>
							<circle r={14} fill={RED} />
							<text x={0} y={-30} textAnchor="middle" fontFamily={MONO} fontSize={22} fill={RED}>WHERE HE WAS?</text>
						</g>
						<g opacity={ip(p, [0.45, 0.5], [0, 1])}>
							<line x1={316} y1={560} x2={704} y2={560} stroke={RED} strokeWidth={3} strokeDasharray="10 8" />
							<text x={510} y={600} textAnchor="middle" fontFamily={SERIF} fontSize={40} fill={RED}>≈ 120 miles</text>
						</g>
					</g>
				</Card>
			</Cam>
			{/* chronometer */}
			<g transform="translate(1720 300)" opacity={ip(p, [0.05, 0.12], [0, 1])}>
				<rect x={-150} y={-150} width={300} height={300} rx={14} fill="#3b3935" stroke={INK} strokeWidth={6} />
				<circle r={115} fill={PAPER} stroke={INK} strokeWidth={6} />
				{Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-100} x2={0} y2={-86} stroke={INK} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
				<line x1={0} y1={0} x2={0} y2={-60} stroke={INK} strokeWidth={7} transform={`rotate(${hand * 0.08 + 40})`} />
				<line x1={0} y1={0} x2={0} y2={-92} stroke={RED} strokeWidth={3} transform={`rotate(${hand})`} />
				<circle r={8} fill={INK} />
			</g>
			<g opacity={ip(p, [0.68, 0.74], [0, 1])}>
				<Label x={1720} y={540} text="COAL DUST" size={34} />
				<Label x={1720} y={590} text="IN THE PUMPS?" size={34} color={RED} />
			</g>
		</>
	);
};

// ---------- 13. the barrels: nine red oak, a pressure wave ----------
export const Barrels: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const nine = [3, 7, 11, 14, 18, 22, 25, 29, 32];
	const wave = ip(p, [0.6, 0.85], [0, 1]);
	return (
		<>
			<rect width={W} height={H} fill="#151413" />
			<Cam z={ip(p, [0, 1], [1.2, 1.0], true)} cx={960} cy={560}>
				<circle cx={960} cy={300} r={600} fill="url(#amberGlow)" opacity={0.28} />
				{/* beams */}
				{Array.from({length: 8}, (_, i) => <rect key={i} x={-100 + i * 300} y={110} width={40} height={900} fill="#262422" stroke={INK} strokeWidth={3} />)}
				<rect x={-100} y={100} width={W + 200} height={40} fill="#262422" />
				{Array.from({length: 36}, (_, i) => {
					const row = Math.floor(i / 12), col = i % 12;
					const red = nine.includes(i);
					return <Barrel key={i} x={150 + col * 148 + (row % 2) * 70} y={880 - row * 110} s={1.0} mark={red ? ip(p, [0.12 + nine.indexOf(i) * 0.02, 0.16 + nine.indexOf(i) * 0.02], [0, 1]) : 0} />;
				})}
				{/* lantern */}
				<line x1={960} y1={140} x2={960} y2={230} stroke={INK} strokeWidth={3} />
				<rect x={940} y={230} width={40} height={56} fill={AMBER} stroke={INK} strokeWidth={4} />
				{/* pressure wave: pale rings, no fire */}
				{wave > 0 && [0, 1, 2].map((k) => {
					const t = Math.max(0, wave - k * 0.12);
					return <ellipse key={k} cx={960} cy={600} rx={100 + t * 1100} ry={60 + t * 600} fill="none" stroke="#efe6d0" strokeWidth={10 * (1 - t)} opacity={(1 - t) * 0.6} />;
				})}
			</Cam>
			<Label x={W - 110} y={170} text="9 OF 1,701 EMPTY · RED OAK" anchor="end" size={30} color={RED} o={ip(p, [0.22, 0.28, 0.55, 0.6], [0, 1, 1, 0])} />
			<Label x={W - 110} y={170} text="UCL REPLICA, 2006: A PRESSURE WAVE" anchor="end" size={30} o={ip(p, [0.62, 0.68], [0, 1])} />
			<Label x={W - 110} y={226} text="no scorch marks" anchor="end" serif size={46} color={CREAM} o={ip(p, [0.8, 0.86], [0, 1])} />
		</>
	);
};

// ---------- 14. Santa Maria: abandoning ship ----------
export const Island: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const lower = ip(p, [0.55, 0.75], [0, 1], true);
	return (
		<>
			<Sky id="day" />
			<Cam z={ip(p, [0, 1], [1.0, 1.12], true)} cx={760} cy={600}>
				{/* the island on the horizon */}
				<path d="M 1100 560 L 1220 500 L 1300 470 L 1380 430 L 1480 450 L 1580 500 L 1720 540 L 1860 560 Z" fill="#6b6861" stroke={INK} strokeWidth={3} />
				<path d="M 1100 560 L 1220 500 L 1300 470 L 1380 430 L 1480 450 L 1580 500 L 1720 540 L 1860 560 Z" fill="url(#hatchFine)" opacity={0.3} />
				<Fog f={f} y={530} o={0.45} seed={12} />
				<Brig x={640} y={564} s={0.7} f={f} boat={lower < 0.5} />
				<Sea f={f} y={570} rows={10} />
				<HullShadow x={640} y={570} w={500} f={f} />
				<HullShadow x={1480} y={570} w={760} f={f * 0.5} />
				<Rowboat x={ip(lower, [0, 1], [580, 860])} y={ip(lower, [0, 1], [600, 720])} s={0.55} f={f} n={6} o={lower > 0.02 ? 1 : 0} />
			</Cam>
			<Card x={1560} y={270} w={440} h={220} rot={2} o={ip(p, [0.05, 0.13], [0, 1])} fill="#3f3d39">
				<text x={-190} y={-50} fontFamily={MONO} fontSize={26} fill="#e8e2d4">LOG SLATE</text>
				<text x={-190} y={0} fontFamily={MONO} fontSize={26} fill="#e8e2d4">25 NOV · 8 A.M.</text>
				<text x={-190} y={50} fontFamily={MONO} fontSize={26} fill="#e8e2d4">SANTA MARIA</text>
				<text x={-190} y={90} fontFamily={MONO} fontSize={26} fill={RED}>≈ 6 MILES</text>
			</Card>
		</>
	);
};

// ---------- 15. the ship sails on alone ----------
export const Sailed: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const day = Math.min(9, Math.floor(ip(p, [0.15, 0.5], [1, 9.99])));
	return (
		<>
			<Sky id="storm" />
			<Cam z={1.04} px={ip(p, [0, 1], [-120, 120])}>
				<Fog f={f} y={480} o={0.4} seed={14} />
				<Brig x={ip(p, [0, 1], [600, 1400])} y={575} s={0.5} f={f} boat={false} torn={ip(p, [0, 1], [0.2, 1])} yaw={Math.sin(f * 0.01) * 6} />
				<Sea f={f} y={580} dark rows={10} speed={1.3} />
				<HullShadow x={ip(p, [0, 1], [600, 1400])} y={580} w={360} f={f} />
				<path d={`M 600 680 L ${ip(p, [0, 1], [600, 1400])} 680`} stroke={RED} strokeWidth={3} strokeDasharray="12 10" opacity={0.8} />
			</Cam>
			<Snow f={f} n={80} wind={2} speed={9} seed={8} size={2} color="#cfccc4" />
			<Label x={W - 120} y={180} text={`DAY ${day}`} anchor="end" size={40} o={ip(p, [0.12, 0.18, 0.55, 0.6], [0, 1, 1, 0])} />
			<Label x={W - 120} y={180} text="NO TRACE OF THE TEN" anchor="end" size={40} color={CREAM} o={ip(p, [0.62, 0.68], [0, 1])} />
		</>
	);
};

// ---------- 16. close: the rod again ----------
export const Close: React.FC<P> = ({f, D}) => {
	const p = f / D;
	return (
		<>
			<rect width={W} height={H} fill="#141312" />
			<Cam z={ip(p, [0, 1], [1.25, 1.0], true)} cx={960} cy={560}>
				<Fog f={f} y={360} o={0.5} seed={20} />
				<Brig x={1300} y={496} s={0.5} f={f} boat={false} torn={0.6} lamp={0.8} o={0.8} />
				<Sea f={f} y={500} dark rows={6} speed={0.5} />
				<HullShadow x={1300} y={500} w={360} f={f} />
				<g transform="translate(0 220)">
					<Deck y={560} shade={0.6} />
				</g>
				<SoundingRod x={700} y={900} rot={-4} s={0.9} wet={0.38} mark={1} />
			</Cam>
			<Label x={110} y={230} text="The ship was fine." serif size={70} anchor="start" o={ip(p, [0.32, 0.4], [0, 1])} />
			<text x={110} y={330} fontFamily={SERIF} fontSize={70} fill={CREAM} opacity={ip(p, [0.48, 0.56], [0, 1])}>The <tspan fill={RED}>story</tspan> was haunted.</text>
			<Label x={110} y={420} text="THE MARGINNOTE" size={26} anchor="start" o={ip(p, [0.8, 0.88], [0, 1])} />
		</>
	);
};
