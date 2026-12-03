import React from 'react';
import {W, H, INK, CREAM, RED, AMBER, SERIF, SANS, ip, rng, Sky, Snow, Ridge, Label, Cam, Card, Fog, DeadTree} from './kit';

type P = {f: number; D: number};
const PAPER = '#e8e2d4';

// ---------- shared drawing helpers (face-reading video) ----------
// Generic profile head facing right, origin = front of neck at shoulder line. nose/brow/jaw tweak the outline.
export const profilePath = (nose = 0, brow = 0, jaw = 0) =>
	`M -70 0 L -78 -120 Q -120 -250 -40 -320 Q 40 -360 100 -300 Q 118 -270 ${112 + brow} -222 L ${118 + brow} -205 Q 112 -196 108 -190 ` +
	`L ${146 + nose} -138 Q ${150 + nose} -128 ${138 + nose * 0.6} -124 L 112 -122 Q 122 -112 116 -104 Q 124 -96 116 -88 ` +
	`Q ${112 + jaw} -70 ${108 + jaw} -58 Q ${100 + jaw} -38 64 -36 L 50 0 Z`;

export const Head: React.FC<{x: number; y: number; s?: number; nose?: number; brow?: number; jaw?: number; fill?: string; flip?: boolean; o?: number; stroke?: string}> = ({x, y, s = 1, nose = 0, brow = 0, jaw = 0, fill = INK, flip, o = 1, stroke}) => (
	<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
		<path d={profilePath(nose, brow, jaw)} fill={fill} stroke={stroke ?? 'none'} strokeWidth={stroke ? 5 / s : 0} strokeLinejoin="round" />
	</g>
);

