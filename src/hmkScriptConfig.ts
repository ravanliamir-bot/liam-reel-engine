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
  topic: "ISTDP در بیماری‌های سنگین پزشکی: قلب، سرطان پستان، کووید-۱۹ و تشنج عملکردی",
  checklistHeader: "۴ پژوهش پزشکی ISTDP (۲۰۲۳ تا ۲۰۲۴):",
  rescuerQuestion: "کدام یک از این ۴ نتیجه پزشکی بیشتر شما را غافلگیر کرد؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "۴ کارآزمایی پزشکی (۲۰۲۳–۲۰۲۴)",
      subtitle: "قلب، سرطان پستان، کووید-۱۹ و تشنج‌های عملکردی",
      voText: "در بیماری‌های سنگین پزشکی مثل قلب و سرطان، روان‌درمانی پویشی چه کمکی می‌کند؟ این چهار نتیجه جدید از سال دو هزار و بیست و سه و بیست و چهار است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 4,
        kpiSuffix: " مطالعه پزشکی",
        kpiCaption: "قلب • سرطان پستان • کووید-۱۹ • Functional Seizures",
        sourceLabel: "ISTDP OVERVIEW JULY 2025.docx",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "Cardiovascular & Breast Cancer",
      subtitle: "Amin Rostamkalai (2024) و Nazeri (2024)",
      voText: "در بیماری قلبی مردان، هشت جلسه درمان کوتاه‌مدت خودمدیریتی و انعطاف شناختی را بالا برد؛ و در سرطان پستان، افسردگی، آلکسی تایمیا و کیفیت زندگی بهتر شد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "قلبی–عروقی (n=34)",
        leftPoints: ["STPP 17 / کنترل 17 • ۸ جلسه", "افزایش خودمدیریتی و انعطاف شناختی"],
        rightTitle: "سرطان پستان (n=36)",
        rightPoints: ["ISTDP 12 / ACT 12 / کنترل 12", "بهبود افسردگی، آلکسی‌تایمیا و QoL"],
        sourceLabel: "Amin Rostamkalai 2024 • Nazeri 2024",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "Post-COVID-19 (Jafari 2024)",
      subtitle: "۱۲ جلسه با پیگیری ۲ ماهه روی ۳۰ بیمار بهبودیافته",
      voText: "در بهبودیافتگان کووید نوزده، دوازده جلسه با پیگیری دو ماهه، افسردگی، اضطراب سلامت و علائم جسمانی را کاهش داد.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "سرطان پستان (Nazeri 2024)", value: 36, suffix: " نفر", highlight: true },
          { label: "قلبی–عروقی (2024)", value: 34, suffix: " نفر", highlight: false },
          { label: "کووید-۱۹ (Jafari 2024)", value: 30, suffix: " نفر", highlight: false },
          { label: "تشنج عملکردی (2023)", value: 18, suffix: " نفر", highlight: false },
        ],
        sourceLabel: "ISTDP OVERVIEW JULY 2025.docx",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "Functional Seizures (2023)",
      subtitle: "فقط ۳ جلسه: مقایسه ۱ سال قبل با ۱ سال بعد (n=18)",
      voText: "و در تشنج‌های عملکردی، فقط سه جلسه کافی بود تا مصرف دارو، مراجعات اورژانس و استفاده از خدمات سلامت روان در یک سال بعد کم شود.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "۳ جلسه ISTDP", value: 1, suffix: "" },
          { label: "کاهش دارو", value: 2, suffix: "" },
          { label: "کاهش اورژانس", value: 3, suffix: "" },
          { label: "پیگیری ۱ ساله", value: 4, suffix: "" },
        ],
        sourceLabel: "Malda-Castillo et al. (2023, n=18)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "روان‌درمانی = کاهش فشار جسمی",
      subtitle: "گام بعدی: جمعیت‌های آسیب‌پذیر در پژوهش‌های ۲۰۲۴–۲۰۲۵",
      voText: "این یعنی روان‌درمانی دقیق فقط حرف نیست؛ هزینه درمان و فشار جسمی را هم کم می‌کند. ذخیره کنید و بنویسید: کدام نتیجه بیشتر شما را غافلگیر کرد؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "کدام نتیجه پزشکی بیشتر شما را غافلگیر کرد؟",
      },
    },
  ],
};
