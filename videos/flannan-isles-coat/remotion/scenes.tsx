import React, {useMemo} from 'react';
import {W, H, INK, CREAM, RED, AMBER, SERIF, SANS, ip, rng, Snow, Label, Cam, Card, Fog, ContactShadow} from './kit';

// Flannan Isles (December 1900) — ink scenes.
// Settings: Atlantic swell under Eilean Mor's cliffs, the lighthouse on the summit, the keepers' hall and kitchen,
// the coat pegs, a poem page (Spectator 1911), a logbook and slate, the west landing cleft, a chart of Lewis.
// Model sheet: Keeper (peaked cap + long coat), OilKeeper (sou'wester + oilskin), ShirtKeeper (waistcoat, shirt sleeves),
// Tower (white-washed stone tower + lantern), Steamer (tender with one funnel), Peg/Coat.
// Light from upper left, hard shadows down-right (#ps / #psl), contact shadows under everything standing.
type P = {f: number; D: number};
const MONO = '"Courier Prime", "Courier New", monospace';
const STONE = '#5a5752', STONE2 = '#3d3b37', PAPER = '#e8e2d4', WOOD = '#4a3f35', WOOD2 = '#2f2924';

// ---------- shared pieces ----------
// Choppy Atlantic: short hatched chop, darker toward the horizon, pale wash near the viewer
export const Swell: React.FC<{f: number; y: number; rows?: number; night?: boolean}> = ({f, y, rows = 11, night}) => {
	const base = night ? '#1f1e1c' : '#55524c';
	return (
		<g>
			<rect x={-800} y={y} width={W + 1600} height={H + 800} fill={base} />
			<defs>
				<linearGradient id={`swD${y}${night ? 'n' : ''}`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#000" stopOpacity={0.6} />
					<stop offset="0.4" stopColor="#000" stopOpacity={0.15} />
					<stop offset="1" stopColor="#d8d3c8" stopOpacity={night ? 0.05 : 0.18} />
				</linearGradient>
			</defs>
			<rect x={-800} y={y} width={W + 1600} height={(H - y) * 0.5 + 40} fill="url(#hatchX)" opacity={0.25} />
			{Array.from({length: rows}, (_, i) => {
				const k = (i + 1) / rows;
				const yy = y + 6 + k * k * (H - y + 160);
				const wl = 50 + k * 120, amp = 3 + k * 12;
				const off = (f * (0.4 + k * 1.6) + i * 97) % wl;
				const n = Math.ceil((W + 1600) / wl) + 2;
				let d = `M ${-800 - off} ${yy}`;
				for (let j = 0; j < n; j++) d += ` l ${wl * 0.35} ${-amp} l ${wl * 0.65} ${amp}`;
				return (
					<g key={i}>
						<path d={d} stroke={night ? '#6f6b64' : '#cfc9bd'} strokeWidth={1 + k * 2.4} fill="none" opacity={0.3 + k * 0.5} />
						<path d={d} transform="translate(0 6)" stroke={INK} strokeWidth={0.8 + k * 1.4} fill="none" opacity={0.4} />
					</g>
				);
			})}
			<rect x={-800} y={y} width={W + 1600} height={H - y + 60} fill={`url(#swD${y}${night ? 'n' : ''})`} />
		</g>
	);
};

// Eilean Mor: flat-topped island, sheer cliffs, grass cap; dark water band at its foot
export const Isle: React.FC<{x: number; y: number; s?: number; f?: number}> = ({x, y, s = 1, f = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -620 0 L -600 -150 L -520 -230 L -380 -262 L -120 -280 L 180 -272 L 420 -250 L 540 -190 L 600 -60 L 640 0 Z" fill={STONE2} />
		<path d="M -620 0 L -600 -150 L -520 -230 L -380 -262 L -120 -280 L 180 -272 L 420 -250 L 540 -190 L 600 -60 L 640 0 Z" fill="url(#hatch)" opacity={0.5} />
		{/* lit faces upper-left */}
		<path d="M -600 -150 L -520 -230 L -380 -262 L -400 -200 L -470 -120 L -560 -40 Z" fill="#8a867e" opacity={0.6} />
		{[-480, -330, -170, 10, 200, 360, 480].map((cx, i) => <path key={i} d={`M ${cx} ${-262 + (i % 3) * 8} L ${cx + 20} -10`} stroke={INK} strokeWidth={3} opacity={0.6} />)}
		{/* grass cap */}
		<path d="M -540 -222 Q -380 -290 -120 -296 Q 180 -294 430 -254 L 420 -244 Q 180 -276 -120 -278 Q -380 -270 -520 -214 Z" fill="#76736b" stroke={INK} strokeWidth={4} />
		<path d="M -620 0 L -600 -150 L -520 -230 L -380 -262 L -120 -280 L 180 -272 L 420 -250 L 540 -190 L 600 -60 L 640 0" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
		{/* water band + surf at the foot */}
		<ellipse cx={20} cy={14} rx={700} ry={26} fill="#000" opacity={0.5} />
		{[0, 1, 2].map((k) => <path key={k} d={`M ${-640 + k * 30} ${6 + k * 10} q 160 ${-10 - Math.sin(f * 0.05 + k) * 6} 320 0 t 320 0 t 320 0 t 320 0`} stroke="#d8d2c6" strokeWidth={3 - k} fill="none" opacity={0.5 - k * 0.12} />)}
	</g>
);

// Lighthouse: short stone tower, lantern gallery, keepers' house attached. lamp 0..1, beam angle optional
export const Tower: React.FC<{x: number; y: number; s?: number; lamp?: number; beam?: number; dark?: boolean; door?: number}> = ({x, y, s = 1, lamp = 0, beam, dark, door = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<ContactShadow x={10} y={2} w={360} o={0.5} />
		{lamp > 0 && <circle cx={0} cy={-228} r={220} fill="url(#amberGlow)" opacity={0.7 * lamp} />}
		{beam !== undefined && lamp > 0 && (
			<g transform={`translate(0 -228) rotate(${beam})`} opacity={0.32 * lamp}>
				<path d="M 0 -10 L 900 -90 L 900 90 L 0 10 Z" fill={AMBER} />
			</g>
		)}
		{/* house (low, slate roof) */}
		<g filter="url(#psl)">
			<rect x={-170} y={-70} width={150} height={70} fill="#b9b4aa" stroke={INK} strokeWidth={4} />
			<path d="M -182 -68 L -95 -118 L -8 -68 Z" fill={STONE2} stroke={INK} strokeWidth={4} />
			<rect x={-150} y={-52} width={26} height={30} fill={lamp > 0 ? AMBER : '#2a2927'} stroke={INK} strokeWidth={3} opacity={lamp > 0 ? 0.6 + 0.4 * lamp : 1} />
			<rect x={-86} y={-46} width={30} height={46} fill={door > 0 ? '#1a1918' : WOOD} stroke={INK} strokeWidth={3} />
		</g>
		{/* tower */}
		<g filter="url(#ps)">
			<path d="M -42 0 L -32 -196 L 32 -196 L 42 0 Z" fill={dark ? '#8f8a82' : '#d9d4c9'} stroke={INK} strokeWidth={5} />
			<path d="M 8 0 L 12 -196 L 32 -196 L 42 0 Z" fill="url(#hatch)" opacity={0.45} />
			<rect x={-42} y={-206} width={84} height={12} fill={INK} />
			<rect x={-26} y={-250} width={52} height={44} fill={lamp > 0 ? AMBER : '#2b2a28'} stroke={INK} strokeWidth={4} opacity={lamp > 0 ? 0.5 + 0.5 * lamp : 1} />
			{[-13, 0, 13].map((lx) => <line key={lx} x1={lx} y1={-250} x2={lx} y2={-206} stroke={INK} strokeWidth={2} />)}
			<path d="M -32 -250 Q 0 -282 32 -250 Z" fill={INK} />
			<line x1={0} y1={-278} x2={0} y2={-296} stroke={INK} strokeWidth={4} />
			<path d="M -46 -206 L 46 -206" stroke={INK} strokeWidth={3} />
		</g>
	</g>
);

// Lighthouse tender: steamer with one funnel and a short mast
export const Steamer: React.FC<{x: number; y: number; s?: number; f?: number; lit?: number; flip?: boolean}> = ({x, y, s = 1, f = 0, lit = 0, flip}) => {
	const roll = Math.sin(f * 0.04) * 1.6, heave = Math.sin(f * 0.04 + 1) * 4;
	return (
		<g transform={`translate(${x} ${y + heave}) scale(${flip ? -s : s} ${s}) rotate(${roll})`}>
			<ellipse cx={0} cy={34} rx={300} ry={16} fill="#000" opacity={0.5} />
			<path d="M -270 -30 L 250 -30 Q 290 -34 300 -60 L 290 0 Q 270 30 220 34 L -230 34 Q -270 26 -280 0 Z" fill={INK} />
			<path d="M -270 -12 L 280 -12" stroke="#55524d" strokeWidth={2} />
			<rect x={-80} y={-80} width={180} height={50} fill="#bdb8ae" stroke={INK} strokeWidth={3} />
			{[-60, -20, 20, 60].map((wx) => <rect key={wx} x={wx} y={-66} width={16} height={14} fill={lit > 0 ? AMBER : '#2a2927'} opacity={lit > 0 ? 0.5 + 0.5 * lit : 1} />)}
			<path d="M 0 -80 L 4 -170 L 44 -170 L 48 -80 Z" fill={STONE2} stroke={INK} strokeWidth={3} />
			<rect x={2} y={-170} width={44} height={14} fill={INK} />
			<line x1={-170} y1={-30} x2={-170} y2={-230} stroke={INK} strokeWidth={5} />
			<line x1={180} y1={-30} x2={180} y2={-180} stroke={INK} strokeWidth={4} />
			<line x1={-170} y1={-230} x2={180} y2={-180} stroke={INK} strokeWidth={1.5} opacity={0.6} />
			{/* smoke, slow and soft */}
			{[0, 1, 2, 3].map((k) => <circle key={k} cx={24 - k * 46 - (f * 0.6) % 46} cy={-190 - k * 22} r={18 + k * 10} fill="#8d8982" opacity={0.35 - k * 0.07} />)}
		</g>
	);
};

// Keepers (Gorey-thin). Keeper = cap + long uniform coat; Oil = sou'wester + oilskin; Shirt = waistcoat, white sleeves
export const Keeper: React.FC<{x: number; y: number; s?: number; kind?: 'coat' | 'oil' | 'shirt'; flip?: boolean; phase?: number; walking?: boolean; o?: number; lean?: number; color?: string}> = ({x, y, s = 1, kind = 'coat', flip, phase = 0, walking, o = 1, lean = 0, color = INK}) => {
	const a = walking ? Math.sin(phase) * 22 : 0;
	const bob = walking ? Math.abs(Math.cos(phase)) * 4 : 0;
	const sleeve = kind === 'shirt' ? '#e6e0d3' : color;
	return (
		<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
			<ellipse cx={10} cy={2} rx={36} ry={6} fill="#000" opacity={0.45} />
			<g transform={`rotate(${lean}) translate(0 ${-bob})`} fill={color}>
				<g transform="translate(-4 -80)"><g transform={`rotate(${a})`}><path d="M -5 0 L 5 0 L 5 78 L 15 82 L -5 82 Z" /></g></g>
				<g transform="translate(4 -80)"><g transform={`rotate(${-a})`}><path d="M -5 0 L 5 0 L 5 78 L 15 82 L -5 82 Z" /></g></g>
				{kind === 'shirt' ? (
					<path d="M -17 -76 Q -20 -140 -12 -166 Q 0 -174 12 -166 Q 20 -140 17 -76 Z" />
				) : (
					<path d={`M -24 -40 Q -26 -140 -14 -168 Q 0 -178 14 -168 Q 26 -140 24 -40 Q 0 -32 -24 -40 Z`} fill={kind === 'oil' ? '#2c2b29' : color} />
				)}
				{kind === 'oil' && <path d="M -20 -150 L 20 -150 M -22 -110 L 22 -110" stroke="#77736b" strokeWidth={2} />}
				{kind === 'coat' && [-150, -128, -106].map((by) => <circle key={by} cx={6} cy={by} r={2.5} fill="#8d8982" />)}
				{/* arms */}
				<path d={`M -12 -160 Q -26 ${-120 - a * 0.3} -22 -96`} stroke={sleeve} strokeWidth={9} strokeLinecap="round" fill="none" />
				<path d={`M 12 -160 Q 26 ${-120 + a * 0.3} 22 -96`} stroke={sleeve} strokeWidth={9} strokeLinecap="round" fill="none" />
				{kind === 'shirt' && <path d="M -12 -160 Q -26 -120 -22 -96 M 12 -160 Q 26 -120 22 -96" stroke={INK} strokeWidth={1.5} fill="none" opacity={0.6} />}
				<ellipse cx={1} cy={-186} rx={14} ry={17} />
				{kind === 'oil' ? <path d="M -26 -190 Q 0 -222 26 -190 L 32 -182 L -30 -182 Z" /> : <path d="M -16 -196 L 18 -196 L 16 -210 L -14 -210 Z M -18 -196 L 26 -194" stroke={color} strokeWidth={3} />}
			</g>
		</g>
	);
};

// Coat hanging on a peg; red = the coat that stayed
export const Coat: React.FC<{x: number; y: number; s?: number; red?: boolean; sway?: number; oil?: boolean}> = ({x, y, s = 1, red, sway = 0, oil}) => (
	<g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway})`} filter="url(#ps)">
		<path d="M -8 0 Q 0 -6 8 0" stroke={INK} strokeWidth={4} fill="none" />
		<path d="M -30 14 Q -50 40 -52 200 L -20 214 L 0 120 L 20 214 L 52 200 Q 50 40 30 14 Q 0 4 -30 14 Z" fill={oil ? '#2c2b29' : '#3b3936'} stroke={red ? RED : INK} strokeWidth={red ? 6 : 4} />
		<path d="M -30 14 Q 0 60 0 120 Q 0 60 30 14" stroke={red ? RED : '#77736b'} strokeWidth={3} fill="none" />
		{!oil && [60, 92, 124].map((by) => <circle key={by} cx={8} cy={by} r={3} fill="#8d8982" />)}
		<path d="M -52 200 L -20 214 L 0 120 L 20 214 L 52 200" fill="url(#hatch)" opacity={0.3} />
	</g>
);
const Peg: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g><rect x={x - 6} y={y - 6} width={12} height={12} fill={WOOD2} /><path d={`M ${x} ${y} L ${x + 4} ${y + 18}`} stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>
);

// Room shell: plank floor, plastered walls, wainscot. light = window lamp-glow
const Room: React.FC<{f: number; light?: number}> = ({light = 0}) => (
	<g>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#8e8a82" />
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#hatchLight)" opacity={0.4} />
		<rect x={-400} y={560} width={W + 800} height={120} fill="#5e5a53" />
		{Array.from({length: 40}, (_, i) => <line key={i} x1={-400 + i * 70} y1={560} x2={-400 + i * 70} y2={680} stroke={INK} strokeWidth={2} opacity={0.5} />)}
		<rect x={-400} y={680} width={W + 800} height={600} fill={WOOD2} />
		{Array.from({length: 10}, (_, i) => <line key={i} x1={-400} y1={700 + i * i * 7} x2={W + 400} y2={700 + i * i * 7} stroke="#14120f" strokeWidth={2} opacity={0.7} />)}
		<rect x={-400} y={680} width={W + 800} height={600} fill="url(#hatch)" opacity={0.25} />
		{light > 0 && <ellipse cx={420} cy={420} rx={700} ry={520} fill="url(#lampPool)" opacity={light} />}
	</g>
);
const Window: React.FC<{x: number; y: number; night?: boolean; f?: number}> = ({x, y, night, f = 0}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-90} y={-130} width={180} height={240} fill={night ? '#22211f' : '#a7a39b'} stroke={INK} strokeWidth={8} />
		{!night && <rect x={-90} y={-130} width={180} height={240} fill="url(#hatchLight)" opacity={0.5} />}
		<line x1={0} y1={-130} x2={0} y2={110} stroke={INK} strokeWidth={6} />
		<line x1={-90} y1={-10} x2={90} y2={-10} stroke={INK} strokeWidth={6} />
		{[0, 1, 2, 3, 4, 5].map((i) => { const yy = ((f * 5 + i * 47) % 230) - 125; return <line key={i} x1={-80 + i * 30} y1={yy} x2={-84 + i * 30} y2={yy + 12} stroke="#e6e1d6" strokeWidth={2} opacity={0.5} />; })}
		<rect x={-100} y={110} width={200} height={16} fill={WOOD} stroke={INK} strokeWidth={3} />
	</g>
);
const Clock: React.FC<{x: number; y: number; s?: number; red?: boolean; h?: number; m?: number}> = ({x, y, s = 1, red, h = 2, m = 20}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#ps)">
		<rect x={-70} y={-90} width={140} height={300} rx={10} fill={WOOD} stroke={INK} strokeWidth={5} />
		<circle cx={0} cy={-10} r={58} fill={PAPER} stroke={INK} strokeWidth={5} />
		{Array.from({length: 12}, (_, i) => <line key={i} x1={Math.sin(i * Math.PI / 6) * 46} y1={-10 - Math.cos(i * Math.PI / 6) * 46} x2={Math.sin(i * Math.PI / 6) * 52} y2={-10 - Math.cos(i * Math.PI / 6) * 52} stroke={INK} strokeWidth={3} />)}
		<line x1={0} y1={-10} x2={Math.sin((h + m / 60) * Math.PI / 6) * 28} y2={-10 - Math.cos((h + m / 60) * Math.PI / 6) * 28} stroke={red ? RED : INK} strokeWidth={6} strokeLinecap="round" />
		<line x1={0} y1={-10} x2={Math.sin(m * Math.PI / 30) * 44} y2={-10 - Math.cos(m * Math.PI / 30) * 44} stroke={red ? RED : INK} strokeWidth={4} strokeLinecap="round" />
		<rect x={-40} y={80} width={80} height={110} fill="#1d1b18" stroke={INK} strokeWidth={3} />
		<line x1={0} y1={80} x2={0} y2={160} stroke="#77736b" strokeWidth={3} />
		<circle cx={0} cy={164} r={14} fill="#77736b" stroke={INK} strokeWidth={3} />
	</g>
);
const Fireplace: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`} filter="url(#ps)">
		<rect x={-190} y={-260} width={380} height={260} fill="#6f6b64" stroke={INK} strokeWidth={6} />
		<rect x={-190} y={-260} width={380} height={260} fill="url(#hatchX)" opacity={0.3} />
		<rect x={-220} y={-290} width={440} height={36} fill={WOOD} stroke={INK} strokeWidth={5} />
		<path d="M -110 0 L -110 -170 Q 0 -230 110 -170 L 110 0 Z" fill="#141312" stroke={INK} strokeWidth={5} />
		{/* cold ash */}
		<path d="M -80 -4 Q -40 -30 0 -18 Q 40 -34 80 -4 Z" fill="#9c978e" />
		<path d="M -60 -10 L 50 -20 M -30 -26 L 40 -6" stroke="#4d4a45" strokeWidth={6} strokeLinecap="round" />
	</g>
);
const Table: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<ContactShadow x={20} y={4} w={560} o={0.5} />
		<g filter="url(#ps)">
			<rect x={-280} y={-170} width={560} height={24} fill={WOOD} stroke={INK} strokeWidth={5} />
			<rect x={-260} y={-146} width={18} height={146} fill={WOOD2} />
			<rect x={242} y={-146} width={18} height={146} fill={WOOD2} />
		</g>
		{children}
	</g>
);
const Chair: React.FC<{x: number; y: number; s?: number; rot?: number; stroke?: string}> = ({x, y, s = 1, rot = 0, stroke = INK}) => (
	<g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`} filter="url(#psl)">
		<path d="M -40 0 L -40 -180 M 40 0 L 40 -90 M -40 -90 L 40 -90 M -40 -150 L -10 -150 M -40 -120 L -10 -120" stroke={stroke} strokeWidth={9} strokeLinecap="round" />
		<rect x={-50} y={-100} width={100} height={14} fill={WOOD} stroke={stroke} strokeWidth={4} />
	</g>
);

// Paper page with text lines; lines = array of strings
const Page: React.FC<{x: number; y: number; w: number; h: number; rot?: number; o?: number; lines: string[]; size?: number; font?: string; lh?: number; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, o = 1, lines, size = 30, font = SERIF, lh = 1.45, children}) => (
	<Card x={x} y={y} w={w} h={h} rot={rot} o={o} fill={PAPER}>
		{lines.map((t, i) => <text key={i} x={-w / 2 + 40} y={-h / 2 + 60 + i * size * lh} fontFamily={font} fontSize={size} fill="#22201d">{t}</text>)}
		{children}
	</Card>
);
const Stamp: React.FC<{x: number; y: number; text: string; o?: number; rot?: number; s?: number}> = ({x, y, text, o = 1, rot = -8, s = 1}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s + (1 - o) * 0.4})`} opacity={o}>
		<rect x={-text.length * 13 - 26} y={-40} width={text.length * 26 + 52} height={80} fill="none" stroke={RED} strokeWidth={6} />
		<text x={0} y={14} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={40} letterSpacing={4} fill={RED}>{text}</text>
	</g>
);