// Tall Victorian gentleman: frock coat + top hat (generic, no likeness)
const Gent: React.FC<{x: number; y: number; s?: number; hat?: boolean; flip?: boolean; color?: string; o?: number; sway?: number}> = ({x, y, s = 1, hat = true, flip, color = INK, o = 1, sway = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${sway})`} opacity={o} fill={color}>
		<path d="M -10 0 L -6 -90 L 6 -90 L 10 0 L 22 0 L 16 -100 Z" />
		<path d="M -14 0 L -10 -100 L -22 -100 L -26 0 Z" />
		<path d="M -34 -60 Q -40 -150 -26 -190 Q 0 -206 26 -190 Q 40 -150 34 -60 Q 0 -40 -34 -60 Z" />
		<path d="M 24 -180 Q 40 -130 30 -96" stroke={color} strokeWidth={10} strokeLinecap="round" fill="none" />
		<rect x={-8} y={-212} width={16} height={18} />
		<ellipse cx={2} cy={-226} rx={16} ry={19} />
		<path d="M 16 -228 L 24 -220 L 16 -216 Z" />
		{hat && <g><rect x={-15} y={-288} width={32} height={50} rx={2} /><rect x={-26} y={-242} width={54} height={7} rx={3} /></g>}
	</g>
);

// Two-masted brig silhouette
const Ship: React.FC<{x: number; y: number; s?: number; f?: number; o?: number}> = ({x, y, s = 1, f = 0, o = 1}) => {
	const rock = Math.sin(f * 0.04) * 1.5;
	return (
		<g transform={`translate(${x} ${y}) scale(${s}) rotate(${rock})`} opacity={o}>
			<path d="M -300 -40 L 290 -40 L 250 30 L -260 30 Z" fill={INK} />
			<path d="M -300 -40 L -360 -70" stroke={INK} strokeWidth={6} />
			{[-130, 110].map((mx, i) => (
				<g key={i} stroke={INK}>
					<line x1={mx} y1={-40} x2={mx} y2={-420} strokeWidth={9} />
					{[0, 1, 2].map((k) => <line key={k} x1={mx - 110 + k * 20} y1={-150 - k * 95} x2={mx + 110 - k * 20} y2={-150 - k * 95} strokeWidth={6} />)}
					{[0, 1, 2].map((k) => <path key={k} d={`M ${mx - 100 + k * 20} ${-150 - k * 95} Q ${mx} ${-108 - k * 95} ${mx + 100 - k * 20} ${-150 - k * 95}`} fill="#d9d4c8" strokeWidth={3} opacity={0.9} />)}
					<line x1={mx} y1={-420} x2={mx + (i ? 300 : -230)} y2={-40} strokeWidth={2} opacity={0.6} />
				</g>
			))}
			{[-220, -150, -80, -10, 60, 130, 200].map((px) => <rect key={px} x={px} y={-22} width={20} height={12} fill={AMBER} opacity={0.6} />)}
		</g>
	);
};

const Water: React.FC<{f: number; y: number; dark?: boolean}> = ({f, y, dark}) => (
	<g>
		<rect x={-400} y={y} width={W + 800} height={H} fill={dark ? '#2c2b29' : '#8f8b84'} />
		<rect x={-400} y={y} width={W + 800} height={H} fill="url(#hatchFine)" opacity={0.35} />
		{Array.from({length: 14}, (_, i) => {
			const yy = y + 14 + i * i * 3.2;
			const off = (f * (0.6 + i * 0.08) + i * 97) % 240;
			return <path key={i} d={`M ${-240 + off} ${yy} ${Array.from({length: 12}, (_, k) => `q 60 -6 120 0 t 120 0`).join(' ')}`} stroke={dark ? '#6d6a64' : '#d8d3c8'} strokeWidth={1.5 + i * 0.15} fill="none" opacity={0.6} />;
		})}
	</g>
);

const Rain: React.FC<{f: number; n?: number; seed?: number}> = ({f, n = 120, seed = 3}) => <Snow f={f} n={n} wind={0.8} speed={9} seed={seed} size={2} color="#d9d6cf" />;

// ---------- 1. the nose ----------
export const Nose: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const z = ip(p, [0, 0.55, 1], [1, 1.25, 2.1], true);
	const ring = ip(p, [0.72, 0.82], [0, 1]);
	return (
		<>
			<Sky id="dawn" />
			<Cam z={z} cx={1220} cy={560}>
				<Ridge seed={4} base={640} amp={50} fill="#4a4844" step={90} />
				<g>{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={60 + i * 120} y={470 - (i % 3) * 40} width={100} height={200 + (i % 3) * 40} fill="#3a3835" stroke={INK} strokeWidth={2} />)}</g>
				<Ship x={560} y={700} s={0.8} f={f} />
				<Water f={f} y={700} />
				<rect x={900} y={740} width={W} height={400} fill="#3c3a36" />
				<rect x={900} y={740} width={W} height={400} fill="url(#hatch)" opacity={0.35} />
				<line x1={900} y1={740} x2={W + 400} y2={740} stroke={INK} strokeWidth={6} />
				<Gent x={1080} y={760} s={1.2} />
				<Gent x={1300} y={760} s={1.1} hat={false} flip />
				<circle cx={1272} cy={514} r={44 * ring} fill="none" stroke={RED} strokeWidth={4} opacity={ring} />
			</Cam>
			<Fog f={f} y={640} o={0.35} seed={3} />
			<Rain f={f} />
			<Label x={W - 120} y={160} text="LONDON · SEPTEMBER 1831" anchor="end" size={30} o={ip(p, [0.05, 0.15, 0.6, 0.7], [0, 1, 1, 0])} />
		</>
	);
};

// ---------- 2. thesis ----------
export const Thesis: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const a = ip(p, [0.55, 0.65], [0, 1]), b = ip(p, [0.78, 0.88], [0, 1]);
	return (
		<>
			<rect width={W} height={H} fill="#1d1c1a" />
			<Cam z={1 + 0.05 * p}>
				<circle cx={620} cy={520} r={420} fill="url(#lampPool)" />
				<Head x={560} y={900} s={2.1} fill="#0d0d0d" stroke="#5a5650" />
				<path d="M 860 610 L 1010 560" stroke={RED} strokeWidth={4} strokeDasharray="10 8" opacity={ip(p, [0.15, 0.25], [0, 1])} />
				<circle cx={862} cy={612} r={8} fill={RED} opacity={ip(p, [0.15, 0.25], [0, 1])} />
			</Cam>
			<Label x={1080} y={430} text="A FACE IS" size={34} anchor="start" o={ip(p, [0.4, 0.5], [0, 1])} />
			<Label x={1080} y={540} text="wrong about them" serif size={84} anchor="start" o={a} />
			<text x={1080} y={660} fontFamily={SERIF} fontSize={84} fill={CREAM} opacity={b}>right about <tspan fill={RED}>us</tspan></text>
		</>
	);
};

// ---------- 3. ancient charts ----------
const FaceMap: React.FC<{p: number}> = ({p}) => (
	<g>
		<ellipse cx={0} cy={0} rx={150} ry={200} fill="none" stroke={INK} strokeWidth={4} />
		{/* mountains as features */}
		<path d="M -110 -120 L -70 -160 L -40 -130 L 0 -175 L 40 -130 L 70 -160 L 110 -120" fill="none" stroke={INK} strokeWidth={3} />
		<path d="M -90 -40 Q -60 -60 -30 -40 M 30 -40 Q 60 -60 90 -40" stroke={INK} strokeWidth={4} fill="none" />
		<path d="M 0 -30 L -22 50 L 22 50 Z" fill="none" stroke={RED} strokeWidth={4} opacity={ip(p, [0.55, 0.65], [0, 1])} />
		<path d="M -50 110 Q 0 130 50 110" stroke={INK} strokeWidth={4} fill="none" />
		{[[-150, -150, 'FOREHEAD'], [-170, -40, 'EYES'], [-150, 60, 'NOSE'], [-150, 130, 'MOUTH']].map(([x, y, t], i) => (
			<g key={i}><line x1={(x as number) + 10} y1={y as number} x2={(x as number) + 60} y2={y as number} stroke={INK} strokeWidth={1.5} /><text x={(x as number) - 4} y={(y as number) + 6} textAnchor="end" fontFamily={SANS} fontSize={18} letterSpacing={3} fill={i === 2 ? RED : INK}>{t as string}</text></g>
		))}
	</g>
);
export const Old: React.FC<P> = ({f, D}) => {
	const p = f / D;
	return (
		<>
			<rect width={W} height={H} fill="#24221f" />
			<rect width={W} height={H} fill="url(#hatchFine)" opacity={0.25} />
			<Cam z={1.02 + 0.06 * p} px={ip(p, [0, 1], [-40, 40])}>
				<Card x={560} y={560} w={620} h={620} rot={-4} o={ip(p, [0, 0.1], [0, 1])}>
					<text x={0} y={-240} textAnchor="middle" fontFamily={SERIF} fontSize={44} fill={INK}>ΦΥΣΙΟΓΝΩΜΟΝΙΚΑ</text>
					<g transform="translate(40 20) scale(0.92)">
						<Head x={-60} y={200} s={0.95} fill="none" stroke={INK} />
						<path d="M 80 -100 L 200 -100 M 90 -40 L 200 -40 M 70 20 L 200 20" stroke={INK} strokeWidth={2} />
						{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-220} y1={240 + i * 18} x2={200} y2={240 + i * 18} stroke="#6a6660" strokeWidth={2} />)}
					</g>
				</Card>
				<Card x={1340} y={560} w={600} h={640} rot={3} o={ip(p, [0.25, 0.35], [0, 1])}>
					<text x={0} y={-250} textAnchor="middle" fontFamily={SERIF} fontSize={52} fill={INK}>麻衣神相</text>
					<g transform="translate(60 20) scale(0.92)"><FaceMap p={p} /></g>
				</Card>
			</Cam>
			<Label x={560} y={175} text="ANCIENT GREECE" size={28} o={ip(p, [0.05, 0.15], [0, 1])} />
			<Label x={1340} y={175} text="CHINA · THE HEMP-ROBED MASTER" size={28} o={ip(p, [0.3, 0.4], [0, 1])} />
		</>
	);
};

// ---------- 4. Macbeth ----------
const Curtain: React.FC<{x: number; flip?: boolean; open: number; f: number}> = ({x, flip, open, f}) => (
	<g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
		<path d={`M 0 -20 L ${520 - open * 260} -20 Q ${470 - open * 260 + Math.sin(f * 0.03) * 6} 500 ${560 - open * 260} ${H + 20} L 0 ${H + 20} Z`} fill="#2e2c29" stroke={INK} strokeWidth={5} />
		{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${60 + i * (90 - open * 45)} -20 Q ${40 + i * (90 - open * 45)} 500 ${70 + i * (95 - open * 45)} ${H + 20}`} stroke={INK} strokeWidth={3} fill="none" opacity={0.7} />)}
	</g>
);
export const Macbeth: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const open = ip(p, [0, 0.2], [0, 1], true);
	return (
		<>
			<rect width={W} height={H} fill="#141312" />
			<ellipse cx={W / 2} cy={760} rx={620} ry={260} fill="url(#lampPool)" opacity={1.6} />
			<rect x={0} y={800} width={W} height={300} fill="#3a3733" />
			<rect x={0} y={800} width={W} height={300} fill="url(#hatch)" opacity={0.4} />
			<line x1={0} y1={800} x2={W} y2={800} stroke={INK} strokeWidth={6} />
			<g>
				<Gent x={820} y={810} s={1.25} hat={false} />
				<path d="M 790 528 L 800 508 L 812 524 L 824 504 L 836 524 L 848 508 L 856 528 Z" fill={AMBER} stroke={INK} strokeWidth={2} />
				<Gent x={1120} y={810} s={1.25} hat={false} flip color="#2a2826" />
			</g>
			<Curtain x={-40} open={open} f={f} />
			<Curtain x={W + 40} flip open={open} f={f} />
			<g opacity={ip(p, [0.25, 0.35], [0, 1])}>
				<text x={W / 2} y={180} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={58} fill={CREAM}>“There's no art</text>
				<text x={W / 2} y={260} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={58} fill={CREAM}>To find the mind's construction in the <tspan fill={RED}>face</tspan>”</text>
				<text x={W / 2} y={320} textAnchor="middle" fontFamily={SANS} fontSize={24} letterSpacing={5} fill="#bdb7aa">MACBETH · ACT 1, SCENE 4</text>
			</g>
		</>
	);
};

