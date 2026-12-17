import React, {useMemo} from 'react';
import {W, H, INK, CREAM, RED, AMBER, SERIF, SANS, ip, rng, Snow, Label, Cam, Card, Fog, ContactShadow, DeadTree} from './kit';

// The Fall of the House of Usher (Poe, 1839) — ink scenes.
// Settings: a dreary moor at dusk, the Usher mansion over its black tarn (with reflection), the causeway, the great hall,
// Roderick's studio, the copper-sheathed vault under the narrator's room, the storm night, a surveyor's wall diagrams.
// Model sheet: House (grey stone mansion, gables, eye-like windows, zigzag fissure into the tarn), Tarn (still black water,
// reflection), Visitor (narrator: tall hat, long coat), Roderick (bare head, wild hair, thin), Madeline (pale long gown),
// Rider (visitor on a thin horse), Coffin, IronDoor. Light from upper left; hard shadows down-right (#ps/#psl).
// RED is used for ONE thing per scene: the fissure (the clue), the moon through it, or one key word.
type P = {f: number; D: number};
const MONO = '"Courier Prime", "Courier New", monospace';
const STONE = '#6b6862', STONE2 = '#4a4844', STONE3 = '#2e2d2b', PAPER = '#e8e2d4', WOOD = '#4a3f35', WOOD2 = '#2f2924';
const GOWN = '#d6d1c5';

// ---------- shared pieces ----------
// zigzag fissure path in house-local coords (roof at -470, base at 0, continues into water)
const CRACK = 'M 70 -470 L 52 -410 L 86 -360 L 60 -300 L 98 -240 L 70 -180 L 110 -120 L 84 -60 L 118 0 L 104 60';

export const House: React.FC<{x: number; y: number; s?: number; crack?: number; red?: boolean; split?: number; lit?: number; f?: number; id?: string; stones?: number; moon?: number}> = ({x, y, s = 1, crack = 0, red = false, split = 0, lit = 0, f = 0, id = 'h', stones = 0, moon = 0}) => {
	const body = (
		<g>
			{/* main block: grey weathered ashlar */}
			<rect x={-430} y={-380} width={860} height={380} fill={STONE} />
			{/* gables + roofs (slate) */}
			<path d="M -470 -380 L -330 -560 L -190 -380 Z" fill={STONE2} stroke={INK} strokeWidth={5} />
			<path d="M 190 -380 L 330 -560 L 470 -380 Z" fill={STONE2} stroke={INK} strokeWidth={5} />
			<path d="M -190 -380 L -150 -470 L 150 -470 L 190 -380 Z" fill={STONE3} stroke={INK} strokeWidth={5} />
			<path d="M -470 -380 L -330 -560 L -190 -380 Z M 190 -380 L 330 -560 L 470 -380 Z M -190 -380 L -150 -470 L 150 -470 L 190 -380 Z" fill="url(#hatch)" opacity={0.45} />
			{/* chimneys */}
			<rect x={-110} y={-530} width={34} height={70} fill={STONE2} stroke={INK} strokeWidth={4} />
			<rect x={150} y={-520} width={30} height={60} fill={STONE2} stroke={INK} strokeWidth={4} />
			{/* courses */}
			{Array.from({length: 12}, (_, i) => <line key={i} x1={-430} x2={430} y1={-350 + i * 30} y2={-350 + i * 30} stroke={INK} strokeWidth={1.2} opacity={0.35} />)}
			<rect x={-430} y={-380} width={860} height={380} fill="url(#hatchFine)" opacity={0.35} />
			{/* shade on right part (light from upper left) */}
			<rect x={140} y={-380} width={290} height={380} fill="url(#hatch)" opacity={0.35} />
			{/* staining (discoloration of ages) */}
			{[-330, -120, 200, 360].map((sx, i) => <path key={i} d={`M ${sx} -380 q 10 120 -6 ${200 + i * 30} q 20 -60 26 0 q 6 -140 14 ${-200 - i * 30} z`} fill={INK} opacity={0.18} />)}
			{/* eye-like windows: 2 rows of 7, dark, pointed */}
			{[-300, -200, -100, 0, 100, 200, 300].map((wx) => [-300, -170].map((wy) => (
				<g key={`${wx}${wy}`}>
					<path d={`M ${wx - 26} ${wy + 70} L ${wx - 26} ${wy + 10} Q ${wx} ${wy - 26} ${wx + 26} ${wy + 10} L ${wx + 26} ${wy + 70} Z`} fill={INK} stroke={INK} strokeWidth={4} />
					{lit > 0 && wx === -100 && wy === -170 && <path d={`M ${wx - 20} ${wy + 66} L ${wx - 20} ${wy + 12} Q ${wx} ${wy - 18} ${wx + 20} ${wy + 12} L ${wx + 20} ${wy + 66} Z`} fill={AMBER} opacity={lit * (0.85 + 0.1 * Math.sin(f * 0.07))} />}
					<rect x={wx - 32} y={wy + 70} width={64} height={8} fill="#8f8b84" stroke={INK} strokeWidth={2} />
				</g>
			)))}
			{/* entrance arch */}
			<path d="M -46 0 L -46 -70 Q 0 -130 46 -70 L 46 0 Z" fill={INK} />
			<path d="M -60 0 L -60 -74 Q 0 -150 60 -74 L 60 0" fill="none" stroke="#8f8b84" strokeWidth={6} />
			{/* fungi web hanging from eaves */}
			<path d={Array.from({length: 40}, (_, i) => `M ${-430 + i * 22} -380 q 4 ${12 + (i * 37) % 22} ${(i % 3) - 1} ${20 + (i * 53) % 30}`).join(' ')} stroke="#a7a39b" strokeWidth={1.4} fill="none" opacity={0.75} />
			{stones > 0 && (
				<g opacity={stones}>
					{Array.from({length: 11}, (_, r) => Array.from({length: 14}, (_, c) => <rect key={`${r}-${c}`} x={-430 + c * 61.4 + (r % 2) * 30} y={-350 + r * 30} width={58} height={27} fill="none" stroke={INK} strokeWidth={1.6} opacity={0.55} />))}
				</g>
			)}
			<rect x={-430} y={-380} width={860} height={380} fill="none" stroke={INK} strokeWidth={6} />
			{/* the fissure */}
			{crack > 0 && (
				<g>
					<path d={CRACK} stroke="#e9e3d6" strokeWidth={9} fill="none" strokeDasharray="700" strokeDashoffset={700 * (1 - crack)} opacity={red ? 0.5 : 0.25} strokeLinejoin="round" />
					<path d={CRACK} stroke={red ? RED : INK} strokeWidth={red ? 5 : 3.5} fill="none" strokeDasharray="700" strokeDashoffset={700 * (1 - crack)} strokeLinejoin="round" />
				</g>
			)}
		</g>
	);
	const clipL = `M -600 -700 L 70 -700 ${CRACK.replace('M 70 -470', 'L 70 -470')} L 104 200 L -600 200 Z`;
	const clipR = `M 70 -700 L 700 -700 L 700 200 L 104 200 ${'L 118 0 L 84 -60 L 110 -120 L 70 -180 L 98 -240 L 60 -300 L 86 -360 L 52 -410 L 70 -470'} Z`;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			{moon > 0 && (
				<g opacity={moon}>
					<circle cx={90} cy={-250} r={110 + split * 90} fill="url(#redGlow)" opacity={0.8} />
					<circle cx={90} cy={-250} r={60 + split * 40} fill={RED} />
				</g>
			)}
			{split > 0 || moon > 0 ? (
				<g>
					<defs>
						<clipPath id={`${id}L`}><path d={clipL} /></clipPath>
						<clipPath id={`${id}R`}><path d={clipR} /></clipPath>
					</defs>
					<g transform={`translate(${-split * 120} ${split * 30}) rotate(${-split * 7} -430 0)`}><g clipPath={`url(#${id}L)`}>{body}</g></g>
					<g transform={`translate(${split * 120} ${split * 40}) rotate(${split * 6} 430 0)`}><g clipPath={`url(#${id}R)`}>{body}</g></g>
				</g>
			) : body}
		</g>
	);
};

// black still tarn with the house reflected upside down
export const Tarn: React.FC<{y: number; f: number; children?: React.ReactNode; o?: number}> = ({y, f, children, o = 0.38}) => (
	<g>
		<defs><clipPath id={`tarn${y}`}><rect x={-900} y={y} width={W + 1800} height={H + 900} /></clipPath></defs>
		<rect x={-900} y={y} width={W + 1800} height={H + 900} fill="#1a1918" />
		<g clipPath={`url(#tarn${y})`}>
			<g transform={`translate(0 ${2 * y}) scale(1 -1)`} opacity={o}>{children}</g>
			{Array.from({length: 22}, (_, i) => {
				const k = (i + 1) / 22, yy = y + 4 + k * k * 520;
				const dx = Math.sin(f * 0.02 + i) * 30;
				return <line key={i} x1={-900 + dx} x2={W + 900 + dx} y1={yy} y2={yy} stroke={i % 3 ? INK : '#6f6b64'} strokeWidth={0.8 + k * 2} opacity={0.25 + k * 0.4} />;
			})}
			<rect x={-900} y={y} width={W + 1800} height={60} fill="#000" opacity={0.35} />
		</g>
		<line x1={-900} x2={W + 900} y1={y} y2={y} stroke={INK} strokeWidth={4} />
	</g>
);