// ---------- scenes ----------
export const Landing: React.FC<P> = ({f, D}) => {
	const z = ip(f, [0, D], [1.0, 1.16], true);
	const bx = ip(f, [0, D], [1500, 1180]);
	return (
		<g>
			<rect width={W} height={H} fill="url(#storm)" />
			<Cam z={z} cx={760} cy={520}>
				<Fog f={f} y={300} o={0.5} seed={4} />
				<Isle x={780} y={720} s={1.05} f={f} />
				<Tower x={760} y={420} s={0.9} />
				{/* empty flagstaff */}
				<g transform="translate(980 425)">
					<ContactShadow x={0} y={4} w={40} />
					<line x1={0} y1={0} x2={0} y2={-170} stroke={INK} strokeWidth={5} />
					<path d="M 0 -168 L 70 -150 L 0 -132" fill="none" stroke={RED} strokeWidth={4} strokeDasharray="10 7" opacity={ip(f, [D * 0.35, D * 0.5], [0, 1])} />
				</g>
				<Swell f={f} y={720} />
				<Steamer x={bx} y={820} s={0.7} f={f} flip />
				<Fog f={f * 1.4} y={640} o={0.45} seed={9} />
			</Cam>
			<Label x={1100} y={300} text="NO FLAG" o={ip(f, [D * 0.45, D * 0.55], [0, 1])} size={28} anchor="start" />
			<Label x={150} y={210} text="26 DECEMBER 1900" o={ip(f, [10, 30], [0, 1])} size={30} anchor="start" />
		</g>
	);
};

