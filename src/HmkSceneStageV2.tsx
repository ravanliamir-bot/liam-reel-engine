import { HMK_MOTION } from "./hmkMotionConfig";
import { HMK_THEME, hexToRgbString } from "./hmkThemeConfig";
import { getLiamVisualVariant } from "./liamVisualVariant";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { noise2D } from "@remotion/noise";
import { ActorEmotion, ActorV2Keyframe } from "./HmkActorRigV2";

export interface CameraCut {
  startFrame: number;
  endFrame: number;
  zoomFrom: number;
  zoomTo: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  tiltDeg?: number;
  glassWallGap?: number;
  blurBackdropPx?: number;
  hardCut?: boolean;
}

export const NARRATIVE_CAMERA = {
  hookLock: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.04,
    zoomTo: 1.08,
    panYFrom: -8,
    panYTo: -4,
    tiltDeg: 0,
    blurBackdropPx: 1.6,
  }),
  downcastWeight: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.02,
    zoomTo: 1.08,
    panYFrom: 0,
    panYTo: 22,
    tiltDeg: 0.6,
    blurBackdropPx: 1.2,
  }),
  overShoulderProp: (
    startFrame: number,
    endFrame: number,
    propSide: "left" | "right" = "right"
  ): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.15,
    zoomTo: 1.2,
    panXFrom: propSide === "right" ? -85 : 85,
    panXTo: propSide === "right" ? -108 : 108,
    panYFrom: -14,
    panYTo: -22,
    tiltDeg: propSide === "right" ? 0.7 : -0.7,
    blurBackdropPx: 3.6,
  }),
  claustrophobicPressure: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.12,
    zoomTo: 1.22,
    panYFrom: 6,
    panYTo: -22,
    tiltDeg: -1.4,
    blurBackdropPx: 3.2,
  }),
  explainingPan: (startFrame: number, endFrame: number, dir: 1 | -1 = 1): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.08,
    zoomTo: 1.03,
    panXFrom: -18 * dir,
    panXTo: 18 * dir,
    panYFrom: -6,
    panYTo: 0,
    tiltDeg: 0.4 * dir,
    blurBackdropPx: 1.0,
  }),
  clarityRelease: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 1.02,
    zoomTo: 0.94,
    panXFrom: 0,
    panXTo: 0,
    panYFrom: -4,
    panYTo: 12,
    tiltDeg: 0,
    glassWallGap: 800,
    blurBackdropPx: 0,
  }),
  lowAngleRelease: (startFrame: number, endFrame: number): CameraCut => ({
    startFrame,
    endFrame,
    zoomFrom: 0.99,
    zoomTo: 0.91,
    panXFrom: 0,
    panXTo: 0,
    panYFrom: -28,
    panYTo: -46,
    tiltDeg: 0,
    glassWallGap: 850,
    blurBackdropPx: 0,
  }),
};

export interface HmkSceneStageV2Props {
  cameraCuts: CameraCut[];
  actorKeyframes: ActorV2Keyframe[];
  cameraMode?: "locked" | "gentle_drift" | "cuts";
  backgroundLayer?: React.ReactNode;
  showCompassBackdrop?: boolean;
  children?: React.ReactNode;
}

const LIGHT_MAP: Record<
  ActorEmotion,
  { eventRgb: string; eventOpacity: number; ambientRgb: string }
> = {
  neutral: { eventRgb: "245, 158, 11", eventOpacity: 0.24, ambientRgb: "22, 16, 10" },
  depressed: { eventRgb: "37, 99, 235", eventOpacity: 0.22, ambientRgb: "8, 18, 44" },
  numb: { eventRgb: "14, 165, 233", eventOpacity: 0.15, ambientRgb: "6, 15, 32" },
  anxious: { eventRgb: "239, 68, 68", eventOpacity: 0.56, ambientRgb: "56, 16, 20" },
  angry: { eventRgb: "220, 38, 38", eventOpacity: 0.5, ambientRgb: "42, 10, 14" },
  explaining: { eventRgb: "251, 191, 36", eventOpacity: 0.44, ambientRgb: "40, 30, 12" },
  clarity: { eventRgb: "251, 191, 36", eventOpacity: 0.56, ambientRgb: "48, 36, 14" },
};

