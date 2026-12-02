import React from 'react';
import {W, H, INK, SNOW, CREAM, RED, AMBER, SERIF, SANS, ip, rng, Sky, Snow, Ridge, Tent, Hiker, Pine, Label, Cam, Card, Marker} from './kit';

type P = {f: number; D: number};
const slopeY = (x: number) => 620 + (x / W) * 360; // open-scene slope

// ---------- 1. cold open ----------
export const Open: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const glow = p < 0.5 ? 0.85 + 0.15 * Math.sin(f * 0.4) * Math.sin(f * 0.13) : ip(p, [0.5, 0.56], [1, 0]);
	const cut = ip(p, [0.36, 0.5], [0, 1]);
	return (
		<Cam z={1 + 0.16 * ip(p, [0, 1], [0, 1], true)} cx={900} cy={760}>
			<Sky id="night" />
			<Ridge seed={3} base={560} amp={170} fill="#1b2944" cap="#3f5276" />
			<Ridge seed={8} base={640} amp={90} fill="#22324f" />
			<path d={`M -400 ${slopeY(-400)} L ${W + 400} ${slopeY(W + 400)} L ${W + 400} ${H + 300} L -400 ${H + 300} Z`} fill="url(#nightsnow)" filter="url(#ps)" />
			<rect x={820} y={slopeY(820) - 2} width={190} height={14} fill="#3a4a66" />
			<Tent x={900} y={slopeY(820) + 2} s={0.55} glow={glow} cut={cut} canvas="#8e8470" />
			{[0, 1, 2].map((i) => {
				const t = ip(p, [0.56 + i * 0.06, 1], [0, 1]);
				if (t <= 0) return null;
				const x = 960 + t * 520 + i * 10;
				return <Hiker key={i} x={x} y={slopeY(x) + 4} s={0.42} phase={f * 0.18 + i} pack={false} poles={false} color="#0a0f1a" opacity={ip(t, [0, 0.1], [0, 1])} />;
			})}
			<Snow f={f} n={230} wind={5} speed={3.2} seed={2} />
		</Cam>
	);
};

// ---------- 2. thesis ----------
export const Thesis: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const pulse = 0.85 + 0.15 * Math.sin(f * 0.12);
	return (
		<>
			<Sky id="night" />
			<Cam z={1 + 0.06 * p} cx={W / 2} cy={700}>
				<Tent x={W / 2 - 60} y={1010} s={3.1} cut={1} canvas="#7b7462" />
				<circle cx={W / 2 + 110} cy={840} r={260 * pulse} fill="url(#redGlow)" opacity={0.35} />
			</Cam>
			<rect width={W} height={H} fill="#050810" opacity={0.35} />
			<Label x={W / 2} y={250} text="THE CUT" serif size={150} o={ip(p, [0.08, 0.2], [0, 1])} />
			<Label x={W / 2} y={320} text="NOT PROOF OF A MONSTER · THE BEST CLUE WE HAVE" size={28} o={ip(p, [0.3, 0.42], [0, 1])} color="#cdbfa3" />
			<Snow f={f} n={90} wind={3} speed={2} seed={5} />
		</>
	);
};

// ---------- 3. the group ----------
const Train: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => (
	<g transform={`translate(${x} ${y})`} filter="url(#ps)">
		{[0, 1, 2, 3].map((i) => (
			<g key={i} transform={`translate(${-230 - i * 205} 0)`}>
				<rect x={0} y={-80} width={195} height={70} rx={6} fill="#3a2f2a" />
				{[20, 65, 110, 155].map((wx) => <rect key={wx} x={wx} y={-66} width={26} height={22} fill="#f3d79a" opacity={0.85} />)}
				<circle cx={40} cy={-6} r={12} fill={INK} /><circle cx={155} cy={-6} r={12} fill={INK} />
			</g>
		))}
		<rect x={-20} y={-100} width={200} height={90} rx={8} fill="#2a2120" />
		<rect x={120} y={-140} width={34} height={44} fill="#2a2120" />
		<rect x={-20} y={-122} width={70} height={30} fill="#2a2120" />
		<circle cx={20} cy={-6} r={16} fill={INK} /><circle cx={80} cy={-6} r={16} fill={INK} /><circle cx={140} cy={-6} r={16} fill={INK} />
		{[0, 1, 2, 3, 4].map((i) => {
			const k = ((f * 0.02 + i * 0.2) % 1);
			return <circle key={i} cx={137 - k * 260} cy={-150 - k * 90} r={18 + k * 45} fill="#e9edf3" opacity={0.65 * (1 - k)} />;
		})}
	</g>
);
export const Group: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const tx = ip(p, [0, 0.55], [-200, 1500], true);
	const r = rng(7);
	return (
		<>
			<Sky id="day" />
			<Ridge seed={21} base={600} amp={110} fill="#a7b6c9" />
			<g fill="#6f7f95">
				{Array.from({length: 18}, (_, i) => {
					const h = 60 + r() * 120;
					return <rect key={i} x={40 + i * 46} y={620 - h} width={38} height={h} />;
				})}
				<rect x={300} y={430} width={14} height={80} /><rect x={520} y={460} width={12} height={60} />
			</g>
			<rect x={-50} y={620} width={W + 100} height={500} fill="url(#snowfield)" />
			<rect x={-50} y={700} width={W + 100} height={8} fill="#5b5049" />
			<Train x={tx} y={700} f={f} />
			<Label x={W / 2} y={150} text="SVERDLOVSK · 23 JANUARY 1959" size={40} color={INK} o={ip(p, [0.03, 0.12], [0, 1])} />
			<g opacity={ip(p, [0.5, 0.58], [0, 1])}>
				<rect x={0} y={730} width={W} height={350} fill="#0d1526" opacity={0.85} />
				{Array.from({length: 10}, (_, i) => (
					<Hiker key={i} x={300 + i * 112} y={925} s={0.85} walking={false} color={i === 0 ? CREAM : '#c9d3e2'} opacity={ip(p, [0.52 + i * 0.015, 0.56 + i * 0.015], [0, 1])} />
				))}
				<Label x={300} y={775} text="IGOR DYATLOV · 23" size={24} color={CREAM} o={ip(p, [0.65, 0.7], [0, 1])} />
				<Label x={W - 80} y={830} text="10 HIKERS" serif size={70} anchor="end" color={CREAM} />
				<Label x={W - 80} y={875} text="GOAL: MT OTORTEN · CATEGORY III" size={22} anchor="end" color="#c9d3e2" o={ip(p, [0.8, 0.86], [0, 1])} />
			</g>
		</>
	);
};

