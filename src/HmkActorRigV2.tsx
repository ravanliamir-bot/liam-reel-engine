import { HMK_THEME } from "./hmkThemeConfig";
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
  const voiceEnergy = audioEnvelope
    ? Math.max(0, Math.min(1, audioEnvelope[frame] ?? 0))
    : 0;

  const active = getActiveKeyframe(frame, keyframes);
  const stageX = active.stageX ?? 0;
  const stageY = active.stageY ?? 0;

  const cx = 400 + stageX * 0.25;
  const cy = 370 + stageY * 0.25;

  const isLight = HMK_THEME.isLightTheme ?? true;
  const ink = isLight ? "#0F1E3A" : "#F3EFE6";
  const accent = HMK_THEME.heartColor || "#B0892F";
  const accent2 = isLight ? "#1D3557" : "#60A5FA";

  const N = 34;
  const baseR = 172 * (1 + voiceEnergy * 0.06 + Math.sin(time * 1.4) * 0.02);
  const tilt = 0.34 + Math.sin(time * 0.45) * 0.09;
  const yaw = time * 0.52;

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
    pts.push({
      x: cx + x * baseR * persp,
      y: cy + ry * baseR * persp,
      z: rz,
      idx: i,
    });
  }

  const edges: Array<{ x1: number; y1: number; x2: number; y2: number; op: number; isGold: boolean }> = [];
  const maxDist = 118;
  for (let i = 0; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      const d = Math.hypot(dx, dy);
      if (d < maxDist) {
        const strength = 1 - d / maxDist;
        const depth = (pts[i].z + pts[j].z + 2) / 4;
        const op = Math.max(0.12, strength * (0.28 + depth * 0.56));
        edges.push({
          x1: pts[i].x,
          y1: pts[i].y,
          x2: pts[j].x,
          y2: pts[j].y,
          op,
          isGold: (i + j) % 3 === 0,
        });
      }
    }
  }

  const sortedPts = [...pts].sort((a, b) => a.z - b.z);
  const corePulse = 24 + Math.sin(time * 2.8) * 5 + voiceEnergy * 18;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        transform: `scale(${scale})`,
        transformOrigin: "center center",
      }}
    >
      <svg
        width="800"
        height="820"
        viewBox="0 0 800 820"
        style={{ overflow: "visible" }}
      >
        <defs>
          <radialGradient id="liamNeuralHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity={0.42 + voiceEnergy * 0.25} />
            <stop offset="48%" stopColor={accent} stopOpacity={0.14} />
            <stop offset="100%" stopColor={accent} stopOpacity={0} />
          </radialGradient>
          <radialGradient id="liamCoreOrb" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FCE7A2" stopOpacity={0.98} />
            <stop offset="55%" stopColor={accent} stopOpacity={0.95} />
            <stop offset="100%" stopColor={ink} stopOpacity={0.92} />
          </radialGradient>
          <filter id="liamNodeGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Deep ambient aura */}
        <circle cx={cx} cy={cy} r={260 + voiceEnergy * 30} fill="url(#liamNeuralHalo)" />

        {/* Orbital telemetry rings */}
        {showOrbitals && (
          <g opacity={0.85}>
            <circle
              cx={cx}
              cy={cy}
              r={214}
              fill="none"
              stroke={accent}
              strokeWidth={2.0}
              strokeDasharray="10 14"
              opacity={0.42}
              transform={`rotate(${time * 12} ${cx} ${cy})`}
            />
            <circle
              cx={cx}
              cy={cy}
              r={246}
              fill="none"
              stroke={ink}
              strokeWidth={1.6}
              opacity={0.18}
            />
            {[0, 1, 2].map((idx) => {
              const r = idx === 1 ? 214 : 246;
              const angle = time * (0.95 - idx * 0.25) + idx * 2.1;
              const ox = cx + Math.cos(angle) * r;
              const oy = cy + Math.sin(angle) * r;
              return (
                <circle
                  key={`orb-${idx}`}
                  cx={ox}
                  cy={oy}
                  r={idx === 1 ? 8 : 6}
                  fill={idx % 2 === 0 ? ink : accent}
                  filter="url(#liamNodeGlow)"
                />
              );
            })}
          </g>
        )}

        {/* Synapse edges */}
        <g>
          {edges.map((e, i) => (
            <line
              key={`edge-${i}`}
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke={e.isGold ? accent : accent2}
              strokeWidth={e.isGold ? 2.1 : 1.7}
              strokeOpacity={e.op}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* Central glowing core */}
        <circle
          cx={cx}
          cy={cy}
          r={corePulse * 1.65}
          fill={accent}
          opacity={0.22 + voiceEnergy * 0.2}
        />
        <circle
          cx={cx}
          cy={cy}
          r={corePulse}
          fill="url(#liamCoreOrb)"
          filter="url(#liamNodeGlow)"
        />

        {/* Depth-sorted neural nodes */}
        <g>
          {sortedPts.map((p) => {
            const depthNorm = (p.z + 1) / 2;
            const nodeR = 5.2 + depthNorm * 8.2;
            const isGold = p.idx % 4 === 0;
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
                  strokeWidth={1.8}
                  opacity={0.48 + depthNorm * 0.52}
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
  containerLeft = 140,
  containerTop = 410
): { x: number; y: number } {
  const active = getActiveKeyframe(frame, keyframes);
  const stageX = active.stageX ?? 0;
  const stageY = active.stageY ?? 0;
  return {
    x: containerLeft + 400 + stageX * 0.25,
    y: containerTop + 370 + stageY * 0.25,
  };
}
