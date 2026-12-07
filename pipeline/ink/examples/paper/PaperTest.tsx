import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {W, H, PC, SERIF, SANS, ip, pop, PaperDefs, Card, Hinge, stripPath, blobPath} from '../../src/paper';

// Test shot: the Mary Celeste drifting at night, as ink printed on cut cardstock.
const sail = (x0: number, x1: number, y: number, h: number) =>
	`M ${x0} ${y} L ${x1} ${y} Q ${x1 + 10} ${y + h / 2} ${x1 - 6} ${y + h} L ${x0 + 6} ${y + h} Q ${x0 - 10} ${y + h / 2} ${x0} ${y} Z`;

const Ship: React.FC<{f: number}> = ({f}) => {
	const sway = Math.sin(f * 0.045) * 1.4;
	const kHull = pop(f, 8), kMast = pop(f, 16);
	return (
		<g transform={`rotate(${sway} 0 40)`}>
			{/* masts */}
			<Hinge base={-10} k={kMast}>
				<Card d="M -95 -10 L -85 -10 L -86 -450 L -94 -450 Z" fill={PC.deep} small />
				<Card d="M 118 -10 L 128 -10 L 127 -480 L 119 -480 Z" fill={PC.deep} small />
			</Hinge>
			{/* sails, staggered pops */}
			<Hinge base={-60} k={pop(f, 22)}>
				<Card d="M -96 -410 L -250 -340 Q -272 -190 -282 -50 L -96 -60 Z" fill={PC.cream}
					print={<><rect x={-200} y={-420} width={120} height={380} fill="url(#pHatchFine)" opacity={0.35} /><path d="M -96 -300 L -262 -280 M -96 -190 L -272 -170" stroke={PC.stone} strokeWidth={2} /></>} />
			</Hinge>
			{[[-350, 160, 70, 26], [-268, 200, 78, 30], [-178, 236, 86, 34]].map(([y, w, h, s], i) => (
				<Hinge key={i} base={y + h} x={123} k={pop(f, s)}>
					<Card d={sail(123 - w / 2, 123 + w / 2, y, h)} fill={i === 0 ? PC.card : PC.cream}
						print={<><rect x={123 + w * 0.12} y={y} width={w} height={h} fill="url(#pHatchFine)" opacity={0.3} /><line x1={123 - w / 2} y1={y + h * 0.45} x2={123 + w / 2} y2={y + h * 0.45} stroke={PC.stone} strokeWidth={2} /></>} />
					<rect x={123 - w / 2 - 8} y={y - 5} width={w + 16} height={7} fill={PC.deep} />
				</Hinge>
			))}
			<Hinge base={-40} k={pop(f, 38)}>
				<Card d="M 132 -440 L 410 -60 L 185 -42 Z" fill={PC.card} print={<rect x={250} y={-300} width={200} height={300} fill="url(#pHatchFine)" opacity={0.3} />} />
			</Hinge>
			{/* hull */}
			<Hinge base={50} k={kHull}>
				<Card d="M -268 -14 L 252 -14 Q 304 -16 326 -56 L 306 8 Q 274 50 212 56 L -222 56 Q -262 46 -272 10 Z" fill={PC.deep}
					print={<><path d="M -268 8 L 316 8" stroke={PC.umber} strokeWidth={3} /><rect x={-300} y={-20} width={700} height={90} fill="url(#pHatch)" opacity={0.25} />
						{[-200, -140, -80, -20, 40, 100, 160].map((x) => <rect key={x} x={x} y={-6} width={16} height={9} fill={PC.umber} />)}</>} />
				{/* the missing boat: an empty place over the main hatch, outlined in red */}
				<path d="M -60 -16 L 40 -16 Q 32 -34 14 -36 L -46 -36 Q -64 -32 -60 -16 Z" fill="none" stroke={PC.red} strokeWidth={3.5} strokeDasharray="9 6" opacity={ip(f, [150, 165], [0, 1])} />
				{/* stern lantern */}
				<circle cx={-238} cy={-30} r={110} fill="url(#lampGlow)" opacity={0.55 + 0.08 * Math.sin(f * 0.08)} />
				<Card d="M -246 -42 L -230 -42 L -230 -22 L -246 -22 Z" fill={PC.amber} small />
			</Hinge>
		</g>
	);
};

