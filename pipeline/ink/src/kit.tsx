import React, {useMemo} from 'react';
import {interpolate, Easing} from 'remotion';

export const W = 1920, H = 1080;
export const INK = '#141414';
export const SNOW = '#ebe7de';
export const CREAM = '#efe9dc';
export const RED = '#c8321e';
export const AMBER = '#f1dfb4';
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

const G = (id: string, stops: [number, string][]) => (
	<linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c], i) => <stop key={i} offset={o} stopColor={c} />)}</linearGradient>
);

export const Defs: React.FC = () => (
	<defs>
		<radialGradient id="night" cx="0.3" cy="0.12" r="1.1"><stop offset="0" stopColor="#7d7a74" /><stop offset="0.5" stopColor="#3e3c39" /><stop offset="1" stopColor="#151413" /></radialGradient>
		<radialGradient id="storm" cx="0.5" cy="0" r="1.2"><stop offset="0" stopColor="#6c6964" /><stop offset="1" stopColor="#222120" /></radialGradient>
		{G('day', [[0, '#a9a59d'], [1, '#e2ded5']])}
		{G('grey', [[0, '#77736c'], [1, '#c9c5bc']])}
		{G('dawn', [[0, '#1c1b1a'], [0.55, '#4a4642'], [0.85, '#8f8274'], [1, '#c7b49c']])}
		{G('snowfield', [[0, '#d2cec5'], [1, '#efebe3']])}
		{G('nightsnow', [[0, '#cfcbc2'], [1, '#8a8780']])}
		{G('fadeDown', [[0, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,1)']])}
		<mask id="mDown"><rect x={-2000} y={-2000} width={W + 4000} height={H + 4000} fill="url(#fadeDown)" /></mask>
		<radialGradient id="amberGlow"><stop offset="0" stopColor="#fff6e0" stopOpacity="0.95" /><stop offset="0.3" stopColor="#f1dfb4" stopOpacity="0.5" /><stop offset="1" stopColor="#f1dfb4" stopOpacity="0" /></radialGradient>
		<radialGradient id="redGlow"><stop offset="0" stopColor="#ff6a4f" stopOpacity="0.85" /><stop offset="1" stopColor={RED} stopOpacity="0" /></radialGradient>
		<radialGradient id="starGlow"><stop offset="0" stopColor="#ffffff" stopOpacity="1" /><stop offset="0.25" stopColor="#f2efe8" stopOpacity="0.5" /><stop offset="1" stopColor="#f2efe8" stopOpacity="0" /></radialGradient>
		<radialGradient id="fogG"><stop offset="0" stopColor="#ece8e0" stopOpacity="0.6" /><stop offset="1" stopColor="#ece8e0" stopOpacity="0" /></radialGradient>
		<radialGradient id="lampPool"><stop offset="0" stopColor="#efe2c2" stopOpacity="0.35" /><stop offset="1" stopColor="#efe2c2" stopOpacity="0" /></radialGradient>
		<pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="9" stroke={INK} strokeWidth="1.6" /></pattern>
		<pattern id="hatchX" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><line x1="0" y1="0" x2="0" y2="9" stroke={INK} strokeWidth="1.4" /></pattern>
		<pattern id="hatchFine" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><line x1="0" y1="0" x2="0" y2="6" stroke="#2a2a2a" strokeWidth="1" /></pattern>
		<pattern id="hatchLight" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="10" stroke="#8d8a84" strokeWidth="1.2" /></pattern>
		{/* hard paper-cut shadow, no blur (cheap) */}
		<filter id="ps" x="-10%" y="-10%" width="125%" height="125%">
			<feOffset in="SourceAlpha" dx="7" dy="8" result="o" /><feFlood floodColor="#000" floodOpacity="0.5" /><feComposite in2="o" operator="in" result="s" />
			<feMerge><feMergeNode in="s" /><feMergeNode in="SourceGraphic" /></feMerge>
		</filter>
		<filter id="psl" x="-10%" y="-10%" width="125%" height="125%">
			<feOffset in="SourceAlpha" dx="4" dy="5" result="o" /><feFlood floodColor="#000" floodOpacity="0.4" /><feComposite in2="o" operator="in" result="s" />
			<feMerge><feMergeNode in="s" /><feMergeNode in="SourceGraphic" /></feMerge>
		</filter>
	</defs>
);

export const Sky: React.FC<{id: string}> = ({id}) => <rect x={-1200} y={-1200} width={W + 2400} height={H + 2400} fill={`url(#${id})`} />;

export const Snow: React.FC<{f: number; n?: number; wind?: number; seed?: number; speed?: number; color?: string; size?: number}> = ({f, n = 160, wind = 2, seed = 1, speed = 2.2, color = '#f4f1ea', size = 3}) => {
	const pts = useMemo(() => {
		const r = rng(seed);
		return Array.from({length: n}, () => ({x: r() * (W + 900) - 450, y: r() * (H + 200), z: 0.3 + r() * 1.1}));
	}, [n, seed]);
	const sp = speed * 1.6, wd = wind * 1.4;
	return (
		<g stroke={color} strokeLinecap="round">
			{pts.map((d, i) => {
				const y = ((d.y + f * sp * d.z) % (H + 200)) - 100;
				const x = ((((d.x + f * wd * d.z) % (W + 900)) + W + 900) % (W + 900)) - 450;
				return <line key={i} x1={x} y1={y} x2={x - wd * d.z * 2} y2={y - sp * d.z * 2} strokeWidth={(size / 3) * (1.1 + d.z * 2)} opacity={0.25 + d.z * 0.45} />;
			})}
		</g>
	);
};

export const Fog: React.FC<{f: number; y: number; o?: number; seed?: number; w?: number}> = ({f, y, o = 0.4, seed = 1, w = W}) => {
	const pts = useMemo(() => {
		const r = rng(seed);
		return Array.from({length: 6}, (_, i) => ({x: r() * (w + 1200), dy: r() * 80, rx: 380 + r() * 300, ry: 60 + r() * 40, v: 0.6 + i * 0.2}));
	}, [seed, w]);
	return (
		<g opacity={o}>
			{pts.map((p, i) => <ellipse key={i} cx={((p.x + f * p.v) % (w + 1200)) - 600} cy={y + p.dy} rx={p.rx} ry={p.ry} fill="url(#fogG)" />)}
		</g>
	);
};

export const ridgePath = (seed: number, base: number, amp: number, step = 120) => {
	const r = rng(seed);
	let d = `M -1200 ${H + 1200} L -1200 ${base}`;
	for (let x = -1200; x <= W + 1200; x += step) {
		const px = x + r() * step * 0.5, py = base - r() * amp;
		d += ` L ${px} ${py} L ${px + step * 0.25} ${py + 4 + r() * 10}`;
	}
	return d + ` L ${W + 1200} ${base} L ${W + 1200} ${H + 1200} Z`;
};
const greyOf = (fill: string) => fill; // fills are passed grey already by scenes (remapped below)
const remap: Record<string, string> = {
	'#1b2944': '#45433f', '#22324f': '#52504b', '#3f5276': '#d8d4cb', '#a7b6c9': '#9d9992', '#8796ac': '#7b7771', '#d6dde6': '#e6e2d9', '#a8b4c4': '#a29e96',
	'#2f3a52': '#4a4844', '#8592a6': '#87837c', '#dfe5ec': '#ebe7de', '#1d2a45': '#3a3835', '#1d1f33': '#272624', '#6a5a72': '#7d7064', '#121426': '#161515',
	'#0e1a1d': INK, '#2c3b5c': '#3c3a37',
};
export const g = (c: string) => remap[c] ?? c;
export const Ridge: React.FC<{seed: number; base: number; amp: number; fill: string; step?: number; cap?: string}> = ({seed, base, amp, fill, step, cap}) => {
	const d = useMemo(() => ridgePath(seed, base, amp, step), [seed, base, amp, step]);
	return (
		<g>
			<path d={d} fill={g(greyOf(fill))} />
			<path d={d} fill="url(#hatchFine)" opacity={0.28} />
			<path d={d} fill="none" stroke={cap ? g(cap) : INK} strokeWidth={cap ? 4 : 3} strokeLinejoin="round" opacity={0.9} />
		</g>
	);
};

// Ink ridge tent. light: lantern inside (alias glow)
export const Tent: React.FC<{x: number; y: number; s?: number; collapse?: number; cut?: number; glow?: number; canvas?: string; snowCover?: number; rot?: number; people?: boolean; f?: number}> = ({x, y, s = 1, collapse = 0, cut = 0, glow = 0, snowCover = 0, rot = 0, people = true, f = 0}) => {
	const ry = -122 + 92 * collapse;
	const ly = -118 + 10 * collapse;
	const body = `M -170 0 L -128 ${ly} L 130 ${ry} L 172 0 Z`;
	const lit = glow;
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
			{lit > 0 && <ellipse cx={0} cy={-50} rx={420} ry={300} fill="url(#amberGlow)" opacity={0.7 * lit} />}
			<path d={body} fill="#3a3833" />
			<path d={body} fill="#e9d7ad" opacity={lit} />
			{lit > 0 && people && collapse < 0.2 && (
				<g fill="#3d3424" opacity={0.55 * lit}>
					{[-80, -20, 45].map((sx, i) => (
						<g key={i} transform={`translate(${sx + Math.sin(f * 0.03 + i * 2) * 4} -6)`}>
							<ellipse cx={0} cy={-66} rx={13} ry={15} />
							<path d="M -24 0 Q -26 -40 -10 -50 L 10 -50 Q 26 -40 24 0 Z" />
						</g>
					))}
				</g>
			)}
			{lit < 1 && <path d={body} fill="url(#hatchLight)" opacity={0.6 * (1 - lit)} />}
			<path d={`M -128 ${ly} L 130 ${ry}`} stroke={INK} strokeWidth={7} />
			<path d={body} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
			{[-90, -30, 30, 90].map((sx, i) => <path key={i} d={`M ${sx} ${ly + (ry - ly) * ((sx + 128) / 258)} L ${sx * 1.2} -4`} stroke={INK} strokeWidth={1.5} opacity={0.5} />)}
			<path d={`M -170 0 L -230 18 M 172 0 L 236 20 M -128 ${ly} L -200 6 M 130 ${ry} L 206 8`} stroke={INK} strokeWidth={2} />
			{cut > 0 && (
				<g>
					<ellipse cx={58} cy={-60} rx={120 * cut} ry={90 * cut} fill="url(#redGlow)" opacity={0.55} />
					<path d="M 46 -104 L 60 -74 L 52 -46 L 70 -12" stroke="#fff3dc" strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray="130" strokeDashoffset={130 * (1 - cut)} opacity={0.9} />
					<path d="M 46 -104 L 60 -74 L 52 -46 L 70 -12" stroke={RED} strokeWidth={4.5} fill="none" strokeLinecap="round" strokeDasharray="130" strokeDashoffset={130 * (1 - cut)} />
				</g>
			)}
			{snowCover > 0 && (
				<g opacity={snowCover}>
					<path d={`M 10 ${ry * 0.3} Q 110 ${ry - 34} 230 -8 L 230 6 L 0 6 Z`} fill={SNOW} />
					<path d={`M 10 ${ry * 0.3} Q 110 ${ry - 34} 230 -8`} fill="none" stroke={INK} strokeWidth={4} />
				</g>
			)}
		</g>
	);
};

// Gorey-like hiker
export const Hiker: React.FC<{x: number; y: number; s?: number; phase?: number; walking?: boolean; flip?: boolean; color?: string; pack?: boolean; poles?: boolean; opacity?: number; lean?: number; f?: number}> = ({x, y, s = 1, phase = 0, walking = true, flip, color = INK, pack = true, poles = true, opacity = 1, lean = 4, f = 0}) => {
	const a = walking ? Math.sin(phase) * 24 : 0;
	const bob = walking ? Math.abs(Math.cos(phase)) * 4 : 0;
	const sc = Math.sin(f * 0.35 + phase) * 9;
	const k = 0.78; // scale to roughly match old 150px height
	return (
		<g transform={`translate(${x} ${y}) scale(${(flip ? -s : s) * k} ${s * k})`} opacity={opacity}>
			<g transform={`rotate(${walking ? lean : 0}) translate(0 ${-bob})`} fill={color}>
				<g transform="translate(-3 -78)"><g transform={`rotate(${a})`}><path d="M -5 0 L 5 0 L 4 78 L 14 82 L -5 82 Z" /></g></g>
				<g transform="translate(3 -78)"><g transform={`rotate(${-a})`}><path d="M -5 0 L 5 0 L 4 78 L 14 82 L -5 82 Z" /></g></g>
				{pack && <path d="M -44 -160 Q -50 -120 -38 -92 L -18 -96 L -16 -158 Z" />}
				<path d="M -20 -70 Q -24 -140 -14 -168 Q 0 -178 14 -168 Q 24 -140 20 -70 Q 0 -62 -20 -70 Z" />
				<ellipse cx={2} cy={-186} rx={15} ry={18} />
				<path d="M -15 -192 Q 2 -222 18 -192 Z" />
				<path d={`M -6 -170 Q -40 ${-172 + sc * 0.4} -74 ${-162 + sc} Q -58 ${-178 + sc * 0.6} -8 -178 Z`} />
				<path d={`M 14 -150 Q 30 ${-118 + a * 0.3} 26 -92`} stroke={color} strokeWidth={9} strokeLinecap="round" fill="none" />
				{poles && <path d={`M ${26 + a * 0.3} -96 L ${44 + a * 0.9} ${bob + 2}`} stroke={color} strokeWidth={3} />}
			</g>
		</g>
	);
};

export const Pine: React.FC<{x: number; y: number; s?: number; fill?: string; snowy?: boolean}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-7} y={-60} width={14} height={62} fill={INK} />
		{[0, 1, 2, 3, 4, 5].map((i) => {
			const w = 110 - i * 16, top = -40 - i * 52;
			return (
				<g key={i}>
					<path d={`M ${-w} ${top + 26} Q ${-w * 0.3} ${top - 10} 0 ${top - 62} Q ${w * 0.3} ${top - 10} ${w} ${top + 26} Q 0 ${top + 6} ${-w} ${top + 26} Z`} fill={INK} />
					<path d={`M ${-w * 0.75} ${top + 14} Q 0 ${top - 18} ${w * 0.75} ${top + 14} Q 0 ${top - 2} ${-w * 0.75} ${top + 14} Z`} fill="#f2efe8" />
				</g>
			);
		})}
	</g>
);

