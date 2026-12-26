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
  topic: "مقایسه ISTDP و APT روی مثلث تعارض",
  checklistHeader: "مقایسه ISTDP و APT:",
  rescuerQuestion: "در جلسه بیشتر راهبرد APT را به کار می‌برید یا ISTDP؟",
  durationSec: 62,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "یک نقشه، دو راهبرد متفاوت",
      subtitle: "ISTDP (داوانلو) در برابر APT (مک‌کالو) روی Triangle of Conflict",
      voText: "توی دو رویکرد هم خانواده آی اس تی دی پی و APT، نقشه مشترک است: مثلث تعارض و مثلث شخص. اما دو تفاوت فنی کلیدی، مسیر درمان را عوض می کند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: "",
        kpiCaption: "تفاوت فنی کلیدی میان ISTDP و APT",
        sourceLabel: "McCullough & Kuhn (2009) • Ad Hoc Article",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 25,
      title: "تفاوت اول: آستانه تنظیم اضطراب",
      subtitle: "حساسیت‌زدایی پله‌پله در APT در برابر تحمل عضلات مخطط در ISTDP",
      voText: "تفاوت اول آستانه تنظیم اضطراب است. توی APT، هر تنش بدنی همان لحظه آرام می شود. اما توی آی اس تی دی پی، تا اضطراب در عضلات مخطط است، اجازه بالا رفتن می دهیم.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "APT (McCullough)",
        leftPoints: ["آرام‌سازی پله‌پله در هر سطح", "گناه و شرم روی راس A", "تنظیم پیش از مواجهه"],
        rightTitle: "ISTDP (Davanloo)",
        rightPoints: ["افزایش تا سقف عضلات مخطط", "گناه ناآگاه روی راس F", "تنظیم فقط در عضلات صاف"],
        sourceLabel: "Triangle of Conflict (A vs F)",
      },
    },
    {
      id: "sign2",
      startSec: 25,
      endSec: 38,
      title: "تفاوت دوم: جایگاه گناه و شرم",
      subtitle: "راس A (عواطف بازدارنده) در برابر راس F (گناه ناآگاه)",
      voText: "تفاوت دوم جایگاه گناه و شرم است. توی APT، گناه و شرم روی راس اضطراب A می نشینند. اما داوانلو گناه ناآگاه را روی راس احساس F می گذارد.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "Hojjati 2024", value: 30, suffix: " نفر", highlight: false },
          { label: "Hellerstein 1998", value: 49, suffix: " نفر", highlight: false },
          { label: "Svartberg 2004", value: 50, suffix: " نفر", highlight: false },
          { label: "Winston 1994", value: 81, suffix: " نفر", highlight: true },
        ],
        sourceLabel: "ISTDP Overview July 2025 • Cluster C RCTs",
      },
    },
    {
      id: "sign3",
      startSec: 38,
      endSec: 50,
      title: "مثال بالینی: آه، شانه و گناه",
      subtitle: "چرا یک نشانه در دو رویکرد، دو تصمیم متفاوت می‌سازد",
      voText: "مثلا اگر مراجع آه بکشد، شانه اش سفت شود و بگوید عذاب وجدان دارم، APT همان جا آرامش می سازد. آی اس تی دی پی فقط در عضلات صاف تنظیم می کند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "Walker (2025)", value: 15, suffix: " نفر" },
          { label: "Hojjati (2024)", value: 30, suffix: " نفر" },
          { label: "Abbass (2009)", value: 50, suffix: " نفر" },
          { label: "Winston (1994)", value: 81, suffix: " نفر" },
        ],
        sourceLabel: "ISTDP vs DBT • Trial Therapy • RCTs",
      },
    },
    {
      id: "reframe",
      startSec: 50,
      endSec: 62,
      title: "شواهد پژوهشی و انتخاب بالینی",
      subtitle: "Svartberg (2004) • Hellerstein (1998) • Winston (1994)",
      voText: "پژوهش های چهل جلسه ای در کلاستر C هم برابری یا برتری STDP را کنار CBT نشان داده اند. ذخیره کن و بنویس در عمل کدام راهبرد را بیشتر می پسندی.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "در جلسه بیشتر APT به کار می‌برید یا ISTDP؟",
      },
    },
  ],
};
