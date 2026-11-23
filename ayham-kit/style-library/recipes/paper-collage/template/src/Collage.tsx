import React from 'react';
import {AbsoluteFill, Img, random, Sequence, staticFile, useVideoConfig} from 'remotion';
import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as loadCaveat} from '@remotion/google-fonts/Caveat';
import {clamp, E, mix, p} from './anim';

const {fontFamily: PLAYFAIR} = loadPlayfair('normal', {weights: ['900'], subsets: ['latin']});
const {fontFamily: CAVEAT} = loadCaveat('normal', {weights: ['700'], subsets: ['latin']});

export const PAPER = '#F4EADB';
const INK = '#3A1530';
const SHADOW = 'drop-shadow(0 8px 10px rgba(70,30,30,0.32)) drop-shadow(0 2px 2px rgba(70,30,30,0.25))';

/** timeline mode: every layer becomes a named track in Remotion Studio (standalone composition only) */
const TL = React.createContext<{on: boolean; base: number; end: number}>({on: false, base: 0, end: 0});
const Track: React.FC<{name: string; from: number; to?: number; children: React.ReactNode}> = ({name, from, to, children}) => {
  const ctx = React.useContext(TL);
  const {fps} = useVideoConfig();
  if (!ctx.on) return <>{children}</>;
  const f = Math.max(0, Math.round(from * fps));
  const e = Math.round((to ?? ctx.end) * fps);
  return <Sequence name={name} from={f} durationInFrames={Math.max(1, e - f)} layout="none">{children}</Sequence>;
};
const label = (src: string) => src.replace('cut/', '').replace('.png', '') + ' cutout';

// scene starts in collage-local seconds
export const SC = {eiffel: 0, sky: 2.4, street: 4.4, montmartre: 6.6, cafe: 8.8, end: 11.2};

/** jagged torn-paper edge along a line from (x0,y0) to (x1,y1) */
const tornEdge = (x0: number, y0: number, x1: number, y1: number, seed: string, amp = 10, step = 14) => {
  const len = Math.hypot(x1 - x0, y1 - y0);
  const n = Math.max(2, Math.round(len / step));
  const nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const f = i / n;
    const j = (random(seed + i) - 0.5) * 2 * amp * (i === 0 || i === n ? 0 : 1);
    pts.push(`${(x0 + (x1 - x0) * f + nx * j).toFixed(1)},${(y0 + (y1 - y0) * f + ny * j).toFixed(1)}`);
  }
  return pts;
};

/** a torn sheet: bottom edge torn (sheets hang from the top) */
export const TornSheet: React.FC<{w: number; h: number; seed: string; fill: React.ReactNode; edge?: 'bottom' | 'top'; border?: string; style?: React.CSSProperties}> = ({w, h, seed, fill, edge = 'bottom', border = '#FFFDF8', style}) => {
  const id = `clip_${seed}`;
  if (h < 6) return null;
  const pad = 40;
  const torn = edge === 'bottom' ? tornEdge(w + pad, h, -pad, h, seed, 12) : tornEdge(-pad, 0, w + pad, 0, seed, 12);
  const poly = edge === 'bottom'
    ? [`${-pad},${-pad}`, `${w + pad},${-pad}`, ...torn].join(' ')
    : [...torn, `${w + pad},${h + pad}`, `${-pad},${h + pad}`].join(' ');
  const torn2 = edge === 'bottom' ? tornEdge(w + pad, h + 7, -pad, h + 7, seed + 'w', 9, 9) : tornEdge(-pad, -7, w + pad, -7, seed + 'w', 9, 9);
  const poly2 = edge === 'bottom'
    ? [`${-pad},${-pad}`, `${w + pad},${-pad}`, ...torn2].join(' ')
    : [...torn2, `${w + pad},${h + pad}`, `${-pad},${h + pad}`].join(' ');
  return (
    <LayerTrack name={`torn paper (${seed})`} at={0}><div style={{position: 'absolute', width: w, height: h, filter: 'drop-shadow(0 6px 8px rgba(70,30,30,0.28))', ...style}}>
      <svg width={w} height={h} style={{position: 'absolute', overflow: 'visible'}}>
        <polygon points={poly2} fill={border} />
        <clipPath id={id}><polygon points={poly} /></clipPath>
      </svg>
      <div style={{position: 'absolute', inset: 0, clipPath: `url(#${id})`}}>{fill}</div>
    </div></LayerTrack>
  );
};