// ---------- 5. Lavater: the silhouette machine ----------
export const Lavater: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const flick = 0.9 + 0.08 * Math.sin(f * 0.11);
	const draw = ip(p, [0.3, 0.75], [0, 1]);
	return (
		<>
			<rect width={W} height={H} fill="#1a1917" />
			<Cam z={1.05 + 0.08 * p} cx={900} cy={560}>
				{/* candle */}
				<circle cx={330} cy={520} r={360 * flick} fill="url(#amberGlow)" opacity={0.6} />
				<rect x={318} y={540} width={24} height={110} fill={CREAM} stroke={INK} strokeWidth={3} />
				<path d={`M 330 ${538 - 34 * flick} Q 342 515 330 538 Q 318 515 330 ${538 - 34 * flick} Z`} fill="#fff3d6" />
				<rect x={280} y={648} width={100} height={14} fill={INK} />
				{/* sitter */}
				<rect x={560} y={760} width={170} height={16} fill={INK} /><rect x={570} y={776} width={12} height={150} fill={INK} /><rect x={708} y={776} width={12} height={150} fill={INK} />
				<rect x={560} y={560} width={16} height={216} fill={INK} />
				<Head x={640} y={770} s={0.85} fill="#0e0e0e" />
				{/* screen with shadow */}
				<rect x={980} y={240} width={520} height={640} fill="#efe6cf" stroke={INK} strokeWidth={6} />
				<rect x={980} y={240} width={520} height={640} fill="url(#hatchLight)" opacity={0.12} />
				<Head x={1150} y={800} s={1.5} fill="#151515" o={0.85} />
				<path d={profilePath()} transform="translate(1150 800) scale(1.5)" fill="none" stroke={RED} strokeWidth={2.4} strokeDasharray="2600" strokeDashoffset={2600 * (1 - draw)} />
				<line x1={1000} y1={880} x2={1000} y2={980} stroke={INK} strokeWidth={8} /><line x1={1480} y1={880} x2={1480} y2={980} stroke={INK} strokeWidth={8} />
			</Cam>
			<Label x={150} y={190} text="J. K. LAVATER · ZÜRICH · 1770s" anchor="start" size={30} o={ip(p, [0.05, 0.15], [0, 1])} />
			<Label x={150} y={250} text="Essays on Physiognomy" serif size={44} anchor="start" o={ip(p, [0.15, 0.25], [0, 1])} />
		</>
	);
};