// ---------- 4. Yudin ----------
export const Yudin: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const ridgeY = (x: number) => 760 - Math.sin(x / 400) * 30;
	const turn = 0.28;
	return (
		<>
			<Sky id="grey" />
			<Ridge seed={31} base={560} amp={200} fill="#8796ac" cap="#d6dde6" />
			<Ridge seed={33} base={690} amp={60} fill="#a8b4c4" />
			<path d={`M -400 ${H + 100} L -400 760 Q 600 700 1000 760 T ${W + 400} 740 L ${W + 400} ${H + 100} Z`} fill="url(#snowfield)" filter="url(#ps)" />
			{Array.from({length: 10}, (_, i) => {
				const isY = i === 9;
				let x = 1450 - i * 115 + f * 1.6;
				let flip = false, op = 1, walking = true;
				if (isY && p > turn) {
					const back = (p - turn) * D;
					x = 1450 - i * 115 + turn * D * 1.6 - back * 1.4;
					flip = true; op = ip(p, [turn + 0.1, 0.75], [1, 0]);
				}
				return <Hiker key={i} x={x - 400} y={ridgeY(x - 400) + 10} s={0.8} phase={f * 0.2 + i * 0.7} flip={flip} color={isY ? '#3a4c6a' : INK} opacity={op} walking={walking} />;
			})}
			<Label x={W / 2} y={170} text="28 JANUARY · YURI YUDIN TURNS BACK" size={38} color={INK} o={ip(p, [0.3, 0.38], [0, 1])} />
			<Label x={W / 2} y={230} text="the only one who came home" serif size={44} color="#2b3a55" o={ip(p, [0.55, 0.65], [0, 1])} />
			<Snow f={f} n={70} wind={1.5} speed={1.4} seed={9} color="#ffffff" />
		</>
	);
};

// ---------- cross section (camp + slab) ----------
const L0 = (x: number) => 300 + (x - 200) * 0.387; // ground
const sT = (x: number) => L0(x) - 58; // snow top
const CUTX = 820;
export const Section: React.FC<{f: number; dig: number; tent: number; accum?: number; crack?: number; slide?: number; squash?: number; labels?: boolean}> = ({f, dig, tent, accum = 0, crack = 0, slide = 0, squash = 0}) => {
	const platY = sT(CUTX) + 42 * dig;
	const xEnd = 200 + (platY + 58 - 300) / 0.387;
	const snowPath = `M -200 ${sT(-200)} L ${CUTX} ${sT(CUTX)} L ${CUTX} ${platY} L ${xEnd} ${platY} L ${W + 200} ${sT(W + 200)} L ${W + 200} ${L0(W + 200)} L -200 ${L0(-200)} Z`;
	const ground = `M -200 ${L0(-200)} L ${W + 200} ${L0(W + 200)} L ${W + 200} ${H + 200} L -200 ${H + 200} Z`;
	// accumulated wind slab above the cut
	const a = accum * 46;
	const slab = `M ${CUTX - 420} ${sT(CUTX - 420)} L ${CUTX - 380} ${sT(CUTX - 380) - a * 0.6} Q ${CUTX - 200} ${sT(CUTX - 200) - a * 1.2} ${CUTX - 10} ${sT(CUTX) - a} L ${CUTX} ${sT(CUTX)} Z`;
	const sl = slide * 160;
	return (
		<g>
			<path d={ground} fill="#2a2a33" />
			<path d={snowPath} fill="url(#nightsnow)" filter="url(#ps)" />
			<path d={`M -200 ${sT(-200)} L ${CUTX} ${sT(CUTX)}`} stroke="#9fb0cc" strokeWidth={3} />
			{accum > 0 && (
				<g transform={`translate(${sl} ${sl * 0.387 + slide * 30})`}>
					<path d={slab} fill="#d7e0ee" filter="url(#psl)" />
					{crack > 0 && <path d={`M ${CUTX - 420} ${sT(CUTX - 420) + 2} L ${CUTX - 400} ${sT(CUTX - 400) - 20 * crack} L ${CUTX - 410} ${sT(CUTX - 410) - 40 * crack}`} stroke={RED} strokeWidth={5} fill="none" />}
				</g>
			)}
			{tent > 0 && <Tent x={(CUTX + xEnd) / 2 + 10} y={platY + 2} s={0.34} collapse={squash} canvas="#a89a7c" rot={0} />}
		</g>
	);
};

// ---------- 5. camp ----------
export const Camp: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const dig = ip(p, [0.3, 0.55], [0, 1], true);
	const tent = p > 0.6 ? 1 : 0;
	return (
		<>
			<Sky id="storm" />
			<Ridge seed={41} base={380} amp={140} fill="#2f3a52" />
			<Cam z={1.05 + 0.25 * ip(p, [0.25, 0.7], [0, 1], true)} cx={860} cy={470}>
				<Section f={f} dig={dig} tent={tent} />
				<g opacity={ip(p, [0.05, 0.15], [0, 1])}>
					{[1350, 1460, 1570, 1690, 1810].map((x, i) => <Pine key={i} x={x} y={L0(x) - 40} s={0.55} />)}
				</g>
				<g opacity={ip(p, [0.72, 0.8], [0, 1])}>
					<path d={`M 640 340 Q 740 330 805 ${sT(CUTX) + 12}`} stroke={RED} strokeWidth={4} fill="none" strokeDasharray="10 8" />
					<Label x={560} y={330} text="THEY CUT INTO THE SLOPE" size={26} color={RED} />
				</g>
			</Cam>
			<Label x={W / 2} y={120} text="KHOLAT SYAKHL · 1 FEBRUARY 1959" size={34} color={CREAM} o={ip(p, [0.04, 0.12], [0, 1])} />
			<Snow f={f} n={200} wind={6} speed={3} seed={4} />
		</>
	);
};

