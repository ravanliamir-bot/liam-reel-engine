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
  topic: "شکار لحظه‌ای عقلانی‌سازی (Intellectualization) و کندی گفتار",
  checklistHeader: "تمایز فکر کردن از حس کردن:",
  rescuerQuestion: "مراجع کجای جلسه ناگهان کند صحبت می‌کند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "وقتی مراجع به‌جای حس کردن، تحلیل می‌کند!",
      subtitle: "Intellectualization & Slowed Speech (Fig.51)",
      voText: "وقتی مراجع به‌جای تجربه احساس، شروع می‌کند به تحلیل و فکر کردن و سرعت حرف زدنش ناگهان کند می‌شود، این عقلانی‌سازی و یک دفاع لحظه‌ای است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 1,
        kpiSuffix: " نشانه کلیدی",
        kpiCaption: "کند شدن ریتم کلام = سرکوب آنی و عقلانی‌سازی",
        sourceLabel: "Roadmap Josette.pdf • Fig.51 (before p.317)",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "نمونه واقعی: «فکر می‌کنم عصبانی بودم...»",
      subtitle: "Davanloo (1996): Thinking Instead of Feeling",
      voText: "در شکل 51 رودمپ، مراجع می‌گوید فکر می‌کنم عصبانی بودم، حدس می‌زند طرف مقابل قضاوتگر است و گفتارش کند می‌شود؛ چون وارد سرکوب آنی شده است.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "حرکت دفاعی (D)",
        leftPoints: ["«فکر می‌کنم عصبانی بودم»", "تحلیل قضاوتگری دیگران", "کندی روانی–حرکتی گفتار"],
        rightTitle: "مداخله ISTDP",
        rightPoints: ["تأیید محرک واقعی", "اشاره لحظه‌ای به کندی کلام", "بازگشت از فکر به حس بدنی"],
        sourceLabel: "Roadmap Fig.51 • Davanloo 1996",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "۳ سرنخ برای شکار عقلانی‌سازی در جلسه",
      subtitle: "Instant Repression & Psychomotor Retardation",
      voText: "داوانلو عقلانی‌سازی را فکر کردن به جای حس کردن می‌داند. پس اگر وسط موضوع حساس ریتم کلام کند شد، آن را به‌عنوان نشانه دفاع گزارش کنید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "تحلیل علت مشکل", value: 1, suffix: " خطا", highlight: false },
          { label: "اشاره به کندی کلام", value: 2, suffix: " تشخیص", highlight: false },
          { label: "تمرکز بر احساس (I/F)", value: 3, suffix: " مداخله درست", highlight: true },
        ],
        sourceLabel: "5. Tactical Defenses II.pdf • Davanloo 1996",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "پشتوانه پژوهشی: تقویت تنظیم هیجان",
      subtitle: "Khandehjam & Valizadeh (2025) — RCT, n = 30",
      voText: "پژوهش خنده‌جام و ولی‌زاده روی 30 نفر در 8 جلسه 50 دقیقه‌ای نشان داد این رویکرد تنظیم هیجان را بالا و تعارض بین‌فردی و پریشانی را پایین می‌آورد.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "گروه ISTDP", value: 15, suffix: " نفر" },
          { label: "لیست انتظار", value: 15, suffix: " نفر" },
          { label: "تعداد جلسات", value: 8, suffix: " × 50 دقیقه" },
        ],
        sourceLabel: "Khandehjam & Valizadeh (2025a, 2025b)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۱ از ۳ — متن ۲۸",
      subtitle: "قسمت بعدی: خوشنودسازی و راه رفتن روی پوست تخم‌مرغ",
      voText: "اجازه ندهید تحلیل طولانی جای احساس واقعی را بگیرد. ذخیره کنید و بنویسید: مراجعان شما وسط کدام موضوع ناگهان کند صحبت می‌کنند؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "مراجعان وسط کدام موضوع کند صحبت می‌کنند؟",
      },
    },
  ],
};