// ---------- 6. Darwin's autobiography ----------
export const DarwinQuote: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const u = ip(p, [0.55, 0.7], [0, 1]);
	const lines = ['He was an ardent disciple of Lavater,', '… and he doubted whether any one', 'with my nose could possess sufficient', 'energy and determination for the voyage.'];
	return (
		<>
			<rect width={W} height={H} fill="#22201d" />
			<rect width={W} height={H} fill="url(#hatchFine)" opacity={0.2} />
			<Cam z={1 + 0.07 * p} cx={W / 2} cy={480}>
				<Card x={W / 2} y={470} w={1240} h={600} rot={-1.5}>
					<text x={-560} y={-220} fontFamily={SANS} fontSize={22} letterSpacing={5} fill="#5a5650">CHARLES DARWIN · AUTOBIOGRAPHY</text>
					{lines.map((l, i) => (
						<text key={i} x={-560} y={-110 + i * 92} fontFamily={SERIF} fontStyle="italic" fontSize={58} fill={INK} opacity={ip(p, [0.08 + i * 0.1, 0.16 + i * 0.1], [0, 1])}>{l}</text>
					))}
					<line x1={-560 + 130} y1={-110 + 2 * 92 + 14} x2={-560 + 130 + 220 * u} y2={-110 + 2 * 92 + 14} stroke={RED} strokeWidth={6} />
				</Card>
			</Cam>
		</>
	);
};

