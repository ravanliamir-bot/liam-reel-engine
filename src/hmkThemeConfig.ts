export type HmkChecklistStyle = "glass" | "solid" | "minimal";
export type HmkSpotlightStyle = "gold-edge" | "glass-clean" | "accent-bar" | "minimal-badge";
export type HmkSubtitleStyle = "pill" | "bar" | "clean";
export type HmkActorPose = "open" | "calm" | "shrug" | "guard";
export type HmkOpenerTemplate = "A" | "B" | "C" | "D";
export type HmkGlowAnchor = "center" | "top-left" | "top-right" | "bottom-left" | "bottom-right";
export type HmkCharacterModel = "A" | "B" | "C" | "orig";

export interface HmkThemeConfig {
  bgColor: string;
  glowColor: string;
  glowStrength: number;
  glowAnchor?: HmkGlowAnchor;
  vignette: number;
  compassShow: boolean;
  compassOp: number;
  compassColor: string;
  charFill: string;
  charStroke: string;
  charStrokeWidth: number;
  heartColor: string;
  heartGlow: number;
  pose: HmkActorPose;
  charScale: number;
  charSide?: "center" | "left" | "right";
  openerTemplate?: HmkOpenerTemplate;
  coverThumbOffsetMs?: number;
  clShow: boolean;
  clStyle: HmkChecklistStyle;
  spStyle: HmkSpotlightStyle;
  subStyle: HmkSubtitleStyle;
  cardAccent: string;
  cardAlpha: number;
  spWidth: number;
  cl: { x: number; y: number };
  ch: { x: number; y: number };
  sp: { x: number; y: number };
  sub: { x: number; y: number };
}

export const LIAM_CHARACTER_MODEL: HmkCharacterModel = "C";
export const LIAM_VISUAL_PRIORITY: "data-first" | "actor-first" = "data-first";

export const HMK_THEME: HmkThemeConfig = {
  bgColor: "#0B1220",
  glowColor: "#C8A24A",
  glowStrength: 46,
  glowAnchor: "bottom-left",
  vignette: 90,
  compassShow: true,
  compassOp: 12,
  compassColor: "#B4913E",
  charFill: "#162238",
  charStroke: "#F3EFE6",
  charStrokeWidth: 2.6,
  heartColor: "#E2C16B",
  heartGlow: 42,
  pose: "open",
  charScale: 1.30,
  charSide: "center",
  openerTemplate: "A",
  coverThumbOffsetMs: 680,
  clShow: true,
  clStyle: "solid",
  spStyle: "glass-clean",
  subStyle: "pill",
  cardAccent: "#C8A24A",
  cardAlpha: 44,
  spWidth: 740,
  cl: { x: 490, y: 205 },
  ch: { x: 125, y: 330 },
  sp: { x: 48, y: 1125 },
  sub: { x: 59, y: 1415 },
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
