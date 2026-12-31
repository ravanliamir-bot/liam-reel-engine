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
  topic: "دیوار بین تو و من — مقاومت در برابر صمیمیت هیجانی و حالت معلق (Limbo state)",
  checklistHeader: "گذر از حالت معلق به گشایش احساس:",
  rescuerQuestion: "مراجعان شما وقتی از صمیمیت می‌ترسند چطور فاصله می‌گیرند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "لبخند وسط فاصله‌گذاری — آرامش واقعی؟ نه!",
      subtitle: "Emotional Closeness Resistance (p.2635)",
      voText: "وقتی مراجع وسط بحث درباره احساس همین لحظه لبخند می‌زند و می‌گوید آرامم، آیا واقعی است؟ نه، برعکس. گاهی این یک دیوار بین تو و او است.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 1,
        kpiSuffix: " دیوار",
        kpiCaption: "حالت معلق و بلاتکلیف (Limbo state) در رابطه با درمانگر",
        sourceLabel: "Kaplan 2005 chapter.pdf • p.2635",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "تشخیص حالت معلق (Limbo state)",
      subtitle: "Smile & Denial of Passivity",
      voText: "مراجع در پاسخ به سوال درباره احساسش لبخند می‌زند و انکار می‌کند که منفعل یا کند شده باشد. این همان حالت معلق و بلاتکلیف در جلسه است.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "ظاهر آرام",
        leftPoints: ["لبخند در پاسخ به سؤال", "انکار کندی و انفعال", "حالت مبهم و معلق"],
        rightTitle: "زیر سطح دفاع",
        rightPoints: ["مقاومت در برابر صمیمیت", "فاصله‌گذاری در رأس T", "انتقال به لایهٔ حس"],
        sourceLabel: "Kaplan 2005 chapter.pdf • p.2635",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "۳ گام بالینی در ISTDP",
      subtitle: "Sustained Pressure Without Humiliation",
      voText: "در سه گام بالینی: اول، لبخند و انکار را بدون تحقیر نشان بدهید. دوم، فشار را روی دیوار فاصله‌گذاری نگه دارید. سوم، تا تبلور مقاومت ادامه بدهید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. نام‌گذاری لبخند و انکار", value: 1, suffix: " شفاف‌سازی", highlight: false },
          { label: "۲. فشار روی دیوار فاصله", value: 2, suffix: " تمرکز", highlight: false },
          { label: "۳. تبلور مقاومت در T", value: 3, suffix: " گشایش", highlight: true },
        ],
        sourceLabel: "Davanloo (2005) • p.2635",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "مسیر گذر به گشایش مستقیم",
      subtitle: "Grief & Intense Guilt Toward Parents",
      voText: "ادامه همین فشار دقیق، احساسات انتقالی را بالا می‌آورد و در پرونده اصلی به گشایش مستقیم، گریه سنگین و موج شدید احساس گناه رسید.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "حالت معلق", value: 1, suffix: "" },
          { label: "تشدید انتقال", value: 2, suffix: "" },
          { label: "تبلور مقاومت", value: 3, suffix: "" },
          { label: "گشایش گناه و عشق", value: 4, suffix: "" },
        ],
        sourceLabel: "Kaplan 2005 chapter.pdf • p.2635",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۲ از ۳ — متن ۳۱",
      subtitle: "قسمت بعدی: ۱۶ مداخله برخورد رو در رو و ۲۰–۳۵ دقیقه",
      voText: "آرامش مصنوعی وسط فاصله، همیشه نشانه پیشرفت نیست. این نقشه را برای یک هم‌کلاسی یا سوپروایزر بفرستید و ذخیره کنید. مراجعان شما وقتی از صمیمیت می‌ترسند چطور فاصله می‌گیرند؟",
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
