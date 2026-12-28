import { HMK_THEME } from "./hmkThemeConfig";
import { getLiamVisualVariant } from "./liamVisualVariant";
import React from "react";
import { useCurrentFrame } from "remotion";

export type ActorEmotion =
  | "neutral"
  | "depressed"
  | "numb"
  | "anxious"
  | "angry"
  | "explaining"
  | "clarity";

export type HandPose = "open" | "fist" | "temple" | "reach" | "closed";

export interface ActorV2Keyframe {
  frame: number;
  emotion: ActorEmotion;
  stageX?: number;
  stageY?: number;
  facingDeg?: number;
  handPose?: HandPose;
  gazeX?: number;
  gazeY?: number;
  heartGlow?: number;
  spineBendDeg?: number;
  headPitchDeg?: number;
  leftArmDeg?: number;
  rightArmDeg?: number;
  orbitSpread?: number;
}

export interface HmkActorRigV2Props {
  keyframes: ActorV2Keyframe[];
  audioEnvelope?: number[];
  scale?: number;
  showOrbitals?: boolean;
}

function getActiveKeyframe(frame: number, keyframes: ActorV2Keyframe[]): ActorV2Keyframe {
  if (!keyframes || keyframes.length === 0) {
    return { frame: 0, emotion: "neutral" };
  }
  let current = keyframes[0];
  for (let i = 0; i < keyframes.length; i++) {
    if (keyframes[i].frame <= frame) {
      current = keyframes[i];
    } else {
      break;
    }
  }
  return current;
}

