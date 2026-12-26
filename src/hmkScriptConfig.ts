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
  topic: "فاز فشار در Central Dynamic Sequence (CDS) و حرکت به سمت انتقال",
  checklistHeader: "سه اصل فاز فشار:",
  rescuerQuestion: "توی جلسه‌هات چطور اضطراب را به احساس واقعی در رابطه وصل می‌کنی؟",
  durationSec: 56,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 11,
      title: "چرا نباید زود وارد چالش شویم؟",
      subtitle: "هفت فاز Central Dynamic Sequence (CDS)",
      voText: "خیلی از دانشجوها فکر می‌کنند هنر درمانگر، چالش کردنه. اما توی توالی پویای مرکزی یا CDS، تا دفاع‌ها توی رابطه با درمانگر روشن نشوند، حق نداری وارد چالش بشی. کلید این مرحله فاز فشاره.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 7,
        kpiSuffix: "",
        kpiCaption: "فاز اصلی Central Dynamic Sequence (CDS)",
        sourceLabel: "Davanloo (1999) • CDS - Pressure",
      },
    },
    {
      id: "sign1",
      startSec: 11,
      endSec: 24,
      title: "فاز فشار در برابر پرش زودرس به چالش",
      subtitle: "هدف: آشکار کردن مقاومت و احساسات انتقالی",
      voText: "توی فاز فشار با پرسش دقیق و اشاره به آه کشیدن یا مشت شدن دست‌ها، مراجع را به حس در لحظه نزدیک می‌کنی تا مقاومت و احساسات انتقالی خیلی سریع‌تر روی میز بیان.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "پرش زودرس به چالش",
        leftPoints: ["پیش از تبلور انتقال", "افزایش دفاع و سوءتفاهم", "از دست رفتن UTA"],
        rightTitle: "فاز فشار تدریجی",
        rightPoints: ["پرسش دقیق و مثال واقعی", "توجه به عضلات مخطط", "بررسی حس همین لحظه با من"],
        sourceLabel: "Davanloo (1999, pp. 220-222)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "مثال بالینی: از اضطراب تا انتقال",
      subtitle: "صرفه‌جویی در مطالعات بالینی (دلار به ازای هر مورد)",
      voText: "مراجع با آه عمیق می‌گوید فقط مضطرب است. درمانگر می‌پرسد غیر از اضطراب اینجا با من چه حسی داری؟ مراجع اول می‌گوید عصبانی نیستم، بعد به کلافگی می‌رسد و اعتراف می‌کند این حس نسبت به خود درمانگر است.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "درمان توسط رزیدنت (n=140)", value: 3773, suffix: "$", highlight: false },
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
      title: "اثربخشی در پانیک و کار کوتاه‌مدت",
      subtitle: "میانگین جلسات تا کاهش پایدار هزینه و علائم",
      voText: "نکته جذاب اینه که وقتی فشار روی رابطه‌ی حاضر نگه داشته می‌شود، حتی در درمان پانیک و پرونده‌های پیچیده، میانگین جلسات به هفت تا پانزده جلسه می‌رسد.",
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
        sourceLabel: "ISTDP Overview July 2025 • Wiborg & Dahl (1996)",
      },
    },
    {
      id: "reframe",
      startSec: 47,
      endSec: 56,
      title: "سیو کن و تجربه ات را بنویس",
      subtitle: "فاز فشار یعنی حضور دقیق در رابطه حاضر",
      voText: "اگر دانشجوی روان‌شناسی هستی، این ویدیو را سیو کن و در کامنت بنویس چطور اضطراب مراجع را به حس واقعی همین لحظه با خودت وصل می‌کنی.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "تجربه بالینی‌ات را اینجا بنویس",
      },
    },
  ],
};