// Gorey figures
export const Visitor: React.FC<{x: number; y: number; s?: number; flip?: boolean; phase?: number; walking?: boolean; o?: number; lamp?: number; f?: number}> = ({x, y, s = 1, flip, phase = 0, walking = false, o = 1, lamp = 0, f = 0}) => {
	const a = walking ? Math.sin(phase) * 22 : 0;
	return (
		<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
			<ContactShadow x={0} y={2} w={110} />
			<g fill={INK}>
				<g transform="translate(-4 -84)"><g transform={`rotate(${a})`}><path d="M -5 0 L 5 0 L 4 82 L 16 86 L -5 86 Z" /></g></g>
				<g transform="translate(4 -84)"><g transform={`rotate(${-a})`}><path d="M -5 0 L 5 0 L 4 82 L 16 86 L -5 86 Z" /></g></g>
				{/* long coat flaring */}
				<path d={`M -18 -196 Q -30 -140 -40 ${-60 + Math.sin(f * 0.05) * 3} L 34 -62 Q 26 -140 18 -196 Q 0 -206 -18 -196 Z`} />
				<ellipse cx={2} cy={-214} rx={14} ry={17} />
				{/* tall hat */}
				<rect x={-14} y={-272} width={30} height={46} />
				<rect x={-24} y={-230} width={50} height={6} />
				<path d={`M 14 -186 Q 34 ${-150 + a * 0.3} 30 -112`} stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none" />
			</g>
			{lamp > 0 && (
				<g>
					<circle cx={34} cy={-104} r={110} fill="url(#amberGlow)" opacity={0.7 * lamp} />
					<rect x={26} y={-116} width={16} height={22} fill={AMBER} stroke={INK} strokeWidth={3} />
				</g>
			)}
		</g>
	);
};

export const Roderick: React.FC<{x: number; y: number; s?: number; flip?: boolean; sit?: boolean; sway?: number; f?: number; o?: number; lamp?: number}> = ({x, y, s = 1, flip, sit, sway = 0, f = 0, o = 1, lamp = 0}) => {
	const r = Math.sin(f * 0.04) * sway;
	return (
		<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
			<ContactShadow x={0} y={2} w={sit ? 160 : 100} />
			<g fill={INK} transform={`rotate(${r} 0 -80)`}>
				{sit ? (
					<g>
						<path d="M -50 -70 L -50 0 M 40 -70 L 40 0" stroke={WOOD2} strokeWidth={8} />
						<rect x={-60} y={-80} width={110} height={14} fill={WOOD} stroke={INK} strokeWidth={3} />
						<rect x={-62} y={-220} width={14} height={150} fill={WOOD} stroke={INK} strokeWidth={3} />
						<path d="M -20 -80 L 30 -80 L 36 0 L 48 4 L 24 4 L 18 -66 L -10 -66 Z" />
						<path d="M -30 -80 Q -36 -150 -20 -186 Q 0 -196 14 -186 Q 26 -150 20 -78 Z" />
					</g>
				) : (
					<g>
						<path d="M -9 -88 L 1 -88 L 0 0 L 12 4 L -9 4 Z M 3 -88 L 13 -88 L 12 0 L 24 4 L 3 4 Z" />
						<path d="M -22 -88 Q -26 -160 -14 -196 Q 0 -206 14 -196 Q 26 -160 22 -88 Q 0 -80 -22 -88 Z" />
					</g>
				)}
				<g transform={`translate(0 ${sit ? 10 : 0})`}>
					<ellipse cx={2} cy={-216} rx={14} ry={18} />
					{/* wild weightless hair */}
					<path d={`M -16 -224 Q -30 ${-250 + Math.sin(f * 0.06) * 3} -10 -240 Q -4 -262 8 -244 Q 22 -262 24 -238 Q 36 ${-246 + Math.sin(f * 0.05 + 1) * 3} 18 -222 Z`} />
					{/* the large luminous eye */}
					<circle cx={10} cy={-218} r={3.2} fill="#e9e3d6" />
				</g>
				<path d={`M 12 -176 Q 30 -140 24 -112`} stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" />
			</g>
			{lamp > 0 && (
				<g>
					<circle cx={30} cy={-118} r={120} fill="url(#amberGlow)" opacity={0.75 * lamp} />
					<rect x={22} y={-128} width={16} height={22} fill={AMBER} stroke={INK} strokeWidth={3} />
				</g>
			)}
		</g>
	);
};

