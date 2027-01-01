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
  topic: "هزینهٔ فیزیولوژیک انکار — ۲ برابر واکنش عروق کرونری در سلامت روان توهمی",
  checklistHeader: "مقایسهٔ واکنش عروق کرونری (RPP):",
  rescuerQuestion: "شما در اتاق درمان چه نشانه‌های بدنی از اضطراب پنهان دیده‌اید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "ظاهر آرام = بدن آرام؟ نه، برعکس!",
      subtitle: "~2x Coronary Reactivity (RPP) in Deniers",
      voText: "آیا آرام به نظر رسیدن در جلسه یعنی بدن هم آرام است؟ نه، برعکس. انکار اضطراب می‌تواند واکنش قلبی را نزدیک به دو برابر کند.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: "x RPP",
        kpiCaption: "واکنش عروق کرونر در گروه انکار دفاعی (Shedler et al., 1993)",
        sourceLabel: "Shedler, Mayman & Manis (1993) • pp.1117–1131",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "مطالعهٔ ۱: میانگین RPP (n=58)",
      subtitle: "Illusory 19.96 vs Genuine 10.38 (p=.01)",
      voText: "در مطالعه اول، میانگین واکنش عروق کرونر در گروه سلامت توهمی نوزده ممیز نود و شش بود، در برابر ده ممیز سی و هشت در سالم واقعی.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "سالم واقعی", value: 10.38, suffix: "", highlight: false },
          { label: "پریشان آشکار", value: 12.11, suffix: "", highlight: false },
          { label: "سلامت توهمی", value: 19.96, suffix: "", highlight: true },
        ],
        sourceLabel: "Study 1 (n=58) • Peak: 41.74 vs 26.30 (p=.003)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "مطالعهٔ ۳: بازآزمایی با BDI < 7",
      subtitle: "RPP 59.1 vs 36.0 • DBP 18.0 vs 13.5",
      voText: "در بازآزمایی با پرسشنامه افسردگی بک هم همین الگو تکرار شد: پنجاه و نه ممیز یک در برابر سی و شش، با فشار دیاستولیک بالاتر.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "سالم واقعی (n=16)",
        leftPoints: ["RPP: 36.0", "DBP: 13.5 mmHg", "پریشان آشکار: 33.7"],
        rightTitle: "سلامت توهمی (n=21)",
        rightPoints: ["RPP: 59.1 (p=.01)", "DBP: 18.0 (p<.05)", "انکار کلامی با فشار بدنی"],
        sourceLabel: "Shedler et al. (1993) • Study 3 (BDI < 7)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "تناقض کلام آرام و فشار بدنی",
      subtitle: "Defense (D) vs Physiological Anxiety (A)",
      voText: "پس وقتی مراجع می‌گوید هیچ ناراحتی ندارم، دفاع انکار ممکن است آرامش ظاهری بسازد، اما در بدن تنش عروقی به اوج می‌رسد.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "سالم واقعی", value: 10.4, suffix: "" },
          { label: "پریشان آشکار", value: 12.1, suffix: "" },
          { label: "توهم سلامت", value: 20.0, suffix: "" },
        ],
        sourceLabel: "Study 1 Mean RPP • t(25)=2.76, p=.01",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۲ از ۳ — متن ۳۳",
      subtitle: "قسمت بعدی: همبستگی معکوس BDI با فشار قلبی (r=-.37)",
      voText: "فقط به ظاهر آرام مراجع اکتفا نکن. این عددها را ذخیره کن و برای یک هم‌کلاسی یا سوپروایزر بفرست. چه نشانه‌های بدنی دیگری دیده‌اید؟",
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
