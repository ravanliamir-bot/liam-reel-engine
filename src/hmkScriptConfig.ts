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
  topic: "۲ آزمون بالینی کرنبرگ برای تفکیک مرزی از سایکوتیک و اتصال به ISTDP",
  checklistHeader: "۲ آزمون تفکیک مرزی/سایکوتیک + فرمت ایمن ISTDP:",
  rescuerQuestion: "تا حالا با آزمون واقعیت‌آزمایی کرنبرگ در جلسه اول کار کرده‌اید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "تفکیک مرزی از سایکوتیک",
      subtitle: "چگونه در جلسه اول دو ساختار دارای دفاع بدوی را جدا کنیم؟",
      voText: "وقتی هم مراجع مرزی و هم مراجع سایکوتیک از دفاع بدوی استفاده می‌کنند، چطور این دو را در جلسه اول از هم جدا کنیم؟",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: " آزمون بالینی",
        kpiCaption: "واقعیت‌آزمایی کرنبرگ (1975/1984) و واکنش به مواجهه دفاعی",
        sourceLabel: "Psychoanalytic Diagnosis • McWilliams",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "Reality Testing (Kernberg)",
      subtitle: "سنجش ادراک از نگاه دیگران به‌جای پرسش از «بینش به بیماری»",
      voText: "آزمون اول، واقعیت‌آزمایی کرنبرگ است: اگر بپرسید آیا می‌داند یک رفتار نامتعارف از نگاه دیگران غیرعادی است، مراجع مرزی می‌پذیرد اما مراجع سایکوتیک مضطرب و سردرگم می‌شود.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "مرزی (Borderline)",
        leftPoints: ["پذیرش نامتعارف بودن از نگاه دیگران", "پاسخ‌دهی موقت به مواجهه دفاعی"],
        rightTitle: "سایکوتیک (Psychotic)",
        rightPoints: ["ترس و سردرگمی عمیق از درک نشدن", "اضطراب و آشفتگی بیشتر با مواجهه"],
        sourceLabel: "Kernberg (1975, 1984) • McWilliams",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "واکنش به مواجهه دفاعی",
      subtitle: "مقایسه پاسخ‌دهی موقت مرزی با آشفتگی سایکوتیک",
      voText: "آزمون دوم، واکنش به مواجهه دفاعی است: مراجع مرزی حداقل یک پاسخ‌دهی موقت نشان می‌دهد، ولی مراجع سایکوتیک معمولا آشفته‌تر می‌شود.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "نوروتیک (فشار استاندارد)", value: 3, suffix: " سطح", highlight: true },
          { label: "مرزی (Graded Format)", value: 2, suffix: " سطح", highlight: false },
          { label: "سایکوتیک (منع مصرف)", value: 1, suffix: " سطح", highlight: false },
        ],
        sourceLabel: "Roadmap Josette.pdf • ISTDP Safety",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "انتخاب فرمت ایمن در ISTDP",
      subtitle: "هماهنگ‌سازی فشار و چالش با ظرفیت واقعی ایگو",
      voText: "در ISTDP این تفکیک حیاتی است: نوروتیک با کار استاندارد، مرزی با قالب درجه‌بندی‌شده و تنظیم لحظه‌به‌لحظه، و سایکوتیک فعال منع مصرف کار استاندارد است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "واقعیت‌آزمایی", value: 1, suffix: "" },
          { label: "مواجهه نرم دفاع", value: 2, suffix: "" },
          { label: "انتخاب فرمت", value: 3, suffix: "" },
          { label: "درمان ایمن", value: 4, suffix: "" },
        ],
        sourceLabel: "Roadmap Josette.pdf • McWilliams",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "تشخیص ساختاری = نقشه ایمنی",
      subtitle: "پیش از فشار و چالش، ساختار شخصیت و اضطراب را بسنجید",
      voText: "تشخیص ساختاری نقشه ایمنی درمان است. ذخیره کنید و بنویسید: تا حالا با آزمون واقعیت‌آزمایی کرنبرگ در جلسه اول کار کرده‌اید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "تا حالا با آزمون واقعیت‌آزمایی کرنبرگ کار کرده‌اید؟",
      },
    },
  ],
};