export const HmkActorRigV2: React.FC<HmkActorRigV2Props> = ({
  keyframes,
  audioEnvelope,
  scale = 1,
  showOrbitals = true,
}) => {
  const frame = useCurrentFrame();
  const time = frame / 30;
  const variant = getLiamVisualVariant();
  const sv = variant.sphere;
  const voiceEnergy = audioEnvelope
    ? Math.max(0, Math.min(1, audioEnvelope[frame] ?? 0))
    : 0;

  const active = getActiveKeyframe(frame, keyframes);
  const clampedStageX = Math.max(-32, Math.min(32, (active.stageX ?? 0) * 0.14));
  const clampedStageY = Math.max(-20, Math.min(20, (active.stageY ?? 0) * 0.10));

  // Per-episode seeded Lissajous travel strictly bounded inside 800x570 SVG viewBox
  const driftX =
    Math.sin(time * 0.55 + sv.phaseX) * sv.driftAmpX +
    Math.sin(time * 0.23 + sv.phaseY) * 18;
  const driftY =
    Math.sin(time * 0.42 + sv.phaseY) * sv.driftAmpY +
    Math.cos(time * 0.78 + sv.phaseX) * 10;
  const cx = Math.max(255, Math.min(545, 400 + clampedStageX + driftX));
  const cy = Math.max(205, Math.min(365, 285 + clampedStageY + driftY));

  const isLight = HMK_THEME.isLightTheme ?? true;
  const ink = isLight ? "#0F1E3A" : "#F3EFE6";
  const accent = isLight ? variant.accentHex : (HMK_THEME.heartColor || "#B0892F");
  const accent2 = isLight ? "#1D3557" : "#60A5FA";

  const N = sv.nodeCount;
  const safeScale = Math.min(1.06, Math.max(0.75, scale * sv.baseScale));
  const breathScale =
    0.92 +
    Math.sin(time * 0.85 + sv.phaseX * 0.5) * 0.13 +
    Math.cos(time * 0.37 + sv.phaseY * 0.5) * 0.05 +
    voiceEnergy * 0.09;
  const expandWave =
    1.0 +
    Math.sin(time * 0.68 + sv.phaseY) * 0.22 +
    voiceEnergy * 0.10 +
    ((active.orbitSpread ?? 1) - 1) * 0.12;
  const baseR = 96 * breathScale;
  const tilt = 0.36 + Math.sin(time * 0.52 + sv.phaseX) * 0.22;
  const yaw =
    sv.yawDir * (time * sv.yawSpeed) +
    Math.sin(time * 0.28 + sv.phaseY) * 0.35;

  const pts: Array<{ x: number; y: number; z: number; idx: number }> = [];
  for (let i = 0; i < N; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / N);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i + yaw;
    const x = Math.sin(phi) * Math.cos(theta);
    const y = Math.cos(phi);
    const z = Math.sin(phi) * Math.sin(theta);
    const ry = y * Math.cos(tilt) - z * Math.sin(tilt);
    const rz = y * Math.sin(tilt) + z * Math.cos(tilt);
    const persp = 1 + rz * 0.14;
    const nodeScatter =
      expandWave * (1 + Math.sin(time * 1.45 + i * 0.55 + sv.phaseX) * 0.08);
    pts.push({
      x: cx + x * baseR * nodeScatter * persp,
      y: cy + ry * baseR * nodeScatter * persp,
      z: rz,
      idx: i,
    });
  }

  const edges: Array<{ x1: number; y1: number; x2: number; y2: number; op: number; isGold: boolean }> = [];
  const maxDist = 86 * breathScale * (0.95 + (expandWave - 1) * 0.45);
  for (let i = 0; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      const d = Math.hypot(dx, dy);
      if (d < maxDist) {
        const strength = 1 - d / maxDist;
        const depth = (pts[i].z + pts[j].z + 2) / 4;
        const op = Math.max(0.15, strength * (0.32 + depth * 0.54));
        edges.push({
          x1: pts[i].x,
          y1: pts[i].y,
          x2: pts[j].x,
          y2: pts[j].y,
          op,
          isGold: (i + j) % sv.goldMod === 0,
        });
      }
    }
  }

  const sortedPts = [...pts].sort((a, b) => a.z - b.z);
  const corePulse =
    (16 + Math.sin(time * 2.6 + sv.phaseX) * 4.5 + voiceEnergy * 11) *
    (0.88 + breathScale * 0.16);
  const innerOrbitR = Math.min(168, 126 * breathScale * (0.96 + (expandWave - 1) * 0.35));
  const outerOrbitR = Math.min(192, 148 * breathScale * (0.98 + (expandWave - 1) * 0.35));

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        transform: `scale(${safeScale})`,
        transformOrigin: "center center",
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 800 570"
        preserveAspectRatio="xMidYMid meet"
        style={{ maxWidth: 680, maxHeight: 500, overflow: "visible" }}
      >
        <defs>
          <radialGradient id="liamNeuralHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity={0.38 + voiceEnergy * 0.22} />
            <stop offset="52%" stopColor={accent} stopOpacity={0.12} />
            <stop offset="100%" stopColor={accent} stopOpacity={0} />
          </radialGradient>
          <radialGradient id="liamCoreOrb" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FCE7A2" stopOpacity={0.98} />
            <stop offset="55%" stopColor={accent} stopOpacity={0.95} />
            <stop offset="100%" stopColor={ink} stopOpacity={0.92} />
          </radialGradient>
          <filter id="liamNodeGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx={cx} cy={cy} r={Math.min(205, 168 * breathScale + voiceEnergy * 18)} fill="url(#liamNeuralHalo)" />

        {showOrbitals && (
          <g opacity={0.92}>
            <circle
              cx={cx}
              cy={cy}
              r={innerOrbitR}
              fill="none"
              stroke={accent}
              strokeWidth={2.0}
              strokeDasharray={sv.orbitDashInner}
              opacity={0.5}
              transform={`rotate(${sv.yawDir * time * 18} ${cx} ${cy})`}
            />
            <circle
              cx={cx}
              cy={cy}
              r={outerOrbitR}
              fill="none"
              stroke={ink}
              strokeWidth={1.6}
              strokeDasharray={sv.orbitDashOuter}
              opacity={0.24}
              transform={`rotate(${-sv.yawDir * time * 10} ${cx} ${cy})`}
            />
            {Array.from({ length: sv.orbitDotCount }, (_, idx) => {
              const r = idx % 2 === 1 ? innerOrbitR : outerOrbitR;
              const angle =
                sv.yawDir * time * (1.2 - idx * 0.24) +
                sv.phaseX +
                idx * ((Math.PI * 2) / sv.orbitDotCount);
              return (
                <circle
                  key={`orb-${idx}`}
                  cx={cx + Math.cos(angle) * r}
                  cy={cy + Math.sin(angle) * r}
                  r={idx % 2 === 1 ? 7.5 : 5.5}
                  fill={idx % 2 === 0 ? ink : accent}
                  filter="url(#liamNodeGlow)"
                />
              );
            })}
          </g>
        )}

        <g>
          {edges.map((e, i) => (
            <line
              key={`edge-${i}`}
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke={e.isGold ? accent : accent2}
              strokeWidth={e.isGold ? 2.0 : 1.5}
              strokeOpacity={e.op}
              strokeLinecap="round"
            />
          ))}
        </g>

        <circle
          cx={cx}
          cy={cy}
          r={corePulse * 1.65}
          fill={accent}
          opacity={0.22 + voiceEnergy * 0.18}
        />
        <circle
          cx={cx}
          cy={cy}
          r={corePulse}
          fill="url(#liamCoreOrb)"
          filter="url(#liamNodeGlow)"
        />

        <g>
          {sortedPts.map((p) => {
            const depthNorm = (p.z + 1) / 2;
            const nodeR = (4.2 + depthNorm * 6.5) * (0.92 + breathScale * 0.12);
            const isGold = p.idx % sv.goldMod === 0;
            return (
              <g key={`node-${p.idx}`}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={nodeR * 1.45}
                  fill={isGold ? accent : ink}
                  opacity={0.14 + depthNorm * 0.16}
                />
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={nodeR}
                  fill={isGold ? accent : ink}
                  stroke={isLight ? "#F6F2E9" : "#0B1220"}
                  strokeWidth={1.6}
                  opacity={0.55 + depthNorm * 0.45}
                />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};

export function getActorHeartPosition(
  frame: number,
  keyframes: ActorV2Keyframe[],
  _audioEnvelope?: number[],
  containerLeft = 200,
  containerTop = 410
): { x: number; y: number } {
  const time = frame / 30;
  const variant = getLiamVisualVariant();
  const sv = variant.sphere;
  const active = getActiveKeyframe(frame, keyframes);
  const clampedStageX = Math.max(-32, Math.min(32, (active.stageX ?? 0) * 0.14));
  const clampedStageY = Math.max(-20, Math.min(20, (active.stageY ?? 0) * 0.10));
  const driftX =
    Math.sin(time * 0.55 + sv.phaseX) * sv.driftAmpX +
    Math.sin(time * 0.23 + sv.phaseY) * 18;
  const driftY =
    Math.sin(time * 0.42 + sv.phaseY) * sv.driftAmpY +
    Math.cos(time * 0.78 + sv.phaseX) * 10;
  const cx = Math.max(255, Math.min(545, 400 + clampedStageX + driftX));
  const cy = Math.max(205, Math.min(365, 285 + clampedStageY + driftY));
  return {
    x: containerLeft + cx * (680 / 800),
    y: containerTop + cy * (500 / 570),
  };
}
