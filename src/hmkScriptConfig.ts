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
  topic: "۳ سطح سازمان‌یابی شخصیت: نوروتیک، مرزی و سایکوتیک (نانسی مک‌ویلیامز)",
  checklistHeader: "۳ سطح سازمان‌یابی شخصیت در مدل مک‌ویلیامز:",
  rescuerQuestion: "تفکیک کدام دو سطح در اتاق درمان برایتان سخت‌تر است؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "چرا برچسب علامت کافی نیست؟",
      subtitle: "۲ محور تشخیصی نانسی مک‌ویلیامز: تیپ و سطح سازمان‌یابی",
      voText: "دو مراجع ممکن است دقیقا یک علامت مثل فوبیا داشته باشند، اما ساختار روانی کاملا متفاوتی داشته باشند. نانسی مک ویلیامز می‌گوید برچسب علامت کافی نیست.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 3,
        kpiSuffix: " سطح شخصیت",
        kpiCaption: "نوروتیک • مرزی • سایکوتیک (McWilliams, 2nd ed.)",
        sourceLabel: "Psychoanalytic Diagnosis • McWilliams",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "هویت و واقعیت‌آزمایی در ۳ سطح",
      subtitle: "مقایسه پیوستگی خود و ثبات واقعیت‌آزمایی",
      voText: "در مدل مک ویلیامز، سه سطح سازمان‌یابی داریم: نوروتیک با هویت پیوسته و واقعیت‌آزمایی سالم، مرزی با هویت ناپیوسته، و سایکوتیک با واقعیت‌آزمایی مختل.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "Neurotic (نوروتیک)",
        leftPoints: ["هویت پیوسته و واقعیت‌آزمایی پایدار", "دفاع‌های مرتبه دوم و بالغ‌تر"],
        rightTitle: "Borderline / Psychotic",
        rightPoints: ["مرزی: واقعیت‌آزمایی حفظ‌شده (Kernberg)", "سایکوتیک: واقعیت‌آزمایی مختل"],
        sourceLabel: "McWilliams (2nd ed.) • Kernberg (1975)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "دفاع‌های بالغ در برابر بدوی",
      subtitle: "از سرکوب و والایش تا دوپاره‌سازی و همانندسازی فرافکنانه",
      voText: "تفاوت دفاع‌ها کلیدی است: نوروتیک‌ها بیشتر از سرکوب و والایش استفاده می‌کنند، اما در مرزی و سایکوتیک، دفاع‌های بدوی مثل دوپاره‌سازی و انکار غالب است.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "Neurotic (بالغ / مرتبه ۲)", value: 3, suffix: " سطح", highlight: true },
          { label: "Borderline (بدوی + واقعیت)", value: 2, suffix: " سطح", highlight: false },
          { label: "Psychotic (بدوی فراگیر)", value: 1, suffix: " سطح", highlight: false },
        ],
        sourceLabel: "Psychoanalytic Diagnosis • McWilliams",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "قاعده طلایی مک‌ویلیامز",
      subtitle: "نبود دفاع‌های بالغ مشخصه ساختار مرزی و سایکوتیک است",
      voText: "قاعده طلایی مک ویلیامز این است: دیدن دفاع بدوی زیر استرس شدید تشخیص نوروتیک را رد نمی‌کند؛ نبود دفاع‌های بالغ است که ساختار مرزی یا سایکوتیک را مشخص می‌کند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "اضطراب وجودی", value: 1, suffix: "" },
          { label: "درهم‌تنیدگی/طرد", value: 2, suffix: "" },
          { label: "تعارض فردیت‌یابی", value: 3, suffix: "" },
          { label: "دفاع‌های بالغ", value: 4, suffix: "" },
        ],
        sourceLabel: "Sullivan (1953) • Vaillant (1986) • McWilliams",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "درمان هماهنگ با ساختار شخصیت",
      subtitle: "قسمت بعدی: ۲ آزمون بالینی کرنبرگ برای تفکیک مرزی از سایکوتیک",
      voText: "درمان باید با سطح ساختار هماهنگ شود، نه فقط با علامت ظاهری. ذخیره کنید و بنویسید: تفکیک کدام دو سطح در اتاق درمان برایتان سخت‌تر است؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "تفکیک کدام دو سطح برایتان سخت‌تر است؟",
      },
    },
  ],
};
