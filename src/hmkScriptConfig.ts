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
  topic: "اتحاد درمانی آگاه و ناآگاه + توالی ۳ گامی مداخله در ISTDP",
  checklistHeader: "۲ لایه اتحاد + فرمول ۳ گامی:",
  rescuerQuestion: "بیشتر روی کدام گام گیر می‌کنید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "دو لایه اتحاد درمانی در ISTDP",
      subtitle: "چرا هیچ تکنیکی بدون اتحاد درمانی کار نمی‌کند؟",
      voText: "هیچ تکنیک و فشاری در ISTDP بدون اتحاد درمانی کار نمی‌کند؛ و مسئولیت ساخت اولیه آن کاملا با درمانگر است، نه با مراجع.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: " لایه اتحاد",
        kpiCaption: "Conscious + Unconscious Working Alliance (Ch.7)",
        sourceLabel: "Roadmap Josette.pdf • pp.122–130",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "اتحاد آگاه در برابر اتحاد ناآگاه",
      subtitle: "Conscious Alliance = پیش‌شرط فعال‌سازی Unconscious Alliance",
      voText: "اتحاد آگاه یعنی اراده هشیار مراجع برای بهبودی و رویارویی با حقیقت. اتحاد ناآگاه اما نیروی احساسات سرکوب‌شده است که به نفع سلامت مراجع فشار می‌آورد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "اتحاد آگاه (Conscious)",
        leftPoints: ["اراده هشیار برای بهبودی", "مواجهه با حقیقت دردناک", "پیش‌شرط اتحاد ناآگاه"],
        rightTitle: "اتحاد ناآگاه (Unconscious)",
        rightPoints: ["نیروی احساسات سرکوب‌شده", "فشار برای ابراز سالم", "به نفع سلامت خود مراجع"],
        sourceLabel: "Roadmap Josette.pdf • فصل ۷",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "اتحاد درمانی دقیقاً چطور ساخته می‌شود؟",
      subtitle: "پیوند عاطفی + تعریف مشترک دو مثلث + اهداف میانی",
      voText: "این هم‌پیمانی با پیوند عاطفی، تعریف مشترک از مشکل روی دو مثلث، و توافق روی اهداف میانی ساخته می‌شود؛ تا بخش آگاه، بخش ناآگاه را فعال کند.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "پیوند عاطفی ایمن", value: 3, suffix: " پایه", highlight: true },
          { label: "تعریف مشترک (۲ مثلث)", value: 3, suffix: " نقشه", highlight: true },
          { label: "توافق روی اهداف میانی", value: 2, suffix: " مسیر", highlight: false },
        ],
        sourceLabel: "Roadmap Josette.pdf • pp.122–130",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "فرمول ۳ گامی برای هر راس مثلث تعارض",
      subtitle: "Confrontation → Identification → Clarification",
      voText: "روی هر راس احساس، اضطراب یا دفاع سه گام اجرا می‌کنیم: مواجهه با نشانه، شناسایی و نام‌گذاری دقیق، و شفاف‌سازی کارکرد و پیامد آن برای مراجع.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "۱. Confrontation", value: 1, suffix: "" },
          { label: "۲. Identification", value: 2, suffix: "" },
          { label: "۳. Clarification", value: 3, suffix: "" },
          { label: "تضعیف دفاع / رشد", value: 4, suffix: "" },
        ],
        sourceLabel: "فرمول ۳ گامی روی هر راس مثلث تعارض",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "جمع‌بندی برای کار لحظه‌ای در جلسه",
      subtitle: "قسمت بعدی: ۶ معیار واقعی پایان درمان (Termination)",
      voText: "تکنیک بدون اتحاد فقط فشار خالی است. این پست را ذخیره کنید و بنویسید: در شروع جلسه بیشتر روی کدام گام از این سه‌گانه گیر می‌کنید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "بیشتر روی کدام گام از این سه‌گانه گیر می‌کنید؟",
      },
    },
  ],
};