export const SkyFill: React.FC<{t: number; speed?: number; scale?: number}> = ({t, speed = 14, scale = 1.25}) => (
  <Img src={staticFile('cut/sky.jpg')} style={{position: 'absolute', left: -t * speed - 60, top: -40, width: 1080 * scale + 200, height: 'auto', minHeight: '115%', objectFit: 'cover'}} />
);

/** paper grain over everything */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.32}) => (
  <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity, pointerEvents: 'none'}}>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0.55 0" /></filter>
    <filter id="fibers"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.08" numOctaves="2" seed="4" /><feColorMatrix values="0 0 0 0 0.6  0 0 0 0 0.5  0 0 0 0 0.42  0 0 0 0.35 0" /></filter>
    <rect width="100%" height="100%" filter="url(#fibers)" />
    <rect width="100%" height="100%" filter="url(#grain)" />
  </svg>
);

/** cutout that slaps on: drops from slightly above at a tilt, settles with a tiny overshoot */
const Cut: React.FC<{src: string; t: number; at: number; x: number; y: number; w: number; rot?: number; from?: 'slap' | 'up' | 'left' | 'right'; z?: number; sway?: number}> = ({src, t, at, x, y, w, rot = 0, from = 'slap', z = 1, sway = 0}) => {
  if (t < at) return null;
  const a = p(t, at, from === 'slap' ? 0.34 : 0.55, from === 'slap' ? E.outBack : E.outQuint);
  let dx = 0, dy = 0, s = 1, r = rot;
  if (from === 'slap') { s = mix(1.35, 1, a); r = rot + (1 - a) * 9; dy = (1 - a) * -30; }
  if (from === 'up') dy = (1 - a) * 700;
  if (from === 'left') dx = (1 - a) * -900;
  if (from === 'right') dx = (1 - a) * 900;
  const sw = sway ? Math.sin((t - at) * 2.2) * sway : 0;
  return (
    <CutTrack src={src} at={at}><Img src={staticFile(src)} style={{position: 'absolute', left: x + dx, top: y + dy + sw, width: w, zIndex: z, transform: `rotate(${r + sw * 0.15}deg) scale(${s})`, filter: SHADOW, opacity: clamp(a * 3)}} /></CutTrack>
  );
};
const CutTrack: React.FC<{src: string; at: number; children: React.ReactNode}> = ({src, at, children}) => {
  const ctx = React.useContext(TL);
  return <Track name={label(src)} from={ctx.base + at}>{children}</Track>;
};

/** big slap-on serif headline, ink on paper */
const Headline: React.FC<{text: string; t: number; at: number; x: number; y: number; size: number; rot?: number; color?: string}> = ({text, t, at, x, y, size, rot = -3, color = INK}) => {
  if (t < at) return null;
  const a = p(t, at, 0.3, E.outBack);
  return (
    <LayerTrack name={`headline "${text}"`} at={at}><div style={{position: 'absolute', left: x, top: y, fontFamily: PLAYFAIR, fontWeight: 900, fontSize: size, color, letterSpacing: -size * 0.03, lineHeight: 0.9, zIndex: 5,
      transform: `rotate(${rot + (1 - a) * -6}deg) scale(${mix(1.6, 1, a)})`, transformOrigin: 'left center', opacity: clamp(a * 3),
      textShadow: '0 3px 0 rgba(255,253,248,0.9), 0 8px 14px rgba(70,30,30,0.25)'}}>
      {text}
    </div></LayerTrack>
  );
};
const LayerTrack: React.FC<{name: string; at: number; children: React.ReactNode}> = ({name, at, children}) => {
  const ctx = React.useContext(TL);
  return <Track name={name} from={ctx.base + at}>{children}</Track>;
};

const Tag: React.FC<{text: string; t: number; at: number; x: number; y: number; rot?: number}> = ({text, t, at, x, y, rot = 4}) => {
  if (t < at) return null;
  const a = p(t, at, 0.3, E.outBack);
  return (
    <LayerTrack name={`paper tag "${text}"`} at={at}><div style={{position: 'absolute', left: x, top: y, zIndex: 6, padding: '6px 22px 10px', background: '#FFF8EC', fontFamily: CAVEAT, fontWeight: 700, fontSize: 54, color: INK,
      transform: `rotate(${rot}deg) scale(${mix(0.6, 1, a)})`, opacity: clamp(a * 3), filter: SHADOW}}>
      {text}
    </div></LayerTrack>
  );
};