export const Madeline: React.FC<{x: number; y: number; s?: number; f?: number; o?: number; sway?: number}> = ({x, y, s = 1, f = 0, o = 1, sway = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(f * 0.05) * sway} 0 0)`} opacity={o}>
		<ContactShadow x={0} y={2} w={130} o={0.3} />
		<path d={`M -14 -200 Q -26 -120 -52 ${-2 + Math.sin(f * 0.04) * 2} L 52 0 Q 26 -120 14 -200 Q 0 -210 -14 -200 Z`} fill={GOWN} stroke={INK} strokeWidth={4} />
		<path d="M -30 -60 Q 0 -70 30 -60 M -36 -30 Q 0 -40 36 -30" stroke="#8f8b84" strokeWidth={2} fill="none" />
		<ellipse cx={0} cy={-218} rx={13} ry={17} fill="#cfc9bd" stroke={INK} strokeWidth={4} />
		<path d="M -14 -226 Q -20 -170 -26 -140 L -16 -150 Q -10 -200 -6 -232 Z M 14 -226 Q 20 -170 26 -140 L 16 -150 Q 10 -200 6 -232 Z" fill={INK} />
		<path d="M -14 -228 Q 0 -246 14 -228 Z" fill={INK} />
	</g>
);

export const Rider: React.FC<{x: number; y: number; s?: number; f?: number; walk?: boolean}> = ({x, y, s = 1, f = 0, walk = true}) => {
	const p = walk ? f * 0.16 : 0;
	const leg = (ph: number) => (walk ? Math.sin(p + ph) * 18 : 0);
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<ContactShadow x={0} y={2} w={240} />
			<g fill={INK}>
				{[[-70, 0], [-50, 2], [60, 1], [80, 3]].map(([lx, ph], i) => (
					<g key={i} transform={`translate(${lx} -100) rotate(${leg(ph)})`}><path d="M -5 0 L 5 0 L 3 98 L -3 98 Z" /></g>
				))}
				<path d="M -95 -150 Q -100 -100 -80 -96 L 95 -96 Q 112 -110 100 -150 Q 0 -168 -95 -150 Z" />
				<path d="M 90 -146 Q 120 -190 128 -226 L 150 -232 Q 170 -214 160 -200 L 140 -196 Q 130 -160 106 -112 Z" />
				<path d={`M -96 -144 Q -128 -120 -122 ${-70 + Math.sin(f * 0.1) * 4}`} stroke={INK} strokeWidth={8} fill="none" />
				{/* rider */}
				<path d="M -20 -150 Q -26 -210 -14 -250 Q 2 -258 14 -250 Q 22 -210 22 -150 Z" />
				<path d="M -6 -160 L 14 -100 L 22 -100" stroke={INK} strokeWidth={8} fill="none" />
				<ellipse cx={2} cy={-266} rx={12} ry={15} />
				<rect x={-11} y={-316} width={26} height={40} />
				<rect x={-20} y={-280} width={44} height={5} />
			</g>
		</g>
	);
};

export const Coffin: React.FC<{x: number; y: number; s?: number; open?: number; blush?: number}> = ({x, y, s = 1, open = 0, blush = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<ContactShadow x={0} y={40} w={640} />
		{/* trestles */}
		<path d="M -230 0 L -260 40 M -230 0 L -200 40 M 230 0 L 200 40 M 230 0 L 260 40" stroke={WOOD2} strokeWidth={10} />
		<path d="M -300 -10 L -240 -60 L 260 -60 L 300 -10 L 260 30 L -240 30 Z" fill={WOOD} stroke={INK} strokeWidth={5} filter="url(#psl)" />
		<path d="M -300 -10 L -240 -60 L 260 -60 L 300 -10 L 260 30 L -240 30 Z" fill="url(#hatch)" opacity={0.3} />
		{open > 0 && (
			<g>
				<path d="M -280 -14 L -232 -52 L 250 -52 L 284 -14 L 250 22 L -232 22 Z" fill="#1c1a18" />
				<ellipse cx={-170} cy={-16} rx={34} ry={26} fill="#cfc9bd" stroke={INK} strokeWidth={3} opacity={open} />
				<path d="M -140 -30 L 200 -36 L 220 0 L -140 4 Z" fill={GOWN} opacity={open} />
				<path d="M -186 -22 q 6 -4 12 0 M -166 -22 q 6 -4 12 0" stroke={INK} strokeWidth={2} fill="none" opacity={open} />
				<path d="M -180 -2 q 10 5 20 0" stroke={INK} strokeWidth={2} fill="none" opacity={open} />
				{blush > 0 && <ellipse cx={-156} cy={-10} rx={8} ry={5} fill={RED} opacity={blush * 0.7} />}
			</g>
		)}
		<g transform={`translate(${open * 40} ${-open * 50}) rotate(${-open * 8})`}>
			<path d="M -300 -10 L -240 -70 L 260 -70 L 300 -10 L 260 -40 L -240 -40 Z" fill="#5a4c40" stroke={INK} strokeWidth={5} opacity={1 - open * 0.15} />
		</g>
	</g>
);

const Rain: React.FC<{f: number; o?: number; n?: number}> = ({f, o = 0.6, n = 150}) => <g opacity={o}><Snow f={f} n={n} wind={-3} speed={14} seed={7} size={1.6} color="#d9d4c8" /></g>;

const Clouds: React.FC<{f: number; v?: number; y?: number; o?: number}> = ({f, v = 1, y = 160, o = 0.8}) => {
	const pts = useMemo(() => {
		const r = rng(11);
		return Array.from({length: 9}, () => ({x: r() * 3200, y: r() * 200, rx: 260 + r() * 260, ry: 50 + r() * 50, sp: 0.6 + r()}));
	}, []);
	return (
		<g opacity={o}>
			{pts.map((p, i) => <ellipse key={i} cx={((p.x + f * p.sp * v) % 3200) - 640} cy={y + p.y} rx={p.rx} ry={p.ry} fill={i % 2 ? '#3a3835' : '#4a4743'} />)}
		</g>
	);
};

const Moor: React.FC<{y: number}> = ({y}) => (
	<g>
		<path d={`M -900 ${y} Q 400 ${y - 30} 1000 ${y - 10} Q 1600 ${y + 10} ${W + 900} ${y - 20} L ${W + 900} ${H + 900} L -900 ${H + 900} Z`} fill="#3e3c38" />
		<path d={`M -900 ${y} Q 400 ${y - 30} 1000 ${y - 10} Q 1600 ${y + 10} ${W + 900} ${y - 20} L ${W + 900} ${H + 900} L -900 ${H + 900} Z`} fill="url(#hatchFine)" opacity={0.4} />
		{Array.from({length: 40}, (_, i) => <path key={i} d={`M ${-400 + i * 70} ${y + 30 + (i * 37) % 120} l -6 -26 M ${-396 + i * 70} ${y + 30 + (i * 37) % 120} l 4 -22`} stroke={INK} strokeWidth={2} />)}
	</g>
);

const Sedge: React.FC<{x: number; y: number; f: number; n?: number}> = ({x, y, f, n = 9}) => (
	<g stroke={INK} strokeWidth={3} fill="none">
		{Array.from({length: n}, (_, i) => <path key={i} d={`M ${x + i * 12} ${y} q ${4 + Math.sin(f * 0.04 + i) * 4} -40 ${10 + Math.sin(f * 0.04 + i) * 8} -${60 + (i * 17) % 40}`} />)}
	</g>
);

// dark interior wall with a tall gothic window
const Hall: React.FC<{f: number; win?: number; lightO?: number}> = ({f, win = 1400, lightO = 1}) => (
	<g>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#262523" />
		{Array.from({length: 14}, (_, i) => <line key={i} x1={-400 + i * 200} x2={-400 + i * 200} y1={-400} y2={820} stroke="#1a1918" strokeWidth={10} />)}
		<rect x={-400} y={-400} width={W + 800} height={1220} fill="url(#hatchFine)" opacity={0.35} />
		{/* window: cold grey light */}
		<path d={`M ${win - 120} 640 L ${win - 120} 260 Q ${win} 90 ${win + 120} 260 L ${win + 120} 640 Z`} fill="#8f8b84" opacity={lightO} stroke={INK} strokeWidth={8} />
		<path d={`M ${win} 140 L ${win} 640 M ${win - 120} 420 L ${win + 120} 420`} stroke={INK} strokeWidth={7} />
		<path d={`M ${win - 120} 640 L ${win - 300} 820 L ${win + 40} 820 L ${win + 120} 640 Z`} fill="#8f8b84" opacity={0.12 * lightO} />
		{/* floor: dark oak boards */}
		<rect x={-400} y={820} width={W + 800} height={600} fill={WOOD2} />
		{Array.from({length: 12}, (_, i) => <line key={i} x1={-400} x2={W + 400} y1={830 + i * i * 6} y2={830 + i * i * 6} stroke={INK} strokeWidth={2} opacity={0.6} />)}
		<line x1={-400} x2={W + 400} y1={820} y2={820} stroke={INK} strokeWidth={6} />
	</g>
);

const Desk: React.FC = () => (
	<g>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill={WOOD2} />
		{Array.from({length: 18}, (_, i) => <path key={i} d={`M -400 ${i * 80 - 100} Q 900 ${i * 80 - 60} ${W + 400} ${i * 80 - 90}`} stroke="#241f1b" strokeWidth={3} fill="none" />)}
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#hatchFine)" opacity={0.3} />
	</g>
);

const Cross: React.FC<{x: number; y: number; w: number; p: number}> = ({x, y, w, p}) => (
	<path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y}`} stroke={INK} strokeWidth={6} strokeDasharray={w} strokeDashoffset={w * (1 - p)} />
);

const T: React.FC<{x: number; y: number; size?: number; o?: number; children: React.ReactNode; anchor?: 'start' | 'middle' | 'end'; color?: string; mono?: boolean; italic?: boolean}> = ({x, y, size = 40, o = 1, children, anchor = 'start', color = INK, mono, italic}) => (
	<text x={x} y={y} fontFamily={mono ? MONO : SERIF} fontSize={size} fill={color} opacity={o} textAnchor={anchor} fontStyle={italic ? 'italic' : 'normal'}>{children}</text>
);

// ---------- scenes ----------
export const Flight: React.FC<P> = ({f, D}) => {
	const sp = ip(f, [D * 0.62, D * 0.9], [0, 1], true);
	return (
		<Cam z={ip(f, [0, D], [1.12, 1.0], true)} cx={1300} cy={520}>
			<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#storm)" />
			<Clouds f={f} v={3} y={60} />
			<House x={1300} y={700} s={0.78} crack={1} red={false} moon={ip(f, [D * 0.25, D * 0.4], [0, 1])} split={sp} f={f} id="fl" />
			<Tarn y={700} f={f}><House x={1300} y={700} s={0.78} crack={1} split={sp} id="flr" /></Tarn>
			{/* causeway */}
			<path d="M -200 880 L 900 760 L 960 776 L -200 960 Z" fill={STONE2} stroke={INK} strokeWidth={5} />
			<path d="M -200 960 L 960 776 L 960 790 L -200 990 Z" fill="#000" opacity={0.5} />
			<Visitor x={ip(f, [0, D], [620, 160])} y={ip(f, [0, D], [810, 870])} s={0.95} flip walking phase={f * 0.35} f={f} />
			<Rain f={f} />
			<Fog f={f} y={720} o={0.35} seed={2} />
		</Cam>
	);
};

export const Thesis: React.FC<P> = ({f, D}) => {
	const lens = ip(f, [D * 0.35, D * 0.6], [0, 1], true);
	return (
		<Cam z={ip(f, [0, D], [1, 1.08], true)}>
			<Desk />
			<Card x={760} y={450} w={700} h={780} rot={-2}>
				<T x={0} y={-330} size={30} anchor="middle" mono>BURTON'S GENTLEMAN'S MAGAZINE</T>
				<T x={0} y={-260} size={58} anchor="middle">The Fall of the</T>
				<T x={0} y={-190} size={58} anchor="middle">House of Usher</T>
				<T x={0} y={-130} size={30} anchor="middle" italic>by Edgar A. Poe</T>
				<g transform="translate(0 200) scale(0.55)"><rect x={-560} y={-620} width={1120} height={760} fill="#d6d0c2" /><House x={0} y={0} s={1} crack={ip(f, [D * 0.45, D * 0.75], [0, 1])} red /></g>
			</Card>
			<g opacity={lens} transform={`translate(${ip(f, [D * 0.35, D * 0.6], [1500, 830], true)} ${ip(f, [D * 0.35, D * 0.6], [300, 600], true)})`}>
				<circle r={130} fill="none" stroke={INK} strokeWidth={14} />
				<circle r={130} fill={CREAM} opacity={0.08} />
				<path d="M 92 92 L 220 220" stroke={WOOD} strokeWidth={26} strokeLinecap="round" />
			</g>
			<Label x={1460} y={250} text="PAGE TWO" size={34} o={ip(f, [D * 0.6, D * 0.7], [0, 1])} />
		</Cam>
	);
};

