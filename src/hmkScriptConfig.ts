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
  topic: "آیا ISTDP فقط چالش است؟ در جلسه اول ۵۹٪ کار فشار است، فقط ۱۴٪ چالش!",
  checklistHeader: "ترکیب واقعی مداخلات در جلسه اول ISTDP:",
  rescuerQuestion: "در جلسات اول شما کدام مداخله بیشتر است؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "ISTDP فقط چالش است؟ نه، برعکس!",
      subtitle: "۵۹٪ فشار | ۱۴٪ شفاف‌سازی و چالش",
      voText: "آیا این درمان فقط چالش و فشار سنگین است؟ نه، برعکس. در جلسه اول، پنجاه و نه درصد کار درمانگر فشار است و فقط چهارده درصد شفاف‌سازی و چالش است.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 59,
        kpiSuffix: "%",
        kpiCaption: "سهم واقعی فشار (Pressure) در جلسه اول درمان آزمایشی",
        sourceLabel: "Abbass et al. (2008) • n=30",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "چالش زودرس یا فاز فشار؟",
      subtitle: "Kaplan & Sadock 2005 • Phase of Pressure",
      voText: "بسیاری فکر می‌کنند اگر همان اول چالش سنگین بزنند حرفه‌ای‌تر است، اما تا مقاومت در اتاق درمان روشن نشود، چالش زودرس فقط دفاع را سفت‌تر می‌کند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "خطای رایج",
        leftPoints: ["چالش سنگین در ابتدای جلسه", "پیش از آشکار شدن مقاومت", "تشدید دفاع و فاصله‌گیری"],
        rightTitle: "مداخله درست",
        rightPoints: ["فاز فشار مداوم و محترمانه", "تبلور ملموس مقاومت در جلسه", "سپس شفاف‌سازی و چالش"],
        sourceLabel: "Davanloo (2005) • Kaplan & Sadock",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "سهم واقعی مداخلات در ۱ جلسه",
      subtitle: "Abbass, Joffres, & Ogrodniczuk (2008)",
      voText: "در پژوهش جلسه اول روی سی بیمار: پنجاه و نه درصد فشار، نوزده درصد پیوند زدن گذشته و حال، و تنها چهارده درصد شفاف‌سازی و چالش بود.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "فشار (Pressure)", value: 59, suffix: "%", highlight: true },
          { label: "پیوند (Linkage)", value: 19, suffix: "%", highlight: false },
          { label: "شفاف‌سازی و چالش", value: 14, suffix: "%", highlight: false },
        ],
        sourceLabel: "Abbass et al. (2008) • n=30, 1 session",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "پیامدهای ۱ جلسه درمان آزمایشی",
      subtitle: "Pre vs 1-Month Post • BSI Recovery",
      voText: "با همین ترکیب، چهل و سه درصد بیماران بهبود بالینی گرفتند و یک‌سوم دیگر نیازی به ادامه درمان نداشتند.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "بهبودی بالینی (BSI)", value: 43, suffix: "%" },
          { label: "بی‌نیاز به ادامه درمان", value: 33, suffix: "%" },
        ],
        sourceLabel: "Abbass et al. (2008) • 7 stopped meds",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۱ از ۳ — متن ۳۰",
      subtitle: "قسمت بعدی: خنثی‌کردن دفاع «نمی‌فهمم / نمی‌دونم»",
      voText: "چالش بدون فاز فشار، مثل دویدن قبل از گرم کردن است. این نسبت واقعی را برای یک هم‌کلاسی یا سوپروایزر بفرستید و ذخیره کنید. در جلسات اول شما کدام مداخله بیشتر است؟",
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