/** torn-paper wipe: a rose sheet with a torn leading edge sweeps up over the frame */
const PaperWipe: React.FC<{t: number; at: number; W: number; H: number; color?: string; seed: string}> = ({t, at, W, H, color = '#E9A3B5', seed}) => {
  const d = 0.56;
  if (t < at - d / 2 || t > at + d / 2) return null;
  const k = (t - (at - d / 2)) / d; // 0..1, the sheet covers the whole frame at k = 0.5 (the cut)
  const top = mix(H + 20, -2 * H - 140, E.inOut(k));
  const h = 2 * H + 120;
  const topEdge = tornEdge(-40, 0, W + 40, 0, seed + 'a', 16, 16);
  const botEdge = tornEdge(W + 40, h, -40, h, seed + 'b', 16, 16);
  const topW = tornEdge(-40, -8, W + 40, -8, seed + 'c', 10, 9);
  const botW = tornEdge(W + 40, h + 8, -40, h + 8, seed + 'd', 10, 9);
  return (
    <svg width={W} height={h} style={{position: 'absolute', left: 0, top, zIndex: 20, overflow: 'visible', filter: 'drop-shadow(0 -6px 10px rgba(70,30,30,0.25)) drop-shadow(0 6px 10px rgba(70,30,30,0.25))'}}>
      <polygon points={[...topW, ...botW].join(' ')} fill="#FFFDF8" />
      <polygon points={[...topEdge, ...botEdge].join(' ')} fill={color} />
    </svg>
  );
};

