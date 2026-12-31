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
  topic: "«باید می‌دونستم چه حسی دارم!» — جداسازی ایگو از فرامن سرزنشگر در ۱۰ ثانیه",
  checklistHeader: "نقشه ۳ مرحله‌ای جداسازی ایگو از فرامن:",
  rescuerQuestion: "مراجعان شما بیشتر با چه جمله‌ای خودشان را سرزنش می‌کنند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "«باید می‌دونستم چه حسی دارم!»",
      subtitle: "خودشناسی نیست؛ حملهٔ فرامن سرزنشگر است",
      voText: "وقتی مراجع می‌گوید باید می‌دانستم چه حسی دارم، آیا این خودشناسی است؟ نه، برعکس. این حمله بخش سرزنشگر ذهن به خود فرد است.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 10,
        kpiSuffix: " ثانیه",
        kpiCaption: "مسدودسازی حملهٔ فرامن پیش از رشد خودسرزنشی",
        sourceLabel: "Roadmap Josette.pdf • before p.319",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "تشبیه سادهٔ اتاق درمان",
      subtitle: "Separating Ego from Punitive Superego",
      voText: "در اتاق درمان، اگر کسی در همین لحظه نداند چه حسی دارد، انتظار داشتن از او مثل این است که از فردی بخواهیم همین الان ببیند، در حالی که فعلا دید ندارد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "فرامن سرزنشگر",
        leftPoints: ["«باید می‌دونستم!»", "حمله به ایگوی تحلیل‌رفته", "تحمیل شرم و دفاع"],
        rightTitle: "واقعیت بالینی",
        rightPoints: ["الان نمی‌داند چه حسی دارد", "تشبیه فردی که فعلا دید ندارد", "توقف بی‌رحمی درون‌روانی"],
        sourceLabel: "Roadmap Josette.pdf • before p.319",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "نقشهٔ ۳ مرحله‌ای جداسازی",
      subtitle: "3-Step Superego Separation",
      voText: "در نقشه سه مرحله‌ای: اول، سرزنش را همان لحظه متوقف کنید. دوم، واقعیت ساده را بگویید که فعلا نمی‌داند چه حسی دارد. سوم، ذهن را از فرا من سرزنشگر جدا کنید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. توقف فوری سرزنش", value: 1, suffix: " گام اول", highlight: false },
          { label: "۲. بیان واقعیت فعلی", value: 2, suffix: " گام دوم", highlight: false },
          { label: "۳. جداسازی ایگو از فرامن", value: 3, suffix: " هدف", highlight: true },
        ],
        sourceLabel: "Roadmap Josette.pdf • Glossary p.401",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "اثر بالینی در ادامهٔ جلسه",
      subtitle: "Lower Pressure Dose & Observing Ego",
      voText: "وقتی این جداسازی انجام می‌شود، نگاه مشاهده‌گر بیدار می‌شود و فشار کمتری برای باز کردن لایه‌های پنهان لازم است.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "مسدودسازی D", value: 1, suffix: "" },
          { label: "جداسازی فرامن", value: 2, suffix: "" },
          { label: "ایگوی مشاهده‌گر", value: 3, suffix: "" },
          { label: "دُز فشار کمتر", value: 4, suffix: "" },
        ],
        sourceLabel: "Roadmap Josette.pdf • Glossary p.401",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۱ از ۳ — متن ۲۹",
      subtitle: "قسمت بعدی: شریکِ جرمِ ساکت (Partner in crime)",
      voText: "نداشتن کلمه برای حس همین لحظه، گناه نیست. این سه گام را برای یک هم‌کلاسی یا سوپروایزر بفرستید و ذخیره کنید. مراجعان شما بیشتر خودشان را با چه جمله‌ای سرزنش می‌کنند؟",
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