export const Desk1839: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1.05, 1.15], true)} cx={900} cy={560}>
		<Desk />
		<circle cx={1450} cy={330} r={420} fill="url(#amberGlow)" opacity={0.55 + 0.05 * Math.sin(f * 0.08)} />
		<g filter="url(#ps)">
			<rect x={1420} y={330} width={44} height={170} fill="#ddd6c6" stroke={INK} strokeWidth={4} />
			<path d={`M 1442 330 q ${-10 + Math.sin(f * 0.1) * 3} -30 0 -60 q ${10 + Math.sin(f * 0.1) * 3} 30 0 60`} fill={AMBER} />
			<ellipse cx={1442} cy={500} rx={80} ry={18} fill="#5a5752" stroke={INK} strokeWidth={4} />
		</g>
		<Card x={760} y={560} w={820} h={540} rot={3}>
			<T x={0} y={-160} size={34} anchor="middle" mono>BURTON'S</T>
			<T x={0} y={-100} size={52} anchor="middle">Gentleman's Magazine</T>
			<line x1={-300} x2={300} y1={-70} y2={-70} stroke={INK} strokeWidth={3} />
			<T x={0} y={0} size={44} anchor="middle" italic>PHILADELPHIA</T>
			<T x={0} y={90} size={56} anchor="middle" color={RED}>September 1839</T>
			<T x={0} y={170} size={28} anchor="middle" mono>VOL. V · NO. 3</T>
		</Card>
		<path d="M 1180 820 Q 1300 700 1500 560" stroke="#cfc9bd" strokeWidth={6} fill="none" />
		<path d="M 1500 560 Q 1440 600 1420 660 Q 1470 610 1500 560" fill="#cfc9bd" stroke={INK} strokeWidth={2} />
		<Label x={1500} y={800} text="POE, AGED 30 · EDITOR" size={28} o={ip(f, [40, 60], [0, 1])} />
	</Cam>
);

export const Ride: React.FC<P> = ({f, D}) => (
	<Cam z={1.04} px={ip(f, [0, D], [-40, 40])}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#grey)" />
		<Clouds f={f} v={0.4} y={40} o={0.9} />
		<Clouds f={f + 500} v={0.25} y={200} o={0.5} />
		<Moor y={720} />
		<DeadTree x={1500} y={740} s={1.1} seed={4} sway={Math.sin(f * 0.03) * 0.5} />
		<DeadTree x={260} y={760} s={0.8} seed={9} sway={Math.sin(f * 0.03 + 1) * 0.5} />
		<Rider x={ip(f, [0, D], [200, 1300])} y={800} s={0.75} f={f} />
		<Fog f={f} y={700} o={0.45} seed={5} />
		<Card x={1500} y={260} w={460} h={200} rot={-3} o={ip(f, [D * 0.45, D * 0.55], [0, 1])}>
			<T x={-190} y={-40} size={30} italic>"...a letter from</T>
			<T x={-190} y={10} size={30} italic>Roderick Usher..."</T>
			<T x={-190} y={64} size={24} mono>COME AT ONCE</T>
		</Card>
	</Cam>
);

export const FirstSight: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1.0, 1.12], true)} cx={1150} cy={600}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#dawn)" />
		<Clouds f={f} v={0.3} y={80} o={0.7} />
		<House x={1200} y={600} s={0.62} f={f} id="fs" />
		<DeadTree x={720} y={600} s={0.9} seed={2} sway={0} />
		<DeadTree x={1700} y={600} s={0.8} seed={5} sway={0} />
		<Tarn y={600} f={f} o={ip(f, [D * 0.4, D * 0.6], [0.15, 0.5])}>
			<House x={1200} y={600} s={0.62} id="fsr" />
			<DeadTree x={720} y={600} s={0.9} seed={2} sway={0} />
		</Tarn>
		<path d="M -200 760 L 520 700 L 560 1200 L -200 1200 Z" fill="#2e2c29" stroke={INK} strokeWidth={5} />
		<Sedge x={380} y={712} f={f} />
		<Rider x={250} y={740} s={0.7} f={f} walk={false} />
		<Fog f={f} y={560} o={0.35} seed={3} />
	</Cam>
);

export const Family: React.FC<P> = ({f, D}) => {
	const br = (i: number) => ip(f, [20 + i * 12, 40 + i * 12], [0, 1]);
	return (
		<Cam z={ip(f, [0, D], [1, 1.06], true)}>
			<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#2b2a28" />
			<Card x={520} y={480} w={760} h={720} rot={-1.5}>
				<g transform="translate(0 180) scale(0.62)"><House x={0} y={0} f={f} id="fam" /></g>
				<T x={0} y={290} size={30} anchor="middle" mono>THE MANSION</T>
			</Card>
			<Card x={1380} y={480} w={760} h={720} rot={1.5}>
				<T x={0} y={-270} size={52} anchor="middle">USHER</T>
				{[0, 1, 2, 3].map((i) => (
					<g key={i} opacity={br(i)}>
						<line x1={0} x2={0} y1={-240 + i * 110} y2={-150 + i * 110} stroke={INK} strokeWidth={4} />
						<circle cx={0} cy={-140 + i * 110} r={14} fill={INK} />
						{i < 3 && <path d={`M 0 ${-140 + i * 110} L ${-120 + i * 20} ${-100 + i * 110} M 0 ${-140 + i * 110} L ${120 - i * 20} ${-100 + i * 110}`} stroke={INK} strokeWidth={3} opacity={0.5} />}
					</g>
				))}
				<g opacity={ip(f, [80, 100], [0, 1])}>
					<path d="M 0 190 L -130 240 M 0 190 L 130 240" stroke={INK} strokeWidth={4} />
					<T x={-130} y={290} size={34} anchor="middle">Roderick</T>
					<T x={130} y={290} size={34} anchor="middle">Madeline</T>
				</g>
			</Card>
			<Label x={W / 2} y={70} text={'"BOTH THE FAMILY AND THE FAMILY MANSION"'} size={34} o={ip(f, [D * 0.3, D * 0.4], [0, 1])} />
			<path d="M 900 470 L 1020 470" stroke={RED} strokeWidth={8} opacity={ip(f, [D * 0.4, D * 0.5], [0, 1])} />
			<path d="M 1000 450 L 1024 470 L 1000 490 M 920 450 L 896 470 L 920 490" stroke={RED} strokeWidth={8} fill="none" opacity={ip(f, [D * 0.4, D * 0.5], [0, 1])} />
		</Cam>
	);
};

export const Inspect: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1, 1.25], true)} cx={1100} cy={260}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#grey)" />
		<House x={1000} y={1000} s={1.5} f={f} id="ins" />
		<rect x={-400} y={1000} width={W + 800} height={300} fill="#2e2c29" />
		<Visitor x={420} y={1000} s={1.3} f={f} />
		<Fog f={f} y={940} o={0.4} seed={8} />
		<Label x={1500} y={150} text="FUNGI · EAVES" size={28} o={ip(f, [D * 0.5, D * 0.6], [0, 1])} />
	</Cam>
);

export const Masonry: React.FC<P> = ({f, D}) => {
	const blocks = useMemo(() => {
		const r = rng(21);
		return Array.from({length: 7}, (_, row) => Array.from({length: 9}, (_, c) => ({x: c * 230 - 300 + (row % 2) * 115, y: row * 130 + 120, d: r()}))).flat();
	}, []);
	return (
		<Cam z={ip(f, [0, D], [1.06, 1], true)}>
			<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#3a3835" />
			{blocks.map((b, i) => (
				<g key={i}>
					<rect x={b.x} y={b.y} width={222} height={122} fill={b.d > 0.5 ? STONE : '#7a766f'} stroke={INK} strokeWidth={5} />
					<rect x={b.x} y={b.y} width={222} height={122} fill="url(#hatchFine)" opacity={0.3 + b.d * 0.4} />
					{/* crumbling: pits and chipped corners */}
					{Array.from({length: 6}, (_, k) => <circle key={k} cx={b.x + 20 + ((k * 61 + i * 13) % 180)} cy={b.y + 20 + ((k * 37 + i * 7) % 90)} r={2 + ((k + i) % 4)} fill={INK} opacity={0.6} />)}
					<path d={`M ${b.x + 222} ${b.y + 30} l -18 -8 l -10 -22 Z`} fill={INK} opacity={b.d} />
				</g>
			))}
			{/* grit falling */}
			{Array.from({length: 18}, (_, k) => <circle key={k} cx={200 + k * 90} cy={((f * (1.5 + (k % 3)) + k * 140) % 1000)} r={2.5} fill="#bdb8ad" opacity={0.6} />)}
			<Card x={W / 2} y={360} w={1320} h={300} o={ip(f, [10, 25], [0, 1])}>
				<T x={-610} y={-80} size={40} italic>"No portion of the masonry had fallen; and there</T>
				<T x={-610} y={-20} size={40} italic>appeared to be a wild inconsistency between its still</T>
				<T x={-610} y={40} size={40} italic>perfect adaptation of parts, and the <tspan fill={RED}>crumbling</tspan></T>
				<T x={-610} y={100} size={40} italic>condition of the individual stones."</T>
			</Card>
		</Cam>
	);
};