export const DeadTree: React.FC<{x: number; y: number; s?: number; seed?: number; sway?: number}> = ({x, y, s = 1, seed = 1, sway = 0}) => {
	const segs = useMemo(() => {
		const r = rng(seed);
		const out: {x1: number; y1: number; x2: number; y2: number; w: number; d: number}[] = [];
		const grow = (x1: number, y1: number, ang: number, len: number, w: number, d: number) => {
			if (d > 6 || len < 8) return;
			const x2 = x1 + Math.cos(ang) * len, y2 = y1 + Math.sin(ang) * len;
			out.push({x1, y1, x2, y2, w, d});
			const n = d < 2 ? 2 : 1 + Math.floor(r() * 2.6);
			for (let i = 0; i < n; i++) grow(x2, y2, ang + (r() - 0.5) * 1.3, len * (0.62 + r() * 0.2), w * 0.66, d + 1);
		};
		grow(0, 0, -Math.PI / 2 + (r() - 0.5) * 0.15, 120, 16, 0);
		return out;
	}, [seed]);
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeLinecap="round" fill="none">
			{segs.map((q, i) => {
				const k = q.d * q.d * sway * 0.6;
				return <path key={i} d={`M ${q.x1 + (q.d ? k * 0.6 : 0)} ${q.y1} Q ${(q.x1 + q.x2) / 2 + k} ${(q.y1 + q.y2) / 2} ${q.x2 + k * 1.2} ${q.y2}`} strokeWidth={Math.max(1.2, q.w)} />;
			})}
		</g>
	);
};

