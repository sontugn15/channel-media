import React, {useMemo} from 'react';
import {interpolate, Easing} from 'remotion';

export const W = 1920, H = 1080;
export const INK = '#0b1220';
export const SNOW = '#e9eef6';
export const CREAM = '#f1e9d6';
export const RED = '#e0553a';
export const AMBER = '#ffb45e';
export const SERIF = 'Cardo, "Crimson Text", Georgia, serif';
export const SANS = '"DM Sans", "Fira Sans", sans-serif';
export const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const ip = (f: number, a: number[], b: number[], e = false) =>
	interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', ...(e ? {easing: ease} : {})});

export const rng = (seed: number) => () => {
	seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
	let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const Defs: React.FC = () => (
	<defs>
		<linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070c18" /><stop offset="0.7" stopColor="#16223b" /><stop offset="1" stopColor="#24345a" /></linearGradient>
		<linearGradient id="storm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2234" /><stop offset="1" stopColor="#3b4760" /></linearGradient>
		<linearGradient id="day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ea3be" /><stop offset="1" stopColor="#dbe3ec" /></linearGradient>
		<linearGradient id="grey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d7b90" /><stop offset="1" stopColor="#b9c3cf" /></linearGradient>
		<linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141c38" /><stop offset="0.55" stopColor="#4b3f63" /><stop offset="0.85" stopColor="#c7816a" /><stop offset="1" stopColor="#f0b98a" /></linearGradient>
		<linearGradient id="snowfield" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9d4e3" /><stop offset="1" stopColor="#eef2f8" /></linearGradient>
		<linearGradient id="nightsnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d6f8f" /><stop offset="1" stopColor="#2b3954" /></linearGradient>
		<radialGradient id="amberGlow"><stop offset="0" stopColor="#ffe2a8" stopOpacity="0.95" /><stop offset="0.35" stopColor={AMBER} stopOpacity="0.45" /><stop offset="1" stopColor={AMBER} stopOpacity="0" /></radialGradient>
		<radialGradient id="redGlow"><stop offset="0" stopColor="#ff9b7d" stopOpacity="0.9" /><stop offset="1" stopColor={RED} stopOpacity="0" /></radialGradient>
		<radialGradient id="starGlow"><stop offset="0" stopColor="#fff8e6" stopOpacity="1" /><stop offset="0.25" stopColor="#ffeec2" stopOpacity="0.5" /><stop offset="1" stopColor="#ffeec2" stopOpacity="0" /></radialGradient>
		<filter id="ps" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#000" floodOpacity="0.45" /></filter>
		<filter id="psl" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000" floodOpacity="0.35" /></filter>
	</defs>
);

export const Sky: React.FC<{id: string}> = ({id}) => <rect x={-400} y={-400} width={W + 800} height={H + 800} fill={`url(#${id})`} />;

export const Snow: React.FC<{f: number; n?: number; wind?: number; seed?: number; speed?: number; color?: string; size?: number}> = ({f, n = 160, wind = 2, seed = 1, speed = 2.2, color = '#f4f7fc', size = 3}) => {
	const pts = useMemo(() => {
		const r = rng(seed);
		return Array.from({length: n}, () => ({x: r() * (W + 600) - 300, y: r() * (H + 100), z: 0.4 + r() * 0.9, p: r() * 6}));
	}, [n, seed]);
	return (
		<g>
			{pts.map((d, i) => {
				const y = (d.y + f * speed * d.z) % (H + 100) - 50;
				const x = (((d.x + f * wind * d.z + Math.sin(f * 0.05 + d.p) * 12) % (W + 600)) + W + 600) % (W + 600) - 300;
				return <circle key={i} cx={x} cy={y} r={size * d.z} fill={color} opacity={0.35 + 0.5 * d.z * 0.7} />;
			})}
		</g>
	);
};

export const ridgePath = (seed: number, base: number, amp: number, step = 120) => {
	const r = rng(seed);
	let d = `M -400 ${H + 200} L -400 ${base}`;
	for (let x = -400; x <= W + 400; x += step) d += ` L ${x + r() * step * 0.5} ${base - r() * amp}`;
	return d + ` L ${W + 400} ${base} L ${W + 400} ${H + 200} Z`;
};
export const Ridge: React.FC<{seed: number; base: number; amp: number; fill: string; step?: number; cap?: string}> = ({seed, base, amp, fill, step, cap}) => {
	const d = useMemo(() => ridgePath(seed, base, amp, step), [seed, base, amp, step]);
	return <path d={d} fill={fill} stroke={cap} strokeWidth={cap ? 4 : 0} strokeLinejoin="round" />;
};

// Side-view ridge tent. origin at ground centre. collapse: 0..1, cut: 0..1, glow: 0..1
export const Tent: React.FC<{x: number; y: number; s?: number; collapse?: number; cut?: number; glow?: number; canvas?: string; snowCover?: number; rot?: number}> = ({x, y, s = 1, collapse = 0, cut = 0, glow = 0, canvas = '#b8a888', snowCover = 0, rot = 0}) => {
	const ry = -110 + 85 * collapse;
	const ly = -110 + 10 * collapse;
	const body = `M -180 0 L -150 ${ly} L 150 ${ry} L 180 0 Z`;
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
			<path d={body} fill={canvas} stroke="#3c3426" strokeWidth={4} strokeLinejoin="round" filter="url(#ps)" />
			<path d={`M -150 ${ly} L 150 ${ry}`} stroke="#5a4e39" strokeWidth={5} />
			<path d={`M -150 ${ly} L -180 0 M 150 ${ry} L 180 0`} stroke="#6b5d44" strokeWidth={2} opacity={0.7} />
			{[-90, -20, 50, 110].map((sx, i) => <path key={i} d={`M ${sx} ${ly + (ry - ly) * ((sx + 150) / 300)} L ${sx + 8} -2`} stroke="#9a8a6a" strokeWidth={2} opacity={0.6} />)}
			{glow > 0 && <path d={body} fill={AMBER} opacity={0.42 * glow} style={{mixBlendMode: 'screen'}} />}
			{glow > 0 && <circle cx={0} cy={-55} r={260} fill="url(#amberGlow)" opacity={0.55 * glow} />}
			{cut > 0 && (
				<>
					<circle cx={55} cy={-55} r={90} fill="url(#redGlow)" opacity={0.5 * cut} />
					<path d="M 40 -92 L 52 -60 L 47 -38 L 62 -8" stroke={RED} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="120" strokeDashoffset={120 * (1 - cut)} />
					<path d="M 40 -92 L 52 -60 L 47 -38 L 62 -8" stroke={INK} strokeWidth={2.5} fill="none" strokeDasharray="120" strokeDashoffset={120 * (1 - cut)} />
				</>
			)}
			{snowCover > 0 && <path d={`M 20 ${-30 * snowCover + (ry + 40) * 0.2} Q 120 ${ry - 40 * snowCover} 220 ${-10} L 220 4 L 0 4 Z`} fill={SNOW} opacity={snowCover} filter="url(#psl)" />}
		</g>
	);
};

