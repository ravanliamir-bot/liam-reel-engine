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
  topic: "سطوح دفاعی و تطبیق سبک درمانگر (DSM-IV, Vaillant & Despland, 2001)",
  checklistHeader: "انتخاب مداخله بر اساس سطح دفاع:",
  rescuerQuestion: "توی جلسه اول چطور سطح دفاع را می‌سنجید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "مداخله حمایتی یا اکتشافی؟",
      subtitle: "چرا سطح دفاعی مراجع سبک درمانگر را تعیین می‌کند؟",
      voText: "درمانگر چطور بفهمد با کدام مراجع حمایتی کار کند و با کدام مراجع اکتشافی؟ جوابش در سطح دفاعی مراجع است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 31,
        kpiSuffix: " دفاع در ۷ سطح",
        kpiCaption: "مقیاس کارکرد دفاعی DSM-IV DFS (که در DSM-5 حذف شد)",
        sourceLabel: "Cramer (2015) • DSM-IV DFS",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "DSM-IV DFS vs Vaillant (1992)",
      subtitle: "دو نقشه کلاسیک طبقه‌بندی دفاع‌ها بر اساس بلوغ",
      voText: "در طبقه بندی DSM چهار، سی و یک دفاع در هفت سطح چیده شده بودند؛ و وایلانت هجده دفاع را در چهار سطح از روان پریشی تا بالغ دسته بندی کرد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "DSM-IV DFS",
        leftPoints: ["۳۱ مکانیسم دفاعی", "۷ سطح سلسله‌مراتبی", "در DSM-5 حذف شد"],
        rightTitle: "Vaillant (1992)",
        rightPoints: ["۱۸ مکانیسم دفاعی", "۴ سطح انطباقی", "روان‌پریشی تا بالغ"],
        sourceLabel: "Cramer (2015) • طبقه‌بندی دفاع‌ها",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "تطبیق سبک درمانگر با دفاع",
      subtitle: "یافته کلیدی Despland et al. (2001) روی اتحاد درمانی",
      voText: "پژوهش دسپلند نشان داد در دفاع های پایین تر، مداخله حمایتی اتحاد درمانی را قوی تر می کند؛ اما در دفاع های بالاتر، مداخله اکتشافی جواب بهتری می دهد.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "سطوح DSM-IV DFS", value: 7, suffix: " سطح", highlight: false },
          { label: "سطوح Vaillant", value: 4, suffix: " سطح", highlight: false },
          { label: "مطالعات طولی بزرگسالی", value: 3, suffix: " مطالعه", highlight: true },
        ],
        sourceLabel: "Despland et al. (2001) • Cramer (2015)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "تحول دفاع‌ها در بزرگسالی",
      subtitle: "تفاوت مسیر عادی (Vaillant/Helson) با فشار بحران (Cramer 2012)",
      voText: "در بزرگسالی هم دفاع ها ثابت نیستند: در شرایط عادی تا چهل سالگی بالغ تر می شوند، اما در بحران های شدید تاریخی مثل جنگ، انکار بین هجده تا سی و هشت سالگی بیشتر شد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "۱۸ سالگی", value: 2, suffix: "" },
          { label: "۲۵ سالگی", value: 3, suffix: "" },
          { label: "۳۵ سالگی", value: 4, suffix: "" },
          { label: "۴۳ سالگی", value: 4, suffix: "" },
        ],
        sourceLabel: "رشد بلوغ در شرایط عادی • Vaillant / Helson & Moane",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "تنظیم مداخله با ظرفیت امروز مراجع",
      subtitle: "Supportive برای سطوح پایین • Exploratory برای سطوح بالا",
      voText: "پس سبک درمانگر باید با سطح دفاعی امروز مراجع هماهنگ باشد. ذخیره کنید و بنویسید: توی جلسه اول چطور سطح دفاع را می سنجید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "توی جلسه اول چطور سطح دفاع را می‌سنجید؟",
      },
    },
  ],
};
