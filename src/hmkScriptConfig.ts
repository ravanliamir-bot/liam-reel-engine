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
  topic: "نقشه یک دقیقه ای ISTDP در اتاق درمان (جمع بندی ۵ اصل کلیدی)",
  checklistHeader: "سه گام الگوریتم زنده:",
  rescuerQuestion: "توی جلسه بیشتر درگیر گام اول می شوی یا گام دوم",
  durationSec: 56,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 10,
      title: "نقشه یک دقیقه ای ISTDP در اتاق درمان",
      subtitle: "سه تصمیم هم زمان قبل از هر مداخله",
      voText: "توی قسمت های قبلی از کلمات پوششی و دفاع در جلویی و چراغ راهنمایی و فاز فشار گفتیم. اما حرف اصلی اینجاست. این ها جدا از هم نیستند. درمانگر در هر ثانیه فقط با یک نقشه سه مرحله ای تصمیم می گیرد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 3,
        kpiSuffix: "",
        kpiCaption: "تصمیم هم زمان قبل از هر مداخله بالینی",
        sourceLabel: "Davanloo (1999) • Roadmap Josette",
      },
    },
    {
      id: "sign1",
      startSec: 10,
      endSec: 23,
      title: "گام اول: در جلویی و چراغ راهنمایی",
      subtitle: "ورودی باز + ذهن شفاف در برابر توقف فوری",
      voText: "اول ببین مراجع اصلا در تماس است یا نه. اگر موضوع را بی اهمیت می کند یا در زبان فاصله می گیرد، دفاع در جلویی اولویت دارد. هم زمان چراغ راهنمایی بدن را چک کن. اگر دید مه آلود شود، همان لحظه فشار قطع می شود.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "توقف و تنظیم ایمن",
        leftPoints: ["دید مه آلود یا گسست", "نادیده گرفتن یا سرکوب آنی", "بی اهمیت جلوه دادن"],
        rightTitle: "ادامه و فاز فشار",
        rightPoints: ["ذهن شفاف و روشن", "اضطراب در عضلات مخطط", "در جلویی باز"],
        sourceLabel: "Roadmap Josette • TrafficLights (2011)",
      },
    },
    {
      id: "sign2",
      startSec: 23,
      endSec: 36,
      title: "گام دوم: عبور از لایه سطحی به هیجان",
      subtitle: "مقیاس تصویری عمق دسترسی به احساس واقعی",
      voText: "وقتی در جلویی باز شد و چراغ سبز روشن ماند، تازه نوبت تشخیص کلمات پوششی است. به جای قانع شدن به ناراحتی و کلافگی، آرام از اضطراب بدنی مثل آه کشیدن می پرسی، غیر از اضطراب، اینجا با من چه حسی داری.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "کلمات پوششی و ابهام", value: 25, suffix: "%", highlight: false },
          { label: "سرکوب کندتر و منطق تراشی", value: 55, suffix: "%", highlight: false },
          { label: "اتصال به احساس در انتقال", value: 90, suffix: "%", highlight: true },
        ],
        sourceLabel: "Davanloo (1987, 1999) • مقیاس آموزشی",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 47,
      title: "چرا این تنظیم دقیق نتیجه را تغییر می دهد؟",
      subtitle: "افزایش اشتغال در اختلالات شخصیت (n=155)",
      voText: "دلیل اینکه حتی در بیماران پیچیده تر و حتی در دست درمانگران تازه کار نتیجه واقعی دیده می شود همین است. در این مدل نه فشار کور داریم و نه تفسیر زودرس. فقط تنظیم لحظه به لحظه.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "قبل از درمان", value: 39, suffix: "%" },
          { label: "پس از درمان", value: 88, suffix: "%" },
        ],
        sourceLabel: "Cornelissen (2014), n=155",
      },
    },
    {
      id: "reframe",
      startSec: 47,
      endSec: 56,
      title: "این نقشه را سیو کن",
      subtitle: "توی جلسه بیشتر درگیر گام اول می شوی یا گام دوم؟",
      voText: "اگر می خواهی این پنج تکه را یک جا توی ذهنت نگه داری، این ویدیو را سیو کن و توی کامنت بنویس توی جلسه بیشتر درگیر گام اول می شوی یا گام دوم.",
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
