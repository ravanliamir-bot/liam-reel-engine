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
  topic: "آیا اضطراب بدنی یعنی ضعف؟ نه، برعکس! — بیدار کردن ایگوی مشاهده‌گر در دقیقه ۳۰",
  checklistHeader: "نقشه ۳ مرحله‌ای بیدار کردن ایگوی مشاهده‌گر:",
  rescuerQuestion: "مراجع شما اضطراب را با چه برچسبی قضاوت می‌کند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "اضطراب بدنی یعنی ضعف؟ نه، برعکس!",
      subtitle: "«اگر مضطرب بشم یعنی ضعیفم!» (Fig.46)",
      voText: "وقتی مراجع می‌گوید اگر مضطرب بشم یعنی ضعیفم، آیا لرزش و تپش قلب در جلسه واقعا نشانه ضعف است؟ نه، برعکس.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 30,
        kpiSuffix: " دقیقه",
        kpiCaption: "نقطه عطف جداسازی ایگو از فرامن در جلسه (Fig.46)",
        sourceLabel: "Roadmap Josette.pdf • Fig.46",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "برچسب فرامن در برابر نگاه بالینی",
      subtitle: "Separating Ego from Punitive Superego",
      voText: "تا وقتی فرامن تنبیه‌گر این برچسب ضعف را روی اضطراب بزند، مراجع نمی‌تواند نشانه‌های بدنی خودش را مشاهده کند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "برچسب فرامن",
        leftPoints: ["لرزش = ضعف شخصی", "شرم از تپش قلب", "قفل شدن خودمشاهده‌گری"],
        rightTitle: "ایگوی مشاهده‌گر",
        rightPoints: ["اضطراب = داده زیستی", "پایش آگاهانه مسیر تخلیه", "چراغ قرمز = توقف و تنظیم"],
        sourceLabel: "Roadmap Josette.pdf • Fig.46",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "نقشه ۳ مرحله‌ای در اتاق درمان",
      subtitle: "3-Step Observing Ego Protocol",
      voText: "در نقشه سه مرحله‌ای: اول ایگو را از فرامن جدا کنید، دوم اضطراب را داده زیستی ببینید، و سوم در چراغ قرمز فشار را متوقف کنید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. جداسازی ایگو از فرامن", value: 1, suffix: " گام اول", highlight: false },
          { label: "۲. اضطراب به عنوان داده زیستی", value: 2, suffix: " گام دوم", highlight: false },
          { label: "۳. توقف فشار در چراغ قرمز", value: 3, suffix: " ایمنی", highlight: true },
        ],
        sourceLabel: "Roadmap Josette.pdf • Text 28",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "شواهد بالینی و پژوهشی (2024)",
      subtitle: "Hojjati et al. (2024) • 15×90m Weekly",
      voText: "در دقیقه 30 جلسه در فیگور 46، با بیدار شدن ایگوی مشاهده‌گر دفاع کمی ناخودآشنا می‌شود. در پژوهش حجتی 2024 با 30 نفر طی 15 جلسه شرم کاهش یافت.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "نفر مطالعه (n)", value: 30, suffix: "" },
          { label: "تعداد جلسات ۹۰د", value: 15, suffix: "" },
          { label: "پیگیری (ماه)", value: 2, suffix: "" },
          { label: "دقیقه عطف Fig.46", value: 30, suffix: "" },
        ],
        sourceLabel: "Hojjati et al. (2024) • ISTDP Overview",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۳ از ۳ — متن ۲۸",
      subtitle: "قسمت بعدی: جداسازی ایگو از فرامن تنبیه‌گر در ۱۰ ثانیه",
      voText: "اضطراب ضعف نیست، قطب‌نمای ایمنی است. این چک‌لیست را برای یک هم‌کلاسی یا سوپروایزر بفرستید و بنویسید: مراجع شما اضطراب را با چه برچسبی قضاوت می‌کند؟",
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
