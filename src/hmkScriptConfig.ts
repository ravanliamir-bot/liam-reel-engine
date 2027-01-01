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
  topic: "توهم سلامت روان — چرا نمرهٔ پایین افسردگی (BDI) لزوماً نشانهٔ سلامت نیست؟",
  checklistHeader: "سه گام تشخیص سلامت واقعی از انکار:",
  rescuerQuestion: "چطور در اتاق درمان سلامت واقعی را از انکار دفاعی تشخیص می‌دهید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "نمرهٔ پایین تست = سلامت روان؟ نه!",
      subtitle: "The Illusion of Mental Health (1993)",
      voText: "آیا نمره پایین در تست افسردگی یعنی مراجع سالم است؟ نه، برعکس. گاهی این نمره پایین فقط نقاب توهم سلامت روان است.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 3,
        kpiSuffix: " گروه",
        kpiCaption: "سالم واقعی • توهم سلامت روان (انکارگر) • پریشان آشکار",
        sourceLabel: "Shedler, Mayman & Manis (1993) • Am. Psychol.",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "تفاوت خودگزارشی با ارزیابی بالینی",
      subtitle: "Defensive Deniers vs Genuinely Healthy",
      voText: "در پژوهش معروف شیدلر و همکاران، سه گروه دیده شدند: سالم واقعی، پریشان آشکار، و گروه سوم که در خودگزارشی سالم به نظر می‌رسیدند اما بالینی پریشان بودند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "سالم واقعی",
        leftPoints: ["نمره پایین در خودگزارشی", "سالم در ارزیابی بالینی", "دسترسی به احساسات"],
        rightTitle: "توهم سلامت روان",
        rightPoints: ["نمره پایین در خودگزارشی", "پریشان در ارزیابی بالینی", "انکار دفاعی و پنهان"],
        sourceLabel: "Shedler et al. (1993) • pp.1117–1131",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "۳ گام برای نیفتادن در تلهٔ تست",
      subtitle: "Self-Report Is Never Enough",
      voText: "در سه گام تشخیصی: اول، به خودگزارشی تنها تکیه نکنید. دوم، به تناقض بین گفتار آرام و فشار درونی نگاه کنید. سوم، از ارزیابی بالینی عمیق کمک بگیرید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. اتکا نکردن صرف به تست", value: 1, suffix: " هشدار", highlight: false },
          { label: "۲. رصد تناقض ظاهر و باطن", value: 2, suffix: " کلید", highlight: false },
          { label: "۳. ارزیابی بالینی عمیق", value: 3, suffix: " معیار", highlight: true },
        ],
        sourceLabel: "Shedler, Mayman & Manis (1993)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "چرا حتی MMPI هم مصون نیست؟",
      subtitle: "Transparent Items & Defensive Denial",
      voText: "حتی تست‌هایی مثل پرسشنامه چندوجهی شخصیت هم به خاطر سوال‌های شفاف، همیشه در برابر انکار دفاعی مصون نیستند.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "آیتم شفاف", value: 1, suffix: "" },
          { label: "انکار دفاعی", value: 2, suffix: "" },
          { label: "نمره سالم", value: 3, suffix: "" },
          { label: "تنش پنهان", value: 4, suffix: "" },
        ],
        sourceLabel: "Shedler et al. (1993) • p.1118 fn.3",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۱ از ۳ — متن ۳۳",
      subtitle: "قسمت بعدی: ۲ برابر واکنش قلبی در انکار دفاعی",
      voText: "اگر این خطای رایج ارزیابی برایت جالب بود، ذخیره‌اش کن و برای یک هم‌کلاسی یا سوپروایزر بفرست. به نظرت چطور سلامت واقعی را از انکار تشخیص بدهیم؟",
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