// ---------- 7. the voyage ----------
const route: [number, number][] = [[880, 300], [760, 470], [720, 620], [640, 760], [560, 840], [500, 880], [470, 790], [430, 640], [340, 560], [140, 560], [60, 600]];
export const Falsely: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const k = ip(p, [0.05, 0.7], [0, 1], true);
	let d = `M ${route[0][0]} ${route[0][1]}`;
	route.slice(1).forEach(([x, y]) => (d += ` L ${x} ${y}`));
	const idx = k * (route.length - 1), i0 = Math.floor(idx), fr = idx - i0;
	const a = route[Math.min(i0, route.length - 1)], b = route[Math.min(i0 + 1, route.length - 1)];
	const sx = a[0] + (b[0] - a[0]) * fr, sy = a[1] + (b[1] - a[1]) * fr;
	return (
		<>
			<rect width={W} height={H} fill="#2a2825" />
			<Cam z={1.02} px={ip(p, [0, 1], [30, -30])}>
				<Card x={W / 2} y={470} w={1500} h={680} rot={-1}>
					<g transform="translate(-700 -340) scale(0.875 0.78)">
						{/* rough continents */}
						<path d="M 820 200 Q 900 160 980 220 Q 1040 300 960 340 Q 900 320 860 290 Z" fill="#b7b1a4" stroke={INK} strokeWidth={3} />
						<path d="M 980 330 Q 1080 380 1060 520 Q 1020 640 960 560 Q 930 450 980 330 Z" fill="#b7b1a4" stroke={INK} strokeWidth={3} />
						<path d="M 420 420 Q 520 430 560 520 Q 590 640 520 760 Q 480 820 470 700 Q 440 600 400 520 Z" fill="#b7b1a4" stroke={INK} strokeWidth={3} />
						<path d="M 200 200 Q 380 160 470 260 Q 430 360 330 380 Q 250 330 200 200 Z" fill="#b7b1a4" stroke={INK} strokeWidth={3} />
						{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={0} y1={100 * i + 40} x2={1600} y2={100 * i + 40} stroke="#9a958b" strokeWidth={1} />)}
						<path d={d} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="12 10" opacity={0.35} />
						<path d={d} fill="none" stroke={RED} strokeWidth={4} strokeDasharray="3000" strokeDashoffset={3000 * (1 - k)} pathLength={3000} />
						<circle cx={sx} cy={sy} r={10} fill={RED} />
						<text x={890} y={285} fontFamily={SANS} fontSize={20} letterSpacing={3} fill={INK}>ENGLAND</text>
						<text x={580} y={700} fontFamily={SANS} fontSize={20} letterSpacing={3} fill={INK} opacity={ip(p, [0.3, 0.4], [0, 1])}>THE ANDES</text>
						<text x={150} y={540} fontFamily={SANS} fontSize={20} letterSpacing={3} fill={INK} opacity={ip(p, [0.55, 0.62], [0, 1])}>GALÁPAGOS</text>
					</g>
				</Card>
			</Cam>
			<Label x={W - 220} y={95} text="H.M.S. BEAGLE · 1831–1836" anchor="end" size={30} o={ip(p, [0.05, 0.15], [0, 1])} />
			<g opacity={ip(p, [0.74, 0.84], [0, 1])}>
				<rect x={0} y={0} width={W} height={H} fill="#0d0d0d" opacity={0.9} />
				<text x={W / 2} y={470} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={64} fill={CREAM}>“…my nose had</text>
				<text x={W / 2} y={560} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={64} fill={RED}>spoken falsely.”</text>
			</g>
		</>
	);
};

// ---------- 8. Lombroso ----------
export const Lombroso: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const r = rng(11);
	const cards = Array.from({length: 12}, (_, i) => ({x: 250 + (i % 6) * 285, y: 300 + Math.floor(i / 6) * 330, nose: (r() - 0.5) * 30, brow: (r() - 0.5) * 24, jaw: r() * 26, rot: (r() - 0.5) * 6}));
	const cal = ip(p, [0.45, 0.75], [0, 1], true);
	return (
		<>
			<rect width={W} height={H} fill="#1f1e1c" />
			<Cam z={1 + 0.1 * p} cx={W / 2} cy={460}>
				{cards.map((c, i) => (
					<Card key={i} x={c.x} y={c.y} w={230} h={290} rot={c.rot} o={ip(p, [i * 0.02, i * 0.02 + 0.08], [0, 1])}>
						<Head x={-30} y={110} s={0.55} nose={c.nose} brow={c.brow} jaw={c.jaw} fill="#2a2826" />
						<text x={0} y={128} textAnchor="middle" fontFamily="Courier New, monospace" fontSize={18} fill={INK}>N° {101 + i}</text>
					</Card>
				))}
				{/* calipers on one card */}
				<g transform={`translate(${cards[8].x + 20} ${cards[8].y - 60}) rotate(${-10 + cal * 18})`} opacity={ip(p, [0.4, 0.48], [0, 1])}>
					<path d="M 0 0 Q -60 80 -20 170" stroke={RED} strokeWidth={6} fill="none" />
					<path d="M 0 0 Q 60 80 20 170" stroke={RED} strokeWidth={6} fill="none" />
					<circle r={10} fill={RED} />
				</g>
			</Cam>
			<Label x={W / 2} y={110} text="C. LOMBROSO · CRIMINAL MAN · 1876" size={30} o={ip(p, [0.05, 0.15], [0, 1])} />
		</>
	);
};

