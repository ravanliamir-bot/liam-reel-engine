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
  topic: "کیس پسر ۹ ساله با ۸ درمانگر قبلی: مرزبندی خشم و اتحاد درمانی",
  checklistHeader: "مراحل شکستن بن‌بست کودک:",
  rescuerQuestion: "سخت‌ترین بن‌بست در کار با کودک برای شما چه بوده؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "۸ درمانگر قبلی و یک بن‌بست",
      subtitle: "کیس بالینی پسر ۹ ساله در جمعیت به‌شدت آسیب‌دیده",
      voText: "یک پسر نه ساله با سه تشخیص همزمان، هشت درمانگر قبلی را تجربه کرده بود و هیچ کدام نتیجه نگرفتند. توی ISTDP چه چیزی این بن بست را شکست؟",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 8,
        kpiSuffix: " درمانگر",
        kpiCaption: "تعداد درمانگرانی که این پسر ۹ ساله پیش از ISTDP تجربه کرده بود",
        sourceLabel: "Gilbert • kids ISTDP.pdf",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "فراتر از برچسب‌های هم‌زمان",
      subtitle: "وقتی PTSD، ADHD و ODD کارکرد دفاعی پیدا می‌کنند",
      voText: "او همزمان PTSD، ADHD و ODD داشت. ولی گیلبرت روی برچسب‌ها نماند؛ دید این رفتارها اغلب راهی دفاعی برای دوری از اضطراب و نزدیکی هیجانی است.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "تشخیص‌های ظاهری",
        leftPoints: ["PTSD", "ADHD", "ODD (نافرمانی مقابله‌ای)"],
        rightTitle: "کارکرد دفاعی پنهان",
        rightPoints: ["فرار از نزدیکی هیجانی", "نشنیدن و فاصله‌گیری", "پنهان کردن اضطراب و افسردگی"],
        sourceLabel: "Gilbert • kids ISTDP.pdf",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "خطای جایگزینی گزارش والدین",
      subtitle: "چرا اتحاد درمانی با کودک از همان جلسه اول می‌شکند؟",
      voText: "خطر بزرگ در کار با کودکان این است که درمانگر گزارش والدین یا مددکار را جایگزین دغدغه‌ی واقعی خود کودک کند و اتحاد درمانی از همان اول بشکند.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "تشخیص‌های هم‌زمان", value: 3, suffix: " اختلال", highlight: false },
          { label: "درمانگران قبلی", value: 8, suffix: " نفر", highlight: true },
          { label: "سن مراجع در شروع", value: 9, suffix: " سال", highlight: false },
        ],
        sourceLabel: "پرونده‌ی بالینی Gilbert • GAF ≤ 50",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "مرزبندی ایمن به‌جای حذف خشم",
      subtitle: "فرمول ایجاد اتحاد و پردازش هیجانی بدون آسیب",
      voText: "تفاوت در یک جمله‌ی ساده بود: هدف درمان حذف خشم تو نیست. هدف این است که خشم را داخل اتاق ایمن و بدون آسیب به کسی تجربه کنی.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "مرزبندی شفاف", value: 1, suffix: "" },
          { label: "اعتباربخشی به خشم", value: 2, suffix: "" },
          { label: "اتحاد درمانی", value: 3, suffix: "" },
          { label: "پردازش ایمن", value: 4, suffix: "" },
        ],
        sourceLabel: "توالی مداخله در کیس پسر ۹ ساله • Gilbert",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "خشم + مرز = اتحاد",
      subtitle: "تجربه‌ی ایمن هیجان به‌جای سرکوب رفتاری",
      voText: "وقتی خشم به‌جای سرکوب، مرزبندی شفاف می‌گیرد، اتحاد درمانی ساخته می‌شود. ذخیره کنید و بنویسید: سخت‌ترین بن‌بست در کار با کودک برای شما چه بوده؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "سخت‌ترین بن‌بست در کار با کودک برای شما چه بوده؟",
      },
    },
  ],
};