export const Fissure: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1, 1.12], true)} cx={1000} cy={640}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#grey)" />
		<House x={980} y={800} s={1} crack={ip(f, [D * 0.15, D * 0.7], [0, 1])} red f={f} id="fis" />
		<Tarn y={800} f={f}><House x={980} y={800} s={1} crack={ip(f, [D * 0.15, D * 0.7], [0, 1])} id="fisr" /></Tarn>
		<Label x={1310} y={250} text="ROOF" size={26} o={ip(f, [D * 0.15, D * 0.25], [0, 1])} anchor="start" />
		<Label x={1180} y={760} text="INTO THE TARN" size={26} o={ip(f, [D * 0.65, D * 0.75], [0, 1])} anchor="start" />
	</Cam>
);

export const Roderick1: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1, 1.1], true)} cx={900} cy={600}>
		<Hall f={f} win={1500} />
		<Roderick x={760} y={830} s={1.6} sit f={f} sway={0.6} />
		<Visitor x={1180} y={840} s={1.5} flip f={f} />
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#000" opacity={0.15} />
		<Label x={420} y={200} text="LIGHT · SOUND · FOOD" size={26} o={ip(f, [D * 0.3, D * 0.4], [0, 1])} anchor="start" />
	</Cam>
);

export const Madeline1: React.FC<P> = ({f, D}) => (
	<Cam z={1.05} px={ip(f, [0, D], [30, -30])}>
		<Hall f={f} win={700} lightO={0.8} />
		{/* far arch */}
		<path d="M 1100 820 L 1100 380 Q 1350 200 1600 380 L 1600 820 Z" fill="#141413" stroke={INK} strokeWidth={8} />
		<Madeline x={ip(f, [0, D], [1180, 1540])} y={800} s={0.9} f={f} o={ip(f, [0, 20, D - 40, D - 10], [0, 1, 1, 0])} />
		<Roderick x={420} y={900} s={1.7} sit f={f} />
		<Visitor x={760} y={910} s={1.7} f={f} />
		<Label x={1350} y={300} text="THE LADY MADELINE" size={26} o={ip(f, [30, 50], [0, 1])} />
	</Cam>
);

export const Catalepsy: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1.02, 1.1], true)}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#2b2a28" />
		<Card x={560} y={470} w={820} h={640} rot={-2}>
			<T x={-360} y={-230} size={26} mono>MEDICAL DICTIONARY · 19TH C.</T>
			<T x={-360} y={-150} size={66} color={RED}>Catalepsy.</T>
			<T x={-360} y={-70} size={34}>A sudden fit in which the body</T>
			<T x={-360} y={-20} size={34}>stiffens and stays fixed;</T>
			<T x={-360} y={30} size={34}>breathing and pulse become</T>
			<T x={-360} y={80} size={34}>so faint the patient</T>
			<T x={-360} y={130} size={34}>may seem dead.</T>
			<T x={-360} y={240} size={24} mono>(paraphrase)</T>
		</Card>
		{/* bed with rigid figure + mirror test */}
		<g transform="translate(1380 640)" filter="url(#ps)">
			<rect x={-300} y={-40} width={600} height={70} fill={WOOD} stroke={INK} strokeWidth={5} />
			<rect x={-300} y={-150} width={30} height={260} fill={WOOD2} />
			<rect x={-280} y={-70} width={560} height={40} fill="#cfc9bd" stroke={INK} strokeWidth={3} />
			<ellipse cx={-210} cy={-86} rx={30} ry={24} fill="#cfc9bd" stroke={INK} strokeWidth={3} />
			<path d="M -170 -82 L 250 -82 L 250 -60 L -170 -58 Z" fill={GOWN} stroke={INK} strokeWidth={3} />
		</g>
		<g transform={`translate(1150 ${ip(f, [D * 0.4, D * 0.6], [380, 500], true)})`} opacity={ip(f, [D * 0.4, D * 0.5], [0, 1])}>
			<ellipse rx={36} ry={46} fill="#9d9992" stroke={INK} strokeWidth={5} />
			<rect x={-6} y={44} width={12} height={70} fill={INK} />
		</g>
		<Label x={1380} y={790} text="NO BREATH ON THE MIRROR?" size={26} o={ip(f, [D * 0.55, D * 0.65], [0, 1])} />
	</Cam>
);

export const Study: React.FC<P> = ({f, D}) => {
	const out = ip(f, [D * 0.55, D * 0.85], [1, 0]);
	return (
		<Cam z={ip(f, [0, D], [1, 1.08], true)}>
			<Hall f={f} win={300} lightO={0.6} />
			{/* bookshelves */}
			{[0, 1, 2].map((r) => (
				<g key={r}>
					<rect x={-100} y={260 + r * 150} width={240} height={12} fill={WOOD} />
					{Array.from({length: 9}, (_, i) => <rect key={i} x={-90 + i * 25} y={160 + r * 150 + (i % 3) * 8} width={20} height={100 - (i % 3) * 8} fill={i % 2 ? '#3d3833' : '#57504a'} stroke={INK} strokeWidth={2} />)}
				</g>
			))}
			{/* guitar on the wall */}
			<g transform="translate(1720 520) rotate(18)" filter="url(#psl)">
				<ellipse cx={0} cy={60} rx={60} ry={70} fill={WOOD} stroke={INK} strokeWidth={4} />
				<ellipse cx={0} cy={-20} rx={44} ry={50} fill={WOOD} stroke={INK} strokeWidth={4} />
				<circle cx={0} cy={30} r={16} fill={INK} />
				<rect x={-8} y={-230} width={16} height={200} fill={WOOD2} stroke={INK} strokeWidth={3} />
			</g>
			<Card x={960} y={470} w={880} h={620}>
				<T x={0} y={-240} size={46} anchor="middle">The Haunted Palace</T>
				<g transform="translate(0 30)">
					<path d="M -300 160 Q 0 120 300 160 L 300 200 L -300 200 Z" fill="#9d9992" />
					<rect x={-160} y={-20} width={320} height={180} fill="#b9b4aa" stroke={INK} strokeWidth={4} />
					<path d="M -180 -20 L 0 -140 L 180 -20 Z" fill="#8f8b84" stroke={INK} strokeWidth={4} />
					<rect x={-100} y={-110} width={30} height={90} fill="#b9b4aa" stroke={INK} strokeWidth={3} />
					<rect x={70} y={-110} width={30} height={90} fill="#b9b4aa" stroke={INK} strokeWidth={3} />
					{[-110, -40, 40, 110].map((wx) => <rect key={wx} x={wx - 14} y={30} width={28} height={50} fill={INK} />)}
					{[-110, -40, 40, 110].map((wx) => <rect key={`l${wx}`} x={wx - 10} y={34} width={20} height={42} fill={AMBER} opacity={out} />)}
					<rect x={-300} y={-160} width={600} height={360} fill={INK} opacity={(1 - out) * 0.45} />
				</g>
				<T x={0} y={270} size={26} anchor="middle" mono>A PALACE = A MIND</T>
			</Card>
		</Cam>
	);
};

export const Stones: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1.15, 1], true)} cx={960} cy={500}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#grey)" />
		<House x={960} y={640} s={0.9} f={f} stones={ip(f, [D * 0.1, D * 0.3], [0, 1])} id="st" />
		<DeadTree x={330} y={640} s={1} seed={6} sway={Math.sin(f * 0.03) * 0.4} />
		<DeadTree x={1600} y={640} s={0.9} seed={8} sway={Math.sin(f * 0.03 + 2) * 0.4} />
		<Tarn y={640} f={f} o={0.45}><House x={960} y={640} s={0.9} id="str" /><DeadTree x={330} y={640} s={1} seed={6} sway={0} /></Tarn>
		<Fog f={f} y={520} o={ip(f, [D * 0.6, D], [0.2, 0.7])} seed={12} />
		<Fog f={f + 300} y={660} o={ip(f, [D * 0.6, D], [0.2, 0.6])} seed={13} />
		<Label x={960} y={140} text="ARRANGEMENT · FUNGI · DEAD TREES · REFLECTION" size={26} o={ip(f, [D * 0.3, D * 0.45], [0, 1])} />
	</Cam>
);

