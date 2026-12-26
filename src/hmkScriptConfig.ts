import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";
import type { LiamPopupConfig } from "./LiamDataVisuals";

export interface HmkScriptBeat {
  id: "hook" | "sign1" | "sign2" | "sign3" | "reframe";
  startSec: number;
  endSec: number;
  title: string;
  subtitle: string;
  voText: string;
  emotion: HmkEmotionCategory;
  intensity: number;
  sfx: string;
  visualSymbol: HmkVisualSymbol;
  voiceDirection?: string;
  popup?: LiamPopupConfig;
}

export const HMK_LOCKED_SCRIPT: {
  topic: string;
  checklistHeader?: string;
  rescuerQuestion?: string;
  durationSec: number;
  voicePipeline: string;
  writingStyle: string;
  beats: HmkScriptBeat[];
} = {
  topic: "Head-On Collision (HOC) و فرار از تله Battle of Wills در ISTDP",
  checklistHeader: "پنج گام HOC:",
  rescuerQuestion: "توی جلساتت چطور جلوی کشیده شدن به Battle of Wills را می‌گیری؟",
  durationSec: 56,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 11,
      title: "چرا HOC دعوا با بیمار نیست؟",
      subtitle: "فرار از تله Battle of Wills در Transference resistance",
      voText: "برخورد رو در رو یا Head-On Collision دعوا با بیمار نیست. خطر واقعی وقتی شروع می‌شود که درمانگر با مراجع لجباز وارد Battle of Wills یعنی جنگ اراده‌ها می‌شود.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 5,
        kpiSuffix: "",
        kpiCaption: "گام اصلی ساختار Head-On Collision (HOC)",
        sourceLabel: "Davanloo (1999) • CDS - HOC",
      },
    },
    {
      id: "sign1",
      startSec: 11,
      endSec: 24,
      title: "دو قانون ضد جنگ قدرت داوانلو",
      subtitle: "حفظ مسئولیت مراجع و رد نقش انتقالی",
      voText: "برای فرار از این تله دو قانون داریم: مسئولیت رنج و انتخاب همیشه با خود مراجع می‌ماند، و درمانگر هیچ نقش انتقالی یا قدرت مطلق را به عنوان ناجی یا مقصر نمی‌پذیرد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "تله Battle of Wills",
        leftPoints: ["پاسخ دادن به دعوت به بحث", "قانع کردن مراجع با استدلال", "قبول نقش ناجی یا مقصر"],
        rightTitle: "۲ قانون Davanloo",
        rightPoints: ["مسئولیت با مراجع می‌ماند", "رد نقش انتقالی و قدرت مطلق", "بسیج UTA در برابر دفاع"],
        sourceLabel: "Davanloo (1999, p. 274)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "معنای دوگانه «useless» در جلسه",
      subtitle: "پرونده Praying Mantis: بی‌قدرت کردن درمانگر و هزینه برای مراجع",
      voText: "وقتی مراجع می‌گوید این موضوع چه ربطی دارد، بحث نکن. بگو تا وقتی خودت را سانسور می‌کنی، من برای تو useless می‌شوم و تنها بازنده این مقاومت خودت هستی.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "Chronic Headache (n=29)", value: 7009, suffix: "$", highlight: false },
          { label: "PTSD (n=41)", value: 10950, suffix: "$", highlight: false },
          { label: "Nova Scotia (n=65)", value: 11384, suffix: "$", highlight: true },
        ],
        sourceLabel: "ISTDP Overview July 2025 • Cost Savings/Case",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 47,
      title: "شواهد پژوهشی در پرونده‌های پُرهزینه",
      subtitle: "Cooper (2017): ۲۳٪ کاهش مراجعه به پزشک خانواده",
      voText: "این پنج گام در پرونده‌های سنگین جواب می‌دهد: از کاهش نزدیک به یازده هزار دلار هزینه در PTSD و پرونده‌های مزمن تا بیست و سه درصد کاهش مراجعه پزشکی.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "Family Med (n=37)", value: 4.2, suffix: " جلسه" },
          { label: "PTSD (n=41)", value: 6, suffix: " جلسه" },
          { label: "Nova Scotia (n=65)", value: 12, suffix: " جلسه" },
        ],
        sourceLabel: "Cooper (2017) • Roggenkamp (2021) • NS (2012)",
      },
    },
    {
      id: "reframe",
      startSec: 47,
      endSec: 56,
      title: "آینه کردن هزینه مقاومت، نه بحث قدرت",
      subtitle: "«من چیزی را ثابت نمی‌کنم؛ مشکل مال توست»",
      voText: "هیچ چیز را با زور ثابت نکن؛ فقط هزینه مقاومت را آینه کن. این پست را سیو کن و در کامنت بنویس چطور وارد بحث قدرت نمی‌شوی.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "چطور از Battle of Wills فرار می‌کنی؟",
      },
    },
  ],
};
