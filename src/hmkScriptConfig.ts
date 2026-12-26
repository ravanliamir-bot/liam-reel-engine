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
  topic: "Front-door vs Cellar-door defense و تفاوت Instant و Slower repressor در ISTDP",
  checklistHeader: "قانون اولویت در جلسه:",
  rescuerQuestion: "تو جلساتت بیشتر با Front-door defense روبرو می‌شی یا Cellar-door defense؟",
  durationSec: 56,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 11,
      title: "چرا اصرار روی خشم شکست می‌خورد؟",
      subtitle: "Front-door defense همیشه اولویت دارد",
      voText: "وقتی مراجع می‌گوید عصبانی نیستم، ولی بلافاصله بحث را عوض می‌کند، نباید روی خشم اصرار کنی. اگر ورودی اطلاعات در مبدا مسدود باشد، کار روی هیجان به نتیجه نمی‌رسد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: "",
        kpiCaption: "سطح دفاعی در پردازش هیجان",
        sourceLabel: "Roadmap Josette • Frijda (1993)",
      },
    },
    {
      id: "sign1",
      startSec: 11,
      endSec: 24,
      title: "Front-door در برابر Cellar-door",
      subtitle: "قانون اولویت بین سطح محرک و سطح پاسخ",
      voText: "در ISTDP دو سطح داریم: Front-door defense در سطح محرک ورودی دردناک را منحرف می‌کند و Cellar-door defense در سطح پاسخ جلوی حس بدنی را می‌گیرد. اولویت همیشه با Front-door است.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "Front-door defense",
        leftPoints: ["سطح محرک (Stimulus)", "بی‌اهمیت‌سازی و تغییر موضوع", "همیشه اولویت اول درمان"],
        rightTitle: "Cellar-door defense",
        rightPoints: ["سطح پاسخ (Response)", "جسمانی‌سازی و انکار خشم", "گام دوم پس از باز شدن مبدا"],
        sourceLabel: "Davanloo (1987a, b) • Roadmap Josette",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "Instant در برابر Slower repressor",
      subtitle: "تفاوت سرعت دفاع در پردازش اطلاعات",
      voText: "یک Instant repressor همان لحظه اول ذهن را خالی می‌کند یا دچار بی‌حرکتی می‌شود. اما Slower repressor بعد از تحلیل وارد می‌شود، مثل منطق‌تراشی یا حق دادن به طرف مقابل.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "Ajilchi (2016) n=32", value: 15, suffix: " جلسه", highlight: false },
          { label: "Town (2017) n=60", value: 20, suffix: " جلسه", highlight: false },
          { label: "Heshmati (2023) n=86", value: 86, suffix: " نفر", highlight: true },
        ],
        sourceLabel: "ISTDP Overview • Depression Studies (20 total, 12 RCTs)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 47,
      title: "شواهد افسردگی و صرفه‌جویی درمانی",
      subtitle: "بازگشت سریع‌تر در درمان‌های ناقص",
      voText: "در مطالعه استار دی، دوسوم مراجعان علائم باقی‌مانده داشتند و سه برابر سریع‌تر عود کردند. در مقابل، بیست مطالعه افسردگی ISTDP کاهش معنی‌دار سرکوب و پانصد و سه دلار صرفه‌جویی را نشان می‌دهد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "6m Follow-up", value: 6, suffix: " ماه" },
          { label: "12m Follow-up", value: 12, suffix: " ماه" },
          { label: "18m ($503 saved)", value: 18, suffix: " ماه" },
        ],
        sourceLabel: "Town, Abbass et al. (2017, 2020) • STAR*D",
      },
    },
    {
      id: "reframe",
      startSec: 47,
      endSec: 56,
      title: "سیو کن و تجربه جلسه‌ات را بنویس",
      subtitle: "اول ورودی اطلاعات را شفاف کن",
      voText: "دفعه بعد که مراجع موضوع را عوض کرد، قبل از پرسیدن از خشم، همان تغییر مسیر را ببین. این پست را سیو کن و در کامنت بنویس کدام الگو در جلساتت بیشتر است.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "تجربه بالینی‌ات را اینجا بنویس",
      },
    },
  ],
};
