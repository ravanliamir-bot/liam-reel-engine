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
  topic: "چک‌لیست عملی ۳ گامی وقتی مراجع در جلسه دفاع می‌کند (ISTDP)",
  checklistHeader: "چک‌لیست پاسخ لحظه‌ای به دفاع:",
  rescuerQuestion: "با کدام دفاع در جلسه بیشتر مکث می‌کنید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "وقتی مراجع طفره می‌رود چه بگوییم؟",
      subtitle: "چک‌لیست عملی ۳ گامی اتاق درمان در ISTDP",
      voText: "وقتی مراجع وسط حرف مهم لبخند می‌زند یا موضوع را عوض می‌کند، دقیقا چه بگوییم؟ این چک‌لیست سه گامی نقشه لحظه‌ای اتاق درمان است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 3,
        kpiSuffix: " گام عملی",
        kpiCaption: "Confrontation → Identification → Clarification",
        sourceLabel: "Roadmap Josette.pdf • Ch.7",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "گام ۱ و ۲: مواجهه و شناسایی",
      subtitle: "Confrontation + Identification روی دفاع (D)",
      voText: "اول با آرامش مواجهه و شناسایی می‌کنیم: متوجه شدید همین که از خشم گفتید لبخند زدید؟ هدف تحقیر فرد نیست؛ فقط دیدن دفاع در لحظه است.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "پاسخ درست (Respect + D)",
        leftPoints: ["«همین که از خشم گفتید لبخند زدید»", "نام‌گذاری دقیق دفاع در لحظه", "احترام کامل به خود مراجع"],
        rightTitle: "خطای رایج",
        rightPoints: ["تحقیر یا فشار خصمانه", "ادامه داستان بیرون از T", "تعبیر شناختی زودهنگام"],
        sourceLabel: "Roadmap Josette.pdf • Davanloo",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "گام ۳: شفاف‌سازی + چراغ قرمز ایمنی",
      subtitle: "Clarification + Red Light Check (توقف فشار در خطر)",
      voText: "بعد پیامد را شفاف می‌کنیم: این لبخند چطور مانع رسیدن شما به احساستان می‌شود؟ اما اگر سرگیجه یا تاری دید دیدید، فورا فشار را متوقف کنید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "شفاف‌سازی هزینه دفاع", value: 3, suffix: " گام", highlight: true },
          { label: "بررسی چراغ قرمز بدنی", value: 3, suffix: " ایمنی", highlight: true },
          { label: "ادامه فشار در سرگیجه", value: 0, suffix: " ممنوع", highlight: false },
        ],
        sourceLabel: "چراغ قرمز: سرگیجه، اسهال، تاری دید",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "عبور زنده روی دو مثلث",
      subtitle: "D (دفاع) → A (اضطراب) → T (درمانگر) → F (احساس)",
      voText: "وقتی دفاع تضعیف شود و اضطراب بدنی تنظیم بماند، از داستان بیرون به تجربه زنده با درمانگر و احساس واقعی زیرین می‌رسیم.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "لبخند / طفره (D)", value: 1, suffix: "" },
          { label: "آه / تنش مخطط (A)", value: 2, suffix: "" },
          { label: "تبلور در رابطه (T)", value: 3, suffix: "" },
          { label: "احساس واقعی (F)", value: 4, suffix: "" },
        ],
        sourceLabel: "Malan (1979) • Davanloo",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قاعده طلایی در اتاق درمان",
      subtitle: "احترام کامل به خود مراجع • صفر سازش با دفاع",
      voText: "اصل طلایی داوانلو را یادتان باشد: احترام کامل به مراجع، و صفر سازش با دفاع خودتخریب‌گر. ذخیره کنید و بنویسید: با کدام دفاع بیشتر مکث می‌کنید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "با کدام دفاع در جلسه بیشتر مکث می‌کنید؟",
      },
    },
  ],
};