// Hiker silhouette: origin feet. phase drives walk cycle.
export const Hiker: React.FC<{x: number; y: number; s?: number; phase?: number; walking?: boolean; flip?: boolean; color?: string; pack?: boolean; poles?: boolean; opacity?: number}> = ({x, y, s = 1, phase = 0, walking = true, flip, color = INK, pack = true, poles = true, opacity = 1}) => {
	const a = walking ? Math.sin(phase) * 22 : 0;
	const bob = walking ? Math.abs(Math.cos(phase)) * 3 : 0;
	return (
		<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={color} opacity={opacity}>
			<g transform={`translate(0 ${-bob})`}>
				<g transform="translate(-4 -60)"><g transform={`rotate(${a})`}><rect x={-6} y={0} width={13} height={62} rx={5} /></g></g>
				<g transform="translate(4 -60)"><g transform={`rotate(${-a})`}><rect x={-6} y={0} width={13} height={62} rx={5} /></g></g>
				{pack && <rect x={-34} y={-122} width={24} height={46} rx={7} />}
				<path d="M -16 -58 L -20 -118 Q -14 -132 0 -133 Q 16 -132 20 -118 L 17 -58 Z" />
				<circle cx={2} cy={-146} r={15} />
				<path d="M -14 -150 Q 2 -170 18 -150 L 18 -140 L -14 -140 Z" />
				<g transform="translate(12 -122)"><g transform={`rotate(${-35 - a * 0.6})`}><rect x={-5} y={0} width={10} height={52} rx={5} /></g></g>
				{poles && <path d={`M ${28 + a * 0.5} -86 L ${44 + a * 0.9} ${bob}`} stroke={color} strokeWidth={3} />}
			</g>
		</g>
	);
};

export const Pine: React.FC<{x: number; y: number; s?: number; fill?: string; snowy?: boolean}> = ({x, y, s = 1, fill = '#0e1a1d', snowy}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-9} y={-70} width={18} height={72} fill="#1d1611" />
		{[0, 1, 2, 3, 4].map((i) => {
			const w = 120 - i * 20, top = -60 - i * 62;
			return (
				<g key={i}>
					<path d={`M ${-w} ${top + 30} L 0 ${top - 70} L ${w} ${top + 30} Z`} fill={fill} />
					{snowy && <path d={`M ${-w * 0.7} ${top + 12} Q 0 ${top - 30} ${w * 0.7} ${top + 12} L ${w * 0.5} ${top + 4} Q 0 ${top - 36} ${-w * 0.5} ${top + 4} Z`} fill={SNOW} opacity={0.75} />}
				</g>
			);
		})}
	</g>
);

export const Label: React.FC<{x: number; y: number; text: string; o?: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; serif?: boolean; spacing?: number; weight?: number}> = ({x, y, text, o = 1, size = 30, color = CREAM, anchor = 'middle', serif, spacing, weight = 600}) => (
	<text x={x} y={y} textAnchor={anchor} fontFamily={serif ? SERIF : SANS} fontSize={size} fill={color} opacity={o} letterSpacing={spacing ?? (serif ? 0 : 4)} fontWeight={serif ? 400 : weight} style={{paintOrder: 'stroke'}} stroke="rgba(0,0,0,0.35)" strokeWidth={serif ? 0 : 3}>
		{text}
	</text>
);

// camera: zoom about (cx,cy) + pan
export const Cam: React.FC<{z?: number; cx?: number; cy?: number; px?: number; py?: number; children: React.ReactNode}> = ({z = 1, cx = W / 2, cy = H / 2, px = 0, py = 0, children}) => (
	<g transform={`translate(${cx - px} ${cy - py}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);

export const Card: React.FC<{x: number; y: number; w: number; h: number; rot?: number; o?: number; fill?: string; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, o = 1, fill = '#ece3cf', children}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
		<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={fill} filter="url(#ps)" />
		{children}
	</g>
);

export const Marker: React.FC<{x: number; y: number; o?: number; color?: string}> = ({x, y, o = 1, color = CREAM}) => (
	<g transform={`translate(${x} ${y})`} opacity={o}>
		<circle r={34} fill="url(#starGlow)" opacity={0.5} />
		<circle r={9} fill={color} stroke={INK} strokeWidth={2} />
	</g>
);
