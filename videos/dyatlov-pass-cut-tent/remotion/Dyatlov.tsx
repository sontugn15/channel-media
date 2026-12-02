import React from 'react';
import {AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame} from 'remotion';
import tl from './timeline.json';
import {W, H, Defs, SERIF, SANS, CREAM, ip} from './kit';
import * as S from './scenes';

const MAP: Record<string, React.FC<{f: number; D: number}>> = {
	open: S.Open, thesis: S.Thesis, group: S.Group, yudin: S.Yudin, camp: S.Camp, silence: S.Silence, tent: S.TentFound,
	tracks: S.Tracks, pine: S.PineScene, ravine: S.Ravine, theories: S.Theories, logic: S.Logic, science: S.Science,
	slab: S.Slab, frozen: S.Frozen, replay: S.Replay, doubt: S.Doubt, end: S.End, outro: S.Outro,
};

const SceneWrap: React.FC<{id: string; D: number}> = ({id, D}) => {
	const f = useCurrentFrame();
	const C = MAP[id];
	const fade = Math.min(ip(f, [0, 12], [1, 0]), 1) + ip(f, [D - 10, D], [0, 1]);
	return (
		<AbsoluteFill>
			<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
				<Defs />
				<C f={f} D={D} />
				<rect width={W} height={H} fill="#000" opacity={Math.min(1, fade)} />
			</svg>
		</AbsoluteFill>
	);
};

const Captions: React.FC = () => {
	const f = useCurrentFrame();
	const all = tl.scenes.flatMap((s) => s.caps);
	const c = all.find((x) => f >= x.from && f < x.to + 4);
	const chap = tl.scenes.find((s) => s.chapter && f >= s.from && f < s.from + 140);
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)'}} />
			<Img src={staticFile('grain.png')} style={{position: 'absolute', width: W, height: H, opacity: 0.07, mixBlendMode: 'overlay'}} />
			{chap && (
				<div style={{position: 'absolute', top: 54, left: 70, opacity: ip(f - chap.from, [8, 22, 110, 135], [0, 1, 1, 0]), fontFamily: SANS, color: CREAM, letterSpacing: 6, fontSize: 22}}>
					<span style={{opacity: 0.6}}>CHAPTER · </span>{chap.chapter!.toUpperCase()}
				</div>
			)}
			{c && (
				<div style={{position: 'absolute', left: 160, right: 160, bottom: 62, textAlign: 'center', opacity: ip(f - c.from, [0, 5], [0, 1])}}>
					<span style={{fontFamily: SERIF, fontSize: 46, lineHeight: 1.25, color: '#fbf6ea', background: 'rgba(5,8,16,0.55)', padding: '6px 20px', borderRadius: 8, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{c.text}</span>
				</div>
			)}
		</AbsoluteFill>
	);
};

export const Dyatlov: React.FC = () => (
	<AbsoluteFill style={{background: '#000'}}>
		{tl.scenes.map((s) => (
			<Sequence key={s.id} from={s.from} durationInFrames={s.dur}>
				<SceneWrap id={s.id} D={s.dur} />
			</Sequence>
		))}
		<Captions />
	</AbsoluteFill>
);
