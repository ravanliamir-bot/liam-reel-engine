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
  topic: "ترومای زیر ۳ سال در برابر بالای ۴ سال و مفهوم Fusion در ISTDP",
  checklistHeader: "تمایز کلیدی تروما و Fusion:",
  rescuerQuestion: "نشانه‌ی Fusion را چطور در جلسه تشخیص می‌دهید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "زیر ۳ سال یا بالای ۴ سال؟",
      subtitle: "کشف کلیدی دهه‌ی ۲۰۰۰ داوانلو در تکامل ISTDP",
      voText: "یکی از مهم‌ترین کشف‌های دهه‌ی دو هزار داوانلو یک خط مرزی ساده بود: تروما قبل از سه سالگی اتفاق افتاده، یا بعد از چهار سالگی؟",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 3,
        kpiSuffix: " سالگی",
        kpiCaption: "مرز بالینی میان ترومای اولیه (همراه با Fusion) و ترومای ۴ سال به بعد",
        sourceLabel: "Beeber (2018) • Current Psychiatry Reviews",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "مفهوم Fusion (درهم‌آمیختگی)",
      subtitle: "وقتی عشق، خشم و گناه در لایه‌های اولیه گره می‌خورند",
      voText: "چرا این دو سال اینقدر مهم است؟ چون قبل از سه سالگی، عشق، خشم و گناه درهم‌آمیخته می‌شوند؛ پدیده‌ای که داوانلو به آن Fusion می‌گوید.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "ترومای ۳ سال یا زودتر",
        leftPoints: ["درهم‌آمیختگی (Fusion)", "گره‌خوردگی خشم و گناه", "نیاز به تنظیم دقیق فشار"],
        rightTitle: "ترومای ۴ سال به بعد",
        rightPoints: ["تمایز بیشتر احساسات", "ساختار دفاعی مشخص‌تر", "مسیر مستقیم‌تر به ناآگاه"],
        sourceLabel: "Beeber (2018) • تحول دهه‌ی ۲۰۰۰",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "چرا نزدیکی عاطفی تهدیدآمیز می‌شود؟",
      subtitle: "تفاوت خاطره‌ی منفرد با Fusion ساختاری",
      voText: "وقتی این دو لایه درهم می‌روند، هر نزدیکی عاطفی می‌تواند همزمان ترس از آسیب زدن و گناه سنگین را بیدار کند؛ نه فقط یک خاطره‌ی ساده.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "مرز ترومای اولیه", value: 3, suffix: " سالگی", highlight: true },
          { label: "مرز ترومای دیرتر", value: 4, suffix: " سالگی", highlight: false },
          { label: "دهه‌های ضبط ویدئویی", value: 2, suffix: " دهه+", highlight: false },
        ],
        sourceLabel: "beeber history istdp 2018.pdf",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "جایگاه این تمایز در تاریخ ISTDP",
      subtitle: "از Unlocking دهه‌ی ۸۰ تا کارگاه تجربی ۲۰۰۷ مونترال",
      voText: "داوانلو بعد از دو دهه ضبط ویدئویی به این تمایز رسید و در سال دو هزار و هفت کارگاه آموزش تجربی مداربسته مونترال را هم بر همین پایه راه انداخت.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "Unlocking", value: 1980, suffix: "" },
          { label: "جلسات بلوکی", value: 1990, suffix: "" },
          { label: "تمایز Fusion", value: 2000, suffix: "" },
          { label: "کارگاه مونترال", value: 2007, suffix: "" },
        ],
        sourceLabel: "Beeber (2018) • 14(3), 131–140",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "تنظیم سرعت بر اساس سن تروما",
      subtitle: "فهم Fusion یعنی دقت بیشتر در دوز مداخله",
      voText: "وقتی زمان تروما را می‌شناسید، سرعت و نوع فشار جلسه را دقیق تنظیم می‌کنید. ذخیره کنید و بنویسید: نشانه‌ی Fusion را چطور در جلسه تشخیص می‌دهید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "نشانه‌ی Fusion را چطور در جلسه تشخیص می‌دهید؟",
      },
    },
  ],
};
