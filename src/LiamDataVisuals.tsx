import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HMK_THEME, hexToRgbString } from "./hmkThemeConfig";

export type LiamChartKind = "bar" | "line" | "kpi" | "split" | "cta";

export interface LiamDataPoint {
  label: string;
  value: number;
  suffix?: string;
  highlight?: boolean;
}

export interface LiamPopupConfig {
  kind: LiamChartKind;
  title?: string;
  subtitle?: string;
  sourceLabel?: string;
  data?: LiamDataPoint[];
  kpiValue?: number;
  kpiPrefix?: string;
  kpiSuffix?: string;
  kpiDecimals?: number;
  kpiCaption?: string;
  leftTitle?: string;
  leftPoints?: string[];
  rightTitle?: string;
  rightPoints?: string[];
  ctaButtonLabel?: string;
  ctaSubtext?: string;
}

export interface LiamDataVisualProps extends LiamPopupConfig {
  title: string;
  startFrame?: number;
}

const formatAnimatedNumber = (val: number, finalVal: number): string => {
  if (Math.abs(finalVal - Math.round(finalVal)) > 0.01) {
    return val.toFixed(1);
  }
  return String(Math.round(val));
};

export const LiamDataVisuals: React.FC<LiamDataVisualProps> = ({
  kind,
  title,
  subtitle,
  sourceLabel,
  startFrame = 0,
  data = [],
  kpiValue = 0,
  kpiPrefix = "",
  kpiSuffix = "",
  kpiDecimals = 0,
  kpiCaption,
  leftTitle = "مسیر مستقل",
  leftPoints = [],
  rightTitle = "مسیر بالینی",
  rightPoints = [],
  ctaButtonLabel = "سیو + کامنت",
  ctaSubtext = "بدون لینک خام در کپشن",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 140, mass: 0.85 },
  });
  const progress = interpolate(localFrame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const isLight = Boolean(HMK_THEME.isLightTheme);
  const accent = HMK_THEME.cardAccent || "#B0892F";
  const accentRgb = hexToRgbString(accent);
  const ink = isLight ? "#0F1E3A" : "#F8FAFC";
  const inkRgb = hexToRgbString(ink);
  const muted = isLight ? "rgba(15, 30, 58, 0.72)" : "rgba(248, 250, 252, 0.74)";
  const cardBg = isLight ? "rgba(255, 255, 255, 0.96)" : "rgba(11, 18, 32, 0.90)";
  const shadow = isLight
    ? `0 18px 46px rgba(15, 30, 58, 0.14), 0 0 24px rgba(${accentRgb}, 0.14)`
    : `0 20px 56px rgba(0, 0, 0, 0.48), 0 0 28px rgba(${accentRgb}, 0.16)`;
  const barTrack = isLight ? "rgba(15, 30, 58, 0.09)" : "rgba(255, 255, 255, 0.10)";
  const accentHighlight = isLight ? "#B0892F" : HMK_THEME.heartColor || "#E2C16B";
  const barSecondary = isLight ? "#3B5278" : `rgba(${accentRgb}, 0.58)`;

  const cardStyle: React.CSSProperties = {
    width: "100%",
    maxWidth: 880,
    background: cardBg,
    border: `2px solid rgba(${accentRgb}, 0.62)`,
    borderRadius: 24,
    padding: "24px 30px",
    boxShadow: shadow,
    color: ink,
    direction: "rtl",
    textAlign: "center",
    opacity: enter,
    transform: `translateY(${(1 - enter) * 22}px) scale(${0.97 + enter * 0.03})`,
    boxSizing: "border-box",
  };

  const maxVal = Math.max(1, ...data.map((d) => d.value));

  return (
    <div style={cardStyle}>
      <div style={{ marginBottom: subtitle ? 12 : 16 }}>
        <div
          style={{
            fontSize: 31,
            fontWeight: 800,
            lineHeight: 1.32,
            color: ink,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 20,
              fontWeight: 600,
              marginTop: 5,
              color: muted,
              lineHeight: 1.4,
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
            padding: "16px 12px 10px",
            borderTop: `1px solid rgba(${accentRgb}, 0.25)`,
          }}
        >
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              fontVariantNumeric: "tabular-nums",
              color: accentHighlight,
              direction: "ltr",
              lineHeight: 1.0,
            }}
          >
            {kpiPrefix}
            {(kpiValue * progress).toFixed(kpiDecimals)}
            {kpiSuffix}
          </div>
          {kpiCaption && (
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: muted,
                marginTop: 10,
              }}
            >
              {kpiCaption}
            </div>
          )}
        </div>
      )}

      {kind === "bar" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14, textAlign: "right" }}>
          {data.map((item, idx) => {
            const pct = Math.max(3, (item.value / maxVal) * 100 * progress);
            const barColor = item.highlight ? accentHighlight : barSecondary;
            return (
              <div key={`${item.label}-${idx}`} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 21, fontWeight: 700 }}>
                  <span style={{ color: ink }}>{item.label}</span>
                  <span style={{ color: item.highlight ? accentHighlight : muted, direction: "ltr", fontVariantNumeric: "tabular-nums" }}>
                    {formatAnimatedNumber(item.value * progress, item.value)}
                    {item.suffix ?? "%"}
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 18,
                    borderRadius: 999,
                    background: barTrack,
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
        const h = 200;
        const padX = 76;
        const padY = 34;
        const pts = data.map((d, i) => {
          const x = padX + (i / (data.length - 1)) * (w - padX * 2);
          const y = h - padY - (d.value / maxVal) * (h - padY * 2);
          return { x, y, label: d.label, value: d.value, suffix: d.suffix ?? "" };
        });
        const poly = pts.map((p) => `${p.x},${p.y}`).join(" ");
        const pathLen = 1000;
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
                    stroke={ink}
                    strokeOpacity={0.12}
                    strokeDasharray="6 8"
                    strokeWidth={1.5}
                  />
                );
              })}
              <polyline
                points={poly}
                fill="none"
                stroke={accentHighlight}
                strokeWidth={5.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={pathLen}
                strokeDasharray={pathLen}
                strokeDashoffset={dashOffset}
              />
              {pts.map((p, i) => (
                <g key={i} opacity={progress >= i / pts.length ? 1 : 0.25}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={i === pts.length - 1 ? 10 : 7}
                    fill={i === pts.length - 1 ? accentHighlight : ink}
                  />
                  <text
                    x={p.x}
                    y={h - 4}
                    textAnchor="middle"
                    fill={muted}
                    fontSize={17}
                    fontWeight={700}
                  >
                    {p.label}
                  </text>
                  <text
                    x={p.x}
                    y={Math.max(20, p.y - 16)}
                    textAnchor="middle"
                    fill={i === pts.length - 1 ? accentHighlight : ink}
                    fontSize={19}
                    fontWeight={800}
                  >
                    {p.value}
                    {p.suffix}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        );
      })()}

      {kind === "split" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, textAlign: "right" }}>
          <div
            style={{
              background: `rgba(${inkRgb}, 0.055)`,
              border: `1.5px solid rgba(${inkRgb}, 0.16)`,
              borderRadius: 16,
              padding: "16px 18px",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 10, color: muted }}>{leftTitle}</div>
            {leftPoints.map((pt, i) => (
              <div key={i} style={{ fontSize: 19, fontWeight: 600, marginBottom: 6, color: ink, opacity: 0.85 }}>
                • {pt}
              </div>
            ))}
          </div>
          <div
            style={{
              background: `rgba(${accentRgb}, 0.12)`,
              border: `2px solid ${accent}`,
              borderRadius: 16,
              padding: "16px 18px",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 10, color: accentHighlight }}>
              {rightTitle}
            </div>
            {rightPoints.map((pt, i) => (
              <div key={i} style={{ fontSize: 19, fontWeight: 700, marginBottom: 6, color: ink }}>
                ✓ {pt}
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === "cta" && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 12,
            paddingBottom: 6,
            gap: 14,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "18px 54px",
              borderRadius: 18,
              background: accent,
              color: isLight ? "#FFFFFF" : "#0B1220",
              fontSize: 34,
              fontWeight: 900,
              boxShadow: `0 12px 30px rgba(${accentRgb}, 0.35)`,
            }}
          >
            {ctaButtonLabel}
          </div>
          {ctaSubtext && (
            <div style={{ fontSize: 20, fontWeight: 600, color: muted }}>
              {ctaSubtext}
            </div>
          )}
        </div>
      )}

      {sourceLabel && (
        <div
          style={{
            marginTop: 14,
            fontSize: 15,
            fontWeight: 600,
            opacity: 0.65,
            textAlign: "left",
            direction: "ltr",
            color: muted,
          }}
        >
          Source: {sourceLabel}
        </div>
      )}
    </div>
  );
};