export const PaperTest: React.FC = () => {
	const f = useCurrentFrame();
	const z = ip(f, [0, 300], [1.0, 1.07]);
	const waves = [
		{y: 640, fill: PC.dusk, amp: 10, wl: 150, sp: 0.25, ph: 0, t: 2},
		{y: 768, fill: PC.umber, amp: 14, wl: 190, sp: 0.4, ph: 1, t: 4},
		{y: 845, fill: PC.night, amp: 18, wl: 240, sp: 0.6, ph: 2, t: 6},
		{y: 940, fill: PC.deep, amp: 24, wl: 300, sp: 0.9, ph: 3, t: 8},
	];
	return (
		<AbsoluteFill style={{background: PC.deep}}>
			<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
				<PaperDefs />
				<g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-W / 2} ${-H / 2})`}>
					{/* sky sheet */}
					<Card d={`M -100 -100 L ${W + 100} -100 L ${W + 100} ${H} L -100 ${H} Z`} fill={PC.night} shadow={false} />
					{/* moon disc and two cloud cards */}
					<g transform={`translate(${ip(f, [0, 300], [0, -20])} 0)`}>
						<Card d="M 1560 170 m -70 0 a 70 70 0 1 0 140 0 a 70 70 0 1 0 -140 0" fill={PC.cream} print={<circle cx={1585} cy={185} r={60} fill="url(#pHatchFine)" opacity={0.25} />} />
						<Card d={blobPath(1180, 1820, 225, 70, 18, 90)} fill={PC.dusk} small />
					</g>
					<g transform={`translate(${ip(f, [0, 300], [0, 30])} 0)`}>
						<Card d={blobPath(-120, 700, 300, 80, 22, 110)} fill={PC.umber} small hatch={0.15} />
					</g>
					{/* sea strips behind the ship */}
					{waves.slice(0, 1).map((w, i) => (
						<g key={i} transform={`translate(${Math.sin(f * 0.03 + w.ph) * 20} ${Math.sin(f * 0.05 + w.ph) * 3})`}>
							<Card d={stripPath(-200, W + 200, w.y, H + 50, w.amp, w.wl, w.ph)} fill={w.fill} hatch={0.12} />
						</g>
					))}
					<g transform={`translate(900 ${712 + Math.sin(f * 0.05) * 5}) scale(1.12)`}><Ship f={f} /></g>
					{/* sea strips in front of the ship, staggered pops, bobbing */}
					{waves.slice(1).map((w, i) => (
						<Hinge key={i} base={H + 50} k={pop(f, w.t)}>
							<g transform={`translate(${Math.sin(f * 0.03 * (1 + i * 0.3) + w.ph) * 30} ${Math.sin(f * 0.05 + w.ph) * (4 + i * 2)})`}>
								<Card d={stripPath(-200, W + 200, w.y, H + 50, w.amp, w.wl, w.ph)} fill={w.fill} hatch={0.1 + i * 0.05} />
							</g>
						</Hinge>
					))}
					{/* tissue fog drifting between the strips (no shadow, see-through) */}
					{[0, 1].map((i) => (
						<path key={i} d={stripPath(-300, W + 300, 690 + i * 70, 760 + i * 70, 16, 260, i)} fill={PC.cream} opacity={0.13}
							transform={`translate(${((f * (0.8 + i * 0.5)) % 260) - 130} 0)`} />
					))}
					{/* date tag card pops up */}
					<Hinge base={250} x={260} k={pop(f, 60)}>
						<Card d="M 120 160 L 400 160 L 400 250 L 120 250 Z" fill={PC.cream} print={<>
							<text x={260} y={205} textAnchor="middle" fontFamily={SANS} fontSize={24} letterSpacing={6} fill={PC.ink}>DECEMBER 1872</text>
							<text x={260} y={236} textAnchor="middle" fontFamily={SERIF} fontSize={26} fill={PC.red}>no one aboard</text></>} />
					</Hinge>
				</g>
			</svg>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(20,12,6,0.55) 100%)'}} />
			<Img src={staticFile('paper.png')} style={{position: 'absolute', width: W, height: H, opacity: 0.16, mixBlendMode: 'multiply', objectFit: 'cover'}} />
			<Img src={staticFile('grain.png')} style={{position: 'absolute', width: W, height: H, opacity: 0.05, mixBlendMode: 'overlay'}} />
		</AbsoluteFill>
	);
};