export const Thesis: React.FC<P> = ({f, D}) => {
	const items = [
		{x: 470, t: 'THE MEAL', k: 0},
		{x: 960, t: 'THE CHAIR', k: 1},
		{x: 1450, t: 'THE LOG', k: 2},
	];
	return (
		<g>
			<rect width={W} height={H} fill="#1c1b19" />
			<rect width={W} height={H} fill="url(#hatchFine)" opacity={0.35} />
			<Cam z={ip(f, [0, D], [1.04, 1.0])}>
				{items.map((it) => {
					const o = ip(f, [20 + it.k * 50, 40 + it.k * 50], [0, 1]);
					return (
						<Card key={it.t} x={it.x} y={430} w={380} h={420} rot={(it.k - 1) * 3} o={o} fill={PAPER}>
							{it.k === 0 && <g transform="translate(0 30)"><ellipse rx={120} ry={40} fill="#cfc9bb" stroke={INK} strokeWidth={4} /><ellipse rx={70} ry={22} fill="none" stroke={INK} strokeWidth={2} /><path d="M -30 -10 Q 0 -40 40 -12 Z" fill="#6a5a48" stroke={INK} strokeWidth={3} /></g>}
							{it.k === 1 && <Chair x={10} y={110} s={0.9} rot={-78} />}
							{it.k === 2 && <g><rect x={-120} y={-90} width={240} height={200} fill="#3b3631" stroke={INK} strokeWidth={4} /><rect x={-104} y={-78} width={208} height={176} fill="#d9d2c2" />{[0, 1, 2, 3, 4].map((l) => <line key={l} x1={-90} y1={-50 + l * 32} x2={80 - (l % 2) * 40} y2={-50 + l * 32} stroke="#4a4540" strokeWidth={3} />)}</g>}
							<text x={0} y={-160} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={30} letterSpacing={5} fill="#22201d">{it.t}</text>
						</Card>
					);
				})}
				<Stamp x={960} y={760} text="ADDED LATER" o={ip(f, [D * 0.55, D * 0.62], [0, 1])} rot={-4} s={1.1} />
			</Cam>
		</g>
	);
};

