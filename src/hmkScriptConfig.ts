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
  topic: "کاربرد ISTDP در بیماری‌های مزمن جسمی: ۶۳ مطالعه (دیابت، آرتریت روماتوئید و IBS-D)",
  checklistHeader: "۳ کارآزمایی پزشکی ISTDP (۲۰۲۰ تا ۲۰۲۴):",
  rescuerQuestion: "کدام بیماری مزمن را بیشتر در کلینیک با تنش هیجانی می‌بینید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "۶۳ مطالعه روان‌تنی ISTDP",
      subtitle: "چرا کار روی هیجان می‌تواند علائم بیماری مزمن را کم کند؟",
      voText: "آیا روان‌درمانی واقعا روی بیماری‌های مزمن جسمی اثر می‌گذارد؟ طبق مرور دو هزار و بیست و پنج، شصت و سه مطالعه ISTDP روی شرایط جسمانی و روان‌تنی انجام شده است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 63,
        kpiSuffix: " مطالعه",
        kpiCaption: "پژوهش‌های ISTDP در شرایط پزشکی و روان‌تنی",
        sourceLabel: "ISTDP OVERVIEW JULY 2025.docx",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "Alexithymia & Suppression",
      subtitle: "هدف مداخله در بیماران پزشکی چیست؟",
      voText: "هدف انکار بیماری نیست؛ بلکه کاهش سرکوب هیجانی، آلکسی تایمیا و بدتنظیمی اضطراب در سیستم عصبی خودمختار است.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "نه انکار بیماری پزشکی",
        leftPoints: ["واقعیت جسمی و درمان دارویی حفظ می‌شود"],
        rightTitle: "تنظیم اضطراب خودمختار",
        rightPoints: ["کاهش سرکوب هیجانی و آلکسی‌تایمیا", "پردازش ایمن هیجان در رابطه درمانی"],
        sourceLabel: "Roadmap Josette.pdf • July 2025",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "دیابت نوع ۲ و آرتریت روماتوئید",
      subtitle: "نتایج دو کارآزمایی با نمونه ۴۰ نفره (۲۰۲۱ و ۲۰۲۰)",
      voText: "در دیابت نوع دو، هشت جلسه درمان تنظیم هیجان و سرسختی سلامت را بالا برد؛ و در آرتریت روماتوئید، پانزده جلسه اضطراب و علائم مفصلی را کاهش داد.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "دیابت نوع ۲ (۸ جلسه)", value: 40, suffix: " نفر", highlight: false },
          { label: "آرتریت روماتوئید (۱۵ جلسه)", value: 40, suffix: " نفر", highlight: true },
          { label: "IBS-D (Hakami 2024)", value: 30, suffix: " نفر", highlight: false },
        ],
        sourceLabel: "Moharer 2021 • Amani 2020 • Hakami 2024",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "IBS-D و التهاب روده (IBD)",
      subtitle: "کاهش سرکوب هیجانی و شدت علائم گوارشی",
      voText: "در سندرم روده تحریک‌پذیر هم سی بیمار در کارآزمایی دو هزار و بیست و چهار بررسی شدند و سرکوب هیجانی و شدت علائم روده‌ای کم شد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "سرکوب کمتر", value: 1, suffix: "" },
          { label: "تنظیم ANS", value: 2, suffix: "" },
          { label: "آلکسی‌تایمیا کمتر", value: 3, suffix: "" },
          { label: "بهبود علائم", value: 4, suffix: "" },
        ],
        sourceLabel: "Hakami (2024) • Watt & Irving (2019, n=7)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "بدن و هیجان از هم جدا نیستند",
      subtitle: "گام بعدی: بیماری‌های قلبی، سرطان، کووید و تشنج عملکردی",
      voText: "بدن و هیجان از هم جدا نیستند. ذخیره کنید و بنویسید: کدام بیماری مزمن را بیشتر در کلینیک با تنش هیجانی می‌بینید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "کدام بیماری مزمن را بیشتر با تنش هیجانی می‌بینید؟",
      },
    },
  ],
};
