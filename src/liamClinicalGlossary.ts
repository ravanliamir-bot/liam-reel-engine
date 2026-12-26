/**
 * Locked Clinical ISTDP Terminology Glossary for ravanliam.ir Reels Engine.
 *
 * RULE (effective from Ep04 rewrite & all future episodes):
 * Never use awkward literal Persian translations such as:
 *   - "دفاع درِ جلویی" / "دفاع درِ زیرزمین"
 *   - "سرکوب‌گرهای آنی / کندتر"
 * Instead, keep authentic clinical English terms on cards & subtitles,
 * paired with natural spoken Persian explanations and Persian-friendly
 * pronunciation in voText when needed.
 */

export interface ClinicalGlossaryEntry {
  termEn: string;
  persianContextLabel: string;
  voPronunciationHint: string;
  avoidLiteralPersian?: string[];
}

export const LIAM_ISTDP_GLOSSARY: ClinicalGlossaryEntry[] = [
  {
    termEn: "Front-door defense",
    persianContextLabel: "سطح محرک (Stimulus level)",
    voPronunciationHint: "Front-door defense",
    avoidLiteralPersian: ["دفاع درِ جلویی", "درِ جلویی"],
  },
  {
    termEn: "Cellar-door defense",
    persianContextLabel: "سطح پاسخ (Response level)",
    voPronunciationHint: "Cellar-door defense",
    avoidLiteralPersian: ["دفاع درِ زیرزمین", "درِ زیرزمین"],
  },
  {
    termEn: "Instant repressor",
    persianContextLabel: "بستن آنی پردازش در مبدا",
    voPronunciationHint: "Instant repressor",
    avoidLiteralPersian: ["سرکوب‌گر آنی", "سرکوبگر آنی"],
  },
  {
    termEn: "Slower repressor",
    persianContextLabel: "ورود در مرحله تحلیل و تفسیر",
    voPronunciationHint: "Slower repressor",
    avoidLiteralPersian: ["سرکوب‌گر کندتر", "سرکوبگر کندتر"],
  },
  {
    termEn: "Cover words",
    persianContextLabel: "کلمات پوششی",
    voPronunciationHint: "Cover words",
  },
  {
    termEn: "Backing off",
    persianContextLabel: "عقب‌نشینی درمانی",
    voPronunciationHint: "Backing off",
  },
  {
    termEn: "Traffic light system",
    persianContextLabel: "سیستم چراغ راهنما",
    voPronunciationHint: "Traffic light system",
  },
  {
    termEn: "Cognitive-perceptual disruption",
    persianContextLabel: "تخلیه در مسیر شناختی-ادراکی",
    voPronunciationHint: "Cognitive-perceptual disruption",
  },
  {
    termEn: "Central Dynamic Sequence (CDS)",
    persianContextLabel: "توالی پویای مرکزی",
    voPronunciationHint: "CDS",
  },
  {
    termEn: "UTA",
    persianContextLabel: "اتحاد درمانی ناآگاه",
    voPronunciationHint: "UTA",
  },
];

export const ALLOWED_ESTABLISHED_PERSIAN_TERMS: string[] = [
  "گفتار غیرمستقیم",
  "عضلات مخطط",
  "فاز فشار",
  "فاز چالش",
  "انتقال",
  "مقاومت در انتقال",
];