export const Rock: React.FC<P> = ({f, D}) => {
	const mapO = ip(f, [0, 12, D * 0.5, D * 0.58], [1, 1, 1, 0]);
	const figO = ip(f, [D * 0.52, D * 0.62], [0, 1]);
	return (
		<g>
			<rect width={W} height={H} fill="#262523" />
			<g opacity={mapO}>
				<Cam z={ip(f, [0, D * 0.55], [1, 1.12], true)} cx={760} cy={470}>
					<rect x={140} y={90} width={1640} height={760} fill={PAPER} stroke={INK} strokeWidth={5} />
					<rect x={140} y={90} width={1640} height={760} fill="url(#hatchLight)" opacity={0.25} />
					{/* sea hatching thicker toward open ocean (left) */}
					<rect x={140} y={90} width={700} height={760} fill="url(#hatchFine)" opacity={0.25} />
					{/* Lewis coast */}
					<path d="M 1780 90 L 1500 90 Q 1420 180 1460 260 Q 1380 330 1430 420 Q 1360 520 1420 600 Q 1380 700 1460 850 L 1780 850 Z" fill="#b8b2a6" stroke={INK} strokeWidth={5} />
					<path d="M 1780 90 L 1500 90 Q 1420 180 1460 260 Q 1380 330 1430 420 Q 1360 520 1420 600 Q 1380 700 1460 850 L 1780 850 Z" fill="url(#hatch)" opacity={0.35} />
					<text x={1600} y={480} textAnchor="middle" fontFamily={SERIF} fontSize={42} fill="#22201d">Lewis</text>
					{/* Flannans */}
					{[[600, 430, 26], [560, 470, 12], [650, 470, 14], [620, 520, 10], [530, 410, 9], [680, 400, 8]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r * 1.5} ry={r} fill="#6f6a62" stroke={INK} strokeWidth={3} />)}
					<circle cx={600} cy={430} r={10} fill={RED} opacity={ip(f, [30, 45], [0, 1])} />
					<path d="M 640 440 L 1380 440" stroke={INK} strokeWidth={3} strokeDasharray="14 10" strokeDashoffset={-f * 0.5} opacity={ip(f, [40, 60], [0, 1])} />
					<text x={1000} y={420} textAnchor="middle" fontFamily={SANS} fontSize={26} fontWeight={700} letterSpacing={4} fill="#22201d" opacity={ip(f, [55, 70], [0, 1])}>ABOUT 20 MILES</text>
					<text x={600} y={380} textAnchor="middle" fontFamily={SERIF} fontSize={34} fontStyle="italic" fill="#22201d">Eilean Mor</text>
					<text x={360} y={760} textAnchor="middle" fontFamily={SERIF} fontSize={32} fontStyle="italic" fill="#4a4540">Atlantic</text>
				</Cam>
			</g>
			<g opacity={figO}>
				<rect width={W} height={H} fill="url(#storm)" />
				<Fog f={f} y={520} o={0.4} seed={3} />
				<rect x={0} y={700} width={W} height={400} fill="#4f4c47" />
				<rect x={0} y={700} width={W} height={400} fill="url(#hatchFine)" opacity={0.4} />
				<Cam z={ip(f, [D * 0.55, D], [1.0, 1.06])} cx={960} cy={640}>
					{[{x: 620, n: 'JAMES DUCAT', r: 'PRINCIPAL'}, {x: 960, n: 'THOMAS MARSHALL', r: 'ASSISTANT'}, {x: 1300, n: 'DONALD McARTHUR', r: 'OCCASIONAL'}].map((k, i) => (
						<g key={i} opacity={ip(f, [D * 0.58 + i * 18, D * 0.64 + i * 18], [0, 1])}>
							<Keeper x={k.x} y={760} s={1.25} kind="coat" flip={i === 2} />
							<Label x={k.x} y={410} text={k.n} size={26} />
							<Label x={k.x} y={444} text={k.r} size={20} color="#bdb8ae" />
						</g>
					))}
					<Keeper x={1660} y={760} s={1.0} kind="coat" o={ip(f, [D * 0.82, D * 0.9], [0, 0.45])} />
					<Label x={1660} y={500} text="MOORE · ASHORE" size={20} color="#bdb8ae" o={ip(f, [D * 0.85, D * 0.92], [0, 1])} />
				</Cam>
			</g>
		</g>
	);
};

