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
  topic: "سرکوب آنی در برابر سرکوب کندتر و دفاع در جلویی",
  checklistHeader: "سه اصل تشخیص دفاع:",
  rescuerQuestion: "توی جلسه بیشتر با دفاع در جلویی مواجه می شی یا در زیرزمین",
  durationSec: 56,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 10,
      title: "دفاع مراجع در کدام لحظه وارد می شود؟",
      subtitle: "در جلویی (سطح محرک) ≠ در زیرزمین (سطح پاسخ)",
      voText: "وقتی مراجع می گه عصبانی نیستم و بعد می گه ولش کن موضوع مهمی نیست، روی کدومش باید کار کنی؟ اگر روی اولی پافشاری کنی، جلسه گیر می کنه. قانون داوانلو ساده است، دفاع در جلویی همیشه اولویت داره.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: "",
        kpiCaption: "سطح اصلی انسداد پردازش هیجان",
        sourceLabel: "Roadmap Josette • Frijda (1993)",
      },
    },
    {
      id: "sign1",
      startSec: 10,
      endSec: 23,
      title: "در جلویی در برابر در زیرزمین",
      subtitle: "اولویت همیشه با باز کردن ورودی اطلاعات است",
      voText: "دفاع در جلویی همون ابتدای مسیر، ورودی دردناک را نادیده می گیره یا معنای اون رو عوض می کنه، مثل بی اهمیت جلوه دادن یا تغییر موضوع. دفاع در زیرزمین جلوی تجربه خشم و نشانه های بدنی را می گیره. تا ورودی باز نشه، کار روی پاسخ بی نتیجه است.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "در زیرزمین (سطح پاسخ)",
        leftPoints: ["انکار خشم", "منطق تراشی", "جسمانی سازی"],
        rightTitle: "در جلویی (اولویت اول)",
        rightPoints: ["بی اهمیت جلوه دادن", "تغییر موضوع", "تحریف معنای محرک"],
        sourceLabel: "Roadmap Josette (pp. 37-45)",
      },
    },
    {
      id: "sign2",
      startSec: 23,
      endSec: 36,
      title: "سرکوب آنی در برابر سرکوب کندتر",
      subtitle: "حجم نمونه سه کارآزمایی افسردگی (نفر)",
      voText: "سرکوب گرهای آنی بلافاصله در مبدا و پیش از تحلیل، مسیر رو می بندن؛ مثل انکار، خالی کردن ذهن و کندی حرکتی. اما سرکوب گرهای کندتر در مرحله تحلیل وارد می شن؛ مثل وقتی مراجع بعد از طعنه مادرش می گه خودش حق داشته چون درس نخونده.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "Ajilchi et al. (2016) • نفر", value: 32, suffix: "", highlight: false },
          { label: "Town, Abbass (2017) • نفر", value: 60, suffix: "", highlight: false },
          { label: "Heshmati et al. (2023) • نفر", value: 86, suffix: "", highlight: true },
        ],
        sourceLabel: "ISTDP Overview July 2025",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 47,
      title: "شواهد پژوهشی در افسردگی و سرکوب",
      subtitle: "دوسوم علائم باقی مانده در STAR*D • صرفه جویی ۵۰۳ دلار",
      voText: "چرا این تشخیص دقیق این قدر مهمه؟ چون وقتی علائم باقی بمونه، احتمال عود افسردگی بیش از سه برابر سریع تر می شه. توی بیست مطالعه و دوازده کارآزمایی، این رویکرد هم افسردگی و هم سرکوب هیجانی را کاهش داده.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "کارآزمایی RCT", value: 12, suffix: "" },
          { label: "کل مطالعات", value: 20, suffix: "" },
        ],
        sourceLabel: "ISTDP Overview July 2025 • Trivedi (2006)",
      },
    },
    {
      id: "reframe",
      startSec: 47,
      endSec: 56,
      title: "سیو کن و تجربه ات را بنویس",
      subtitle: "توی جلسه بیشتر با در جلویی مواجه می شی یا زیرزمین؟",
      voText: "اگر دانشجوی روانشناسی هستی، این ویدیو رو سیو کن و توی کامنت بنویس توی جلسه بیشتر با دفاع در جلویی مواجه می شی یا در زیرزمین.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "بدون لینک خام در کپشن",
      },
    },
  ],
};
