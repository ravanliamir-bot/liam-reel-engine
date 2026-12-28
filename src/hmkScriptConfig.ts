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
  topic: "اتحاد کاری، ایگوی مشاهده‌گر و پیوندهای C–P–T در ۳ جلسه اول (ten Have-de Labije)",
  checklistHeader: "۳ محور پایانی مصاحبه اولیه:",
  rescuerQuestion: "مراجع شما در کدام مهارت بیشتر گیر می‌کند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "ظرفیت کارکرد ایگو در جلسه ۳",
      subtitle: "محورهای ۵ تا ۷ فرم ارزیابی اولیه ISTDP",
      voText: "بعد از بررسی دفاع و اضطراب در سه جلسه اول، نوبت مهم‌ترین سوال ISTDP است: ایگوی مراجع چقدر ظرفیت کار کردن دارد؟",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: " مهارت ایگو",
        kpiCaption: "سنجش ایگوی مشاهده‌گر: تفکیک I/F–A–D و علیت T–C–P",
        sourceLabel: "assessment form initial interview.docx",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "Working Alliance",
      subtitle: "بررسی اتحاد کاری آگاه و ناآگاه پیش از افزایش فشار",
      voText: "اول باید ببینیم آیا درجه‌ای از اتحاد کاری آگاه یا ناآگاه شکل گرفته یا نه؛ چون بدون اتحاد کاری، فشار درمانی فقط مقاومت را بیشتر می‌کند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "Triangle of Conflict",
        leftPoints: ["I/F (احساس/تکانه)", "A (اضطراب)", "D (دفاع)"],
        rightTitle: "Triangle of Person",
        rightPoints: ["T (درمانگر)", "C (افراد فعلی)", "P (افراد گذشته)"],
        sourceLabel: "Adaptive Ego Capacity • ten Have-de Labije",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "مهارت اول: تفکیک I/F–A–D",
      subtitle: "آیا مراجع احساس، اضطراب و دفاع را از هم جدا می‌کند؟",
      voText: "بعد ایگوی مشاهده‌گر را با دو مهارت دقیق می‌سنجیم: اول، تفکیک سه راس مثلث تعارض یعنی احساس، اضطراب و دفاع.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "جلسات اولیه ارزیابی", value: 3, suffix: " جلسه", highlight: false },
          { label: "مهارت‌های ایگوی مشاهده‌گر", value: 2, suffix: " مهارت", highlight: true },
          { label: "راس‌های هر مثلث", value: 3, suffix: " راس", highlight: false },
        ],
        sourceLabel: "assessment form initial interview.docx",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "مهارت دوم: علیت T–C–P",
      subtitle: "پیوند ادراک در روابط با واکنش در مثلث تعارض",
      voText: "دوم، برقراری علیت درست میان ادراک مراجع در مثلث شخص یعنی درمانگر، فعلی و گذشته و واکنش او در مثلث تعارض.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "اتحاد کاری", value: 1, suffix: "" },
          { label: "تفکیک I/F-A-D", value: 2, suffix: "" },
          { label: "علیت T-C-P", value: 3, suffix: "" },
          { label: "گشایش C-P-T", value: 4, suffix: "" },
        ],
        sourceLabel: "مسیر نقشه راه ۳ جلسه اول • ten Have-de Labije",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "طیف، Breakthrough و C–P–T",
      subtitle: "تعیین جایگاه روی طیف نوروز ساختاری و ثبت نقشه راه",
      voText: "در پایان جلسه سوم، جایگاه طیف، وقوع گشایش و پیوندهای C و P و T ثبت می‌شوند. ذخیره کنید و بنویسید: مراجع شما در کدام مهارت بیشتر گیر می‌کند؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "مراجع شما در کدام مهارت بیشتر گیر می‌کند؟",
      },
    },
  ],
};
