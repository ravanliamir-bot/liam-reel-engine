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
  topic: "خوشنودسازی و تسلیم (Pleasing / Submission) — وسط غم نگران حال طرف مقابل!",
  checklistHeader: "تشخیص خوشنودسازی و تسلیم در انتقال:",
  rescuerQuestion: "آیا مراجع وسط غم نگران حال آسیب‌زننده می‌شود؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "وسط غم، نگران حال طرف مقابل شد!",
      subtitle: "Pleasing / Submission (Roadmap p.321, Fig.55)",
      voText: "وقتی مراجع وسط گریه و غم می‌گوید می‌خواهم او هم حس خوبی داشته باشد، این بخشش زودرس نیست؛ اغلب دفاع خوشنودسازی و تسلیم در انتقال است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 6,
        kpiSuffix: " شفاف‌سازی",
        kpiCaption: "تعداد شفاف‌سازی پیش از شکست مقاومت انتقالی (p.321)",
        sourceLabel: "Roadmap Josette.pdf • p.321 & Fig.55",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "راه رفتن روی پوست تخم‌مرغ (Fig.55)",
      subtitle: "Walking on Eggshells & Creating a Muddle",
      voText: "در صفحه 321 رودمپ، حتی پس از 6 بار شفاف‌سازی، مراجع باز برای خوشنود کردن اقتدار حدس می‌زند و وسط غم آه می‌کشد تا پدرش حس بدی نگیرد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "الگوی تسلیم (D)",
        leftPoints: ["حدس زدن برای جلب رضایت", "نگرانی از ناراحتی پدر", "آشفته کردن ذهن (Muddle)"],
        rightTitle: "مداخله ISTDP",
        rightPoints: ["نام‌گذاری بدون تحقیر", "دعوت به ماندن در تیم مشترک", "پایش آه عمیق در انتقال"],
        sourceLabel: "Roadmap Josette.pdf • p.321, Fig.55",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "معنای واقعی ترکیب تسلیم و آه عمیق",
      subtitle: "D (Submission) + A (Sigh) = Rising CTF",
      voText: "درمانگر بدون تحقیر، این راه رفتن روی پوست تخم‌مرغ را نام می‌برد و مراجع را به تیم مشترک دعوت می‌کند تا ذهنش شفاف بماند.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "تشویق به بخشش زودرس", value: 1, suffix: " خطا", highlight: false },
          { label: "نام‌گذاری پوست تخم‌مرغ", value: 2, suffix: " شفاف‌سازی", highlight: false },
          { label: "دعوت به تیم مشترک (T)", value: 3, suffix: " مداخله درست", highlight: true },
        ],
        sourceLabel: "Roadmap Josette.pdf • Rising CTF",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "نشانه بالا آمدن احساسات پیچیده انتقالی",
      subtitle: "Complex Transference Feelings (T & P)",
      voText: "بازگشت به دفاع تسلیم همراه با آه کشیدن دقیقا نشانه بالا آمدن احساسات پیچیده انتقالی در رابطه با درمانگر و چهره‌های گذشته است.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "دفاع تسلیم (D)", value: 1, suffix: "" },
          { label: "آه عمیق اضطراب (A)", value: 2, suffix: "" },
          { label: "بالا آمدن CTF", value: 3, suffix: "" },
          { label: "دسترسی به حس در T/P", value: 4, suffix: "" },
        ],
        sourceLabel: "Roadmap Josette.pdf • p.321 & Fig.55",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۲ از ۳ — متن ۲۸",
      subtitle: "قسمت بعدی: برداشتن برچسب ضعف از اضطراب در دقیقه ۳۰",
      voText: "بخشش زودرس را با تسلیم اشتباه نگیرید. ذخیره کنید و بنویسید: مراجعان شما بیشتر در برابر کدام چهره اقتدار روی پوست تخم‌مرغ راه می‌روند؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "این تسلیم بیشتر در برابر کدام چهره اقتدار دیده می‌شود؟",
      },
    },
  ],
};
