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
  topic: "سه قطب عصبی ترومای رابطه‌ای و آمار ۸۰٪ دلبستگی تیپ D",
  checklistHeader: "سه قطب مدار تنظیم هیجان:",
  rescuerQuestion: "واکنش بدنی مراجع به تغییر لحن یا چهره را چطور مدیریت می‌کنید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "۸۰٪ در دلبستگی آشفته (Type D)",
      subtitle: "داده‌ی کلاسیک Main & Solomon در نوزادان بدرفتاری‌شده",
      voText: "توی هشتاد درصد نوزادانی که بدرفتاری دیده‌اند، الگوی دلبستگی آشفته دیده می‌شود. ولی این آسیب دقیقا کجای مغز ثبت می‌شود؟",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 80,
        kpiSuffix: "٪",
        kpiCaption: "شیوع دلبستگی ناایمن آشفته (Type D) در نوزادان بدرفتاری‌شده",
        sourceLabel: "Main & Solomon • نقل در Schore",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "سه قطب مغز راست در تروما",
      subtitle: "Orbitofrontal، Amygdala و Anterior Cingulate راست",
      voText: "بر اساس داده‌های MRI، توی دو سال اول زندگی حجم نیمکره راست سریع رشد می‌کند و سه قطب کلیدی می‌سازد: آمیگدال، کمربندی قدامی و قشر اوربیتوفرونتال راست.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "پردازش تهدید و آرام‌سازی",
        leftPoints: ["Right Amygdala (زیرآستانه)", "Right Anterior Cingulate", "کورتیزول و ضربان بالاتر"],
        rightTitle: "مدیر اجرایی مغز هیجانی",
        rightPoints: ["Right Orbitofrontal Cortex", "تعدیل شدت و مدت هیجان", "تمایز حال از خاطره گذشته"],
        sourceLabel: "Schore • Dysregulation of the Right Brain",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "پردازش زیرآستانه‌ی تهدید",
      subtitle: "چرا یک تغییر لحن ساده کل سیستم بدن را بهم می‌ریزد؟",
      voText: "آمیگدال راست چهره‌ی خشمگین را حتی بدون آگاهی هشیار پردازش می‌کند. وقتی کنترل اوربیتوفرونتال ضعیف شود، یک تغییر لحن ساده کل سیستم بدن را بهم می‌ریزد.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "ظاهر بزرگسالی مغز (MRI)", value: 2, suffix: " سال", highlight: false },
          { label: "تکمیل مسیرهای فیبری", value: 3, suffix: " سال", highlight: false },
          { label: "دلبستگی Type D (بدرفتاری)", value: 80, suffix: "٪", highlight: true },
        ],
        sourceLabel: "داده‌های MRI نوزادان و Main & Solomon",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "پنجره‌ی بحرانی رشد (۱۲ تا ۳۶ ماه)",
      subtitle: "بلوغ کورتیکولیمبیک و تکمیل مسیرهای فیبری اصلی",
      voText: "بین دوازده تا هجده ماهگی دلبستگی تیپ D واضح می‌شود و تا سه سالگی تمام مسیرهای اصلی مغز راست شکل گرفته‌اند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "آغاز تیپ D", value: 12, suffix: " ماه" },
          { label: "اوج تیپ D", value: 18, suffix: " ماه" },
          { label: "ظاهر بزرگسالی", value: 24, suffix: " ماه" },
          { label: "مسیرهای فیبری", value: 36, suffix: " ماه" },
        ],
        sourceLabel: "رشد مغز راست در ۳ سال اول • Schore",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "پیوند مستقیم با ISTDP",
      subtitle: "کار روی حافظه‌ی ضمنی و نشانه‌های غیرکلامی در لحظه",
      voText: "در ISTDP وقتی روی چهره و لحن صدا کار می‌کنیم، دقیقا روی همین مدار آسیب‌دیده کار می‌کنیم. ذخیره کنید و بنویسید: واکنش بدنی مراجع را چطور مدیریت می‌کنید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "واکنش بدنی مراجع به تغییر لحن یا چهره را چطور مدیریت می‌کنید؟",
      },
    },
  ],
};
