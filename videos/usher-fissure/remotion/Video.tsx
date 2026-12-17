import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame} from 'remotion';
import tl from './timeline.json';
import {W, H, Defs, SERIF, SANS, CREAM, RED, ip} from './kit';
import {InkDefs} from './ink';
import {PaperDefs} from './paper';
import * as S from './scenes';

// Each timeline scene has `comp` = name of a component exported from scenes.tsx
const pick = (name: string) => (S as unknown as Record<string, React.FC<{f: number; D: number}>>)[name];

const SceneWrap: React.FC<{id: string; D: number}> = ({id, D}) => {
	const f = useCurrentFrame();
	const C = pick(id);
	const fade = ip(f, [0, 10], [1, 0]) + ip(f, [D - 8, D], [0, 1]);
	return (
		<AbsoluteFill>
			<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
				<InkDefs />
				<Defs />
				<PaperDefs />
				<C f={f} D={D} />
				<rect width={W} height={H} fill="#000" opacity={Math.min(1, fade)} />
			</svg>
		</AbsoluteFill>
	);
};

const Overlay: React.FC = () => {
	const f = useCurrentFrame();
	const all = tl.scenes.flatMap((s) => s.caps);
	const c = all.find((x) => f >= x.from && f < x.to + 4);
	const chap = tl.scenes.find((s) => s.chapter && f >= s.from && f < s.from + 140);
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 48%, rgba(0,0,0,0.7) 100%)'}} />
			<Img src={staticFile('paper.png')} style={{position: 'absolute', width: W, height: H, opacity: 0.16, mixBlendMode: 'multiply', objectFit: 'cover'}} />
			<Img src={staticFile('grain.png')} style={{position: 'absolute', width: W, height: H, opacity: 0.08, mixBlendMode: 'overlay'}} />
			{chap && (
				<div style={{position: 'absolute', top: 56, left: 72, opacity: ip(f - chap.from, [8, 22, 110, 135], [0, 1, 1, 0]), fontFamily: SANS, color: CREAM, letterSpacing: 6, fontSize: 22, textShadow: '0 2px 8px #000'}}>
					<span style={{color: RED}}>▍</span> {chap.chapter!.toUpperCase()}
				</div>
			)}
			{c && (
				<div style={{position: 'absolute', left: 160, right: 160, bottom: 112, textAlign: 'center', opacity: ip(f - c.from, [0, 5], [0, 1])}}>
					<span style={{fontFamily: SERIF, fontSize: 46, lineHeight: 1.2, color: '#f6f2e8', textShadow: '0 2px 10px #000, 0 0 28px rgba(0,0,0,0.95), 0 0 4px #000'}}>{c.text}</span>
				</div>
			)}
			{c && (c as {vi?: string}).vi && (
				<div style={{position: 'absolute', left: 160, right: 160, bottom: 40, textAlign: 'center', opacity: ip(f - c.from, [0, 5], [0, 1])}}>
					<span style={{fontFamily: '"DejaVu Sans", sans-serif', fontWeight: 700, fontSize: 32, lineHeight: 1.2, color: '#f6f2e8', WebkitTextStroke: '1px #000', textShadow: '0 2px 6px #000, 0 0 14px rgba(0,0,0,0.95)'}}>{(c as {vi?: string}).vi}</span>
				</div>
			)}
		</AbsoluteFill>
	);
};

export const Video: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		{tl.scenes.map((s) => (
			<Sequence key={s.id} from={s.from} durationInFrames={s.dur}>
				<SceneWrap id={(s as {comp?: string}).comp ?? s.id} D={s.dur} />
			</Sequence>
		))}
		<Overlay />
	</AbsoluteFill>
);
