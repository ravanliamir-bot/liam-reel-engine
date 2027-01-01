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
  topic: "چرا خودگزارشی درمانگر را فریب می‌دهد؟ — دفاع کلامی و همبستگی معکوس BDI با فشار قلبی",
  checklistHeader: "دفاع کلامی و همبستگی معکوس BDI–RPP:",
  rescuerQuestion: "چه موضوع علمی دیگری را دوست دارید در سری بعدی بسازیم؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "افسردگی کمتر = فشار عروقی کمتر؟ نه!",
      subtitle: "Reversed Correlation: r(32) = -.37 (p<.05)",
      voText: "آیا در بین مراجعان پریشان، نمره پایین افسردگی یعنی فشار عروقی کمتر؟ نه، برعکس. رابطه در عمل معکوس بود.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: -0.37,
        kpiDecimals: 2,
        kpiSuffix: " r",
        kpiCaption: "همبستگی معکوس BDI با فشار عروقی (RPP) در گروه پریشان بالینی",
        sourceLabel: "Shedler et al. (1993) • p.1126",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "دفاع کلامی در آزمون تداعی عبارت",
      subtitle: "Phrase Association Test (Mean Score)",
      voText: "در آزمون تداعی عبارت، دفاع کلامی در گروه سلامت توهمی ده ممیز پنجاه و سه بود، در برابر شش ممیز هفتاد و هشت در سالم واقعی.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "سالم واقعی", value: 6.78, suffix: "", highlight: false },
          { label: "پریشان آشکار", value: 7.18, suffix: "", highlight: false },
          { label: "سلامت توهمی", value: 10.53, suffix: "", highlight: true },
        ],
        sourceLabel: "Shedler, Mayman & Manis (1993) • Verbal Defense",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "مقایسهٔ همبستگی BDI با فشار قلبی",
      subtitle: "Distressed vs Non-Distressed (z=2.0, p<.05)",
      voText: "در افراد بالینی پریشان، هر چه نمره افسردگی پایین‌تر بود، فشار قلبی و عروقی بالاتر می‌رفت. در افراد غیرافسرده اما چنین رابطه‌ای دیده نشد.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "غیرپریشان (n=39)",
        leftPoints: ["r(37) = +.10 (ns)", "نمره BDI هم‌سو با فشار", "بدون الگوی انکار"],
        rightTitle: "پریشان بالینی (n=34)",
        rightPoints: ["r(32) = -.37 (p<.05)", "BDI پایین‌تر ← RPP بالاتر", "فشار پنهان زیر آرامش"],
        sourceLabel: "Shedler et al. (1993) • p.1126",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "چرا فقط پرسشنامه خطرناک است؟",
      subtitle: "Don't Rely on Self-Report Alone",
      voText: "این یعنی درمانگر اگر فقط به نمره پرسشنامه نگاه کند، ممکن است درست پرریسک‌ترین مراجع را سالم تشخیص بدهد.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "سالم واقعی", value: 6.8, suffix: "" },
          { label: "پریشان آشکار", value: 7.2, suffix: "" },
          { label: "توهم سلامت", value: 10.5, suffix: "" },
        ],
        sourceLabel: "Phrase Association Verbal Defense • M Score",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۳ از ۳ — متن ۳۳",
      subtitle: "مجموعهٔ توهم سلامت روان تکمیل شد",
      voText: "مجموعه توهم سلامت روان تمام شد. این آمار را ذخیره کن و برای هم‌کلاسی یا سوپروایزرت بفرست. چه موضوعی را دوست دارید بعدی بسازیم؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "ارسال به همکار + سیو",
        ctaSubtext: "برای هم‌کلاسی یا سوپروایزرت بفرست تا مرور کنید",
      },
    },
  ],
};