export const Dark: React.FC<P> = ({f, D}) => (
	<g>
		<rect width={W} height={H} fill="#121211" />
		<rect width={W} height={H} fill="url(#night)" opacity={0.5} />
		<Cam z={ip(f, [0, D], [1.0, 1.1], true)} cx={700} cy={500}>
			<Isle x={640} y={700} s={0.9} f={f} />
			<Tower x={620} y={450} s={0.8} dark />
			<circle cx={620} cy={450 - 228 * 0.8} r={40} fill="none" stroke={RED} strokeWidth={3} strokeDasharray="8 6" opacity={ip(f, [D * 0.25, D * 0.35], [0, 1])} />
			<Swell f={f} y={700} night />
			<Steamer x={ip(f, [0, D], [1900, 1250])} y={800} s={0.55} f={f} lit={1} flip />
			<Snow f={f} n={120} wind={-4} speed={9} seed={5} size={2} />
		</Cam>
		<Label x={1400} y={250} text="15 DECEMBER · MIDNIGHT" o={ip(f, [10, 30], [0, 1])} size={28} />
		<Label x={1400} y={300} text="NO LIGHT SEEN" o={ip(f, [D * 0.3, D * 0.4], [0, 1])} size={24} color="#bdb8ae" />
		<Label x={960} y={190} text="11 DAYS" serif size={90} o={ip(f, [D * 0.72, D * 0.82], [0, 1])} />
	</g>
);

export const House: React.FC<P> = ({f, D}) => (
	<g>
		<Room f={f} light={0.2} />
		<Cam z={ip(f, [0, D], [1.0, 1.18], true)} cx={ip(f, [0, D], [960, 1260])} cy={520}>
			<Window x={300} y={360} f={f} />
			<Fireplace x={960} y={690} />
			<Clock x={1460} y={470} s={1.1} red h={ip(f, [0, D], [0, 0]) + 3} m={40} />
			<ContactShadow x={1470} y={706} w={180} />
			<Label x={1300} y={300} text="STOPPED" size={24} o={ip(f, [D * 0.15, D * 0.25], [0, 1])} />
			<Label x={960} y={340} text="FIRE NOT LIT FOR DAYS" size={22} o={ip(f, [D * 0.4, D * 0.5], [0, 1])} />
		</Cam>
		<Fog f={f} y={900} o={0.12} seed={11} />
	</g>
);