// ---------- 9. Galton composites ----------
export const Galton: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const r = rng(5);
	const faces = Array.from({length: 8}, () => ({dx: (r() - 0.5) * 120, dy: (r() - 0.5) * 60, nose: (r() - 0.5) * 40, brow: (r() - 0.5) * 30, jaw: r() * 30}));
	const merge = ip(p, [0.15, 0.6], [1, 0], true);
	return (
		<>
			<rect width={W} height={H} fill="#151413" />
			<Cam z={1 + 0.06 * p} cx={700} cy={500}>
				<rect x={360} y={140} width={680} height={760} fill="#c9c2b2" stroke={INK} strokeWidth={8} />
				<rect x={360} y={140} width={680} height={760} fill="url(#hatchLight)" opacity={0.2} />
				{faces.map((c, i) => (
					<Head key={i} x={620 + c.dx * merge} y={820 + c.dy * merge} s={1.25} nose={c.nose * merge} brow={c.brow * merge} jaw={c.jaw * merge + 6} fill="#1c1b1a" o={0.12 + 0.05 * (1 - merge)} />
				))}
				<Head x={620} y={826} s={1.25} jaw={6} fill="none" stroke={RED} o={ip(p, [0.55, 0.65], [0, 0.9])} />
			</Cam>
			<Label x={1530} y={200} text="F. GALTON · COMPOSITE PORTRAITS" size={26} o={ip(p, [0.05, 0.15], [0, 1])} />
			<g opacity={ip(p, [0.35, 0.45], [0, 1])}>
				{['“the features of the', 'composites are much', 'better looking than', 'those of the components.”'].map((l, i) => (
					<text key={i} x={1530} y={330 + i * 74} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={52} fill={i === 2 ? RED : CREAM}>{l}</text>
				))}
			</g>
		</>
	);
};

// ---------- 10. Goring ----------
export const Goring: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const g1 = ip(p, [0.15, 0.45], [0, 1], true), g2 = ip(p, [0.3, 0.6], [0, 1], true);
	const curve = (h: number, sx: number) => {
		let d = `M -500 0`;
		for (let x = -500; x <= 500; x += 20) d += ` L ${x} ${-h * Math.exp(-((x - sx) ** 2) / (2 * 150 ** 2))}`;
		return d;
	};
	return (
		<>
			<rect width={W} height={H} fill="#262421" />
			<Cam z={1.02 + 0.04 * p}>
				<Card x={W / 2} y={520} w={1400} h={720} rot={0.8}>
					<g transform="translate(0 200)">
						<line x1={-560} y1={0} x2={560} y2={0} stroke={INK} strokeWidth={3} />
						{Array.from({length: 23}, (_, i) => <line key={i} x1={-550 + i * 50} y1={0} x2={-550 + i * 50} y2={10} stroke={INK} strokeWidth={2} />)}
						<path d={curve(360 * g1, -10)} fill="none" stroke={INK} strokeWidth={5} />
						<path d={curve(340 * g2, 10)} fill="none" stroke={RED} strokeWidth={5} strokeDasharray="14 10" />
						<text x={-560} y={60} fontFamily="Courier New, monospace" fontSize={26} fill={INK}>HEAD · JAW · EAR · FOREHEAD … 96 TRAITS</text>
						<text x={-540} y={-400} fontFamily={SANS} fontSize={24} letterSpacing={4} fill={INK} opacity={g1}>■ ORDINARY MEN</text>
						<text x={-540} y={-360} fontFamily={SANS} fontSize={24} letterSpacing={4} fill={RED} opacity={g2}>■ 3,000+ CONVICTS</text>
					</g>
				</Card>
			</Cam>
			<Label x={W / 2} y={120} text="C. GORING · THE ENGLISH CONVICT · 1913" size={30} o={ip(p, [0.03, 0.12], [0, 1])} />
			<g opacity={ip(p, [0.7, 0.78], [0, 1])}>
				<rect x={W / 2 - 430} y={300} width={860} height={130} fill="#141414" opacity={0.85} transform="rotate(-4 960 365)" />
				<text x={W / 2} y={392} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={64} letterSpacing={8} fill={RED} transform="rotate(-4 960 365)">NO CRIMINAL TYPE</text>
			</g>
		</>
	);
};