export const Death: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1.08, 1], true)}>
		<Hall f={f} win={1600} lightO={0.4} />
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#000" opacity={0.35} />
		<path d="M 300 820 L 300 300 L 640 300 L 640 820 Z" fill="#111" stroke={INK} strokeWidth={10} />
		<Roderick x={470} y={820} s={1.6} f={f} lamp={1} />
		<Visitor x={1150} y={840} s={1.6} flip f={f} />
		<Card x={1460} y={300} w={460} h={300} rot={2} o={ip(f, [D * 0.35, D * 0.45], [0, 1])}>
			<T x={0} y={-60} size={30} anchor="middle" mono>KEEP THE BODY</T>
			<T x={0} y={30} size={70} anchor="middle" color={RED}>14 days</T>
			<T x={0} y={100} size={26} anchor="middle" mono>IN A VAULT IN THE WALLS</T>
		</Card>
	</Cam>
);

export const Vault: React.FC<P> = ({f, D}) => {
	const z = ip(f, [0, D], [1, 1.35], true);
	return (
		<Cam z={z} cx={960} cy={880}>
			<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#1c1b1a" />
			{/* section through the house: rooms above, earth below */}
			<rect x={360} y={80} width={1200} height={520} fill="#3f3d3a" stroke={INK} strokeWidth={8} />
			<line x1={360} x2={1560} y1={340} y2={340} stroke={INK} strokeWidth={8} />
			<rect x={700} y={360} width={320} height={220} fill="#5a5752" stroke={INK} strokeWidth={4} />
			<rect x={740} y={500} width={200} height={50} fill={WOOD} stroke={INK} strokeWidth={3} />
			<Label x={860} y={400} text="MY OWN BEDROOM" size={22} />
			<rect x={-400} y={600} width={W + 800} height={900} fill="#2e2c29" />
			<rect x={-400} y={600} width={W + 800} height={900} fill="url(#hatch)" opacity={0.45} />
			{/* stair + copper-sheathed archway (copper drawn as dense fine hatch) */}
			<path d="M 1400 600 L 1400 760 L 1080 980 L 1000 980 L 1000 940 L 1340 720 L 1340 600 Z" fill="#141312" stroke={INK} strokeWidth={4} />
			<path d="M 1340 640 L 1340 720 L 1000 940" stroke="#a29e96" strokeWidth={10} fill="none" />
			<path d="M 1340 640 L 1340 720 L 1000 940" stroke="url(#hatchFine)" strokeWidth={10} fill="none" />
			{/* vault */}
			<rect x={560} y={860} width={460} height={160} fill="#0f0f0e" stroke={INK} strokeWidth={6} />
			<rect x={560} y={1000} width={460} height={20} fill="#8f8b84" />
			<rect x={560} y={1000} width={460} height={20} fill="url(#hatchFine)" />
			<g transform="translate(790 990) scale(0.45)"><Coffin x={0} y={0} /></g>
			{/* iron door, ajar */}
			<g transform={`translate(1000 860) rotate(${Math.sin(f * 0.02) * 2}) `}>
				<rect x={0} y={0} width={22} height={140} fill="#5a5752" stroke={INK} strokeWidth={4} />
				{[20, 70, 120].map((yy) => <circle key={yy} cx={11} cy={yy} r={4} fill={INK} />)}
			</g>
			<line x1={790} x2={790} y1={600} y2={850} stroke={RED} strokeWidth={4} strokeDasharray="14 10" opacity={ip(f, [D * 0.5, D * 0.6], [0, 1])} />
			<Label x={620} y={840} text="VAULT · COPPER FLOOR · IRON DOOR" size={22} anchor="start" o={ip(f, [D * 0.3, D * 0.4], [0, 1])} />
			<Label x={1460} y={560} text="ONCE A POWDER STORE" size={22} o={ip(f, [D * 0.6, D * 0.7], [0, 1])} />
		</Cam>
	);
};

export const CoffinScene: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1, 1.45], true)} cx={790} cy={560}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#121211" />
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#hatchFine)" opacity={0.3} />
		<circle cx={1400} cy={400} r={520} fill="url(#amberGlow)" opacity={0.45} />
		<rect x={-400} y={720} width={W + 800} height={600} fill="#7f7b74" />
		<rect x={-400} y={720} width={W + 800} height={600} fill="url(#hatchFine)" opacity={0.6} />
		<Coffin x={960} y={640} s={1.5} open={ip(f, [10, 50], [0, 1], true)} blush={ip(f, [D * 0.55, D * 0.75], [0, 1])} />
		<Roderick x={1500} y={760} s={1.4} flip f={f} lamp={1} />
		<Visitor x={330} y={760} s={1.4} f={f} />
	</Cam>
);

export const Listen: React.FC<P> = ({f, D}) => {
	const days = Math.min(8, Math.floor(ip(f, [D * 0.2, D * 0.85], [1, 8.99])));
	return (
		<Cam z={1.05} px={ip(f, [0, D], [-40, 40])}>
			<Hall f={f} win={1500} lightO={0.5} />
			{/* long corridor of doors */}
			{[200, 520, 840].map((dx) => <path key={dx} d={`M ${dx} 820 L ${dx} 420 Q ${dx + 90} 340 ${dx + 180} 420 L ${dx + 180} 820 Z`} fill="#121211" stroke={INK} strokeWidth={6} />)}
			<Roderick x={ip(f, [0, D], [1180, 1040])} y={830} s={1.6} f={f} sway={1} />
			<g>
				{Array.from({length: days}, (_, i) => <line key={i} x1={1500 + i * 26} x2={1506 + i * 26} y1={720} y2={790} stroke={i === 6 || i === 7 ? RED : '#cfc9bd'} strokeWidth={5} />)}
			</g>
			<Label x={1590} y={700} text={`DAY ${days}`} size={28} />
		</Cam>
	);
};

export const Storm: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1, 1.12], true)} cx={960} cy={480}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#storm)" />
		<Clouds f={f} v={6} y={0} o={0.95} />
		<Clouds f={f + 900} v={-5} y={140} o={0.8} />
		{/* faint luminous exhalation around the mansion: pale grey, no colour */}
		<ellipse cx={960} cy={540} rx={900} ry={420} fill="url(#fogG)" opacity={ip(f, [D * 0.4, D * 0.7], [0, 0.9])} />
		<House x={960} y={720} s={0.85} lit={1} f={f} id="sto" />
		<Tarn y={720} f={f}><House x={960} y={720} s={0.85} id="stor" /></Tarn>
		<Rain f={f} o={0.5} />
		<Label x={960} y={130} text="NO MOON · NO LIGHTNING" size={26} o={ip(f, [D * 0.3, D * 0.4], [0, 1])} />
	</Cam>
);

export const Window: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1, 1.06], true)}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#1f1e1c" />
		{/* casement thrown open, glowing vapour beyond */}
		<path d="M 1160 760 L 1160 260 Q 1360 100 1560 260 L 1560 760 Z" fill="#77736c" stroke={INK} strokeWidth={10} />
		<g transform="translate(1160 260)"><Clouds f={f} v={5} y={0} o={0.7} /></g>
		<path d="M 1560 260 L 1720 200 L 1720 820 L 1560 760 Z" fill="#3a3835" stroke={INK} strokeWidth={6} />
		<Visitor x={1000} y={860} s={1.6} f={f} />
		<Roderick x={1260} y={860} s={1.6} f={f} sway={1} />
		<rect x={-400} y={860} width={W + 800} height={400} fill={WOOD2} />
		<Card x={560} y={420} w={880} h={420} rot={-1.5} o={ip(f, [15, 30], [0, 1])}>
			<T x={-400} y={-120} size={36} italic>"These appearances... are merely</T>
			<T x={-400} y={-65} size={36} italic>electrical phenomena not uncommon--</T>
			<T x={-400} y={-10} size={36} italic>or it may be that they have their</T>
			<T x={-400} y={45} size={36} italic>ghastly origin in the rank <tspan fill={RED}>miasma</tspan></T>
			<T x={-400} y={100} size={36} italic>of the tarn."</T>
		</Card>
	</Cam>
);

