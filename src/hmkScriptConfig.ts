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
  topic: "تفاوت شرم با درد تروما — چرا برخی مراجعان به‌جای رضایت، دنبال تنبیه می‌گردند؟",
  checklistHeader: "نقشه ۳ مرحله‌ای تمایز شرم از درد تروما:",
  rescuerQuestion: "مراجعان شما بیشتر کدام الگوی خودتنبیه‌گری را تکرار می‌کنند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "شرم همان درد تروما است؟ نه، برعکس!",
      subtitle: "Shame vs Pain of Trauma (p.239, p.353 note 1)",
      voText: "آیا شرم در اتاق درمان همان درد تروما است؟ نه، برعکس. شرم یک دفاع است که از قضاوت بخش سرزنشگر ذهن می‌آید.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 88,
        kpiSuffix: "%",
        kpiCaption: "اشتغال در پیگیری ۱۰ساله (از ۳۹٪ پیش از درمان)",
        sourceLabel: "Cornelissen (2014) • n=155",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "چرا به جای رضایت دنبال تنبیه؟",
      subtitle: "Superego Pathology (Roadmap p.401)",
      voText: "وقتی کودکی برای خشم خودش هیچ بزرگسال حامی نداشته باشد، به خودش برچسب بد بودن می‌زند و در بزرگسالی به جای رضایت، دنبال تنبیه می‌گردد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "شرم (دفاع فرامن)",
        leftPoints: ["قضاوت: «من بدم / گناهکارم»", "تداوم آسیب‌شناسی فرامن", "جستجوی تنبیه به‌جای رضایت"],
        rightTitle: "درد تروما (اولیه)",
        rightPoints: ["درد واقعی دلبستگی", "خشم معتبر بی‌حامی", "نیاز به پذیرش و سوگ"],
        sourceLabel: "Roadmap Josette.pdf • p.239 & p.401",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "نقشهٔ ۳ مرحله‌ای اتاق درمان",
      subtitle: "3-Step Shame vs Trauma Protocol",
      voText: "در نقشه سه مرحله‌ای: اول، شرم را با درد اصلی تروما یکی نکنید. دوم، به دنبال الگوی تنبیه در روابط باشید. سوم، گناه واقعی را از خودسرزنشی جدا کنید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. تفکیک شرم از درد تروما", value: 1, suffix: " گام اول", highlight: false },
          { label: "۲. کشف الگوی تنبیه در روابط", value: 2, suffix: " گام دوم", highlight: false },
          { label: "۳. جداسازی گناه واقعی", value: 3, suffix: " هدف", highlight: true },
        ],
        sourceLabel: "Roadmap Josette.pdf • p.239, p.353 note 1",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "پژوهش ۱۰ ساله Cornelissen (2014)",
      subtitle: "n=155 • حداکثر ۶ ماه درمان ISTDP",
      voText: "در یک پیگیری بلندمدت روی صد و پنجاه و پنج بیمار با حداکثر شش ماه درمان، اشتغال پایدار از سی و نه درصد به هشتاد و هشت درصد رسید.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "۱ سال پیش از درمان", value: 39, suffix: "%" },
          { label: "۱۰ سال پس از درمان", value: 88, suffix: "%" },
        ],
        sourceLabel: "Cornelissen (2014) • n=155, max 6 mo",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۳ از ۳ — پایان متن ۲۹",
      subtitle: "سری بعدی: متن جدید را بفرستید یا ادامه دهید",
      voText: "شرم، حکم دادگاه درونی است نه درد واقعی دلبستگی. این نقشه را برای یک هم‌کلاسی یا سوپروایزر بفرستید و ذخیره کنید. مراجعان شما بیشتر کدام الگوی خودتنبیه‌گری را تکرار می‌کنند؟",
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
