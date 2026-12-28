import { HMK_LOCKED_SCRIPT } from "./hmkScriptConfig";

export type LiamBgMotif =
  | "compass"
  | "constellation"
  | "concentric"
  | "diagonal_grid";

export interface LiamVisualVariant {
  seed: number;
  bgMotif: LiamBgMotif;
  accentHex: string;
  glowHex: string;
  glowAnchor: { x: string; y: string };
  bgCenterOffset: { x: number; y: number };
  bgRotDir: 1 | -1;
  bgRotSpeed: number;
  conicAngle: number;
  particleSeed: number;
  cornerBracketSize: number;
  cornerBracketInset: number;
  cameraDriftDirX: 1 | -1;
  cameraDriftDirY: 1 | -1;
  sphere: {
    nodeCount: number;
    yawDir: 1 | -1;
    yawSpeed: number;
    phaseX: number;
    phaseY: number;
    driftAmpX: number;
    driftAmpY: number;
    orbitDashInner: string;
    orbitDashOuter: string;
    orbitDotCount: number;
    goldMod: number;
    baseScale: number;
  };
}

function fnv1aHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BG_MOTIFS: LiamBgMotif[] = [
  "compass",
  "constellation",
  "concentric",
  "diagonal_grid",
];

const ACCENT_TONES: Array<{ accentHex: string; glowHex: string }> = [
  { accentHex: "#B0892F", glowHex: "#D9A441" },
  { accentHex: "#9E7238", glowHex: "#C99752" },
  { accentHex: "#8C7A42", glowHex: "#BBA35D" },
  { accentHex: "#A66E2E", glowHex: "#D4954A" },
];

const GLOW_ANCHORS: Array<{ x: string; y: string }> = [
  { x: "78%", y: "18%" },
  { x: "22%", y: "22%" },
  { x: "18%", y: "72%" },
  { x: "82%", y: "66%" },
  { x: "50%", y: "14%" },
];

const DASH_INNER = ["9 12", "16 8", "5 10", "14 6 3 6"];
const DASH_OUTER = ["4 10", "10 14", "2 8", "18 10"];

const CACHE = new Map<string, LiamVisualVariant>();

export function getLiamVisualVariant(
  topicSeed: string = HMK_LOCKED_SCRIPT.topic
): LiamVisualVariant {
  const key = topicSeed || "ravanliam-default";
  const cached = CACHE.get(key);
  if (cached) return cached;

  const seed = fnv1aHash(key);
  const rand = mulberry32(seed);

  const bgMotif = BG_MOTIFS[Math.floor(rand() * BG_MOTIFS.length)];
  const tone = ACCENT_TONES[Math.floor(rand() * ACCENT_TONES.length)];
  const glowAnchor = GLOW_ANCHORS[Math.floor(rand() * GLOW_ANCHORS.length)];

  const variant: LiamVisualVariant = {
    seed,
    bgMotif,
    accentHex: tone.accentHex,
    glowHex: tone.glowHex,
    glowAnchor,
    bgCenterOffset: {
      x: Math.round((rand() - 0.5) * 160),
      y: Math.round((rand() - 0.5) * 120),
    },
    bgRotDir: rand() > 0.5 ? 1 : -1,
    bgRotSpeed: 0.045 + rand() * 0.065,
    conicAngle: Math.round(140 + rand() * 72),
    particleSeed: Math.floor(rand() * 10000),
    cornerBracketSize: Math.round(20 + rand() * 14),
    cornerBracketInset: Math.round(46 + rand() * 20),
    cameraDriftDirX: rand() > 0.5 ? 1 : -1,
    cameraDriftDirY: rand() > 0.5 ? 1 : -1,
    sphere: {
      nodeCount: 24 + Math.floor(rand() * 13),
      yawDir: rand() > 0.5 ? 1 : -1,
      yawSpeed: 0.55 + rand() * 0.30,
      phaseX: rand() * Math.PI * 2,
      phaseY: rand() * Math.PI * 2,
      driftAmpX: Math.round(44 + rand() * 34),
      driftAmpY: Math.round(22 + rand() * 22),
      orbitDashInner: DASH_INNER[Math.floor(rand() * DASH_INNER.length)],
      orbitDashOuter: DASH_OUTER[Math.floor(rand() * DASH_OUTER.length)],
      orbitDotCount: 2 + Math.floor(rand() * 3),
      goldMod: 3 + Math.floor(rand() * 3),
      baseScale: 0.90 + rand() * 0.14,
    },
  };

  CACHE.set(key, variant);
  return variant;
}