export const Reading: React.FC<P> = ({f, D}) => {
	const marks = ['A CRACKING, RIPPING SOUND', 'A DISTANT SCREAM', 'A METALLIC CLANG'];
	return (
		<Cam z={ip(f, [0, D], [1, 1.1], true)} cx={760} cy={600}>
			<Hall f={f} win={1600} lightO={0.3} />
			<circle cx={700} cy={620} r={460} fill="url(#amberGlow)" opacity={0.55 + 0.04 * Math.sin(f * 0.09)} />
			<rect x={540} y={700} width={300} height={20} fill={WOOD} stroke={INK} strokeWidth={4} />
			<path d="M 560 720 L 560 820 M 820 720 L 820 820" stroke={WOOD2} strokeWidth={10} />
			<rect x={680} y={640} width={20} height={60} fill="#ddd6c6" stroke={INK} strokeWidth={3} />
			<path d={`M 690 640 q ${-6 + Math.sin(f * 0.1) * 2} -20 0 -36 q 6 16 0 36`} fill={AMBER} />
			<Visitor x={440} y={830} s={1.5} f={f} />
			<path d="M 470 640 L 560 620 L 560 660 L 470 680 Z" fill="#e6e0d2" stroke={INK} strokeWidth={3} />
			<Roderick x={1080} y={830} s={1.5} sit flip f={f} sway={1.4} />
			{marks.map((m, i) => {
				const t0 = D * (0.25 + i * 0.22);
				const o = ip(f, [t0, t0 + 8, t0 + 70, t0 + 100], [0, 1, 1, 0.35]);
				return (
					<g key={i} opacity={o}>
						{[0, 1, 2].map((k) => <path key={k} d={`M ${1260 + k * 30} ${980 - k * 20} q 60 -30 120 0`} stroke={i === 2 ? RED : CREAM} strokeWidth={4} fill="none" opacity={1 - k * 0.25} />)}
						<Label x={760} y={200 + i * 56} text={`${i + 1}. ${m}`} size={26} color={i === 2 ? RED : CREAM} />
					</g>
				);
			})}
			<Label x={760} y={140} text="FROM BELOW" size={22} o={ip(f, [D * 0.3, D * 0.4], [0, 1])} />
		</Cam>
	);
};

export const Confession: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1, 1.08], true)}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#161514" />
		<circle cx={1350} cy={560} r={520} fill="url(#amberGlow)" opacity={0.35} />
		<g transform="translate(1380 1180)"><Roderick x={0} y={0} s={3.6} f={f} sway={1.5} /></g>
		<Card x={620} y={440} w={900} h={460} rot={-1} o={ip(f, [8, 20], [0, 1])}>
			<T x={-400} y={-120} size={54} italic>"We have put her</T>
			<T x={-400} y={-40} size={54} italic><tspan fill={RED}>living</tspan> in the tomb!"</T>
			<T x={-400} y={60} size={32} italic>"I heard them--many, many days ago--</T>
			<T x={-400} y={110} size={32} italic>yet I dared not--I dared not speak!"</T>
		</Card>
	</Cam>
);

export const Door: React.FC<P> = ({f, D}) => {
	const o = ip(f, [D * 0.1, D * 0.45], [0, 1], true);
	return (
		<Cam z={ip(f, [0, D], [1, 1.15], true)} cx={960} cy={560}>
			<Hall f={f} win={2200} lightO={0} />
			<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#000" opacity={0.3} />
			{/* doorway, storm-lit beyond */}
			<path d="M 700 820 L 700 220 Q 960 60 1220 220 L 1220 820 Z" fill="#8f8b84" opacity={o} />
			<g transform="translate(700 220)"><g opacity={o * 0.5}><Clouds f={f} v={6} y={0} /></g></g>
			<Madeline x={960} y={820} s={2.1} f={f} o={ip(f, [D * 0.3, D * 0.5], [0, 1])} sway={2} />
			{/* the two great door panels swinging back */}
			<path d={`M 700 220 Q 830 140 960 120 L 960 820 L 700 820 Z`} fill="#3d3833" stroke={INK} strokeWidth={6} transform={`translate(700 0) scale(${1 - o * 0.85} 1) translate(-700 0)`} />
			<path d={`M 1220 220 Q 1090 140 960 120 L 960 820 L 1220 820 Z`} fill="#3d3833" stroke={INK} strokeWidth={6} transform={`translate(1220 0) scale(${1 - o * 0.85} 1) translate(-1220 0)`} />
			<path d="M 700 820 L 700 220 Q 960 60 1220 220 L 1220 820" fill="none" stroke={INK} strokeWidth={14} />
			<Roderick x={420} y={900} s={1.8} sit f={f} sway={1} />
			<Rain f={f} o={0.25 * o} n={60} />
		</Cam>
	);
};

const TheoryCards: React.FC<{f: number; D: number; strike: number}> = ({f, D, strike}) => {
	const items = ['A CURSE', 'A GHOST / VAMPIRE', 'THE NARRATOR\'S MADNESS', 'PURE ALLEGORY'];
	return (
		<g>
			{items.map((t, i) => (
				<Card key={i} x={330 + (i % 2) * 560} y={330 + Math.floor(i / 2) * 330} w={500} h={260} rot={(i % 2 ? 1.5 : -1.5)} o={ip(f, [10 + i * 18, 26 + i * 18], [0, 1])}>
					<T x={0} y={10} size={30} anchor="middle" mono>{t}</T>
					<Cross x={0} y={0} w={420} p={ip(f, [strike + i * 20, strike + i * 20 + 14], [0, 1])} />
				</Card>
			))}
		</g>
	);
};

export const Theories: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1, 1.05], true)}>
		<Desk />
		<TheoryCards f={f} D={D} strike={99999} />
		<g transform="translate(1560 560) scale(0.45)"><House x={0} y={300} f={f} id="th" /></g>
		<Label x={1560} y={300} text="WHY DID IT FALL?" size={30} />
	</Cam>
);

export const Test: React.FC<P> = ({f, D}) => {
	const list = ['coffin torn open', 'blood on her robes', 'copper floor, iron door', 'the seventh night', 'a crack on page two'];
	return (
		<Cam z={1.02}>
			<Desk />
			<TheoryCards f={f + 200} D={D} strike={D * 0.05 + 200} />
			<Card x={1530} y={500} w={620} h={660} rot={1.5}>
				<T x={0} y={-250} size={30} anchor="middle" mono>DETAILS POE PUT IN</T>
				{list.map((t, i) => (
					<g key={i} opacity={ip(f, [D * 0.2 + i * 30, D * 0.2 + i * 30 + 12], [0, 1])}>
						<T x={-250} y={-150 + i * 90} size={36} color={i === 4 ? RED : INK}>✓ {t}</T>
					</g>
				))}
			</Card>
		</Cam>
	);
};

export const Buried: React.FC<P> = ({f, D}) => {
	const ring = Math.sin(f * 0.25) * ip(f, [D * 0.5, D * 0.6], [0, 8]);
	return (
		<Cam z={ip(f, [0, D], [1.06, 1], true)}>
			<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#2b2a28" />
			<Card x={960} y={450} w={1500} h={760} fill="#e6e0d0">
				<T x={-680} y={-330} size={28} mono>LIFE-PRESERVING COFFIN · PATENT DRAWING (SKETCH)</T>
				{/* ground line, buried coffin, tube to surface, bell */}
				<line x1={-680} x2={680} y1={-60} y2={-60} stroke={INK} strokeWidth={5} />
				<rect x={-680} y={-60} width={1360} height={380} fill="url(#hatchLight)" opacity={0.6} />
				<path d="M -360 180 L -320 120 L 320 120 L 360 180 L 320 240 L -320 240 Z" fill="none" stroke={INK} strokeWidth={6} />
				<ellipse cx={-240} cy={180} rx={30} ry={24} fill="none" stroke={INK} strokeWidth={3} />
				<line x1={-140} x2={260} y1={180} y2={180} stroke={INK} strokeWidth={3} />
				<rect x={-250} y={-150} width={20} height={270} fill="none" stroke={INK} strokeWidth={4} />
				<path d="M -200 160 L 120 -120" stroke={INK} strokeWidth={2} strokeDasharray="10 6" />
				<g transform={`translate(120 -150) rotate(${ring})`}>
					<path d="M -24 0 Q -24 -40 0 -44 Q 24 -40 24 0 Z" fill={RED} stroke={INK} strokeWidth={3} />
					<line x1={0} x2={0} y1={-44} y2={-70} stroke={INK} strokeWidth={3} />
				</g>
				<line x1={120} x2={120} y1={-80} y2={-60} stroke={INK} strokeWidth={6} />
				<T x={-680} y={290} size={36} mono>C. EISENBRANDT · BALTIMORE · 1843</T>
			</Card>
		</Cam>
	);
};

