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
  topic: "تله تعمیم‌گویی — چطور «با همه همینه!» را در ۱۰ ثانیه ببندیم؟",
  checklistHeader: "مسدودسازی تعمیم‌گویی (Generalization):",
  rescuerQuestion: "مراجع با چه جمله‌ای موضوع را کلی می‌کند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "وقتی مراجع می‌گوید: «با همه همینه!»",
      subtitle: "Generalization Trap (Davanloo 1996, p.162)",
      voText: "وقتی مراجع می‌گوید با همه همین‌طوری است، اگر وارد تحلیل شخصیت طرف مقابل شوید، در تله تعمیم‌گویی افتاده‌اید و جلسه از احساس فاصله می‌گیرد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 1,
        kpiSuffix: " دفاع سریع",
        kpiCaption: "تعمیم‌گویی (Generalization) در پرونده شطرنج‌باز",
        sourceLabel: "5. Tactical Defenses II.pdf • Davanloo 1996, p.162",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "پرونده شطرنج‌باز و مرد تفنگ بادی",
      subtitle: "The Chess Player & The Bee-Bee Gun Man (p.162)",
      voText: "در پرونده شطرنج‌باز، تا درمانگر سراغ خصومت خواهر می‌رود، مراجع بحث را بزرگ می‌کند و می‌گوید او با همه این‌طور است تا خودش دیده نشود.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "حرکت دفاعی (D)",
        leftPoints: ["«با همه همین رفتار را دارد»", "بزرگ کردن دامنه بحث", "فرار از مثال عینی"],
        rightTitle: "مداخله ISTDP",
        rightPoints: ["مسدودسازی فوری (Blocking)", "بازگشت به خود مراجع", "درخواست یک مثال خاص"],
        sourceLabel: "Davanloo (1996, p.162)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "اصلاح خطای تعمیم ادراکی (Discrimination)",
      subtitle: "Perceptual Generalization Error (Roadmap)",
      voText: "طبق کتاب رودمپ، هر چه مراجع خطای تعمیم ادراکی را بهتر ببیند و موقعیت‌ها را دوباره تفکیک کند، دفاع‌های خودکارش کمتر فعال می‌شوند.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "تحلیل شخصیت دیگران", value: 1, suffix: " خطا", highlight: false },
          { label: "توقف تعمیم‌گویی", value: 2, suffix: " مسدودسازی", highlight: false },
          { label: "تفکیک و مثال عینی", value: 3, suffix: " مداخله اصلی", highlight: true },
        ],
        sourceLabel: "Roadmap Josette.pdf • Generalization Error",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "شواهد پژوهشی: خنثی‌سازی دفاع تاکتیکی",
      subtitle: "Nabizadeh et al. (2019) — n = 26, 10 × 45m",
      voText: "پژوهش نبی‌زاده روی 26 مراجع در 10 جلسه 45 دقیقه‌ای نشان داد خنثی‌سازی دفاع‌های تاکتیکی، دفاع‌های نابالغ و اضطراب حالت و صفت را کاهش می‌دهد.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "گروه ISTDP", value: 13, suffix: " نفر" },
          { label: "کنترل فعال", value: 13, suffix: " نفر" },
          { label: "جلسات", value: 10, suffix: " × 45 دقیقه" },
        ],
        sourceLabel: "Nabizadeh et al. (2019) • ISTDP Overview 2025",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۱ از ۳ — متن ۲۷",
      subtitle: "قسمت بعدی: حاشیه‌گویی و فرار به گذشته (Diversification)",
      voText: "با تعمیم همراه نشوید و تمرکز را به یک اتفاق واقعی برگردانید. ذخیره کنید و بنویسید: مراجعان شما با چه جمله‌ای موضوع را کلی می‌کنند؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "مراجعان شما با چه جمله‌ای بحث را کلی می‌کنند؟",
      },
    },
  ],
};