export const Label: React.FC<{x: number; y: number; text: string; o?: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end'; serif?: boolean; spacing?: number; weight?: number}> = ({x, y, text, o = 1, size = 30, color = CREAM, anchor = 'middle', serif, spacing, weight = 600}) => (
	<text x={x} y={y} textAnchor={anchor} fontFamily={serif ? SERIF : SANS} fontSize={size} fill={g(color)} opacity={o} letterSpacing={spacing ?? (serif ? 0 : 4)} fontWeight={serif ? 400 : weight} style={{paintOrder: 'stroke'}} stroke="rgba(0,0,0,0.55)" strokeWidth={serif ? 0 : 4}>
		{text}
	</text>
);

export const Cam: React.FC<{z?: number; cx?: number; cy?: number; px?: number; py?: number; children: React.ReactNode}> = ({z = 1, cx = W / 2, cy = H / 2, px = 0, py = 0, children}) => (
	<g transform={`translate(${cx - px} ${cy - py}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);

export const Card: React.FC<{x: number; y: number; w: number; h: number; rot?: number; o?: number; fill?: string; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, o = 1, fill = '#e8e2d4', children}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
		<rect x={-w / 2 + 9} y={-h / 2 + 11} width={w} height={h} rx={3} fill="#000" opacity={0.45} />
		<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={3} fill={fill === '#ece3cf' || fill === '#e9e0c9' ? '#e8e2d4' : fill} stroke={INK} strokeWidth={3} />
		<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={3} fill="url(#hatchLight)" opacity={0.08} />
		{children}
	</g>
);

export const Marker: React.FC<{x: number; y: number; o?: number; color?: string}> = ({x, y, o = 1}) => (
	<g transform={`translate(${x} ${y})`} opacity={o}>
		<circle r={30} fill="url(#starGlow)" opacity={0.45} />
		<path d="M 0 -26 L 0 6 M -10 -16 L 10 -16" stroke={INK} strokeWidth={4} />
		<circle cy={-30} r={5} fill={RED} />
	</g>
);

// Contact shadow: flat dark ellipse under anything standing on ground/deck/water (STYLE.md "Grounding"). No blur.
export const ContactShadow: React.FC<{x: number; y: number; w: number; h?: number; o?: number}> = ({x, y, w, h, o = 0.45}) => (
	<g opacity={o}>
		<ellipse cx={x + w * 0.04} cy={y} rx={w / 2} ry={h ?? Math.max(4, w * 0.07)} fill="#000" opacity={0.55} />
		<ellipse cx={x + w * 0.02} cy={y} rx={w * 0.32} ry={(h ?? Math.max(4, w * 0.07)) * 0.6} fill="#000" />
	</g>
);