export const Kitchen: React.FC<P> = ({f, D}) => (
	<g>
		<Room f={f} light={0.5} />
		<Cam z={ip(f, [0, D], [1.12, 1.0], true)} cx={960} cy={560}>
			<Window x={1500} y={380} f={f} />
			{/* dresser with clean plates */}
			<g filter="url(#ps)">
				<rect x={230} y={180} width={420} height={500} fill={WOOD} stroke={INK} strokeWidth={5} />
				{[260, 380, 500].map((sy) => <rect key={sy} x={250} y={sy} width={380} height={12} fill={WOOD2} />)}
				{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={290 + i * 72} cy={236} rx={30} ry={30} fill="#d8d2c6" stroke={INK} strokeWidth={3} />)}
				{[0, 1, 2, 3].map((i) => <rect key={i} x={270 + i * 90} y={330} width={50} height={46} rx={6} fill="#8d8982" stroke={INK} strokeWidth={3} />)}
			</g>
			<ContactShadow x={450} y={684} w={460} />
			<Table x={1020} y={760}>
				<g transform="translate(0 -170)">
					<path d="M -260 0 L 260 0" stroke={INK} strokeWidth={2} />
				</g>
			</Table>
			<Chair x={760} y={760} s={1.0} />
			<Chair x={1280} y={760} s={1.0} />
			<g opacity={ip(f, [D * 0.3, D * 0.4], [0, 1])}>
				<Label x={1020} y={520} text="WASHED · PUT AWAY" size={24} />
				<path d="M 860 540 l 14 16 l 28 -34" stroke={RED} strokeWidth={6} fill="none" strokeLinecap="round" />
			</g>
		</Cam>
	</g>
);

export const Poem: React.FC<P> = ({f, D}) => {
	const lines = ['FLANNAN ISLE', '', 'We only saw a table, spread', 'For dinner, meat and cheese and bread;', '...', 'For at the table-head a chair', 'Lay tumbled on the floor.'];
	return (
		<g>
			<rect width={W} height={H} fill="#24221f" />
			<rect width={W} height={H} fill="url(#hatchFine)" opacity={0.3} />
			<circle cx={1500} cy={260} r={420} fill="url(#amberGlow)" opacity={0.45} />
			<Cam z={ip(f, [0, D], [1.0, 1.12], true)} cx={760} cy={460}>
				<Page x={720} y={450} w={860} h={640} rot={-2} lines={lines} size={36}>
					<line x1={-390} y1={-260 + 36 * 1.45 * 6 + 14} x2={ip(f, [D * 0.55, D * 0.75], [-390, -10])} y2={-260 + 36 * 1.45 * 6 + 14} stroke={RED} strokeWidth={5} />
				</Page>
				<text x={720} y={810} textAnchor="middle" fontFamily={SANS} fontSize={22} letterSpacing={4} fill="#22201d" transform="rotate(-2 720 450)">THE SPECTATOR · 17 JUNE 1911 · W. W. GIBSON</text>
				{/* the imagined chair, drawn ghost-pale */}
				<g opacity={ip(f, [D * 0.6, D * 0.75], [0, 0.85])}>
					<Chair x={1460} y={720} s={1.6} rot={-82} stroke="#cfc9bb" />
					<ContactShadow x={1420} y={730} w={340} />
				</g>
			</Cam>
			<Label x={1460} y={300} text="A POEM" serif size={64} o={ip(f, [D * 0.8, D * 0.88], [0, 1])} />
		</g>
	);
};

export const Log: React.FC<P> = ({f, D}) => {
	const fake = ['Dec 12. Gale. McArthur crying.', 'Dec 13. Storm. All praying.', 'Dec 15. Storm ended ...'];
	const real = ['13 Dec  — last log entry', '14 Dec  barometer · wind', '15 Dec  9 a.m.  readings'];
	const split = D * 0.55;
	return (
		<g>
			<rect width={W} height={H} fill="#1c1b19" />
			<Cam z={ip(f, [0, D], [1.06, 1.0])}>
				<g opacity={ip(f, [0, 12, split - 10, split + 10], [0, 1, 1, 0.25])}>
					<Page x={560} y={430} w={760} h={520} rot={2} lines={fake} size={34} font={MONO} lh={1.9} />
					<text x={560} y={640} textAnchor="middle" fontFamily={SANS} fontSize={22} letterSpacing={4} fill="#22201d" transform="rotate(2 560 430)">PRINTED 1965 · FROM A 1929 MAGAZINE</text>
				</g>
				<Stamp x={560} y={430} text="NOT IN THE RECORD" o={ip(f, [D * 0.42, D * 0.5], [0, 1])} s={0.9} />
				{/* the real slate */}
				<g opacity={ip(f, [split, split + 20], [0, 1])} filter="url(#ps)">
					<rect x={1050} y={190} width={720} height={500} rx={10} fill={WOOD} stroke={INK} strokeWidth={6} />
					<rect x={1080} y={220} width={660} height={440} fill="#2b2b29" />
					<rect x={1080} y={220} width={660} height={440} fill="url(#hatchLight)" opacity={0.1} />
					{real.map((t, i) => <text key={i} x={1110} y={300 + i * 110} fontFamily={MONO} fontSize={36} fill="#d8d2c6" opacity={ip(f, [split + 20 + i * 15, split + 35 + i * 15], [0, 0.9])}>{t}</text>)}
				</g>
				<ContactShadow x={1410} y={700} w={700} o={ip(f, [split, split + 20], [0, 0.4])} />
				<Label x={1410} y={760} text="READINGS, NOT PRAYERS" size={26} o={ip(f, [D * 0.85, D * 0.92], [0, 1])} />
			</Cam>
		</g>
	);
};

export const CoatScene: React.FC<P> = ({f, D}) => {
	const z = ip(f, [0, D * 0.8], [1.0, 1.5], true);
	return (
		<g>
			<Room f={f} light={0.35} />
			<Cam z={z} cx={1180} cy={480}>
				{/* door frame on the left, half open to the grey day */}
				<g filter="url(#ps)">
					<rect x={260} y={120} width={330} height={560} fill="#9a958c" stroke={INK} strokeWidth={8} />
					<rect x={260} y={120} width={330} height={560} fill="url(#hatchLight)" opacity={0.5} />
					<path d="M 590 120 L 700 160 L 700 690 L 590 680 Z" fill={WOOD} stroke={INK} strokeWidth={6} />
				</g>
				{/* pegboard */}
				<rect x={850} y={270} width={640} height={30} fill={WOOD} stroke={INK} strokeWidth={4} filter="url(#psl)" />
				<Peg x={960} y={285} />
				<Peg x={1180} y={285} />
				<Peg x={1400} y={285} />
				<Label x={960} y={260} text="EMPTY" size={20} o={ip(f, [D * 0.2, D * 0.3], [0, 1])} />
				<Label x={1180} y={260} text="EMPTY" size={20} o={ip(f, [D * 0.25, D * 0.35], [0, 1])} />
				<Coat x={1404} y={300} s={1.25} red sway={Math.sin(f * 0.03) * 1.2} />
				<g opacity={ip(f, [D * 0.55, D * 0.65], [0, 1])}>
					<Label x={1404} y={610} text="McARTHUR'S COAT" size={22} />
				</g>
			</Cam>
		</g>
	);
};

