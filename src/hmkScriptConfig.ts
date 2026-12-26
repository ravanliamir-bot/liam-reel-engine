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
  topic: "Nonverbal Cues و زنجیره ۴ دفاع تاکتیکی در ISTDP",
  checklistHeader: "پایش Nonverbal Cues:",
  rescuerQuestion: "توی جلسه کدام نشانه غیرکلامی را قبل از کلمات مراجع می‌بینید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "بدن قبل از کلمات لو می‌دهد",
      subtitle: "Nonverbal Cues: سیستم سیگنال‌دهی ناآگاه در ISTDP",
      voText: "توی جلسه درمان، خیلی وقت ها مراجع هنوز حرف نزده اما بدنش همه چیز را لو داده. توی آی اس تی دی پی، nonverbal cues یک سیستم سیگنال دهی ناآگاه است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 4,
        kpiSuffix: "",
        kpiCaption: "دفاع تاکتیکی پشت سر هم در یک پاسخ (Salesman)",
        sourceLabel: "Davanloo • Tactical Defenses II (p. 188)",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 25,
      title: "عمدی نبود؟ فرقی نمی‌کند",
      subtitle: "۵ نشانه کلیدی بدن که درمانگر لحظه‌به‌لحظه می‌پاید",
      voText: "درمانگر لحظه به لحظه نگاه را می پاید: فرار از چشم، لبخند دفاعی، مشت کردن دست، آه عمیق، یا بدن بی حرکت. مراجع می گوید عمدی نبود، اما داوانلو می گوید فرقی نمی کند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "Nonverbal Cues (p. 191)",
        leftPoints: ["avoidance of eye contact", "smiling و clenching hands", "deep sighs و board-like"],
        rightTitle: "زنجیره دفاع تاکتیکی",
        rightPoints: ["passive-compliance", "rumination", "rationalization و vagueness"],
        sourceLabel: "Davanloo • Tactical Defenses II",
      },
    },
    {
      id: "sign2",
      startSec: 25,
      endSec: 37,
      title: "وکیل املاک: نگاه و لبخند",
      subtitle: "تمرکز پیوسته روی ۲ نشانه ساده، انکار را باز می‌کند",
      voText: "توی پرونده وکیل املاک، فقط دو نشانه دنبال شد: نگاه و لبخند. با تمرکز مداوم، مراجع از انکار رسید به اعتراف: هیچ وقت در زندگی احساسم را به کسی نگفته ام.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "Parisiuz 2019 (n=40)", value: 8, suffix: " جلسه", highlight: false },
          { label: "Kashefi 2023 (n=40)", value: 9, suffix: " جلسه", highlight: false },
          { label: "Pakdel 2022 (n=30)", value: 20, suffix: " جلسه", highlight: true },
        ],
        sourceLabel: "ISTDP Overview July 2025 • RCT Sessions",
      },
    },
    {
      id: "sign3",
      startSec: 37,
      endSec: 49,
      title: "فروشنده: ۴ دفاع در یک پاسخ",
      subtitle: "passive-compliance → rumination → rationalization → vagueness",
      voText: "توی پرونده فروشنده، یک پاسخ ساده چهار دفاع تاکتیکی پشت سر هم داشت: اول تمکین با باشه، بعد نشخوار، بعد منطق تراشی، و آخرش ابهام با شاید حق با تو باشد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "Pakdel (2022)", value: 30, suffix: " نفر" },
          { label: "Parisiuz (2019)", value: 40, suffix: " نفر" },
          { label: "Mechler (2024)", value: 181, suffix: " نفر" },
          { label: "Mechler (2022)", value: 272, suffix: " نفر" },
        ],
        sourceLabel: "IPDT=ICBT (2022) • Social Anxiety (2024)",
      },
    },
    {
      id: "reframe",
      startSec: 49,
      endSec: 60,
      title: "چشم تیزبین: دیدن پیش از کلمات",
      subtitle: "این دفاع‌ها با یکنواختی شگفت‌انگیزی تکرار می‌شوند",
      voText: "چشم تیزبین یعنی دیدن بدن پیش از کلمات. این الگوها در صدها مراجع با یکنواختی عجیبی تکرار می شوند. ذخیره کن و بنویس کدام نشانه غیرکلامی را بیشتر می بینی.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "کدام Nonverbal Cue را در جلسه بیشتر می‌بینید؟",
      },
    },
  ],
};
