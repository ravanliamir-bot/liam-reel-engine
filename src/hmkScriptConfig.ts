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
  topic: "نردبان ۳پله‌ای خشم — چرا حتی کلمهٔ «خشم» گاهی دفاع تاکتیکی است؟",
  checklistHeader: "نردبان ۳پله‌ای خشم در داوانلو (۲۰۰۵):",
  rescuerQuestion: "مراجعان شما بیشتر در کدام پله متوقف می‌شوند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "حتی کلمهٔ «خشم» هم دفاع است؟ بله!",
      subtitle: "Davanloo (2005) • Kaplan & Sadock ch.30.9",
      voText: "آیا وقتی مراجع می‌گوید عصبانی هستم، به احساس واقعی رسیده‌ایم؟ نه، همیشه نه. گاهی حتی خود کلمه خشم یک دفاع است.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 8,
        kpiSuffix: " از ۱۰۰۰+",
        kpiCaption: "تعداد بیماران بسیار پاسخ‌ده در طیف داوانلو (۲۰۰۵)",
        sourceLabel: "Kaplan 2005 chapter.pdf • Davanloo",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "ابهام اضطراب (A) در برابر خشم (I/F)",
      subtitle: "Confusion Serves Resistance",
      voText: "بسیاری از مراجعان نمی‌توانند اضطراب را از خشم جدا کنند، و همین ابهام باعث می‌شود درمانگر روی سطح کلامی متوقف شود و به هسته نرسد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "سطح کلامی",
        leftPoints: ["قانع شدن به لفظ «خشم»", "آمیختن اضطراب با خشم", "توقف پیش از هسته ناآگاه"],
        rightTitle: "مداخله ISTDP",
        rightPoints: ["فشار روی تجربه بدنی خشم", "خنثی‌سازی دفاع‌های تاکتیکی", "آزادسازی مسیر احساس و گناه"],
        sourceLabel: "Kaplan 2005 chapter.pdf",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "نردبان ۳پله‌ای خشم",
      subtitle: "Anger → Violent Rage → Murderous Rage + Guilt",
      voText: "در نردبان سه پله‌ای: پله اول خشم معمولی که می‌تواند دفاع باشد؛ پله دوم خشم شدید؛ و پله سوم خشم مرگبار بدوی همراه با گناه عمیق.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. خشم معمولی (دفاع تاکتیکی)", value: 1, suffix: " لایه رویی", highlight: false },
          { label: "۲. خشم شدید (Violent Rage)", value: 2, suffix: " لایه میانی", highlight: false },
          { label: "۳. خشم مرگبار + گناه", value: 3, suffix: " هسته", highlight: true },
        ],
        sourceLabel: "Davanloo (2005) • Kaplan & Sadock",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "طیف مقاومت و هزینه‌اثربخشی",
      subtitle: "Abbass (2002a): n=89 • 14.9 جلسات • $6,202 صرفه‌جویی",
      voText: "در پژوهش بالینی روی بیش از هزار بیمار، فقط هشت نفر در بخش کم‌مقاومت قرار داشتند. بنابراین فشار دقیق روی تجربه بدنی خشم ضروری است.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "بسیار پاسخ‌ده", value: 8, suffix: " نفر" },
          { label: "کل نمونه داوانلو", value: 1000, suffix: "+ نفر" },
        ],
        sourceLabel: "Kaplan 2005 & Abbass (2002a)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۳ از ۳ — پایان متن ۳۰",
      subtitle: "سری بعدی (متن ۳۱): برخورد رو در رو (HOC)",
      voText: "لفظ خشم را با تجربه بدنی آن اشتباه نگیرید. این نردبان را برای یک هم‌کلاسی یا سوپروایزر بفرستید و ذخیره کنید. مراجعان شما بیشتر در کدام پله متوقف می‌شوند؟",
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
