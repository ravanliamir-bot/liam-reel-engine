import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HMK_THEME, hexToRgbString } from "./hmkThemeConfig";

export type LiamChartKind = "bar" | "line" | "kpi" | "split";

export interface LiamDataPoint {
  label: string;
  value: number;
  suffix?: string;
  highlight?: boolean;
}

export interface LiamDataVisualProps {
  kind: LiamChartKind;
  title: string;
  subtitle?: string;
  sourceLabel?: string;
  startFrame?: number;
  data?: LiamDataPoint[];
  kpiValue?: number;
  kpiPrefix?: string;
  kpiSuffix?: string;
  kpiDecimals?: number;
  leftTitle?: string;
  leftPoints?: string[];
  rightTitle?: string;
  rightPoints?: string[];
}

export const LiamDataVisuals: React.FC<LiamDataVisualProps> = ({
  kind,
  title,
  subtitle,
  sourceLabel,
  startFrame = 0,
  data = [],
  kpiValue = 0,
  kpiPrefix = "",
  kpiSuffix = "%",
  kpiDecimals = 0,
  leftTitle = "روش سنتی",
  leftPoints = [],
  rightTitle = "روش پیشنهادی",
  rightPoints = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 110, mass: 0.9 },
  });
  const progress = interpolate(localFrame, [0, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const accent = HMK_THEME.cardAccent;
  const accentRgb = hexToRgbString(accent);
  const bgRgb = hexToRgbString(HMK_THEME.charFill);

  const cardStyle: React.CSSProperties = {
    width: "100%",
    maxWidth: 860,
    background: `rgba(${bgRgb}, 0.92)`,
    border: `1.5px solid rgba(${accentRgb}, 0.52)`,
    borderRadius: 24,
    padding: "30px 32px",
    boxShadow: `0 20px 56px rgba(0, 0, 0, 0.48)`,
    color: HMK_THEME.charStroke,
    direction: "rtl",
    opacity: enter,
    transform: `translateY(${(1 - enter) * 26}px) scale(${0.97 + enter * 0.03})`,
  };

  const maxVal = Math.max(1, ...data.map((d) => d.value));

  return (
    <div style={cardStyle}>
      <div style={{ marginBottom: subtitle ? 8 : 22 }}>
        <div
          style={{
            fontSize: 34,
            fontWeight: 800,
            lineHeight: 1.35,
            color: HMK_THEME.charStroke,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 22,
              marginTop: 6,
              color: `rgba(${hexToRgbString(HMK_THEME.charStroke)}, 0.72)`,
              marginBottom: 20,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>

      {kind === "kpi" && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px 12px",
            borderTop: `1px solid rgba(${accentRgb}, 0.28)`,
            borderBottom: `1px solid rgba(${accentRgb}, 0.28)`,
          }}
        >
          <div
            style={{
              fontSize: 118,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              color: HMK_THEME.heartColor,
              direction: "ltr",
              lineHeight: 1.05,
            }}
          >
            {kpiPrefix}
            {(kpiValue * progress).toFixed(kpiDecimals)}
            {kpiSuffix}
          </div>
        </div>
      )}

      {kind === "bar" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {data.map((item, idx) => {
            const pct = Math.max(3, (item.value / maxVal) * 100 * progress);
            const barColor = item.highlight ? HMK_THEME.heartColor : `rgba(${accentRgb}, 0.58)`;
            return (
              <div key={`${item.label}-${idx}`} style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 23, fontWeight: 700 }}>
                  <span>{item.label}</span>
                  <span style={{ color: item.highlight ? HMK_THEME.heartColor : HMK_THEME.charStroke, direction: "ltr" }}>
                    {Math.round(item.value * progress)}
                    {item.suffix ?? "%"}
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 22,
                    borderRadius: 999,
                    background: `rgba(${hexToRgbString(HMK_THEME.charStroke)}, 0.1)`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${pct}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: barColor,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {kind === "line" && data.length >= 2 && (() => {
        const w = 780;
        const h = 260;
        const padX = 28;
        const padY = 26;
        const pts = data.map((d, i) => {
          const x = padX + (i / (data.length - 1)) * (w - padX * 2);
          const y = h - padY - (d.value / maxVal) * (h - padY * 2);
          return { x, y, label: d.label, value: d.value, suffix: d.suffix ?? "" };
        });
        const poly = pts.map((p) => `${p.x},${p.y}`).join(" ");
        const last = pts[pts.length - 1];
        const pathLen = 1200;
        const dashOffset = pathLen * (1 - progress);

        return (
          <div style={{ width: "100%" }}>
            <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "auto", overflow: "visible" }}>
              {[0.25, 0.5, 0.75, 1].map((g) => {
                const gy = h - padY - g * (h - padY * 2);
                return (
                  <line
                    key={g}
                    x1={padX}
                    y1={gy}
                    x2={w - padX}
                    y2={gy}
                    stroke={HMK_THEME.charStroke}
                    strokeOpacity={0.14}
                    strokeDasharray="6 8"
                    strokeWidth={1.5}
                  />
                );
              })}
              <polyline
                points={poly}
                fill="none"
                stroke={HMK_THEME.heartColor}
                strokeWidth={5.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={pathLen}
                strokeDashoffset={dashOffset}
              />
              {pts.map((p, i) => (
                <g key={i} opacity={progress > i / pts.length ? 1 : 0}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={i === pts.length - 1 ? 10 : 6.5}
                    fill={i === pts.length - 1 ? HMK_THEME.heartColor : HMK_THEME.charStroke}
                  />
                  <text
                    x={p.x}
                    y={h - 2}
                    textAnchor="middle"
                    fill={HMK_THEME.charStroke}
                    fillOpacity={0.78}
                    fontSize={18}
                  >
                    {p.label}
                  </text>
                </g>
              ))}
              {progress > 0.85 && (
                <text
                  x={last.x}
                  y={Math.max(22, last.y - 18)}
                  textAnchor="middle"
                  fill={HMK_THEME.heartColor}
                  fontSize={24}
                  fontWeight={800}
                >
                  {last.value}
                  {last.suffix}
                </text>
              )}
            </svg>
          </div>
        );
      })()}

      {kind === "split" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <div
            style={{
              background: `rgba(${hexToRgbString(HMK_THEME.charStroke)}, 0.05)`,
              border: `1px solid rgba(${hexToRgbString(HMK_THEME.charStroke)}, 0.16)`,
              borderRadius: 16,
              padding: "18px 20px",
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 12, opacity: 0.82 }}>{leftTitle}</div>
            {leftPoints.map((pt, i) => (
              <div key={i} style={{ fontSize: 20, marginBottom: 8, opacity: 0.78 }}>
                • {pt}
              </div>
            ))}
          </div>
          <div
            style={{
              background: `rgba(${accentRgb}, 0.12)`,
              border: `1.5px solid ${accent}`,
              borderRadius: 16,
              padding: "18px 20px",
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 12, color: HMK_THEME.heartColor }}>
              {rightTitle}
            </div>
            {rightPoints.map((pt, i) => (
              <div key={i} style={{ fontSize: 20, marginBottom: 8, fontWeight: 600 }}>
                ✓ {pt}
              </div>
            ))}
          </div>
        </div>
      )}

      {sourceLabel && (
        <div
          style={{
            marginTop: 18,
            fontSize: 16,
            opacity: 0.62,
            textAlign: "left",
            direction: "ltr",
          }}
        >
          Source: {sourceLabel}
        </div>
      )}
    </div>
  );
};