// ---------- 6. silence ----------
export const Silence: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const day = Math.round(ip(p, [0.08, 0.38], [1, 12]) * (p < 0.55 ? 1 : 0) + (p >= 0.55 ? ip(p, [0.55, 0.75], [12, 20]) : 0));
	const tele = ip(p, [0.3, 0.4], [0, 1]);
	const stamp = ip(p, [0.42, 0.46], [2, 1]);
	return (
		<>
			<Sky id="night" />
			<Snow f={f} n={60} wind={1} speed={1} seed={12} />
			<Card x={720} y={540} w={420} h={480} rot={-3}>
				<rect x={-210} y={-240} width={420} height={110} rx={6} fill="#8a2f22" />
				<text x={0} y={-168} textAnchor="middle" fontFamily={SANS} fontSize={40} fill={CREAM} letterSpacing={8} fontWeight={700}>FEBRUARY</text>
				<text x={0} y={110} textAnchor="middle" fontFamily={SERIF} fontSize={260} fill={INK}>{Math.max(1, day)}</text>
				<text x={0} y={190} textAnchor="middle" fontFamily={SANS} fontSize={28} fill="#555" letterSpacing={6}>1959</text>
			</Card>
			<g opacity={tele} transform={`translate(${ip(tele, [0, 1], [80, 0])} 0)`}>
				<Card x={1250} y={500} w={520} h={300} rot={4} fill="#f0e6c4">
					<text x={-230} y={-90} fontFamily={SANS} fontSize={26} fill="#333" letterSpacing={5} fontWeight={700}>TELEGRAM</text>
					<line x1={-230} y1={-70} x2={230} y2={-70} stroke="#333" strokeWidth={2} />
					<text x={-230} y={-20} fontFamily={'"Courier 10 Pitch", Courier, monospace'} fontSize={28} fill="#333">EXPECTED BY: 12 FEB</text>
					<text x={-230} y={25} fontFamily={'"Courier 10 Pitch", Courier, monospace'} fontSize={28} fill="#333">FROM: I. DYATLOV</text>
					<g transform={`translate(20 90) rotate(-10) scale(${stamp * 0.85})`} opacity={ip(p, [0.42, 0.44], [0, 1])}>
						<rect x={-150} y={-42} width={300} height={84} fill="none" stroke={RED} strokeWidth={6} rx={6} />
						<text x={0} y={16} textAnchor="middle" fontFamily={SANS} fontSize={44} fontWeight={700} fill={RED} letterSpacing={4}>NO MESSAGE</text>
					</g>
				</Card>
			</g>
			<Label x={1250} y={790} text="20 FEBRUARY · SEARCH TEAMS SET OUT" size={32} color={AMBER} o={ip(p, [0.72, 0.8], [0, 1])} />
		</>
	);
};