export const West: React.FC<P> = ({f, D}) => {
	const seg = D / 4;
	return (
		<g>
			<rect width={W} height={H} fill="url(#storm)" />
			<Cam z={ip(f, [0, D], [1.0, 1.1], true)} cx={ip(f, [0, D], [900, 1000])} cy={480}>
				{/* the cleft (geo): two cliff walls, dark cave mouth at the back */}
				<path d="M -200 -100 L 760 -100 L 820 240 L 700 520 L 760 900 L -200 1300 Z" fill={STONE2} />
				<path d="M -200 -100 L 760 -100 L 820 240 L 700 520 L 760 900 L -200 1300 Z" fill="url(#hatch)" opacity={0.55} />
				<path d="M 2200 -100 L 1180 -100 L 1120 260 L 1220 560 L 1150 900 L 2200 1300 Z" fill={STONE} />
				<path d="M 2200 -100 L 1180 -100 L 1120 260 L 1220 560 L 1150 900 L 2200 1300 Z" fill="url(#hatchX)" opacity={0.4} />
				<path d="M 820 240 Q 960 160 1120 260 L 1110 420 Q 960 360 830 420 Z" fill="#0d0d0c" />
				<Swell f={f} y={880} />
				{/* steps + railings climbing the right wall */}
				{Array.from({length: 9}, (_, i) => <rect key={i} x={1200 + i * 60} y={820 - i * 70} width={70} height={14} fill="#a29d94" stroke={INK} strokeWidth={3} />)}
				<path d={`M 1200 760 L 1300 690 L ${1400 + Math.sin(f * 0.02) * 2} 650 Q 1440 560 1500 610 L 1560 520 L 1700 280`} stroke={INK} strokeWidth={6} fill="none" opacity={ip(f, [0, 10], [0, 1])} />
				<Label x={1450} y={760} text="RAILINGS TWISTED" size={22} o={ip(f, [seg * 0.3, seg * 0.6], [0, 1])} />
				{/* displaced stone block */}
				<g opacity={ip(f, [seg, seg + 15], [0, 1])}>
					<path d="M 1300 380 L 1420 360 L 1440 450 L 1310 470 Z" fill="#8a867e" stroke={INK} strokeWidth={5} filter="url(#ps)" />
					<ContactShadow x={1380} y={472} w={160} />
					<path d="M 1450 180 L 1560 165 L 1570 240 L 1460 250 Z" fill="none" stroke="#cfc9bb" strokeWidth={3} strokeDasharray="10 8" />
					<Label x={1370} y={330} text="20 CWT STONE" size={22} />
				</g>
				{/* broken box high up, 110 ft marker */}
				<g opacity={ip(f, [seg * 2.4, seg * 2.4 + 15], [0, 1])}>
					<g transform="translate(1690 220)" filter="url(#ps)">
						<rect x={-50} y={-40} width={100} height={60} fill={WOOD} stroke={INK} strokeWidth={4} />
						<path d="M -50 -40 L -20 -80 M 10 -40 L 60 -64" stroke={INK} strokeWidth={5} />
					</g>
					{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${1620 + i * 40} ${270 + (i % 2) * 18} q 20 -10 40 0`} stroke="#cfc9bb" strokeWidth={4} fill="none" />)}
					<line x1={1780} y1={220} x2={1780} y2={880} stroke={RED} strokeWidth={4} strokeDasharray="12 8" />
					<path d="M 1764 236 L 1780 216 L 1796 236 M 1764 864 L 1780 884 L 1796 864" stroke={RED} strokeWidth={4} fill="none" />
					<text x={1760} y={560} textAnchor="end" fontFamily={SANS} fontWeight={700} fontSize={34} letterSpacing={3} fill={RED}>110 FT</text>
				</g>
				<Fog f={f} y={700} o={0.35} seed={6} />
			</Cam>
		</g>
	);
};

export const Time: React.FC<P> = ({f, D}) => (
	<g>
		<rect width={W} height={H} fill="#a9a59d" />
		<rect width={W} height={H} fill="url(#hatchLight)" opacity={0.45} />
		<Cam z={ip(f, [0, D], [1.08, 1.0])} cx={960} cy={480}>
			<Clock x={560} y={470} s={1.3} h={ip(f, [0, D], [12, 14.5])} m={ip(f, [0, D], [0, 30 * 60]) % 60} />
			<ContactShadow x={570} y={744} w={230} />
			<Card x={1260} y={430} w={660} h={420} rot={-1.5} fill={PAPER}>
				<text x={-290} y={-120} fontFamily={SANS} fontSize={24} letterSpacing={4} fill="#4a4540">MUIRHEAD · 8 JANUARY 1901</text>
				<text x={-290} y={-40} fontFamily={SERIF} fontSize={40} fill="#22201d">on duty up till</text>
				<text x={-290} y={20} fontFamily={SERIF} fontSize={40} fill="#22201d">dinner time on Saturday</text>
				<text x={-290} y={80} fontFamily={SERIF} fontSize={40} fill="#22201d">the 15th of December</text>
				<ellipse cx={-90} cy={68} rx={210} ry={40} fill="none" stroke={RED} strokeWidth={5} strokeDasharray="1400" strokeDashoffset={ip(f, [D * 0.45, D * 0.65], [1400, 0])} />
			</Card>
		</Cam>
		<Label x={560} y={150} text="AFTERNOON · DAYLIGHT" size={26} o={ip(f, [D * 0.7, D * 0.8], [0, 1])} />
	</g>
);

export const Sea: React.FC<P> = ({f, D}) => {
	// the surge: a swell rises up the cleft; figures in oilskins on the steps fade into spray (no detail of harm)
	const surge = ip(f, [D * 0.55, D * 0.8], [0, 1], true);
	return (
		<g>
			<rect width={W} height={H} fill="url(#storm)" />
			<Cam z={ip(f, [0, D], [1.0, 1.1], true)} cx={960} cy={560}>
				<path d="M -200 -100 L 700 -100 L 760 300 L 660 1300 L -200 1300 Z" fill={STONE2} />
				<path d="M -200 -100 L 700 -100 L 760 300 L 660 1300 L -200 1300 Z" fill="url(#hatch)" opacity={0.55} />
				<path d="M 2200 -100 L 1260 -100 L 1200 300 L 1280 1300 L 2200 1300 Z" fill={STONE} />
				<path d="M 2200 -100 L 1260 -100 L 1200 300 L 1280 1300 L 2200 1300 Z" fill="url(#hatchX)" opacity={0.4} />
				<path d="M 760 300 Q 980 220 1200 300 L 1190 470 Q 980 400 770 470 Z" fill="#0d0d0c" />
				{Array.from({length: 8}, (_, i) => <rect key={i} x={1280 + i * 56} y={860 - i * 62} width={66} height={12} fill="#a29d94" stroke={INK} strokeWidth={3} />)}
				<g opacity={ip(f, [0, 20, D * 0.7, D * 0.82], [0, 1, 1, 0])}>
					<Keeper x={1425} y={736} s={0.75} kind="oil" />
					<Keeper x={1537} y={612} s={0.75} kind="oil" flip />
				</g>
				<Swell f={f} y={ip(surge, [0, 1], [940, 820])} />
				{/* rising white water in the cleft */}
				<g opacity={surge}>
					{(() => { let d = 'M 640 1100'; for (let i = 0; i <= 24; i++) { const x = 640 + i * 30; const hgt = (i % 2 ? 0 : 12) + 160 * Math.sin((i / 24) * Math.PI) + 30 * Math.sin(f * 0.15 + i); d += ` L ${x} ${960 - surge * (180 + hgt * 1.8)}`; } d += ' L 1360 1100 Z'; return <g><path d={d} fill="#d8d2c6" opacity={0.9} /><path d={d} fill="url(#hatchLight)" opacity={0.5} /><path d={d} fill="none" stroke={INK} strokeWidth={3} opacity={0.6} /></g>; })()}
					{Array.from({length: 26}, (_, i) => <circle key={i} cx={760 + ((i * 97) % 600)} cy={900 - surge * (200 + ((i * 53) % 320))} r={8 + (i % 5) * 5} fill="#e6e1d6" opacity={0.6} />)}
				</g>
				<Fog f={f} y={600} o={0.3} seed={8} />
			</Cam>
			<Label x={960} y={160} text="AN EXTRA LARGE SEA" serif size={56} o={ip(f, [D * 0.82, D * 0.9], [0, 1])} />
		</g>
	);
};

export const Run: React.FC<P> = ({f, D}) => {
	const t = ip(f, [D * 0.2, D * 0.85], [0, 1]);
	return (
		<g>
			<rect width={W} height={H} fill="url(#grey)" />
			<Fog f={f} y={360} o={0.5} seed={12} />
			<Cam z={ip(f, [0, D], [1.0, 1.08])} cx={960} cy={560}>
				{/* summit grass and the path down to the west */}
				<path d="M -200 620 Q 600 540 1100 600 Q 1500 650 2200 760 L 2200 1300 L -200 1300 Z" fill="#6f6c65" />
				<path d="M -200 620 Q 600 540 1100 600 Q 1500 650 2200 760 L 2200 1300 L -200 1300 Z" fill="url(#hatchFine)" opacity={0.4} />
				<path d="M 560 600 Q 900 700 1200 760 Q 1500 830 1900 1000" stroke="#a29d94" strokeWidth={14} fill="none" />
				<Tower x={420} y={590} s={1.05} door={1} />
				{/* through the open door: the coat on its peg */}
				<g transform="translate(345 574) scale(0.16)"><Coat x={0} y={-260} red /></g>
				<Keeper x={ip(t, [0, 1], [560, 1500])} y={ip(t, [0, 1], [610, 860])} s={1.0} kind="shirt" walking phase={f * 0.35} lean={10} />
				<Snow f={f} n={90} wind={-6} speed={8} seed={14} size={2} />
			</Cam>
			<Label x={1500} y={220} text="THE LIGHT LEFT UNATTENDED" size={24} o={ip(f, [D * 0.35, D * 0.45], [0, 1])} />
		</g>
	);
};

export const Why: React.FC<P> = ({f, D}) => {
	const half = D * 0.5;
	const words = [['an untouched dinner', 420, 330], ['a fallen chair', 1460, 360], ['prayers in a log', 980, 250]];
	return (
		<g>
			<Room f={f} light={0.25} />
			<Cam z={ip(f, [0, D], [1.06, 1.0])}>
				{/* the empty house as a blank page */}
				<Window x={960} y={380} f={f} />
				{words.map(([t, x, y], i) => (
					<text key={i} x={x as number} y={(y as number) - ip(f, [0, D], [0, 30])} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize={46} fill="#e9e4d8" opacity={ip(f, [20 + i * 25, 40 + i * 25, half, half + 25], [0, 0.85, 0.85, 0])}>{t as string}</text>
				))}
				<g opacity={ip(f, [half, half + 25], [0, 1])}>
					<Table x={700} y={820} s={0.6}>
						<ellipse cx={0} cy={-184} rx={60} ry={14} fill="#d8d2c6" stroke={INK} strokeWidth={3} />
					</Table>
					<Clock x={1080} y={640} s={0.6} h={3} m={40} />
					<rect x={1290} y={540} width={260} height={18} fill={WOOD} stroke={INK} strokeWidth={3} />
					<Coat x={1420} y={556} s={0.7} red />
					<Label x={700} y={880} text="A CLEAN PLATE" size={20} />
					<Label x={1080} y={880} text="A STOPPED CLOCK" size={20} />
					<Label x={1420} y={880} text="ONE COAT" size={20} />
				</g>
			</Cam>
		</g>
	);
};

export const End: React.FC<P> = ({f, D}) => (
	<g>
		<rect width={W} height={H} fill="url(#dawn)" />
		<Cam z={ip(f, [0, D], [1.2, 1.0], true)} cx={900} cy={520}>
			<Fog f={f} y={420} o={0.45} seed={15} />
			<Isle x={900} y={760} s={1.1} f={f} />
			<Tower x={880} y={455} s={0.95} lamp={0.9 + 0.1 * Math.sin(f * 0.05)} />
			<g transform={`translate(880 ${455 - 228 * 0.95}) rotate(${(f * 0.4) % 360})`} opacity={0.22}>
				<path d="M 0 -10 L 1400 -120 L 1400 120 L 0 10 Z" fill={AMBER} />
			</g>
			<Swell f={f} y={760} night />
			<Fog f={f * 1.3} y={700} o={0.35} seed={16} />
		</Cam>
		<Label x={1500} y={220} text="AUTOMATIC SINCE 1971" size={26} o={ip(f, [20, 40], [0, 1])} />
		<Label x={960} y={190} text="The Flannan Isles · 1900" serif size={54} o={ip(f, [D * 0.75, D * 0.85], [0, 1])} />
	</g>
);
