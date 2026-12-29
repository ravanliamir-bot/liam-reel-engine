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
  topic: "۵ خطای رایج درمانگر تازه‌کار در ISTDP (چک‌لیست عملی اتاق درمان)",
  checklistHeader: "۵ خطای رایج درمانگر تازه‌کار:",
  rescuerQuestion: "بیشتر با کدام خطا درگیر می‌شوید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "۵ خطای رایج درمانگر تازه‌کار در ISTDP",
      subtitle: "چرا دانستن تئوری بدون مهارت لحظه‌ای کافی نیست؟",
      voText: "بسیاری از درمانگران تازه‌کار در ISTDP تئوری را خوب بلدند، اما در اتاق درمان گرفتار پنج خطای تکراری می‌شوند که فرآیند را قفل می‌کند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 5,
        kpiSuffix: " خطای کلیدی",
        kpiCaption: "تفاوت تئوری‌دانی با تسلط لحظه‌ای در اتاق درمان",
        sourceLabel: "Roadmap Josette.pdf • Kaplan (2005)",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "خطای ۱ و ۲: تمرکز بر نتیجه و حاشیه‌روی دفاعی",
      subtitle: "Outcome vs Process & Defensive Tangents",
      voText: "خطای اول وسواس روی نتیجه نهایی به جای فرآیند لحظه‌ای و اتحاد درمانی است. خطای دوم هم دنبال کردن حاشیه‌روی‌های دفاعی مراجع به جای برگشت به احساس است.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "خطای ۱: وسواس نتیجه",
        leftPoints: ["عجله برای breakthrough", "فراموشی اتحاد درمانی", "از دست دادن فرآیند"],
        rightTitle: "خطای ۲: حاشیه‌روی دفاعی",
        rightPoints: ["همراهی با داستان‌سرایی", "دوری از احساس زیرین", "افت فشار بالینی"],
        sourceLabel: "Davanloo (1999, p.248)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "خطای ۳ و ۴: فرامن غافل و تکرار مکانیکی",
      subtitle: "Dismissive Superego & Mechanical Parroting (Barber 2009)",
      voText: "خطای سوم ندیدن فرامن غافل یا بی‌اعتناست که مراجع را بی‌صدا فرسوده می‌کند. خطای چهارم هم تکرار مکانیکی جملات حفظ‌شده است، به جای گفت‌وگوی زنده.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "ندیدن فرامن غافل", value: 3, suffix: " خطر", highlight: true },
          { label: "تکرار مکانیکی جملات", value: 2, suffix: " خطر", highlight: false },
          { label: "کاهش اتحاد واقعی", value: 2, suffix: " اثر", highlight: false },
        ],
        sourceLabel: "Barber (2009) • Roadmap Josette.pdf",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "خطای ۵: شخصی‌سازی انتقال متقابل",
      subtitle: "Personalizing Countertransference (McWilliams p.107)",
      voText: "خطای پنجم شخصی‌سازی انتقال متقابل است؛ یعنی به جای دیدن فشار رابطه، درمانگر فکر کند من درمانگر بدی هستم و در خودش فرو برود.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "فشار مراجع در T", value: 1, suffix: "" },
          { label: "شخصی‌سازی خطا", value: 2, suffix: "" },
          { label: "توقف در خودسرزنشی", value: 3, suffix: "" },
          { label: "بازگشت با سوپرویژن", value: 4, suffix: "" },
        ],
        sourceLabel: "McWilliams (p.107) • Gabbard",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "راه خروج: تمرکز روی لحظه اکنون",
      subtitle: "قسمت بعدی: چرا سوپرویژن ویدیویی در ISTDP ضروری است؟",
      voText: "دیدن این پنج خطا شروع رشد بالینی است. این پست را ذخیره کنید و بنویسید: خودتان بیشتر با کدام یک از این پنج خطا درگیر می‌شوید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "بیشتر با کدام یک از این ۵ خطا درگیر می‌شوید؟",
      },
    },
  ],
};