// ---------- 11. a tenth of a second ----------
export const Fast: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const flash = ip(p, [0.18, 0.2, 0.23, 0.26], [0, 1, 1, 0]);
	const bars = [['TRUSTWORTHY', 0.72], ['COMPETENT', 0.55], ['LIKEABLE', 0.66]] as const;
	const sweep = ip(p, [0.05, 0.3], [0, 360]);
	return (
		<>
			<rect width={W} height={H} fill="#121211" />
			<g transform="translate(520 520)">
				<circle r={300} fill="#e8e2d4" stroke={INK} strokeWidth={10} />
				{Array.from({length: 60}, (_, i) => <line key={i} x1={0} y1={-280} x2={0} y2={i % 5 ? -262 : -240} stroke={INK} strokeWidth={i % 5 ? 2 : 5} transform={`rotate(${i * 6})`} />)}
				<path d={`M 0 0 L 0 -270 A 270 270 0 ${sweep > 180 ? 1 : 0} 1 ${270 * Math.sin((sweep * Math.PI) / 180)} ${-270 * Math.cos((sweep * Math.PI) / 180)} Z`} fill={RED} opacity={0.18} />
				<line x1={0} y1={0} x2={0} y2={-250} stroke={RED} strokeWidth={6} transform={`rotate(${sweep})`} />
				<rect x={-20} y={-340} width={40} height={40} fill={INK} />
				<circle r={14} fill={INK} />
				<Head x={-60} y={200} s={0.95} fill={INK} o={flash} />
			</g>
			<text x={1000} y={330} fontFamily={SERIF} fontSize={150} fill={CREAM} opacity={ip(p, [0.28, 0.36], [0, 1])}><tspan fill={RED}>0.1</tspan> sec</text>
			{bars.map(([t, v], i) => (
				<g key={t} transform={`translate(1000 ${470 + i * 110})`} opacity={ip(p, [0.42 + i * 0.07, 0.5 + i * 0.07], [0, 1])}>
					<text x={0} y={-14} fontFamily={SANS} fontSize={24} letterSpacing={4} fill="#cfc9bc">{t}</text>
					<rect x={0} y={0} width={640} height={22} fill="none" stroke="#6b675f" strokeWidth={2} />
					<rect x={0} y={0} width={640 * v * ip(p, [0.45 + i * 0.07, 0.62 + i * 0.07], [0, 1], true)} height={22} fill={CREAM} />
				</g>
			))}
			<Label x={W - 120} y={150} text="WILLIS & TODOROV · 2006" anchor="end" size={26} o={ip(p, [0.05, 0.15], [0, 1])} />
		</>
	);
};

// ---------- 12. ballots ----------
export const Vote: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const pick = ip(p, [0.35, 0.45], [0, 1]);
	return (
		<>
			<rect width={W} height={H} fill="#272522" />
			<Cam z={1 + 0.05 * p}>
				{[0, 1].map((i) => (
					<Card key={i} x={640 + i * 640} y={530} w={440} h={520} rot={i ? 2 : -2}>
						<Head x={-60} y={210} s={1.1} jaw={i ? 22 : 0} nose={i ? -8 : 10} brow={i ? 8 : -4} fill="#2b2927" />
						<text x={0} y={250} textAnchor="middle" fontFamily="Courier New, monospace" fontSize={26} fill={INK}>CANDIDATE {i ? 'B' : 'A'}</text>
						{i === 1 && <path d="M -150 -170 L -100 -110 L 0 -240" stroke={RED} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="400" strokeDashoffset={400 * (1 - pick)} />}
					</Card>
				))}
			</Cam>
			<Label x={W / 2} y={170} text="WHICH FACE LOOKS MORE COMPETENT?" size={34} o={ip(p, [0.05, 0.15, 0.52, 0.58], [0, 1, 1, 0])} />
			<text x={W / 2} y={200} textAnchor="middle" fontFamily={SERIF} fontSize={84} fill={CREAM} opacity={ip(p, [0.6, 0.7], [0, 1])}>won ≈ <tspan fill={RED}>70%</tspan> of races</text>
		</>
	);
};

