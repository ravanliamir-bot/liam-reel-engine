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
  topic: "چرا فراوانی بالای تعبیر انتقال نتیجه را بهتر نمی‌کند؟ (شواهد ISTDP)",
  checklistHeader: "شواهد تعبیر، صلاحیت و پیگیری:",
  rescuerQuestion: "در عمل بیشتر درگیر چه خطایی می‌شوید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "تعبیر زیاد = نتیجه بهتر؟ نه!",
      subtitle: "شواهد پژوهشی درباره فراوانی تعبیر انتقال در روان‌پویشی",
      voText: "خیلی از دانشجویان فکر می‌کنند هرچه بیشتر تعبیر انتقال بدهند درمانگر بهتری‌اند؛ اما پژوهش‌های دقیق نشان می‌دهد این باور می‌تواند نتیجه درمان را ضعیف‌تر کند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 5,
        kpiSuffix: "–10 سال",
        kpiCaption: "پیگیری ویدیویی بلندمدت داوانلو (Client as Evaluator)",
        sourceLabel: "Gabbard • Davanloo 1970s",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "تکرار زیاد تعبیر vs دوز کم تا متوسط",
      subtitle: "Høglend (2008) & Johansson (2010) روی بیماران",
      voText: "طبق یافته‌های هوگلند و یوهانسون، تکرار زیاد تعبیر در بیماران حساس یا دارای اتحاد ضعیف، نتیجه را بدتر می‌کند؛ در حالی که دوز کم تا متوسط بسیار موثرتر است.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "تعبیر زیاد (High Freq)",
        leftPoints: ["نتیجه ضعیف‌تر در بیماران حساس", "افت اتحاد درمانی", "مقاومت و دفاع بیشتر"],
        rightTitle: "دوز کم تا متوسط",
        rightPoints: ["زمان‌بندی دقیق‌تر با اضطراب", "حفظ اتحاد (Alliance)", "بهبود پایدارتر پیامد"],
        sourceLabel: "Høglend (2008) • Johansson (2010)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "پایبندی (Adherence) vs صلاحیت (Competence)",
      subtitle: "Barber (2009) & مسیر بهبود افسردگی (Town 2022)",
      voText: "باربر تاکید می‌کند پیروی خشک از پروتکل جای صلاحیت بالینی را نمی‌گیرد. پژوهش تاون هم نشان داد اثر خشم بر افسردگی از مسیر اتحاد و بینش می‌گذرد.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "Competence (صلاحیت)", value: 3, suffix: " محور", highlight: true },
          { label: "Adherence (پایبندی خشک)", value: 1, suffix: " محور", highlight: false },
          { label: "مسیر خشم→بینش (Town)", value: 2, suffix: " عامل", highlight: false },
        ],
        sourceLabel: "Barber (2009) • Town et al. (2022)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "آیا کارآموزان هم تغییر قابل‌اندازه می‌سازند؟",
      subtitle: "Rocco/Abbass (2014, 2021) و پیگیری ۵ تا ۱۰ ساله داوانلو",
      voText: "پژوهش روکو و عباس نشان داد حتی کارآموزان تحت آموزش تغییر واقعی ایجاد می‌کنند. داوانلو هم از دهه هفتاد میلادی معیار ارزیابی را پیگیری ویدیویی بلندمدت مراجع گذاشت.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "تعبیر بدون آمادگی", value: 1, suffix: "" },
          { label: "پیروی مکانیکی", value: 2, suffix: "" },
          { label: "کارآموز + سوپرویژن", value: 3, suffix: "" },
          { label: "ارزیابی ۵–۱۰ ساله", value: 4, suffix: "" },
        ],
        sourceLabel: "Rocco/Abbass (2014, 2021) • Davanloo",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "معیار نهایی در اتاق درمان",
      subtitle: "قسمت بعدی: ۵ خطای رایج درمانگر تازه‌کار در ISTDP",
      voText: "پس در جلسه کیفیت لحظه‌ای و تجربه واقعی مراجع مهم‌تر از تعداد تعبیر است. ذخیره کنید و بنویسید: در عمل بیشتر درگیر چه خطایی می‌شوید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "در عمل بیشتر درگیر چه خطایی می‌شوید؟",
      },
    },
  ],
};
