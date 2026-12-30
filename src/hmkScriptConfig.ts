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
  topic: "فریب کلمه «احساس کردم» — برون‌سازی پنهان در اتاق درمان (Externalization)",
  checklistHeader: "تمایز احساس واقعی از برون‌سازی:",
  rescuerQuestion: "مراجع با کدام کلمه برون‌سازی می‌کند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "فریب کلمه «احساس کردم»!",
      subtitle: "Externalization in disguise (Davanloo 1996, p.176)",
      voText: "وقتی مراجع می‌گوید احساس کردم همسرم نابالغ است، فکر نکنید وارد احساس شده‌اید. این یک تله پنهان در اتاق درمان است به نام برون‌سازی.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 1,
        kpiSuffix: " تله رایج",
        kpiCaption: "برون‌سازی (Externalization) در لباس جمله احساسی",
        sourceLabel: "5. Tactical Defenses II.pdf • Davanloo 1996, p.176",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "الگوی واقعی در اتاق درمان (D/C)",
      subtitle: "پرونده زن بیش‌تهویه‌کننده و پرونده مافوق (p.176)",
      voText: "در پرونده زن بیش‌تهویه‌کننده داوانلو، مراجع جمله را با احساس کردم آغاز می‌کند اما بلافاصله قضاوت و برچسب بیرونی می‌آورد. درمانگر نباید وارد کار در تاریکی شود.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "ظاهر جمله (تله)",
        leftPoints: ["«احساس کردم...»", "برچسب نابالغ بودن همسر", "توصیف خود به عنوان قربانی"],
        rightTitle: "واقعیت ساختاری (D)",
        rightPoints: ["قضاوت بیرونی درباره دیگران", "فاصله از احساس بدنی درون", "ممانعت از کار در تاریکی"],
        sourceLabel: "Davanloo (1996, p.176)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "خطای درمانگر در برابر شفاف‌سازی",
      subtitle: "Clarification vs Collusion with Victimhood",
      voText: "اگر بپرسید در برابر رفتار ناعادلانه چه احساسی داشتید، با قربانی‌سازی و دفاع همراه شده‌اید. مداخله درست شفاف‌سازی است: این قضاوت بیرون است، نه احساس واقعی درون.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "همراهی با قربانی‌سازی", value: 1, suffix: " خطا", highlight: false },
          { label: "شفاف‌سازی (Clarification)", value: 3, suffix: " محور اصلی", highlight: true },
          { label: "بازگشت به حس بدنی", value: 2, suffix: " گام بعدی", highlight: false },
        ],
        sourceLabel: "5. Tactical Defenses II.pdf • Roadmap",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "یافته پژوهشی: خنثی‌سازی دفاع تاکتیکی",
      subtitle: "Nabizadeh et al. (2019) — n = 26, 10 × 45m",
      voText: "پژوهش نبی‌زاده و همکاران روی 26 مراجع در 10 جلسه 45 دقیقه‌ای نشان داد خنثی‌سازی دفاع‌های تاکتیکی، دفاع‌های نابالغ و اضطراب حالت و صفت را کاهش می‌دهد.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "ISTDP (گروه مداخله)", value: 13, suffix: " نفر" },
          { label: "کنترل فعال", value: 13, suffix: " نفر" },
          { label: "تعداد جلسات", value: 10, suffix: " × 45 دقیقه" },
        ],
        sourceLabel: "Nabizadeh et al. (2019) • ISTDP Overview 2025",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۱ از ۳ — متن ۲۶",
      subtitle: "قسمت بعدی: تله مراجع خوش‌برخورد و مطیع (Passive Compliance)",
      voText: "پیش از هر پرسش عاطفی، برون‌سازی را متوقف کنید. این ریلز را ذخیره کنید و بنویسید: مراجعان شما بیشتر با کدام عبارت از احساس فرار می‌کنند؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "مراجعان شما بیشتر با کدام عبارت برون‌سازی می‌کنند؟",
      },
    },
  ],
};
