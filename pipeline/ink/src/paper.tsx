import React from 'react';
import {staticFile, Easing, interpolate} from 'remotion';

// Paper-cut kit: ink printed on cut cardstock. Every piece is a flat card with a dark cut edge, a pale lip on the
// lit side (light from the upper left), a soft warm shadow on whatever lies behind it, and visible paper fibre.
// Pieces stand up on hinges (pop), rising fast with a small overshoot. Tilt-shift blur is added in post (ffmpeg).
export const W = 1920, H = 1080;
export const PC = {
	cream: '#e8dcc2', card: '#d6c9ad', stone: '#b3a68c', dusk: '#8a7f6d', umber: '#5e5446', night: '#3b342c', deep: '#26211c',
	ink: '#2a221b', edge: '#33261b', lip: '#f6ecd6', shadow: '#1c130b', red: '#b23a26', amber: '#f2d49a',
};
export const SERIF = 'Cardo, Georgia, serif';
export const SANS = '"DM Sans", sans-serif';
export const ip = (f: number, a: number[], b: number[], e = false) =>
	interpolate(f, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', ...(e ? {easing: Easing.bezier(0.45, 0, 0.25, 1)} : {})});

// Spring for a hinge: 0 -> 1 in ~0.25 s, ~10 % overshoot, a 2-cycle quiver, still by ~1 s (frames at 30 fps)
export const pop = (f: number, start: number) => {
	const t = (f - start) / 30;
	if (t <= 0) return 0;
	if (t < 0.25) return Easing.out(Easing.cubic)(t / 0.25) * 1.1;
	const k = t - 0.25;
	return 1 + 0.1 * Math.exp(-k * 5) * Math.cos(k * 2 * Math.PI * 2.2);
};

export const PaperDefs: React.FC = () => (
	<defs>
		<pattern id="fibre" width={512} height={512} patternUnits="userSpaceOnUse">
			<image href={staticFile('paper.png')} width={512} height={512} />
		</pattern>
		{/* soft layered shadow: small blur, offset down-right, warm dark */}
		<filter id="cardShadow" x="-20%" y="-20%" width="150%" height="160%">
			<feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b" />
			<feOffset in="b" dx="10" dy="12" result="o" />
			<feFlood floodColor={PC.shadow} floodOpacity="0.55" />
			<feComposite in2="o" operator="in" result="s" />
			<feMerge><feMergeNode in="s" /><feMergeNode in="SourceGraphic" /></feMerge>
		</filter>
		<filter id="cardShadowS" x="-20%" y="-20%" width="150%" height="160%">
			<feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b" />
			<feOffset in="b" dx="4" dy="5" result="o" />
			<feFlood floodColor={PC.shadow} floodOpacity="0.5" />
			<feComposite in2="o" operator="in" result="s" />
			<feMerge><feMergeNode in="s" /><feMergeNode in="SourceGraphic" /></feMerge>
		</filter>
		<pattern id="pHatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="10" stroke={PC.ink} strokeWidth="1.6" /></pattern>
		<pattern id="pHatchFine" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><line x1="0" y1="0" x2="0" y2="7" stroke={PC.ink} strokeWidth="1" /></pattern>
		<radialGradient id="lampGlow"><stop offset="0" stopColor="#fff3d6" stopOpacity="0.95" /><stop offset="0.3" stopColor={PC.amber} stopOpacity="0.45" /><stop offset="1" stopColor={PC.amber} stopOpacity="0" /></radialGradient>
	</defs>
);

let uid = 0;
// A cut card. d = silhouette path. print = ink printed on it (clipped to the card). small = lighter shadow.
export const Card: React.FC<{d: string; fill: string; print?: React.ReactNode; small?: boolean; shadow?: boolean; hatch?: number; o?: number; id?: string}> = ({d, fill, print, small, shadow = true, hatch = 0, o = 1, id}) => {
	const cid = React.useMemo(() => id ?? `c${uid++}`, [id]);
	const sh = small ? [[2, 3, 0.22], [4, 6, 0.16], [6, 8, 0.1]] : [[4, 5, 0.2], [8, 10, 0.14], [13, 16, 0.08]];
	return (
		<g opacity={o}>
			{/* soft shadow without blur filters: three offset copies, fading (cheap to render) */}
			{shadow && sh.map(([dx, dy, a], i) => <path key={i} d={d} fill={PC.shadow} opacity={a} transform={`translate(${dx} ${dy})`} />)}
			<clipPath id={cid}><path d={d} /></clipPath>
			<path d={d} fill={fill} />
			{(hatch > 0 || print) && (
				<g clipPath={`url(#${cid})`}>
					{hatch > 0 && <path d={d} fill="url(#pHatchFine)" opacity={hatch} />}
					{print}
				</g>
			)}
			{/* pale lip on the lit (upper-left) edges, then the dark cut edge */}
			<path d={d} fill="none" stroke={PC.lip} strokeWidth={2} opacity={0.4} transform="translate(1.5 1.5)" clipPath={`url(#${cid})`} />
			<path d={d} fill="none" stroke={PC.edge} strokeWidth={2.2} strokeLinejoin="round" />
		</g>
	);
};

// Hinged group: rises from its base line (y = base) like a pop-up flap
export const Hinge: React.FC<{base: number; x?: number; k: number; children: React.ReactNode}> = ({base, x = 0, k, children}) => (
	<g transform={`translate(${x} ${base}) scale(1 ${Math.max(0.001, k)}) translate(${-x} ${-base})`}>{children}</g>
);

// Scalloped horizontal strip (waves, drifts, hills): top edge wavy, fills down to y1
export const stripPath = (x0: number, x1: number, y: number, y1: number, amp: number, wl: number, phase = 0) => {
	let d = `M ${x0} ${y1} L ${x0} ${y}`;
	for (let x = x0; x < x1; x += wl) d += ` q ${wl / 4} ${-amp + Math.sin(x * 0.013 + phase) * amp * 0.3} ${wl / 2} 0 t ${wl / 2} 0`;
	return d + ` L ${x1} ${y1} Z`;
};

// Closed cloud / bush card: scalloped top, gently wavy bottom
export const blobPath = (x0: number, x1: number, y: number, h: number, amp: number, wl: number) => {
	let d = `M ${x0} ${y + h * 0.5}`;
	for (let x = x0; x < x1; x += wl) d += ` q ${wl / 2} ${-amp * 2} ${wl} 0`;
	d += ` L ${x1} ${y + h}`;
	for (let x = x1; x > x0; x -= wl * 1.6) d += ` q ${-wl * 0.8} ${amp * 0.6} ${-wl * 1.6} 0`;
	return d + ' Z';
};
