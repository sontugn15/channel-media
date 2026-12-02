import React, {useMemo} from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';

export const W = 1920, H = 1080;
export const INK = '#111111';
export const PAPER = '#e9e4d8';
export const RED = '#c8321e';
const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const ip = (f: number, a: number[], b: number[], e = false) =>
	interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', ...(e ? {easing: ease} : {})});
export const rng = (seed: number) => () => {
	seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
	let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const InkDefs: React.FC = () => (
	<defs>
		<filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
			<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n" />
			<feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
		</filter>
		<filter id="roughBig" x="-5%" y="-5%" width="110%" height="110%">
			<feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="9" result="n" />
			<feDisplacementMap in="SourceGraphic" in2="n" scale="14" />
		</filter>
		<filter id="soft"><feGaussianBlur stdDeviation="18" /></filter>
		<filter id="soft4"><feGaussianBlur stdDeviation="4" /></filter>
		<pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
			<line x1="0" y1="0" x2="0" y2="9" stroke={INK} strokeWidth="1.6" />
		</pattern>
		<pattern id="hatchX" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
			<line x1="0" y1="0" x2="0" y2="9" stroke={INK} strokeWidth="1.4" />
		</pattern>
		<pattern id="hatchFine" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
			<line x1="0" y1="0" x2="0" y2="6" stroke="#2a2a2a" strokeWidth="1" />
		</pattern>
		<linearGradient id="fadeDown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity="1" /></linearGradient>
		<mask id="mDown"><rect x={-500} y={-500} width={W + 1000} height={H + 1000} fill="url(#fadeDown)" /></mask>
		<radialGradient id="inkSky" cx="0.3" cy="0.15" r="1.1"><stop offset="0" stopColor="#8f8c86" /><stop offset="0.5" stopColor="#4a4845" /><stop offset="1" stopColor="#1b1a19" /></radialGradient>
		<linearGradient id="snowShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9d5cc" /><stop offset="1" stopColor="#8c8a85" /></linearGradient>
		<radialGradient id="lamp"><stop offset="0" stopColor="#fff6e0" stopOpacity="1" /><stop offset="0.25" stopColor="#f3dfb5" stopOpacity="0.55" /><stop offset="1" stopColor="#f3dfb5" stopOpacity="0" /></radialGradient>
		<radialGradient id="moonHalo"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
		<radialGradient id="redHalo"><stop offset="0" stopColor="#ff6a4f" stopOpacity="0.8" /><stop offset="1" stopColor={RED} stopOpacity="0" /></radialGradient>
	</defs>
);

// Recursive dead tree, ink strokes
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
			{segs.map((g, i) => {
				const k = g.d * g.d * sway * 0.6;
				return <path key={i} d={`M ${g.x1 + (g.d ? k * 0.6 : 0)} ${g.y1} Q ${(g.x1 + g.x2) / 2 + k} ${(g.y1 + g.y2) / 2} ${g.x2 + k * 1.2} ${g.y2}`} strokeWidth={Math.max(1.2, g.w)} />;
			})}
		</g>
	);
};

export const InkPine: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-6} y={-60} width={12} height={62} fill={INK} />
		{[0, 1, 2, 3, 4, 5].map((i) => {
			const w = 100 - i * 15, top = -40 - i * 50;
			return (
				<g key={i}>
					<path d={`M ${-w} ${top + 26} Q ${-w * 0.3} ${top - 10} 0 ${top - 62} Q ${w * 0.3} ${top - 10} ${w} ${top + 26} Q 0 ${top + 6} ${-w} ${top + 26} Z`} fill={INK} />
					<path d={`M ${-w * 0.75} ${top + 14} Q 0 ${top - 18} ${w * 0.75} ${top + 14} Q 0 ${top - 2} ${-w * 0.75} ${top + 14} Z`} fill="#f2efe8" />
				</g>
			);
		})}
	</g>
);

// Gorey-style hiker: tall, thin, scarf. lean = into wind. phase walk.
export const InkHiker: React.FC<{x: number; y: number; s?: number; phase?: number; lean?: number; f?: number; flip?: boolean; walking?: boolean; o?: number}> = ({x, y, s = 1, phase = 0, lean = 8, f = 0, flip, walking = true, o = 1}) => {
	const a = walking ? Math.sin(phase) * 24 : 0;
	const bob = walking ? Math.abs(Math.cos(phase)) * 4 : 0;
	const sc = Math.sin(f * 0.35 + phase) * 10;
	return (
		<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
			<g transform={`rotate(${lean}) translate(0 ${-bob})`}>
				<g transform="translate(-3 -78)"><g transform={`rotate(${a})`}><path d="M -5 0 L 5 0 L 4 78 L 14 82 L -5 82 Z" fill={INK} /></g></g>
				<g transform="translate(3 -78)"><g transform={`rotate(${-a})`}><path d="M -5 0 L 5 0 L 4 78 L 14 82 L -5 82 Z" fill={INK} /></g></g>
				<path d="M -20 -70 Q -24 -140 -14 -168 Q 0 -178 14 -168 Q 24 -140 20 -70 Q 0 -62 -20 -70 Z" fill={INK} />
				<path d="M -16 -150 Q -34 -120 -30 -90" stroke={INK} strokeWidth={10} strokeLinecap="round" fill="none" />
				<ellipse cx={2} cy={-186} rx={15} ry={18} fill={INK} />
				<path d="M -15 -192 Q 2 -222 18 -192 Z" fill={INK} />
				<path d={`M -6 -168 Q -40 ${-170 + sc * 0.4} -78 ${-160 + sc} Q -60 ${-176 + sc * 0.6} -8 -176 Z`} fill={INK} />
				<path d={`M 14 -150 Q 30 ${-118 + a * 0.3} 26 -92`} stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none" />
			</g>
		</g>
	);
};

export const InkSnow: React.FC<{f: number; n?: number; wind?: number; seed?: number; speed?: number; o?: number}> = ({f, n = 220, wind = 7, seed = 3, speed = 5, o = 0.85}) => {
	const pts = useMemo(() => {
		const r = rng(seed);
		return Array.from({length: n}, () => ({x: r() * (W + 900) - 450, y: r() * (H + 200), z: 0.3 + r() * 1.1}));
	}, [n, seed]);
	return (
		<g stroke="#f4f1ea" strokeLinecap="round" opacity={o}>
			{pts.map((d, i) => {
				const y = ((d.y + f * speed * d.z) % (H + 200)) - 100;
				const x = ((((d.x + f * wind * d.z) % (W + 900)) + W + 900) % (W + 900)) - 450;
				return <line key={i} x1={x} y1={y} x2={x - wind * d.z * 2.2} y2={y - speed * d.z * 2.2} strokeWidth={1.2 + d.z * 2.2} opacity={0.3 + d.z * 0.5} />;
			})}
		</g>
	);
};

export const FilmLayer: React.FC = () => {
	const f = useCurrentFrame();
	const g = Math.floor(f / 2) % 4;
	const x = (g * 137) % 300, y = (g * 211) % 200;
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.72) 100%)'}} />
			<Img src={staticFile('grain.png')} style={{position: 'absolute', left: -x, top: -y, width: W + 300, height: H + 200, opacity: 0.11, mixBlendMode: 'overlay'}} />
		</AbsoluteFill>
	);
};
