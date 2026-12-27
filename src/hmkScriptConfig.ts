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
  topic: "جلسات بلوکی فشرده‌ی ۳ روزه و Trial Therapy چهار تا پنج ساعته",
  checklistHeader: "معماری جلسات بلوکی داوانلو:",
  rescuerQuestion: "جلسات بلوکی فشرده برای چه مراجعانی مناسب‌تر است؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "۵ تا ۷ جلسه در یک روز",
      subtitle: "قالب رادیکال بلوکی ۳ روزه‌ی داوانلو در دهه‌ی ۱۹۹۰",
      voText: "وقتی بیشتر درمانگران هنوز هفته‌ای یک جلسه‌ی پنجاه دقیقه‌ای برگزار می‌کردند، داوانلو در دهه‌ی نود یک قالب رادیکال ساخت: پنج تا هفت جلسه در روز.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 7,
        kpiSuffix: " جلسه در روز",
        kpiCaption: "حداکثر جلسات روزانه در قالب بلوکی فشرده‌ی ۳ روزه (دهه‌ی ۱۹۹۰)",
        sourceLabel: "Beeber (2018) • Current Psychiatry Reviews",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "هفتگی در برابر بلوکی ۳ روزه",
      subtitle: "چرا فاصله‌ی کوتاه، فرصت بازسازی مقاومت را می‌گیرد؟",
      voText: "توی درمان هفتگی، مقاومت بین دو جلسه دوباره فرصت بازسازی دارد. اما در قالب بلوکی سه روزه، دیوار دفاعی بدون وقفه و در پیوستگی کامل باز می‌شود.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "درمان کلاسیک هفتگی",
        leftPoints: ["۵۰ دقیقه در هفته", "فاصله‌ی طولانی بین جلسات", "فرصت بازسازی مقاومت"],
        rightTitle: "جلسات بلوکی ۳ روزه",
        rightPoints: ["۵ تا ۷ جلسه در روز", "پیوستگی عمیق تجربی", "کاهش افت بین جلسات"],
        sourceLabel: "beeber history istdp 2018.pdf",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "Trial Therapy چهار تا پنج ساعته",
      subtitle: "ارزیابی عمیق ظرفیت ایگو در همان شروع درمان",
      voText: "همراه همین قالب، Trial Therapy هم به چهار تا پنج ساعت رسید؛ یعنی یک ارزیابی عمیق و فشرده که ظرفیت واقعی ایگو را در همان شروع نشان می‌دهد.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "طول بلوک فشرده", value: 3, suffix: " روز", highlight: false },
          { label: "حداکثر Trial Therapy", value: 5, suffix: " ساعت", highlight: false },
          { label: "حداکثر جلسات روزانه", value: 7, suffix: " جلسه", highlight: true },
        ],
        sourceLabel: "Beeber (2018) • 14(3), 131–140",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "از ۱۹۶۲ تا قالب دهه‌ی ۱۹۹۰",
      subtitle: "پایان دادن به درمان‌های طولانی و بی‌نتیجه",
      voText: "از شروع برنامه در سال شصت و دو تا بلوک‌های سه روزه در دهه‌ی نود، هدف داوانلو یک چیز بود: پایان دادن به درمان‌های طولانی و بی‌نتیجه.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "شروع برنامه", value: 1962, suffix: "" },
          { label: "سمپوزیوم ۱", value: 1975, suffix: "" },
          { label: "بلوک ۳ روزه", value: 1990, suffix: "" },
          { label: "کارگاه مونترال", value: 2007, suffix: "" },
        ],
        sourceLabel: "خط زمانی ISTDP • Beeber (2018)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "دوز و پیوستگی = تغییر واقعی",
      subtitle: "گاهی مشکل تکنیک نیست؛ فاصله‌ی زیاد جلسات است",
      voText: "گاهی مسئله تکنیک نیست؛ دوز و پیوستگی جلسات است. ذخیره کنید و بنویسید: به نظرتان جلسات بلوکی فشرده برای چه مراجعانی مناسب‌تر است؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "جلسات بلوکی فشرده برای چه مراجعانی مناسب‌تر است؟",
      },
    },
  ],
};