// ---------- 7. tent found ----------
const Item: React.FC<{x: number; y: number; o: number; kind: 'boot' | 'coat' | 'bread'; label: string}> = ({x, y, o, kind, label}) => (
	<g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * o})`} opacity={o}>
		<circle r={70} fill={CREAM} filter="url(#ps)" />
		{kind === 'boot' && <path d="M -22 -40 L 8 -40 L 8 8 L 38 14 Q 44 30 30 32 L -22 32 Z" fill={INK} />}
		{kind === 'coat' && <path d="M -30 -38 L -12 -44 L 0 -30 L 12 -44 L 30 -38 L 40 30 L 22 30 L 20 -6 L 16 34 L -16 34 L -20 -6 L -22 30 L -40 30 Z" fill={INK} />}
		{kind === 'bread' && <path d="M -40 10 Q -40 -30 0 -30 Q 40 -30 40 10 L 40 24 L -40 24 Z M -20 -18 L -14 0 M 0 -22 L 6 -2 M 20 -18 L 26 0" fill={INK} stroke={CREAM} strokeWidth={3} />}
		<Label x={0} y={108} text={label} size={24} color={CREAM} />
	</g>
);
export const TentFound: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const sx = (x: number) => 560 + (x / W) * 240;
	return (
		<>
			<Sky id="grey" />
			<Ridge seed={51} base={470} amp={160} fill="#8592a6" cap="#dfe5ec" />
			<path d={`M -400 ${sx(-400)} L ${W + 400} ${sx(W + 400)} L ${W + 400} ${H + 300} L -400 ${H + 300} Z`} fill="url(#snowfield)" filter="url(#ps)" />
			<Cam z={1 + 0.22 * ip(p, [0, 0.6], [0, 1], true)} cx={980} cy={700}>
				<Tent x={980} y={sx(980) + 6} s={0.9} collapse={0.75} cut={ip(p, [0.72, 0.85], [0, 1])} snowCover={1} canvas="#a59878" />
				{[0, 1, 2].map((i) => {
					const x = ip(p, [0, 0.35], [-200 - i * 120, 470 - i * 130], true);
					return <Hiker key={i} x={x} y={sx(x) + 8} s={0.95} phase={p < 0.35 ? f * 0.2 + i : 0} walking={p < 0.35} color="#3b4658" />;
				})}
			</Cam>
			<Label x={W / 2} y={130} text="26 FEBRUARY · THE TENT IS FOUND" size={38} color={INK} o={ip(p, [0.02, 0.1], [0, 1])} />
			<Item x={1380} y={300} o={ip(p, [0.42, 0.48], [0, 1])} kind="boot" label="BOOTS" />
			<Item x={1560} y={300} o={ip(p, [0.48, 0.54], [0, 1])} kind="coat" label="COATS" />
			<Item x={1740} y={300} o={ip(p, [0.54, 0.6], [0, 1])} kind="bread" label="FOOD" />
			<Label x={1230} y={980} text="CUT OPEN FROM THE INSIDE" size={34} color={RED} o={ip(p, [0.8, 0.88], [0, 1])} />
			<Snow f={f} n={40} wind={1} speed={0.8} seed={14} color="#ffffff" />
		</>
	);
};

// ---------- 8. tracks ----------
export const Tracks: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const reveal = ip(p, [0.08, 0.8], [0, 1]);
	const T = {x: 260, y: 230}, F = {x: 1680, y: 880};
	return (
		<>
			<rect width={W} height={H} fill="url(#snowfield)" />
			<Cam z={1.15} px={ip(p, [0, 1], [-220, 220], true)} py={ip(p, [0, 1], [-140, 120], true)}>
				{Array.from({length: 40}, (_, i) => {
					const r = rng(100 + i);
					return <path key={i} d={`M ${r() * W} ${r() * H} q 60 -8 140 0`} stroke="#b7c3d4" strokeWidth={3} fill="none" opacity={0.6} />;
				})}
				<g filter="url(#ps)">
					{Array.from({length: 11}, (_, i) => <Pine key={i} x={1480 + i * 70 + (i % 2) * 30} y={940 + (i % 3) * 40} s={0.6} snowy />)}
				</g>
				<Tent x={T.x} y={T.y} s={0.35} collapse={0.75} snowCover={1} cut={1} canvas="#a59878" />
				{Array.from({length: 9}, (_, lane) => {
					const off = (lane - 4) * 16;
					const steps = 46;
					return (
						<g key={lane}>
							{Array.from({length: steps}, (_, k) => {
								const t = k / steps;
								if (t > reveal) return null;
								const x = T.x + 80 + (F.x - T.x - 120) * t + off * 0.6 + Math.sin(t * 9 + lane) * 14;
								const y = T.y + 30 + (F.y - T.y - 60) * t + off + (k % 2 ? 6 : -6);
								const fade = t > 0.33 ? ip(t, [0.33, 0.45], [1, 0.25]) : 1;
								return <ellipse key={k} cx={x} cy={y} rx={6} ry={3.6} fill="#4b5873" opacity={0.85 * fade} transform={`rotate(25 ${x} ${y})`} />;
							})}
						</g>
					);
				})}
				<g opacity={ip(p, [0.3, 0.4], [0, 1])}>
					<Label x={520} y={300} text="SOCKS" size={22} color={INK} />
					<Label x={700} y={430} text="ONE SHOE" size={22} color={INK} />
					<Label x={900} y={480} text="BAREFOOT" size={22} color={INK} />
				</g>
				<g opacity={ip(p, [0.75, 0.85], [0, 1])}>
					<path d={`M ${T.x + 60} ${T.y - 80} L ${F.x - 40} ${F.y - 150}`} stroke={RED} strokeWidth={3} strokeDasharray="12 10" />
					<Label x={(T.x + F.x) / 2 + 40} y={(T.y + F.y) / 2 - 140} text="≈ 1.5 KM TO THE FOREST" size={30} color={RED} />
				</g>
			</Cam>
			<Snow f={f} n={50} wind={2} speed={1} seed={16} color="#8592a6" size={2.4} />
		</>
	);
};

// ---------- 9. pine ----------
export const PineScene: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const fire = ip(p, [0.08, 0.2], [0, 1]) * (0.7 + 0.3 * Math.sin(f * 0.7) * Math.sin(f * 0.31));
	const sY = (x: number) => 380 + (1 - x / W) * -0 + (x / W) * 520;
	return (
		<>
			<Sky id="night" />
			<Ridge seed={61} base={460} amp={120} fill="#1d2a45" />
			<path d={`M -400 ${sY(-400)} L ${W + 400} ${sY(W + 400)} L ${W + 400} ${H + 300} L -400 ${H + 300} Z`} fill="url(#nightsnow)" filter="url(#ps)" />
			<Cam z={1.05} px={ip(p, [0, 0.45, 1], [120, 120, -180], true)}>
				<g filter="url(#ps)">
					{[1280, 1420, 1780, 1880].map((x, i) => <Pine key={i} x={x} y={sY(x) + 30} s={0.9 + (i % 2) * 0.2} />)}
					<Pine x={1600} y={sY(1600) + 40} s={1.7} />
				</g>
				<circle cx={1560} cy={sY(1560) + 30} r={200} fill="url(#amberGlow)" opacity={0.7 * fire} />
				<path d={`M 1540 ${sY(1560) + 34} l 20 -40 l 18 40 z`} fill={AMBER} opacity={fire} />
				<Marker x={1500} y={sY(1500) + 40} o={ip(p, [0.25, 0.3], [0, 1])} />
				<Marker x={1650} y={sY(1650) + 46} o={ip(p, [0.28, 0.33], [0, 1])} />
				{[1180, 820, 480].map((x, i) => <Marker key={i} x={x} y={sY(x) + 10} o={ip(p, [0.55 + i * 0.06, 0.6 + i * 0.06], [0, 1])} />)}
				<g opacity={ip(p, [0.75, 0.85], [0, 1])}>
					<path d={`M 1300 ${sY(1300) - 40} L 260 ${sY(260) - 40}`} stroke={CREAM} strokeWidth={3} strokeDasharray="10 10" />
					<path d={`M 260 ${sY(260) - 40} l 24 -14 l -2 26 z`} fill={CREAM} />
					<Label x={700} y={sY(700) - 70} text="TOWARD THE TENT" size={26} color={CREAM} />
				</g>
			</Cam>
			<Label x={W / 2} y={120} text="THE PINE AT THE FOREST EDGE · FIRST TWO FOUND HERE" size={30} color={CREAM} o={ip(p, [0.3, 0.38], [0, 1])} />
			<Snow f={f} n={120} wind={2.5} speed={1.8} seed={18} />
		</>
	);
};

// ---------- 10. ravine + case closed ----------
export const Ravine: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const folder = ip(p, [0.5, 0.6], [0, 1], true);
	return (
		<>
			<Sky id="night" />
			<Cam z={1 + 0.1 * p}>
				<path d="M -200 420 L 640 470 Q 820 980 960 990 Q 1100 980 1280 470 L 2200 420 L 2200 1300 L -200 1300 Z" fill="#141b29" filter="url(#ps)" />
				<path d="M 700 560 Q 820 600 960 600 Q 1100 600 1220 560 Q 1140 990 960 990 Q 780 990 700 560 Z" fill="url(#snowfield)" opacity={0.92} />
				{[0, 1, 2, 3].map((i) => <Marker key={i} x={880 + i * 55} y={940 - (i % 2) * 14} o={ip(p, [0.15 + i * 0.04, 0.2 + i * 0.04], [0, 1])} color="#9fb0cc" />)}
				<g opacity={ip(p, [0.1, 0.2], [0, 1])}>
					<path d="M 1320 600 L 1320 960 M 1300 600 L 1340 600 M 1300 960 L 1340 960" stroke={CREAM} strokeWidth={4} />
					<Label x={1360} y={800} text="4 M OF SNOW" size={30} anchor="start" />
				</g>
				<Label x={W / 2} y={200} text="4 MAY 1959 · THE LAST FOUR" size={38} o={ip(p, [0.03, 0.1], [0, 1])} />
			</Cam>
			<rect width={W} height={H} fill="#000" opacity={0.55 * folder} />
			<g transform={`translate(${ip(folder, [0, 1], [700, 0])} 0)`} opacity={folder}>
				<Card x={W / 2} y={560} w={980} h={600} rot={-2} fill="#d7bd84">
					<rect x={-490} y={-330} width={300} height={60} rx={8} fill="#d7bd84" />
					<text x={-430} y={-200} fontFamily={'"Courier 10 Pitch", Courier, monospace'} fontSize={34} fill="#3a2f1f">CRIMINAL CASE · 1959</text>
					<text x={-430} y={-130} fontFamily={'"Courier 10 Pitch", Courier, monospace'} fontSize={34} fill="#3a2f1f">CAUSE OF DEATH:</text>
					<text x={-430} y={-50} fontFamily={SERIF} fontSize={58} fill="#2a2116" fontStyle="italic">“a compelling natural force”</text>
					<g transform={`translate(160 150) rotate(-12) scale(${ip(p, [0.68, 0.72], [2.2, 1])})`} opacity={ip(p, [0.68, 0.7], [0, 1])}>
						<rect x={-230} y={-62} width={460} height={124} fill="none" stroke={RED} strokeWidth={8} rx={8} />
						<text x={0} y={24} textAnchor="middle" fontFamily={SANS} fontSize={66} fontWeight={700} fill={RED} letterSpacing={6}>CASE CLOSED</text>
					</g>
					<text x={-430} y={240} fontFamily={SANS} fontSize={26} fill="#5a4a30" letterSpacing={4} opacity={ip(p, [0.8, 0.86], [0, 1])}>FILES SENT TO A SECRET ARCHIVE</text>
				</Card>
			</g>
		</>
	);
};

// ---------- 11. theories ----------
export const Theories: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const q = ip(p, [0.62, 0.72], [0, 1]);
	const cards = [
		{x: 470, y: 470, rot: -6, t: 0.12, label: 'WEAPONS TEST', kind: 0},
		{x: 960, y: 430, rot: 3, t: 0.22, label: 'LIGHTS IN THE SKY', kind: 1},
		{x: 1450, y: 480, rot: 7, t: 0.32, label: 'A YETI?', kind: 2},
	];
	return (
		<>
			<rect width={W} height={H} fill="#090d17" />
			<Snow f={f} n={70} wind={0.6} speed={0.6} seed={22} color="#55617a" />
			{cards.map((c, i) => {
				const o = ip(p, [c.t, c.t + 0.06], [0, 1]) * (1 - 0.7 * q);
				const dy = ip(p, [c.t, c.t + 0.08], [80, 0], true) + Math.sin(f * 0.03 + i) * 8;
				return (
					<Card key={i} x={c.x} y={c.y + dy} w={400} h={480} rot={c.rot} o={o} fill="#e9e0c9">
						<rect x={-170} y={-210} width={340} height={330} fill="#18233a" />
						<path d="M -170 120 L -100 40 L -40 90 L 40 -10 L 110 70 L 170 20 L 170 120 Z" fill="#2c3b5c" />
						{c.kind === 0 && <><path d={`M -120 60 Q 0 -80 130 -170`} stroke={AMBER} strokeWidth={6} fill="none" /><circle cx={130} cy={-170} r={14} fill="#fff1c9" /></>}
						{c.kind === 1 && [[-60, -120], [20, -150], [90, -90]].map(([x, y], k) => <g key={k}><circle cx={x} cy={y} r={50} fill="url(#starGlow)" /><circle cx={x} cy={y} r={10} fill="#fff6dc" /></g>)}
						{c.kind === 2 && <path d="M -30 110 L -40 30 Q -70 -10 -40 -60 Q -30 -110 10 -110 Q 50 -100 50 -60 Q 80 -20 60 30 L 40 110 L 15 110 L 10 50 L -5 50 L -10 110 Z" fill="#05080f" />}
						<text x={0} y={190} textAnchor="middle" fontFamily={SANS} fontSize={30} fontWeight={700} fill={INK} letterSpacing={4}>{c.label}</text>
					</Card>
				);
			})}
			<g opacity={q}>
				<Label x={W / 2} y={880} text="Why abandon the only shelter?" serif size={84} />
			</g>
		</>
	);
};

// ---------- 12. logic ----------
export const Logic: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const L = ip(p, [0.08, 0.16], [0, 1]);
	const R = ip(p, [0.45, 0.53], [0, 1]);
	const press = ip(p, [0.55, 0.7], [0, 1], true);
	return (
		<>
			<Sky id="night" />
			<g opacity={L}>
				<rect x={120} y={160} width={780} height={760} rx={18} fill="#121b2e" filter="url(#ps)" />
				<Label x={510} y={250} text="DANGER OUTSIDE" size={36} />
				<Tent x={510} y={700} s={0.9} glow={0.8} canvas="#8e8470" />
				{[0, 1, 2].map((i) => <path key={i} d={`M ${180 + i * 30} ${420 + i * 60} l 120 40`} stroke="#9fb0cc" strokeWidth={6} markerEnd="" opacity={0.7} />)}
				<Label x={510} y={850} text="→ YOU STAY IN" size={32} color="#9fe0b0" />
			</g>
			<g opacity={R}>
				<rect x={1020} y={160} width={780} height={760} rx={18} fill="#121b2e" filter="url(#ps)" />
				<Label x={1410} y={250} text="DANGER IS THE TENT" size={36} color={RED} />
				<g transform={`translate(0 ${-200 * (1 - press)})`}>
					<path d="M 1150 470 L 1690 430 L 1700 540 L 1160 580 Z" fill="#d7e0ee" filter="url(#ps)" />
					<Label x={1425} y={520} text="WEIGHT" size={26} color={INK} />
				</g>
				<Tent x={1410} y={700} s={0.9} collapse={press * 0.6} cut={ip(p, [0.7, 0.8], [0, 1])} canvas="#8e8470" />
				<Label x={1410} y={850} text="→ YOU CUT YOUR WAY OUT" size={32} color={RED} o={ip(p, [0.78, 0.86], [0, 1])} />
			</g>
		</>
	);
};

// ---------- 13. science ----------
export const Science: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const items = [
		{y: '2019', t: 'Case reopened', s: 'Russian prosecutors', at: 0.05},
		{y: '2020', t: 'Avalanche named as cause', s: 'Official conclusion', at: 0.15},
		{y: '2021', t: 'Gaume & Puzrin', s: 'Communications Earth & Environment', at: 0.62},
	];
	return (
		<>
			<rect width={W} height={H} fill="#0e1524" />
			<Cam px={ip(p, [0, 1], [-120, 160], true)}>
				<line x1={160} y1={620} x2={1800} y2={620} stroke={CREAM} strokeWidth={4} opacity={0.7} />
				{items.map((it, i) => {
					const o = ip(p, [it.at, it.at + 0.06], [0, 1]);
					const x = 400 + i * 560;
					return (
						<g key={i} opacity={o}>
							<circle cx={x} cy={620} r={14} fill={i === 2 ? AMBER : CREAM} />
							<Card x={x} y={430} w={440} h={240} rot={i === 1 ? 2 : -2} fill="#ece3cf">
								<text x={0} y={-40} textAnchor="middle" fontFamily={SERIF} fontSize={90} fill={INK}>{it.y}</text>
								<text x={0} y={30} textAnchor="middle" fontFamily={SANS} fontSize={30} fontWeight={700} fill={INK}>{it.t}</text>
								<text x={0} y={76} textAnchor="middle" fontFamily={SANS} fontSize={17} fill="#555" letterSpacing={1}>{it.s}</text>
							</Card>
						</g>
					);
				})}
				{['SLOPE TOO GENTLE?', 'NO VISIBLE DEBRIS?'].map((t, i) => (
					<g key={i} opacity={ip(p, [0.3 + i * 0.08, 0.36 + i * 0.08], [0, 1])} transform={`translate(${720 + i * 360} ${800}) rotate(${i ? 4 : -5})`}>
						<rect x={-160} y={-50} width={320} height={100} fill="#f4c9b8" filter="url(#ps)" />
						<text x={0} y={12} textAnchor="middle" fontFamily={SANS} fontSize={28} fontWeight={700} fill="#8a2f22">{t}</text>
					</g>
				))}
				<g opacity={ip(p, [0.72, 0.8], [0, 1])}>
					<Hiker x={1520} y={980} s={0.9} walking={false} pack={false} poles={false} color="#2a3550" />
					<Hiker x={1680} y={980} s={0.9} walking={false} pack={false} poles={false} color="#2a3550" flip />
					<Label x={1600} y={1030} text="EPFL · ETH ZURICH" size={22} />
				</g>
			</Cam>
		</>
	);
};

// ---------- 14. slab ----------
export const Slab: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const accum = ip(p, [0.15, 0.55], [0.05, 1]);
	const hours = Math.round(ip(p, [0.15, 0.58], [0, 9]));
	const crack = ip(p, [0.6, 0.66], [0, 1]);
	const slide = ip(p, [0.68, 0.78], [0, 1], true);
	const squash = ip(p, [0.74, 0.8], [0, 0.7]);
	return (
		<>
			<Sky id="storm" />
			<Cam z={1.35} cx={700} cy={430}>
				<Section f={f} dig={1} tent={1} accum={accum} crack={crack} slide={slide} squash={squash} />
				{p < 0.6 && Array.from({length: 7}, (_, i) => {
					const k = ((f * 0.012 + i / 7) % 1);
					return <path key={i} d={`M ${120 + k * 520} ${180 + i * 22 + k * 160} l 70 20`} stroke="#c9d6ea" strokeWidth={4} strokeLinecap="round" opacity={0.7 * Math.sin(k * Math.PI)} />;
				})}
				<Label x={330} y={160} text="WIND" size={24} color="#c9d6ea" o={ip(p, [0.12, 0.2], [0, 1]) * (p < 0.6 ? 1 : 0)} />
			</Cam>
			<g opacity={ip(p, [0.15, 0.2], [0, 1])}>
				<rect x={1480} y={110} width={330} height={150} rx={14} fill="#0e1524" opacity={0.8} />
				<Label x={1645} y={175} text="AFTER THE CUT" size={20} color="#9fb0cc" />
				<Label x={1645} y={240} text={`+${hours} h`} serif size={70} color={hours >= 9 ? AMBER : CREAM} />
			</g>
			<Label x={W / 2} y={1000} text="SLAB ≈ THE SIZE OF A LARGE CAR" size={34} color={CREAM} o={ip(p, [0.82, 0.9], [0, 1])} />
			<Snow f={f} n={150} wind={7} speed={2.4} seed={24} />
		</>
	);
};

// ---------- 15. frozen simulation ----------
export const Frozen: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const fall = ip(p, [0.12, 0.55], [0, 1]);
	const pts = React.useMemo(() => {
		const r = rng(77);
		return Array.from({length: 360}, (_, i) => ({gx: (i % 30), gy: Math.floor(i / 30), j: r()}));
	}, []);
	const bars = [0.55, 0.8, 0.95, 0.7, 0.45];
	return (
		<>
			<rect width={W} height={H} fill="#0b111d" />
			{Array.from({length: 25}, (_, i) => <line key={i} x1={i * 80} y1={0} x2={i * 80} y2={H} stroke="#16213a" strokeWidth={2} />)}
			{Array.from({length: 14}, (_, i) => <line key={i} x1={0} y1={i * 80} x2={W} y2={i * 80} stroke="#16213a" strokeWidth={2} />)}
			<Label x={560} y={140} text="SNOW SIMULATION · CODE FROM DISNEY'S FROZEN" size={26} color="#9fd3ff" o={ip(p, [0.03, 0.1], [0, 1])} />
			<rect x={140} y={820} width={840} height={30} fill="#3a3f4c" />
			<g fill="none" stroke={CREAM} strokeWidth={4} opacity={0.9}>
				<circle cx={260} cy={790} r={28} />
				<path d="M 290 780 L 520 770 L 700 780 L 900 790 L 900 812 L 700 812 L 520 815 L 290 815 Z" />
			</g>
			<circle cx={260} cy={790} r={60} fill="url(#redGlow)" opacity={ip(p, [0.6, 0.68], [0, 0.8])} />
			<circle cx={420} cy={795} r={80} fill="url(#redGlow)" opacity={ip(p, [0.63, 0.7], [0, 0.8])} />
			<Label x={260} y={885} text="SKULL" size={22} color={RED} o={ip(p, [0.6, 0.68], [0, 1])} />
			<Label x={430} y={885} text="CHEST" size={22} color={RED} o={ip(p, [0.63, 0.7], [0, 1])} />
			{pts.map((d, i) => {
				const x0 = 250 + d.gx * 22, y0 = 160 + d.gy * 22;
				const land = 760 - (11 - d.gy) * 12 - Math.sin(d.gx / 4) * 10;
				const y = y0 + (land - y0) * Math.min(1, fall * (1.2 + d.j * 0.3));
				return <circle key={i} cx={x0 + (fall > 0.9 ? (d.j - 0.5) * 8 : 0)} cy={y} r={6} fill="#cfe6ff" opacity={0.85} />;
			})}
			<g opacity={ip(p, [0.35, 0.42], [0, 1])}>
				<rect x={1180} y={240} width={620} height={560} rx={14} fill="#121b2e" filter="url(#ps)" />
				<Label x={1490} y={310} text="+ CRASH-TEST DATA" size={28} color="#9fd3ff" />
				{bars.map((b, i) => <rect key={i} x={1260 + i * 105} y={740 - 360 * b * ip(p, [0.42 + i * 0.03, 0.55 + i * 0.03], [0, 1])} width={70} height={360 * b * ip(p, [0.42 + i * 0.03, 0.55 + i * 0.03], [0, 1])} fill={i === 2 ? RED : '#4f6a96'} />)}
				<line x1={1240} y1={742} x2={1760} y2={742} stroke={CREAM} strokeWidth={3} />
			</g>
			<Label x={W / 2} y={1010} text="RESULT: INJURIES CONSISTENT WITH THE 1959 FINDINGS" size={30} color={CREAM} o={ip(p, [0.75, 0.83], [0, 1])} />
		</>
	);
};

// ---------- 16. replay ----------
export const Replay: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const hit = ip(p, [0.12, 0.2], [0, 1], true);
	const shake = p > 0.18 && p < 0.24 ? Math.sin(f * 3) * 8 : 0;
	const cut = ip(p, [0.3, 0.38], [0, 1]);
	const fire = ip(p, [0.72, 0.8], [0, 1]) * (0.75 + 0.25 * Math.sin(f * 0.6));
	return (
		<Cam z={1.08} px={ip(p, [0.35, 0.9], [-380, 380], true) + shake} cx={W / 2} cy={700}>
			<Sky id="night" />
			<Ridge seed={3} base={560} amp={170} fill="#1b2944" cap="#3f5276" />
			<path d={`M -900 ${slopeY(-900)} L ${W + 900} ${slopeY(W + 900)} L ${W + 900} ${H + 400} L -900 ${H + 400} Z`} fill="url(#nightsnow)" filter="url(#ps)" />
			<g transform={`translate(${-260 + hit * 230} ${-120 + hit * 95})`} opacity={ip(p, [0.05, 0.1], [0, 1])}>
				<path d={`M 700 ${slopeY(700) - 70} L 900 ${slopeY(900) - 40} L 930 ${slopeY(930)} L 690 ${slopeY(690)} Z`} fill="#d7e0ee" filter="url(#psl)" />
			</g>
			<Tent x={900} y={slopeY(820) + 2} s={0.55} collapse={hit * 0.7} glow={ip(p, [0.15, 0.2], [0.9, 0])} cut={cut} canvas="#8e8470" />
			{Array.from({length: 9}, (_, i) => {
				const t = ip(p, [0.4 + i * 0.015, 0.95], [0, 1]);
				if (t <= 0) return null;
				const x = 980 + t * 1250 - i * 34;
				return <Hiker key={i} x={x} y={slopeY(x) + 4} s={0.38} phase={f * 0.2 + i} pack={false} poles={false} color="#0a0f1a" opacity={ip(t, [0, 0.05], [0, 1])} />;
			})}
			{Array.from({length: 6}, (_, i) => <Pine key={i} x={2300 + i * 80} y={slopeY(2300 + i * 80) + 20} s={0.8} />)}
			<circle cx={2280} cy={slopeY(2280)} r={220} fill="url(#amberGlow)" opacity={fire} />
			<Snow f={f} n={210} wind={5} speed={3} seed={2} />
		</Cam>
	);
};

// ---------- 17. doubt ----------
export const Doubt: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const tilt = ip(p, [0.35, 0.6], [0, -6], true) + Math.sin(f * 0.05) * 0.6;
	const forItems = ['Cut slope', 'Wind loading', 'Injuries match'];
	const against = ['Gentle slope', 'Little debris'];
	return (
		<>
			<rect width={W} height={H} fill="#0e1524" />
			<g transform="translate(960 300)">
				<rect x={-10} y={0} width={20} height={520} fill="#8a7a5a" />
				<path d="M -120 520 L 120 520 L 80 480 L -80 480 Z" fill="#8a7a5a" />
				<g transform={`rotate(${tilt})`}>
					<rect x={-560} y={-8} width={1120} height={16} rx={8} fill="#b59c6b" />
					{[-1, 1].map((side) => {
						const items = side < 0 ? forItems : against;
						const color = side < 0 ? '#9fe0b0' : '#f4a48e';
						return (
							<g key={side} transform={`translate(${side * 520} 0) rotate(${-tilt})`}>
								<line x1={0} y1={0} x2={-150} y2={240} stroke="#b59c6b" strokeWidth={3} />
								<line x1={0} y1={0} x2={150} y2={240} stroke="#b59c6b" strokeWidth={3} />
								<path d="M -180 240 L 180 240 Q 150 300 0 300 Q -150 300 -180 240 Z" fill="#b59c6b" filter="url(#ps)" />
								<Label x={0} y={-30} text={side < 0 ? 'FOR' : 'AGAINST'} size={30} color={color} />
								{items.map((t, i) => (
									<g key={i} opacity={ip(p, [0.08 + (side < 0 ? 0 : 0.25) + i * 0.05, 0.12 + (side < 0 ? 0 : 0.25) + i * 0.05], [0, 1])}>
										<rect x={-150} y={170 - i * 58} width={300} height={50} rx={6} fill="#ece3cf" filter="url(#psl)" />
										<text x={0} y={204 - i * 58} textAnchor="middle" fontFamily={SANS} fontSize={24} fontWeight={700} fill={INK}>{t}</text>
									</g>
								))}
							</g>
						);
					})}
				</g>
			</g>
			<g opacity={ip(p, [0.55, 0.65], [0, 1])}>
				<Label x={W / 2} y={160} text="“No one really knows what happened that night.”" serif size={54} />
				<Label x={W / 2} y={215} text="JOHAN GAUME" size={22} color="#9fb0cc" />
			</g>
		</>
	);
};

// ---------- 18. end ----------
export const End: React.FC<P> = ({f, D}) => {
	const p = f / D;
	const stars = [[420, 220], [610, 160], [800, 250], [960, 140], [1120, 240], [1300, 170], [1480, 230], [700, 330], [1220, 330]];
	return (
		<Cam z={1.08 - 0.08 * p} cy={600}>
			<Sky id="dawn" />
			{stars.map(([x, y], i) => {
				const o = ip(p, [0.1 + i * 0.05, 0.16 + i * 0.05], [0, 1]) * (0.85 + 0.15 * Math.sin(f * 0.07 + i));
				return <g key={i} opacity={o}><circle cx={x} cy={y} r={46} fill="url(#starGlow)" /><circle cx={x} cy={y} r={5} fill="#fff8e6" /></g>;
			})}
			<Ridge seed={91} base={700} amp={220} fill="#1d1f33" cap="#6a5a72" />
			<Ridge seed={93} base={820} amp={80} fill="#121426" />
			<Label x={W / 2} y={850} text="DYATLOV PASS · 1–2 FEBRUARY 1959" size={30} color={CREAM} o={ip(p, [0.6, 0.7], [0, 1])} />
			<Label x={W / 2} y={900} text="in memory of the nine" serif size={38} color="#f6e2c8" o={ip(p, [0.68, 0.78], [0, 1])} />
			<Snow f={f} n={50} wind={0.8} speed={0.6} seed={30} />
		</Cam>
	);
};

// ---------- 19. outro ----------
export const Outro: React.FC<P> = ({f, D}) => {
	const p = f / D;
	return (
		<>
			<rect width={W} height={H} fill="#0b111d" />
			<Snow f={f} n={80} wind={1} speed={0.8} seed={33} color="#55617a" />
			<Label x={W / 2} y={420} text="WOW FACTORY" size={44} spacing={16} o={ip(p, [0.02, 0.1], [0, 1])} />
			<Label x={W / 2} y={520} text="Cold cases, explained without the myths" serif size={64} o={ip(p, [0.1, 0.2], [0, 1])} />
			<g opacity={ip(p, [0.25, 0.35], [0, 1])} transform={`translate(960 650) scale(${1 + 0.03 * Math.sin(f * 0.15)})`}>
				<rect x={-170} y={-45} width={340} height={90} rx={45} fill={RED} filter="url(#ps)" />
				<text x={0} y={14} textAnchor="middle" fontFamily={SANS} fontSize={34} fontWeight={700} fill="#fff" letterSpacing={4}>SUBSCRIBE</text>
			</g>
			<Label x={W / 2} y={800} text="WHICH MYSTERY NEXT? TELL ME IN THE COMMENTS" size={24} color="#9fb0cc" o={ip(p, [0.5, 0.6], [0, 1])} />
		</>
	);
};