/** The collage film. `t` is collage-local seconds; W x H is the frame it fills. */
export const CollageFilm: React.FC<{t: number; W?: number; H?: number; timeline?: boolean}> = ({t, W = 1080, H = 960, timeline = false}) => {
  const scene = t < SC.sky ? 'eiffel' : t < SC.street ? 'sky' : t < SC.montmartre ? 'street' : t < SC.cafe ? 'montmartre' : 'cafe';
  const cy = (H - 960) / 2; // vertical centring for taller frames
  const push = 1 + 0.05 * ((t % 2.2) / 2.2);
  return (
    <AbsoluteFill style={{background: PAPER, overflow: 'hidden', width: W, height: H}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${push})`, transformOrigin: '50% 60%'}}>
        <div style={{position: 'absolute', left: 0, top: cy, width: W, height: 960}}>
          {(timeline || scene === 'eiffel') && <TL.Provider value={{on: timeline, base: SC.eiffel, end: SC.sky}}><Track name="Scene 1: Paris" from={SC.eiffel} to={SC.sky}>{(() => {
            const tl = t - SC.eiffel;
            const tear = p(tl, 0.12, 0.6, E.outQuint);
            return (
              <>
                <TornSheet w={W} h={mix(0, 560, tear)} seed="eiffelsky" fill={<SkyFill t={tl} />} style={{top: 0}} />
                <Cut src="cut/eiffel.png" t={tl + 0.22} at={0} x={W * 0.52} y={150} w={430} from="up" z={3} />
                <Headline text="Paris" t={tl} at={0.8} x={60} y={170} size={250} />
                <Cut src="cut/doves.png" t={tl} at={1.25} x={mix(-420, W * 0.25, clamp((tl - 1.25) / 1.2))} y={mix(470, 330, clamp((tl - 1.25) / 1.2))} w={340} from="left" z={4} />
                <Cut src="cut/peony.png" t={tl} at={1.6} x={-40} y={600} w={330} rot={-8} z={6} />
              </>
            );
          })()}</Track></TL.Provider>}
          {(timeline || scene === 'sky') && <TL.Provider value={{on: timeline, base: SC.sky, end: SC.street}}><Track name="Scene 2: Sky" from={SC.sky} to={SC.street}>{(() => {
            const tl = t - SC.sky;
            const rise = tl / (SC.street - SC.sky);
            return (
              <>
                <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}><SkyFill t={tl + 3} speed={40} scale={1.4} /></div>
                <TornSheet w={W} h={240} seed="skystrip" edge="top" fill={<div style={{position: 'absolute', inset: 0, background: PAPER}} />} style={{top: 760}} />
                <Cut src="cut/balloon.png" t={tl} at={0} x={mix(80, 560, rise)} y={mix(420, 60, rise)} w={330} from="up" sway={14} z={3} />
                <Cut src="cut/doves.png" t={tl} at={0.5} x={mix(W, -360, clamp((tl - 0.5) / 1.6))} y={180} w={260} from="slap" z={4} />
                <Tag text="bonjour!" t={tl} at={0.9} x={90} y={800} rot={-5} />
              </>
            );
          })()}</Track></TL.Provider>}
          {(timeline || scene === 'street') && <TL.Provider value={{on: timeline, base: SC.street, end: SC.montmartre}}><Track name="Scene 3: Street" from={SC.street} to={SC.montmartre}>{(() => {
            const tl = t - SC.street;
            const drive = clamp(tl / 2.1);
            return (
              <>
                <TornSheet w={W} h={420} seed="streetsky" fill={<SkyFill t={tl} speed={10} />} style={{top: 0}} />
                <Cut src="cut/roofs.png" t={tl} at={0} x={-40 - tl * 30} y={250} w={1240} from="up" z={2} />
                <div style={{position: 'absolute', left: 0, top: 830, width: W, height: 200, background: '#E9A3B5', zIndex: 3}} />
                <Cut src="cut/vespa.png" t={tl} at={0.1} x={mix(-560, W * 0.34, E.outQuint(drive))} y={470 + Math.abs(Math.sin(tl * 14)) * -6} w={520} from="left" z={4} />
                <Cut src="cut/peony.png" t={tl} at={0.9} x={W - 300} y={600} w={330} rot={10} z={5} />
              </>
            );
          })()}</Track></TL.Provider>}
          {(timeline || scene === 'montmartre') && <TL.Provider value={{on: timeline, base: SC.montmartre, end: SC.cafe}}><Track name="Scene 4: Montmartre" from={SC.montmartre} to={SC.cafe}>{(() => {
            const tl = t - SC.montmartre;
            const tear = p(tl, 0.1, 0.55, E.outQuint);
            return (
              <>
                <TornSheet w={W} h={mix(120, 600, tear)} seed="montsky" fill={<SkyFill t={tl + 5} />} style={{top: 0}} />
                <Cut src="cut/sacre.png" t={tl} at={0.15} x={W * 0.16} y={230} w={720} from="up" z={3} />
                <Cut src="cut/balloon.png" t={tl} at={0.7} x={W * 0.74} y={mix(260, 80, clamp(tl / 2))} w={200} sway={10} z={4} />
                <Headline text="Montmartre" t={tl} at={0.9} x={60} y={760} size={140} rot={-2} />
              </>
            );
          })()}</Track></TL.Provider>}
          {(timeline || scene === 'cafe') && <TL.Provider value={{on: timeline, base: SC.cafe, end: SC.end}}><Track name="Scene 5: Cafe" from={SC.cafe} to={SC.end}>{(() => {
            const tl = t - SC.cafe;
            return (
              <>
                <TornSheet w={W} h={700} seed="cafepink" fill={<div style={{position: 'absolute', inset: 0, background: '#F2C4CF'}} />} style={{top: 0}} />
                <Cut src="cut/peony.png" t={tl} at={0.05} x={W * 0.55} y={40} w={460} rot={12} z={2} />
                <Cut src="cut/croissant.png" t={tl} at={0.25} x={W * 0.12} y={330} w={760} rot={-4} z={3} />
                <Tag text="un café?" t={tl} at={0.8} x={W * 0.08} y={130} rot={-6} />
                <Cut src="cut/eiffel.png" t={tl} at={1.1} x={W * 0.78} y={420} w={200} rot={6} z={4} />
              </>
            );
          })()}</Track></TL.Provider>}
        </div>
      </div>
      {[SC.sky, SC.street, SC.montmartre, SC.cafe].map((s, i) => (
        <TL.Provider key={i} value={{on: timeline, base: 0, end: SC.end}}><Track name={`paper wipe ${i + 1}`} from={s - 0.28} to={s + 0.28}>
          <PaperWipe t={t} at={s} W={W} H={H} seed={'w' + i} color={i % 2 ? '#F7D6DE' : '#E9A3B5'} />
        </Track></TL.Provider>
      ))}
      <TL.Provider value={{on: timeline, base: 0, end: SC.end}}><Track name="paper grain" from={0}><Grain /></Track></TL.Provider>
    </AbsoluteFill>
  );
};
