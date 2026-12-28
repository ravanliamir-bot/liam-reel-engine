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
  topic: "فرم ارزیابی میان‌دوره‌ای ISTDP پس از هر ۱۰ جلسه ۹۰ دقیقه‌ای (ten Have-de Labije)",
  checklistHeader: "۴ محور بازنگری پس از ۱۵ ساعت کار بالینی:",
  rescuerQuestion: "در بازنگری میان‌دوره‌ای کدام محور را بیشتر از قلم می‌اندازیم؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "بازنگری پس از ۱۰ جلسه ۹۰ دقیقه‌ای",
      subtitle: "ایستگاه ۱۵ ساعته در فرم میان‌دوره‌ای ISTDP",
      voText: "بعد از ده جلسه نود دقیقه‌ای، یعنی پانزده ساعت کار بالینی، درمانگر ISTDP پرونده را دوباره بازنگری می‌کند تا مطمئن شود درمان واقعی جلو می‌رود.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 15,
        kpiSuffix: " ساعت کار",
        kpiCaption: "هر بسته ۱۰ جلسه ۹۰ دقیقه‌ای • Check-in Case Conceptualization",
        sourceLabel: "ISTDP Interim Assessment Form.docx",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "Transference & Projection",
      subtitle: "آیا مراجع فرافکنی می‌کند یا انتقال ادراک P روی T و C را می‌بیند؟",
      voText: "اول انتقال و فرافکنی بررسی می‌شود: آیا مراجع هنوز فرافکنی می‌کند، یا حالا می‌فهمد که ادراک گذشته را به درمانگر و اطرافیان منتقل کرده؟",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "Projection (فرافکنی فعال)",
        leftPoints: ["نسبت دادن تعارض درونی به بیرون", "عدم تشخیص تحریف واقعیت"],
        rightTitle: "Transference (آگاهی از انتقال)",
        rightPoints: ["تشخیص انتقال ادراک P روی T", "دیدن تکرار P در روابط فعلی C"],
        sourceLabel: "Interim Assessment • ten Have-de Labije",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "دفاع همخوان و Breakthrough",
      subtitle: "وضعیت دفاع‌های syntonic باقی‌مانده و سطح گشایش بالینی",
      voText: "دوم، دفاع همخوان باقی‌مانده و وضعیت گشایش ثبت می‌شود: آیا گشایش کامل بوده، نسبی، یا هنوز هیچ گشایشی رخ نداده است؟",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "Full Breakthrough", value: 3, suffix: " سطح", highlight: true },
          { label: "Partial Breakthrough", value: 2, suffix: " سطح", highlight: false },
          { label: "No Breakthrough", value: 1, suffix: " سطح", highlight: false },
        ],
        sourceLabel: "ISTDP Interim Assessment Form.docx",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "اثر واقعی در ۶ حوزه رابطه‌ای",
      subtitle: "ارزیابی تغییرات ملموس مراجع خارج از اتاق درمان",
      voText: "سوم، تغییر واقعی زندگی در شش حوزه رابطه‌ای سنجیده می‌شود: شریک عاطفی، فرزندان، دوستان و همکاران، همتایان و مافوق، خواهر و برادر، و والدین.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "شریک عاطفی", value: 1, suffix: "" },
          { label: "فرزندان", value: 2, suffix: "" },
          { label: "دوستان/همکاران", value: 3, suffix: "" },
          { label: "همتا و مافوق", value: 4, suffix: "" },
          { label: "خواهر/برادر", value: 5, suffix: "" },
          { label: "والدین/گذشته", value: 6, suffix: "" },
        ],
        sourceLabel: "۶ حوزه تغییر واقعی • ten Have-de Labije",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "Therapist Self-Review",
      subtitle: "ثبت دشوارهای درمانگر و اصلاح مسیر برای ۱۰ جلسه بعدی",
      voText: "و در پایان، خودبازنگری درمانگر: کجا گیر کرده‌ام و چه چیزی را باید اصلاح کنم؟ ذخیره کنید و بنویسید: کدام محور را بیشتر از قلم می‌اندازیم؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "کدام محور را در بازنگری بیشتر از قلم می‌اندازیم؟",
      },
    },
  ],
};
