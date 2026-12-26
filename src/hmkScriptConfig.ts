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
  topic: "فاز فشار در توالی پویای مرکزی و حرکت به سمت انتقال",
  checklistHeader: "سه اصل فاز فشار:",
  rescuerQuestion: "توی جلسه چطور اضطراب بدنی را به احساس در رابطه وصل می کنی",
  durationSec: 56,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 10,
      title: "چرا نباید زود وارد فاز چالش شویم؟",
      subtitle: "هفت فاز توالی پویای مرکزی (CDS)",
      voText: "خیلی از دانشجویان فکر می کنن هنر درمانگر فقط چالش کردنه. اما توی توالی پویای مرکزی، تا دفاع ها توی رابطه با درمانگر روشن نشن، حق نداری وارد چالش بشی. کلید این مرحله فاز فشاره.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 7,
        kpiSuffix: "",
        kpiCaption: "فاز اصلی توالی پویای مرکزی (CDS)",
        sourceLabel: "Davanloo (1999) • CDS - Pressure",
      },
    },
    {
      id: "sign1",
      startSec: 10,
      endSec: 23,
      title: "فاز فشار در برابر پرش زودرس به چالش",
      subtitle: "هدف: آشکار کردن مقاومت و احساسات انتقالی",
      voText: "توی فاز فشار با پرسش های کاوشگرانه، مثال دقیق و اشاره به نشانه های بدنی مثل آه کشیدن و مشت کردن دست ها جلو می ریم. هدف اینه که مقاومت و احساس انتقالی خیلی سریع در لحظه حاضر خودشان را نشان بدهند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "پرش زودرس به چالش",
        leftPoints: ["پیش از تبلور انتقال", "افزایش دفاع و سوءتفاهم", "از دست رفتن اتحاد"],
        rightTitle: "فاز فشار تدریجی",
        rightPoints: ["مثال دقیق و مشخص گویی", "تمرکز بر آه و دست مشت شده", "پرسش درباره احساس حاضر"],
        sourceLabel: "Davanloo (1999, pp. 220-222)",
      },
    },
    {
      id: "sign2",
      startSec: 23,
      endSec: 36,
      title: "مثال بالینی: از اضطراب تا کلافگی در انتقال",
      subtitle: "صرفه جویی در مطالعات بالینی (دلار به ازای هر مورد)",
      voText: "مراجع با آه عمیق می گه فقط مضطربه. درمانگر می پرسه غیر از اضطراب اینجا با من چه حسی داری؟ مراجع اول می گه عصبانی نیستم، بعد می رسه به کلافگی، و در نهایت اعتراف می کنه که این حس دقیقاً نسبت به خود درمانگره.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "درمان توسط رزیدنت ها (n=140)", value: 3773, suffix: "$", highlight: false },
          { label: "اختلالات مختلط (n=1082)", value: 12700, suffix: "$", highlight: false },
          { label: "اختلال دوقطبی (n=29)", value: 81632, suffix: "$", highlight: true },
        ],
        sourceLabel: "Abbass et al. (2013, 2015, 2019)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 47,
      title: "اثربخشی حتی در دست کارآموزان",
      subtitle: "میانگین جلسات تا کاهش پایدار هزینه و علائم",
      voText: "نکته جذاب برای دانشجوها اینه که حتی وقتی درمانگرها رزیدنت و تازه کار بودن، توی حدود ده جلسه کاهش چشمگیر هزینه پزشک و بیمارستان ثبت شد. چون قانون فشار، مسیر را روشن نگه می داره.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "مختلط (n=1082)", value: 7.3, suffix: " جلسه" },
          { label: "رزیدنت (n=140)", value: 9.9, suffix: " جلسه" },
          { label: "پانیک (n=40)", value: 15, suffix: " جلسه" },
        ],
        sourceLabel: "ISTDP Overview July 2025",
      },
    },
    {
      id: "reframe",
      startSec: 47,
      endSec: 56,
      title: "سیو کن و تجربه ات را بنویس",
      subtitle: "چطور اضطراب بدنی را به احساس حاضر وصل می کنی؟",
      voText: "اگر دانشجوی روانشناسی هستی، این ویدیو رو سیو کن و توی کامنت بنویس آخرین بار چطور از یک نشانه بدنی توی جلسه رسیدی به احساس واقعی مراجع.",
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