// ---------- 13. courtroom ----------
export const Court: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const r = rng(23);
	const mugs = Array.from({length: 5}, () => ({nose: (r() - 0.5) * 26, brow: (r() - 0.5) * 20, jaw: r() * 24}));
	return (
		<>
			<rect width={W} height={H} fill="#1b1a18" />
			<Cam z={ip(p, [0, 1], [1, 1.12], true)} cx={W / 2} cy={420}>
				{/* bench */}
				<rect x={300} y={520} width={1320} height={320} fill="#34312d" stroke={INK} strokeWidth={6} />
				<rect x={300} y={520} width={1320} height={320} fill="url(#hatch)" opacity={0.35} />
				{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={340 + i * 216} y={570} width={180} height={230} fill="none" stroke={INK} strokeWidth={3} />)}
				<Gent x={W / 2} y={560} s={1.1} hat={false} color="#0f0f0f" />
				{/* photos pinned above */}
				{mugs.map((m, i) => (
					<Card key={i} x={440 + i * 260} y={235} w={170} h={210} rot={(i - 2) * 2} o={ip(p, [0.1 + i * 0.05, 0.18 + i * 0.05], [0, 1])}>
						<Head x={-24} y={84} s={0.42} nose={m.nose} brow={m.brow} jaw={m.jaw} fill="#2a2826" />
						{i === 3 && <rect x={-85} y={-105} width={170} height={210} fill="none" stroke={RED} strokeWidth={8} opacity={ip(p, [0.62, 0.7], [0, 1])} />}
					</Card>
				))}
				{/* gavel */}
				<g transform={`translate(1460 500) rotate(${-25 + 25 * ip(p, [0.4, 0.43, 0.46], [0, 1, 0])})`}>
					<rect x={-10} y={-120} width={20} height={130} fill={INK} /><rect x={-60} y={-150} width={120} height={50} rx={10} fill={INK} />
				</g>
			</Cam>
			<g opacity={ip(p, [0.62, 0.72], [0, 1])}>
				<rect x={1280} y={370} width={420} height={70} fill={RED} transform="rotate(-6 1490 405)" />
				<text x={1490} y={420} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={40} letterSpacing={6} fill="#f6f1e6" transform="rotate(-6 1490 405)">EXONERATED</text>
			</g>
			<Label x={W / 2} y={75} text="FLORIDA · STUDY PUBLISHED 2015" anchor="middle" size={26} o={ip(p, [0.05, 0.15], [0, 1])} />
		</>
	);
};

// ---------- 14. the mirror ----------
export const Mirror: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const turn = ip(p, [0.55, 0.75], [0, 1], true);
	return (
		<>
			<rect width={W} height={H} fill="#191816" />
			<circle cx={W / 2} cy={500} r={620} fill="url(#lampPool)" />
			<Cam z={1 + 0.06 * p}>
				{/* the chart */}
				<Card x={640} y={500} w={560} h={700} rot={-2} o={1 - turn * 0.6}>
					<Head x={-80} y={240} s={1.15} fill="none" stroke={INK} />
					{[['NOBLE BROW', -260], ['FIRM JAW', 120], ['LUCKY NOSE', -70]].map(([t, y], i) => (
						<g key={i}><line x1={90} y1={y as number} x2={130} y2={(y as number) - 30} stroke={i === 2 ? RED : INK} strokeWidth={2} /><text x={134} y={(y as number) - 34} fontFamily={SANS} fontSize={16} letterSpacing={2} fill={i === 2 ? RED : INK}>{t as string}</text></g>
					))}
				</Card>
				{/* hand mirror */}
				<g transform="translate(1330 470)">
					<rect x={-22} y={240} width={44} height={260} rx={14} fill={INK} />
					<ellipse cx={0} cy={0} rx={260} ry={300} fill="#2b2a27" stroke={INK} strokeWidth={22} />
					<ellipse cx={0} cy={0} rx={240} ry={280} fill="#cdc8bd" />
					<path d="M -150 -200 Q -60 -260 40 -240" stroke="#f4f1ea" strokeWidth={10} fill="none" opacity={0.7} />
					<Head x={60} y={260} s={1.05} flip fill="#1d1c1a" o={turn} />
				</g>
			</Cam>
			<Label x={W / 2} y={130} text="A MAP OF THE ONE WHO IS LOOKING" size={32} o={ip(p, [0.7, 0.8], [0, 1])} />
		</>
	);
};

// ---------- 15. end: the ship leaves ----------
export const End: React.FC<P> = ({f, D}) => {
	const p = f / D;
	return (
		<>
			<Sky id="dawn" />
			<Cam z={1 + 0.04 * p}>
				<Ridge seed={9} base={650} amp={40} fill="#3e3c38" step={110} />
				<Ship x={ip(p, [0, 1], [900, 1500])} y={705} s={ip(p, [0, 1], [0.6, 0.4])} f={f} />
				<Water f={f} y={700} dark />
				<DeadTree x={180} y={1100} s={2.6} seed={6} sway={Math.sin(f * 0.03) * 1.2} />
			</Cam>
			<Fog f={f} y={660} o={0.45} seed={8} />
			<g opacity={ip(p, [0.45, 0.58], [0, 1])}>
				<text x={W / 2} y={290} textAnchor="middle" fontFamily={SERIF} fontSize={74} fill={CREAM}>The face shows your first impression.</text>
				<text x={W / 2} y={390} textAnchor="middle" fontFamily={SERIF} fontSize={74} fill={RED}>Only time shows the person.</text>
			</g>
		</>
	);
};