const Section: React.FC<{f: number; sink: number; water: number; crack?: number; red?: boolean}> = ({f, sink, water, crack = 0, red}) => (
	<g>
		{/* ground: wet silt, darker as it saturates */}
		<rect x={-400} y={760} width={W + 800} height={600} fill="#4a4743" />
		<rect x={-400} y={760} width={W + 800} height={600} fill="url(#hatch)" opacity={0.3 + water * 0.4} />
		{/* tarn on the right */}
		<path d={`M 1300 760 Q 1500 900 ${W + 400} 900 L ${W + 400} 760 Z`} fill="#1a1918" />
		{Array.from({length: 6}, (_, i) => <line key={i} x1={1360 + i * 40} x2={W + 400} y1={775 + i * 20} y2={775 + i * 20} stroke="#6f6b64" strokeWidth={2} opacity={0.5} />)}
		{/* water seeping under the wall */}
		{Array.from({length: 7}, (_, i) => <path key={i} d={`M ${1280 - ((f * 1.2 + i * 90) % 700)} ${820 + (i % 3) * 40} l -30 6`} stroke="#9d9992" strokeWidth={3} opacity={water * 0.8} />)}
		{/* wall, its right end settling toward the water */}
		<g transform={`rotate(${sink * 3} 300 760)`}>
			{Array.from({length: 10}, (_, r) => Array.from({length: 9}, (_, c) => <rect key={`${r}-${c}`} x={300 + c * 110 + (r % 2) * 55} y={760 - (r + 1) * 56} width={106} height={52} fill={STONE} stroke={INK} strokeWidth={3} />))}
			{crack > 0 && <path d="M 795 200 L 795 256 L 850 256 L 850 312 L 905 312 L 905 368 L 960 368 L 960 424 L 1015 424 L 1015 480 L 1070 480 L 1070 536 L 1125 536 L 1125 592 L 1180 592 L 1180 648 L 1235 648 L 1235 704 L 1290 704 L 1290 760" stroke={red ? RED : INK} strokeWidth={7} fill="none" strokeDasharray="1400" strokeDashoffset={1400 * (1 - crack)} />}
		</g>
	</g>
);

export const Settle: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1, 1.06], true)}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#grey)" />
		<Section f={f} sink={0} water={ip(f, [D * 0.2, D * 0.6], [0, 1])} />
		<Label x={960} y={130} text="WATER: THE GREAT ENEMY OF STONE" size={32} o={ip(f, [D * 0.3, D * 0.4], [0, 1])} />
		<Label x={800} y={140 + 40} text="EACH STONE DECAYS · THE SHAPE HOLDS" size={24} o={ip(f, [D * 0.6, D * 0.7], [0, 1])} />
	</Cam>
);

export const Zigzag: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1, 1.08], true)} cx={1000} cy={500}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#grey)" />
		<Section f={f} sink={ip(f, [D * 0.3, D * 0.8], [0, 1], true)} water={1} crack={ip(f, [D * 0.3, D * 0.8], [0, 1])} red />
		<Label x={960} y={110} text={'"EVIDENCE THAT THE MATERIAL HAS MOVED, OR IS STILL MOVING"'} size={26} o={ip(f, [10, 25], [0, 1])} />
		<Label x={960} y={160} text="U.S. GSA · MONITORING CRACKS IN MASONRY" size={20} color="#bdb8ad" o={ip(f, [20, 35], [0, 1])} />
		<path d="M 1300 640 L 1300 720 M 1280 700 L 1300 724 L 1320 700" stroke={CREAM} strokeWidth={6} fill="none" opacity={ip(f, [D * 0.5, D * 0.6], [0, 1])} />
		<Label x={1450} y={640} text="SETTLEMENT" size={26} o={ip(f, [D * 0.5, D * 0.6], [0, 1])} />
	</Cam>
);

export const Collapse: React.FC<P> = ({f, D}) => {
	const sp = ip(f, [D * 0.55, D * 0.95], [0, 0.7], true);
	return (
		<Cam z={ip(f, [0, D], [1.1, 1], true)} cx={960} cy={500}>
			<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#storm)" />
			<Clouds f={f} v={7} y={20} />
			<House x={960} y={760} s={0.95} crack={1} red split={sp} f={f} id="col" />
			<Tarn y={760} f={f}><House x={960} y={760} s={0.95} crack={1} split={sp} id="colr" /></Tarn>
			{[0, 1, 2].map((i) => <path key={i} d={`M ${-100 + ((f * 9 + i * 400) % 900)} ${260 + i * 90} q 80 -20 160 0 l -20 -16 m 20 16 l -20 14`} stroke={CREAM} strokeWidth={4} fill="none" opacity={0.5} />)}
			<Label x={360} y={200} text="WIND LOAD" size={24} o={ip(f, [20, 35], [0, 1])} />
			<Rain f={f} o={0.5} />
		</Cam>
	);
};

export const Double: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1, 1.06], true)}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#2b2a28" />
		<Card x={520} y={480} w={760} h={720} rot={-1.5}>
			<g transform="translate(0 180) scale(0.62)"><House x={0} y={0} f={f} crack={1} red id="db" /></g>
			<T x={0} y={290} size={30} anchor="middle" mono>THE HOUSE</T>
		</Card>
		<Card x={1380} y={480} w={760} h={720} rot={1.5}>
			<T x={0} y={-250} size={52} anchor="middle">USHER</T>
			<line x1={0} x2={0} y1={-220} y2={120} stroke={INK} strokeWidth={5} />
			<path d="M 0 120 L -130 200 M 0 120 L 130 200" stroke={INK} strokeWidth={5} />
			<T x={-130} y={250} size={34} anchor="middle">Roderick</T>
			<T x={130} y={250} size={34} anchor="middle">Madeline</T>
			<rect x={-300} y={-230} width={600} height={520} fill={INK} opacity={ip(f, [D * 0.6, D * 0.9], [0, 0.35])} />
			<T x={0} y={290} size={30} anchor="middle" mono>THE FAMILY</T>
		</Card>
		<Label x={W / 2} y={70} text="WHOLE FROM A DISTANCE · ROTTING STONE BY STONE" size={30} o={ip(f, [D * 0.25, D * 0.35], [0, 1])} />
	</Cam>
);

export const Doubts: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1.04, 1], true)}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="#1c1b1a" />
		<Coffin x={560} y={660} s={1.1} />
		<Label x={560} y={340} text="A WEEK SEALED IN · NO WATER?" size={30} o={ip(f, [15, 30], [0, 1])} />
		<T x={560} y={500} size={160} anchor="middle" color={CREAM} o={ip(f, [25, 40], [0, 0.85])}>?</T>
		{/* clock: the same minute */}
		<g transform="translate(1400 560)" opacity={ip(f, [D * 0.4, D * 0.5], [0, 1])}>
			<circle r={200} fill={PAPER} stroke={INK} strokeWidth={8} />
			{Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-170} x2={0} y2={-190} stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
			<line x1={0} y1={0} x2={0} y2={-150} stroke={INK} strokeWidth={8} transform={`rotate(${f * 0.6})`} />
			<line x1={0} y1={0} x2={0} y2={-100} stroke={RED} strokeWidth={10} transform="rotate(0)" />
		</g>
		<Label x={1400} y={820} text="THE HOUSE FALLS THE MINUTE HE DIES" size={26} o={ip(f, [D * 0.5, D * 0.6], [0, 1])} />
	</Cam>
);

export const Ending: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1, 1.5], true)} cx={1200} cy={860}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#dawn)" />
		<Clouds f={f} v={0.3} y={80} o={0.7} />
		<House x={1200} y={600} s={0.62} crack={1} f={f} id="en" />
		<Tarn y={600} f={f} o={0.55}><House x={1200} y={600} s={0.62} crack={1} red id="enr" /></Tarn>
		<path d="M -200 760 L 520 700 L 560 1200 L -200 1200 Z" fill="#2e2c29" stroke={INK} strokeWidth={5} />
		<Sedge x={380} y={712} f={f} />
		<Rider x={250} y={740} s={0.7} f={f} walk={false} />
		<Fog f={f} y={560} o={0.3} seed={3} />
	</Cam>
);

export const Last: React.FC<P> = ({f, D}) => (
	<Cam z={ip(f, [0, D], [1.05, 1], true)}>
		<rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#storm)" />
		<circle cx={1240} cy={420} r={70} fill={RED} opacity={0.85} />
		<circle cx={1240} cy={420} r={160} fill="url(#redGlow)" opacity={0.5} />
		<defs><clipPath id="laClip"><rect x={-400} y={-400} width={W + 800} height={1040} /></clipPath></defs>
		<g clipPath="url(#laClip)" opacity={ip(f, [D * 0.3, D * 0.8], [1, 0])}><House x={960} y={ip(f, [D * 0.25, D * 0.8], [640, 1200], true)} s={0.85} f={f} id="la" /></g>
		<Tarn y={640} f={f} o={0.4}><circle cx={1240} cy={420} r={70} fill={RED} /></Tarn>
		<Fog f={f} y={560} o={0.5} seed={4} />
		<Fog f={f + 400} y={640} o={0.4} seed={9} />
		<g opacity={ip(f, [D * 0.75, D * 0.9], [0, 1])}>
			<text x={W / 2} y={260} textAnchor="middle" fontFamily={SERIF} fontSize={64} fill={CREAM}>The Fall of the House of Usher</text>
			<text x={W / 2} y={320} textAnchor="middle" fontFamily={SANS} fontSize={24} letterSpacing={6} fill="#bdb8ad">EDGAR ALLAN POE · 1839</text>
		</g>
	</Cam>
);
