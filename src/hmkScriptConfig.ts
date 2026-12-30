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
  topic: "۳ شاخص زمانی شدت اضطراب، مکانیسم IBS و شواهد روان‌تنی ISTDP",
  checklistHeader: "۳ شاخص زمانی + مکانیسم IBS:",
  rescuerQuestion: "بیشتر با کدام شاخص زمانی مواجه می‌شوید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "چرا مراجع می‌گوید: من اضطراب ندارم؟",
      subtitle: "۳ شاخص زمانی شدت اضطراب + مکانیسم IBS",
      voText: "خیلی از مراجعان با درد شدید معده یا روده می‌گویند من اصلا مضطرب نیستم؛ اما سه شاخص زمانی نشان می‌دهد سیستم خودمختارشان زیر فشار شکسته است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 63,
        kpiSuffix: " مطالعه روان‌تنی",
        kpiCaption: "حجم شواهد بالینی ISTDP در شرایط جسمانی و روان‌تنی",
        sourceLabel: "ISTDP OVERVIEW JULY 2025.docx",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "۳ شاخص دینامیک زمانی اضطراب",
      subtitle: "Velocity of Rise • Duration • Velocity of Fall",
      voText: "علاوه بر نوع نشانه، سه زمان را بسنجید: سرعت اوج‌گیری، مدت دوام، و سرعت فروکش. اوج‌گیری سریع، دوام طولانی و فروکش کند یعنی تنظیم اضطراب ضعیف است.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "تنظیم ضعیف اضطراب",
        leftPoints: ["اوج‌گیری سریع (Fast rise)", "دوام طولانی (Long duration)", "فروکش کند (Slow fall)"],
        rightTitle: "تنظیم سالم‌تر اضطراب",
        rightPoints: ["اوج‌گیری تدریجی", "مدت کوتاه", "فروکش سریع‌تر"],
        sourceLabel: "Roadmap Josette.pdf • ۳ شاخص زمانی",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "مکانیسم زیستی IBS (Englert, 2004)",
      subtitle: "استرس مزمن → محور HPA و CRH → اختلال عصب واگ",
      voText: "در استرس مزمن، محور HPA بیش‌فعال می‌شود، CRH بالا می‌رود و سیگنال عصب واگ مختل می‌شود؛ به همین دلیل رنج واقعی جسمی اغلب پشت نام اضطراب پنهان می‌ماند.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. بیش‌فعالی محور HPA", value: 3, suffix: " فشار", highlight: true },
          { label: "۲. افزایش CRH مغز", value: 3, suffix: " پیام", highlight: true },
          { label: "۳. اختلال عصب واگ (IBS)", value: 2, suffix: " علامت", highlight: false },
        ],
        sourceLabel: "Englert (2004) • Roadmap Josette.pdf",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "شواهد پژوهشی: ۶۳ مطالعه روان‌تنی",
      subtitle: "Hakami (2024) IBS-D • Lilliengren (2020) Pain ($14,000)",
      voText: "از شصت‌وسه مطالعه روان‌تنی ISTDP، کارآزمایی حکامی علائم روده تحریک‌پذیر را کاهش داد؛ و پژوهش لیلینگرن روی درد مزمن، چهارده هزار دلار هزینه درمانی را پایین آورد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "Hakami 2024 (n=30)", value: 1, suffix: "" },
          { label: "کاهش علائم IBS-D", value: 2, suffix: "" },
          { label: "Lilliengren (n=228)", value: 3, suffix: "" },
          { label: "صرفه‌جویی $14,000", value: 4, suffix: "" },
        ],
        sourceLabel: "Hakami (2024) • Lilliengren (2020, 6.1 جلسه‌)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "خلاصه عملی برای ارزیابی بالینی",
      subtitle: "متن ۲۳ کامل شد — قسمت بعدی: اتحاد آگاه و ناآگاه",
      voText: "پس فقط به حرف مراجع اکتفا نکنید؛ ریتم بدنی اضطراب را بخوانید. ذخیره کنید و بنویسید: بیشتر با کدام شاخص زمانی مواجه می‌شوید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "بیشتر با کدام شاخص زمانی مواجه می‌شوید؟",
      },
    },
  ],
};
