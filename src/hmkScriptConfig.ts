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
  topic: "کار روی انتقال: پُرریسک و پُرسود — از 29% تا 81% پاسخ مثبت در یک تشخیص",
  checklistHeader: "سه گام ایمن برای کار روی انتقال:",
  rescuerQuestion: "به نظر شما مهم‌ترین نشانهٔ افت اتحاد درمانی چیست؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "کار روی انتقال همیشه جواب می‌دهد؟ نه!",
      subtitle: "High-Risk, High-Gain Intervention",
      voText: "آیا کار روی انتقال همیشه جواب می‌دهد؟ نه، برعکس. این مداخله می‌تواند هم بسیار سودآور باشد و هم بسیار پرریسک.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 81,
        kpiSuffix: "%",
        kpiCaption: "دامنهٔ پاسخ مثبت در یک تشخیص واحد (۲۹٪ تا ۸۱٪)",
        sourceLabel: "Gabbard et al. (1994) • BPD n=3",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "پاسخ‌های متفاوت در یک تشخیص واحد",
      subtitle: "3 BPD Patients • Upward Collaboration",
      voText: "در یک پژوهش روی سه بیمار با اختلال شخصیت مرزی، پاسخ مثبت به کار انتقالی یکدست نبود: بیست و نه درصد، شصت و سه درصد، و هشتاد و یک درصد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "مراجع اول (BPD)", value: 29, suffix: "%", highlight: false },
          { label: "مراجع دوم (BPD)", value: 63, suffix: "%", highlight: false },
          { label: "مراجع سوم (BPD)", value: 81, suffix: "%", highlight: true },
        ],
        sourceLabel: "Gabbard et al. (1994) • via Textbook of Psychoanalysis",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "۳ گام ایمن برای کار انتقالی",
      subtitle: "Individualize • Pause • Repair First",
      voText: "در سه گام بالینی: اول، به برچسب تشخیصی تکیه نکنید. دوم، اگر همکاری افت کرد، فشار را متوقف کنید. سوم، اول اتحاد را ترمیم کنید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "خطای رایج",
        leftPoints: ["تکیه صرف بر برچسب تشخیص", "ادامه فشار در افت همکاری", "نادیده گرفتن گسست"],
        rightTitle: "مداخله دقیق",
        rightPoints: ["تنظیم بر اساس فرد", "توقف فشار در گارد", "ترمیم اتحاد پیش از انتقال"],
        sourceLabel: "Textbook of Psychoanalysis, 2nd Ed.",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "فقط ۱۰ پژوهش تا پیش از سال ۲۰۰۰",
      subtitle: "Høglend & Gabbard (2011) • Timing Matters",
      voText: "پیش از سال دو هزار، فقط ده پژوهش تعداد تعبیر انتقالی را با نتیجه مقایسه کرده بودند. پس دقت در زمان‌بندی، حیاتی است.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "مراجع ۱", value: 29, suffix: "%" },
          { label: "مراجع ۲", value: 63, suffix: "%" },
          { label: "مراجع ۳", value: 81, suffix: "%" },
        ],
        sourceLabel: "Høglend & Gabbard (2011) • 10 Pre-2000 Studies",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۲ از ۳ — متن ۳۲",
      subtitle: "قسمت بعدی: گسست مواجهه‌ای یا عقب‌نشینی؟",
      voText: "اگر این داده بالینی به کارت آمد، ذخیره‌اش کن و برای یک هم‌کلاسی یا سوپروایزر بفرست. به نظر شما مهم‌ترین نشانه افت اتحاد چیست؟",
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
