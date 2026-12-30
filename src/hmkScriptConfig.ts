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
  topic: "سرزنش کردن ابراز خشم نیست + تشخیص لبخند عصبی در اتاق درمان",
  checklistHeader: "تمایز سرزنش از خشم سالم:",
  rescuerQuestion: "مراجع خشم را با سرزنش پنهان می‌کند یا لبخند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "سرزنش کردن، ابراز خشم نیست!",
      subtitle: "Blaming ≠ Healthy Anger (Roadmap p.163)",
      voText: "غر زدن و سرزنش کردن، ابراز خشم سالم نیست. این یکی از رایج‌ترین خطاهای پنهان در اتاق درمان است که جلوی کار واقعی را می‌گیرد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: " دفاع پنهان",
        kpiCaption: "سرزنش (p.163) و لبخند عصبی (pp.297–298)",
        sourceLabel: "Roadmap Josette.pdf • pp.163, 297–298",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "پرونده سفر ایسلند: کار در تاریکی",
      subtitle: "بدقولی شریک + برچسب هیستریک (p.163)",
      voText: "در پرونده سفر ایسلند در کتاب رودمپ، مراجع از بدقولی شریکش عصبانی است، اما فقط سرزنش می‌کند و دستور رفتاری می‌دهد؛ به این می‌گویند کار در تاریکی.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "دفاع سرزنش (تله)",
        leftPoints: ["غر زدن و دستور رفتاری", "قفل شدن روی رفتار بیرون", "کار در تاریکی (Working blind)"],
        rightTitle: "خشم سالم در ISTDP",
        rightPoints: ["تجربه حس بدنی خشم", "مرزبندی روشن و محترمانه", "حفظ رابطه و دلبستگی"],
        sourceLabel: "Roadmap Josette.pdf • p.163",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "لبخند عصبی: گزارش مسیر اضطراب بدنی",
      subtitle: "Hands → Shoulders → Neck → Chest → Pelvis → Foot",
      voText: "اگر مراجع وسط یک حرف دردناک ناآگاهانه لبخند عصبی زد، مسیر اضطراب را از دست و شانه تا گردن و سینه و پا گزارش کنید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "دست و شانه", value: 1, suffix: " گام اول", highlight: false },
          { label: "گردن و قفسه سینه", value: 2, suffix: " میانی", highlight: false },
          { label: "لگن و حرکت پا", value: 3, suffix: " تخلیه", highlight: true },
        ],
        sourceLabel: "Roadmap Josette.pdf • pp.297–298",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "یافته پژوهشی: اثر تجربه خشم اجتناب‌شده",
      subtitle: "Town, Falkenström, Abbass, & Stride (2022)",
      voText: "پژوهش تاون، فالکنستروم، عباس و استراید نشان می‌دهد تجربه خشم سالمی که قبلا سرکوب می‌شد، از مسیر اتحاد درمانی و بینش، افسردگی را کاهش می‌دهد.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "توقف سرزنش", value: 1, suffix: "" },
          { label: "اتحاد و بینش", value: 2, suffix: "" },
          { label: "تجربه خشم سالم", value: 3, suffix: "" },
          { label: "کاهش افسردگی", value: 4, suffix: "" },
        ],
        sourceLabel: "Town et al. (2022) • ISTDP Overview 2025",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۳ از ۳ — متن ۲۶",
      subtitle: "قسمت بعدی: تله تعمیم‌گویی («با همه همین‌طوریه!»)",
      voText: "سرزنش را متوقف کنید تا مراجع با حس واقعی‌اش روبه‌رو شود. ذخیره کنید و بنویسید: در اتاق درمان شما خشم بیشتر با سرزنش پنهان می‌شود یا لبخند؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "خشم بیشتر با سرزنش پنهان می‌شود یا لبخند؟",
      },
    },
  ],
};
