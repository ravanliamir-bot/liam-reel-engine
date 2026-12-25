export type HmkChecklistStyle = "glass" | "solid" | "minimal";
export type HmkSpotlightStyle = "gold-edge" | "glass-clean" | "accent-bar" | "minimal-badge";
export type HmkSubtitleStyle = "pill" | "bar" | "clean";
export type HmkActorPose = "open" | "calm" | "shrug" | "guard";
export type HmkOpenerTemplate = "A" | "B" | "C" | "D";
export type HmkGlowAnchor = "center" | "top-left" | "top-right" | "bottom-left" | "bottom-right";
export type HmkCharacterModel = "A" | "B" | "C" | "orig";
export type LiamStylePreset = "warm_ivory" | "soft_mist" | "academic_grid" | "three_mesh" | "slate_emerald" | "obsidian_minimal";
export type LiamCoreStyle = "three_neural" | "data_first" | "vector_bust" | "editorial_orbit" | "none";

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
  isLightTheme?: boolean;
}

export const LIAM_STYLE_PRESET: LiamStylePreset = "warm_ivory";
export const LIAM_CORE_STYLE: LiamCoreStyle = "three_neural";
export const LIAM_CHARACTER_MODEL: HmkCharacterModel = "C";
export const LIAM_VISUAL_PRIORITY: "data-first" | "actor-first" = "data-first";

export const HMK_THEME: HmkThemeConfig = {
  bgColor: "#F6F2E9",
  glowColor: "#B0892F",
  glowStrength: 28,
  glowAnchor: "top-right",
  vignette: 12,
  compassShow: false,
  compassOp: 0,
  compassColor: "#B0892F",
  charFill: "#EDE6D6",
  charStroke: "#0F1E3A",
  charStrokeWidth: 2.2,
  heartColor: "#B0892F",
  heartGlow: 32,
  pose: "open",
  charScale: 1.25,
  charSide: "center",
  openerTemplate: "A",
  coverThumbOffsetMs: 680,
  clShow: true,
  clStyle: "solid",
  spStyle: "gold-edge",
  subStyle: "pill",
  cardAccent: "#B0892F",
  cardAlpha: 86,
  spWidth: 780,
  cl: { x: 490, y: 205 },
  ch: { x: 125, y: 330 },
  sp: { x: 48, y: 1125 },
  sub: { x: 59, y: 1415 },
  isLightTheme: true,
};

export const hexToRgbString = (hex: string): string => {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};