function getEmotion(frame: number, keyframes: ActorV2Keyframe[]): ActorEmotion {
  const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);
  let active: ActorEmotion = sorted[0]?.emotion ?? "neutral";
  for (const kf of sorted) {
    if (frame >= kf.frame) active = kf.emotion;
  }
  return active;
}

const COMPASS_TICKS = Array.from({ length: 24 }, (_, i) => i * 15);
const CONSTELLATION_NODES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  x: Math.cos(i * 1.73) * (160 + (i % 4) * 95),
  y: Math.sin(i * 2.11) * (160 + (i % 3) * 110),
  r: 2.5 + (i % 3) * 1.4,
}));

export const HmkSceneStageV2: React.FC<HmkSceneStageV2Props> = ({
  cameraCuts,
  actorKeyframes,
  cameraMode = "gentle_drift",
  backgroundLayer,
  showCompassBackdrop = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const variant = getLiamVisualVariant();
  const emotion = getEmotion(frame, actorKeyframes);
  const light = LIGHT_MAP[emotion];

  const isLight = HMK_THEME.isLightTheme ?? true;
  const effectiveGlow = isLight ? variant.glowHex : HMK_THEME.glowColor;
  const effectiveAccent = isLight ? variant.accentHex : HMK_THEME.cardAccent;

  const particles = React.useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        x: ((i * 179 + variant.particleSeed * 7 + 41) % 980) + 50,
        y: ((i * 293 + variant.particleSeed * 13 + 73) % 1720) + 100,
        size: i < 16 ? 1.8 + ((i + variant.particleSeed) % 3) * 0.9 : 3.2 + ((i + variant.particleSeed) % 3) * 1.1,
        speedY: 0.28 + ((i + variant.particleSeed) % 6) * 0.16,
        phase: i * 0.67 + (variant.particleSeed % 17) * 0.2,
      })),
    [variant.particleSeed]
  );

  const cut =
    cameraCuts.find((c) => frame >= c.startFrame && frame < c.endFrame) ??
    cameraCuts[cameraCuts.length - 1];

  const span = Math.max(1, cut.endFrame - cut.startFrame);
  const t = cut.hardCut
    ? 1
    : interpolate(frame - cut.startFrame, [0, span], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.inOut(Easing.quad),
      });

  const zoom =
    cameraMode === "locked"
      ? 1
      : cameraMode === "gentle_drift"
      ? interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [1.0, 1.028], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : cut.zoomFrom + (cut.zoomTo - cut.zoomFrom) * t;
  const panX =
    cameraMode === "cuts"
      ? (cut.panXFrom ?? 0) + ((cut.panXTo ?? 0) - (cut.panXFrom ?? 0)) * t
      : variant.cameraDriftDirX * Math.sin(frame / 95) * 9;
  const panY =
    cameraMode === "cuts"
      ? (cut.panYFrom ?? 0) + ((cut.panYTo ?? 0) - (cut.panYFrom ?? 0)) * t
      : variant.cameraDriftDirY * Math.cos(frame / 110) * 6;
  const tilt = cameraMode === "cuts" ? cut.tiltDeg ?? 0 : 0;
  const backdropBlur = cut.blurBackdropPx ?? 0;

  const showGlassWalls =
    cut.glassWallGap !== undefined && cut.glassWallGap < 500;
  const wallGap = cut.glassWallGap ?? 900;
  const wallOpacity =
    emotion === "clarity" ? 0.14 : emotion === "anxious" || emotion === "angry" ? 0.56 : 0.3;

  const candleNoise = noise2D("hmk-candle", frame * 0.022, 0);
  const candleMicro = noise2D("hmk-candle-micro", frame * 0.065, 1.7);
  const candleWave = 0.58 + 0.24 * candleNoise + 0.10 * candleMicro;
  const pulse =
    emotion === "anxious" || emotion === "angry"
      ? 0.09 * Math.sin(frame * 0.55)
      : (candleWave - 0.58) * 0.22;

  const hookSigRot = interpolate(frame, [0, 75], [14 * variant.bgRotDir, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const bgRot = frame * variant.bgRotSpeed * variant.bgRotDir + hookSigRot;
  const vignetteRadius =
    emotion === "anxious" || emotion === "angry"
      ? 38 + Math.sin(frame * 0.55) * 2
      : emotion === "clarity"
      ? 52
      : 44;

  const bgCx = 540 + variant.bgCenterOffset.x;
  const bgCy = 465 + variant.bgCenterOffset.y;

  return (
    <AbsoluteFill style={{ backgroundColor: HMK_THEME.bgColor, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${panX + (HMK_MOTION.cameraMode === "micro-drift" ? Math.sin(frame / 38) * 12 : 0)}px, ${panY + (HMK_MOTION.cameraMode === "micro-drift" ? Math.cos(frame / 46) * 8 : 0)}px) scale(${zoom * (HMK_MOTION.cameraMode === "micro-drift" ? 1.03 : 1)}) rotate(${tilt}deg)`,
          transformOrigin: "50% 42%",
        }}
      >
        <AbsoluteFill
          style={{
            opacity: backdropBlur > 2 ? 0.72 : 1,
            transform: `translate(${-panX * 0.42}px, ${-panY * 0.42}px)`,
            pointerEvents: "none",
          }}
        >
          {showCompassBackdrop && (
            <AbsoluteFill
              style={{
                background: `radial-gradient(circle 680px at ${variant.glowAnchor.x} ${variant.glowAnchor.y}, rgba(${hexToRgbString(effectiveGlow)}, ${HMK_THEME.glowStrength / 100}) 0%, rgba(0, 0, 0, 0) 68%)`,
                pointerEvents: "none",
              }}
            />
          )}

          {/* Per-episode randomized procedural editorial motif (4 distinct patterns) */}
          <svg
            width={1080}
            height={1920}
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, opacity: HMK_THEME.compassShow ? HMK_THEME.compassOp / 100 : 0 }}
          >
            {variant.bgMotif === "compass" && (
              <g transform={`translate(${bgCx}, ${bgCy}) rotate(${bgRot})`}>
                <circle cx="0" cy="0" r="360" fill="none" stroke={HMK_THEME.compassColor} strokeWidth="2" />
                <circle cx="0" cy="0" r="490" fill="none" stroke={HMK_THEME.compassColor} strokeWidth="1.2" strokeDasharray="10 18" opacity="0.65" />
                <line x1="-540" y1="0" x2="540" y2="0" stroke="#475569" strokeWidth="0.6" opacity="0.4" />
                <line x1="0" y1="-540" x2="0" y2="540" stroke="#475569" strokeWidth="0.6" opacity="0.4" />
                {COMPASS_TICKS.map((deg) => (
                  <line
                    key={deg}
                    x1="0"
                    y1={deg % 90 === 0 ? -382 : -370}
                    x2="0"
                    y2="-350"
                    stroke={HMK_THEME.compassColor}
                    strokeWidth={deg % 90 === 0 ? 2.2 : 1.1}
                    opacity={deg % 90 === 0 ? 0.78 : 0.36}
                    transform={`rotate(${deg})`}
                  />
                ))}
              </g>
            )}

            {variant.bgMotif === "concentric" && (
              <g transform={`translate(${bgCx}, ${bgCy + 80}) rotate(${bgRot * 0.6})`}>
                {[180, 290, 410, 540, 680].map((r, idx) => (
                  <circle
                    key={r}
                    cx="0"
                    cy="0"
                    r={r}
                    fill="none"
                    stroke={idx % 2 === 0 ? effectiveAccent : HMK_THEME.compassColor}
                    strokeWidth={idx % 2 === 0 ? 1.8 : 1.0}
                    strokeDasharray={idx % 2 === 0 ? "18 14" : "4 10"}
                    opacity={0.75 - idx * 0.1}
                  />
                ))}
              </g>
            )}

            {variant.bgMotif === "constellation" && (
              <g transform={`translate(${bgCx}, ${bgCy + 60}) rotate(${bgRot * 0.45})`}>
                {CONSTELLATION_NODES.map((n, i) => {
                  const next = CONSTELLATION_NODES[(i + 1) % CONSTELLATION_NODES.length];
                  const next2 = CONSTELLATION_NODES[(i + 3) % CONSTELLATION_NODES.length];
                  return (
                    <g key={n.id}>
                      <line x1={n.x} y1={n.y} x2={next.x} y2={next.y} stroke={HMK_THEME.compassColor} strokeWidth="1" opacity="0.45" />
                      <line x1={n.x} y1={n.y} x2={next2.x} y2={next2.y} stroke={effectiveAccent} strokeWidth="0.8" opacity="0.35" />
                      <circle cx={n.x} cy={n.y} r={n.r} fill={i % 2 === 0 ? effectiveAccent : HMK_THEME.compassColor} opacity="0.8" />
                    </g>
                  );
                })}
              </g>
            )}

            {variant.bgMotif === "diagonal_grid" && (
              <g transform={`rotate(${variant.bgRotDir * 24} 540 960)`} opacity="0.55">
                {Array.from({ length: 14 }, (_, i) => {
                  const offset = (i - 6) * 140 + ((frame * 0.25 * variant.bgRotDir) % 140);
                  return (
                    <g key={i}>
                      <line x1={offset} y1="-400" x2={offset} y2="2400" stroke={HMK_THEME.compassColor} strokeWidth="1" opacity="0.42" />
                      <line x1="-400" y1={offset + 380} x2="1600" y2={offset + 380} stroke={effectiveAccent} strokeWidth="0.8" opacity="0.28" />
                    </g>
                  );
                })}
              </g>
            )}
          </svg>
        </AbsoluteFill>

        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at ${variant.glowAnchor.x} 25%, rgba(${hexToRgbString(effectiveGlow)}, ${(HMK_THEME.glowStrength / 100) * 0.55}) 0%, ${HMK_THEME.bgColor} 78%)`,
          }}
        />

        <AbsoluteFill
          style={{
            background: `conic-gradient(from ${variant.conicAngle}deg at 50% -8%, rgba(${light.eventRgb}, 0.08) 0deg, rgba(226, 232, 240, 0.10) 10deg, rgba(226, 232, 240, 0.02) 26deg, transparent 48deg, transparent 312deg, rgba(226, 232, 240, 0.02) 334deg, rgba(${light.eventRgb}, 0.08) 360deg)`,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />

        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 42%, rgba(${light.eventRgb}, ${
              Math.max(0.08, light.eventOpacity + pulse)
            }) 0%, rgba(${light.eventRgb}, ${Math.max(0.04, (light.eventOpacity + pulse) * 0.42)}) 38%, transparent 76%)`,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />

        {backgroundLayer && <AbsoluteFill>{backgroundLayer}</AbsoluteFill>}

        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 845,
            width: emotion === "clarity" ? 760 : 480,
            height: 92,
            transform: "translateX(-50%)",
            borderRadius: "50%",
            background: `radial-gradient(ellipse at center, rgba(${light.eventRgb}, ${
              Math.max(0.08, (light.eventOpacity + pulse) * 0.55)
            }) 0%, transparent 72%)`,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 830,
            width: emotion === "clarity" ? 860 : 580,
            height: 110,
            transform: "translateX(-50%)",
            borderRadius: "50%",
            border:
              emotion === "anxious" || emotion === "angry"
                ? `2px solid rgba(239, 68, 68, ${0.46 + pulse * 2})`
                : emotion === "depressed" || emotion === "numb"
                ? `1.5px solid rgba(${light.eventRgb}, 0.38)`
                : emotion === "clarity" || emotion === "explaining"
                ? `2px solid ${effectiveGlow}`
                : `1.2px solid rgba(245, 158, 11, ${0.22 + Math.max(0, pulse)})`,
            boxShadow:
              emotion === "anxious" || emotion === "angry"
                ? "0 0 36px rgba(239, 68, 68, 0.35)"
                : emotion === "depressed"
                ? "0 0 40px rgba(37, 99, 235, 0.28)"
                : emotion === "clarity" || emotion === "explaining"
                ? `0 0 60px rgba(${hexToRgbString(effectiveGlow)}, 0.32)`
                : "0 0 28px rgba(245, 158, 11, 0.16)",
          }}
        />

        {showGlassWalls && (
          <>
            <div
              style={{
                position: "absolute",
                top: 220,
                bottom: 220,
                left: 540 - wallGap - 220,
                width: 220,
                borderRadius: 28,
                background: "linear-gradient(90deg, rgba(15,23,42,0.12) 0%, rgba(148,163,184,0.14) 100%)",
                borderRight: `2px solid rgba(${light.eventRgb}, ${wallOpacity})`,
                boxShadow: `12px 0 38px rgba(${light.eventRgb}, ${wallOpacity * 0.35})`,
                opacity: wallOpacity,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 220,
                bottom: 220,
                left: 540 + wallGap,
                width: 220,
                borderRadius: 28,
                background: "linear-gradient(270deg, rgba(15,23,42,0.12) 0%, rgba(148,163,184,0.14) 100%)",
                borderLeft: `2px solid rgba(${light.eventRgb}, ${wallOpacity})`,
                boxShadow: `-12px 0 38px rgba(${light.eventRgb}, ${wallOpacity * 0.35})`,
                opacity: wallOpacity,
              }}
            />
          </>
        )}

        <AbsoluteFill>{children}</AbsoluteFill>

        <AbsoluteFill style={{ pointerEvents: "none" }}>
          {particles.map((p) => {
            const dir = emotion === "depressed" || emotion === "numb" ? 1 : -1;
            const py = (p.y + dir * frame * p.speedY + 1920) % 1920;
            const px = p.x + noise2D(`hmk-px-${p.id}`, frame * 0.012, p.phase) * 32;
            const op = 0.24 + 0.24 * ((noise2D(`hmk-op-${p.id}`, frame * 0.018, p.phase) + 1) / 2);
            return (
              <div
                key={p.id}
                style={{
                  position: "absolute",
                  left: px,
                  top: py,
                  width: p.size,
                  height: p.size,
                  borderRadius: "50%",
                  backgroundColor:
                    emotion === "anxious" || emotion === "angry"
                      ? "#FCA5A5"
                      : emotion === "depressed" || emotion === "numb"
                      ? "#93C5FD"
                      : emotion === "clarity" || emotion === "explaining"
                      ? effectiveGlow
                      : p.id % 3 === 0
                      ? effectiveGlow
                      : "#CBD5E1",
                  opacity: Math.max(0.08, op),
                }}
              />
            );
          })}
        </AbsoluteFill>
      </AbsoluteFill>

      <AbsoluteFill style={{ pointerEvents: "none", opacity: 0.22 + Math.max(0, pulse) * 0.25 }}>
        {[
          { top: 148, left: variant.cornerBracketInset, bt: 1.5, bl: 1.5 },
          { top: 148, right: variant.cornerBracketInset, bt: 1.5, br: 1.5 },
          { bottom: 168, left: variant.cornerBracketInset, bb: 1.5, bl: 1.5 },
          { bottom: 168, right: variant.cornerBracketInset, bb: 1.5, br: 1.5 },
        ].map((c, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              top: c.top,
              bottom: c.bottom,
              left: c.left,
              right: c.right,
              width: variant.cornerBracketSize,
              height: variant.cornerBracketSize,
              borderTop: c.bt ? `${c.bt}px solid ${effectiveAccent}` : undefined,
              borderBottom: c.bb ? `${c.bb}px solid ${effectiveAccent}` : undefined,
              borderLeft: c.bl ? `${c.bl}px solid ${effectiveAccent}` : undefined,
              borderRight: c.br ? `${c.br}px solid ${effectiveAccent}` : undefined,
            }}
          />
        ))}
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: `radial-gradient(circle at 50% 50%, transparent ${vignetteRadius}%, rgba(2, 4, 8, ${HMK_THEME.vignette / 100}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
