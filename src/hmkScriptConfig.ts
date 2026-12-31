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
  topic: "«شریکِ جرمِ ساکت» — چرا گاهی خشم از والدِ منفعل شدیدتر است؟",
  checklistHeader: "نقشه ۳ مرحله‌ای کشف عامل تداوم‌بخش:",
  rescuerQuestion: "در پرونده‌های شما این الگوی ساکت چطور خودش را نشان می‌دهد؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "خشم فقط از والد پرخاشگر است؟ نه!",
      subtitle: "Partner in Crime / Sustaining Factor (Fig.56)",
      voText: "آیا در ترومای خانوادگی، خشم مراجع فقط نسبت به والد پرخاشگر است؟ نه، برعکس. گاهی خشم از والدی که سکوت کرد، حتی شدیدتر است.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: " مراقب",
        kpiCaption: "بررسی هم‌زمان آزارگر اصلی و شریک ساکت (p.353 note 2)",
        sourceLabel: "Roadmap Josette.pdf • p.353 note 2 & Fig.56",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "آزارگر اصلی در برابر شریکِ ساکت",
      subtitle: "ten Have-de Labije (2003)",
      voText: "در کنار مراقب آسیب‌زننده اصلی، اغلب یک مراقب دوم منفعل هم هست که همه چیز را می‌دید، اما دخالت نکرد و اجازه داد آسیب ادامه پیدا کند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "مراقب آسیب‌زننده",
        leftPoints: ["تحقیر و کنترل آشکار", "پرخاشگری یا آزار مستقیم", "هدف واضحِ خشم مراجع"],
        rightTitle: "شریکِ جرمِ ساکت",
        rightPoints: ["آگاه اما منفعل و تسلیم", "تداوم آسیب با سکوت", "اغلب منشأ خشم شدیدتر"],
        sourceLabel: "Roadmap Josette.pdf • p.353 note 2",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "نقشهٔ ۳ مرحله‌ای بررسی دوگانه",
      subtitle: "3-Step Sustaining Factor Map",
      voText: "در نقشه سه مرحله‌ای: اول، فقط روی آزارگر اصلی تمرکز نکنید. دوم، شریک ساکت را هم بررسی کنید. سوم، ذهن مراجع را از همانندسازی با آن سکوت جدا کنید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. عبور از تک‌محوری روی آزارگر", value: 1, suffix: " گام اول", highlight: false },
          { label: "۲. کشف شریک ساکت (P/T)", value: 2, suffix: " گام دوم", highlight: false },
          { label: "۳. جداسازی ایگو از سکوت", value: 3, suffix: " هدف", highlight: true },
        ],
        sourceLabel: "Roadmap Josette.pdf • Fig.56",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "گشایش احساس در رابطهٔ P و T",
      subtitle: "Unlocking Anger, Guilt & Grief",
      voText: "وقتی این بررسی دوگانه در رابطه حاضر و گذشته انجام می‌شود، خشم، گناه و سوگ پنهان نسبت به همان والد منفعل بالا می‌آید.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "کشف عامل ساکت", value: 1, suffix: "" },
          { label: "جداسازی از سکوت", value: 2, suffix: "" },
          { label: "بررسی در T و P", value: 3, suffix: "" },
          { label: "دسترسی به I/F", value: 4, suffix: "" },
        ],
        sourceLabel: "Roadmap Josette.pdf • p.353 note 2 & Fig.56",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۲ از ۳ — متن ۲۹",
      subtitle: "قسمت بعدی: تفاوت شرم با درد تروما و پژوهش Cornelissen",
      voText: "سکوت در برابر آسیب، بی‌طرفی نیست؛ عامل تداوم آسیب است. این نکته را برای یک هم‌کلاسی یا سوپروایزر بفرستید و ذخیره کنید. در پرونده‌های شما این الگوی ساکت چطور خودش را نشان می‌دهد؟",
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
