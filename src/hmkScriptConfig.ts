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
  topic: "فرار از تله‌ی جنگ اراده‌ها (Battle of Wills) با دو قانون HOC داوانلو",
  checklistHeader: "دو قانون کلیدی HOC:",
  rescuerQuestion: "تا حالا توی جلسه گرفتار جنگ اراده‌ها شده‌اید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "تله‌ی جنگ اراده‌ها",
      subtitle: "هشدار اصلی داوانلو در برخورد با مراجع لجباز و مقاوم",
      voText: "بزرگ‌ترین تله‌ی درمانگر در مواجهه با مراجع لجباز و مقاوم این است که وارد جنگ اراده‌ها شود. اما داوانلو در صفحه دویست و هفتاد و چهار فقط دو قانون طلایی می‌دهد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: " قانون طلایی",
        kpiCaption: "راهبرد داوانلو برای فرار از Battle of Wills در HOC (ص ۲۷۴)",
        sourceLabel: "Davanloo (1999) • 8. CDS - HOC.pdf",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "HOC دعوا نیست",
      subtitle: "تمایز برخورد رو در رو با جنگ قدرت",
      voText: "برخورد رو در رو دعوا نیست. وقتی درمانگر وارد بحث و قانع کردن می‌شود، مقاومت پیروز شده. HOC یعنی بستن سد در برابر خودتخریب‌گری، نه حمله به خود مراجع.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "جنگ قدرت (تله)",
        leftPoints: ["بحث و قانع کردن مراجع", "فشار شخصی درمانگر", "تشدید مقاومت انتقالی"],
        rightTitle: "HOC واقعی",
        rightPoints: ["سد در برابر خودتخریب‌گری", "احترام به خود مراجع", "بسیج اتحاد درمانی ناآگاه"],
        sourceLabel: "Davanloo (1999) • ص ۲۶۳–۲۸۲",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "واگذاری بی‌وقفه‌ی مسئولیت",
      subtitle: "Keeping the Responsibility with the Patient",
      voText: "قانون اول داوانلو این است: واگذاری بی‌وقفه‌ی مسئولیت به خود مراجع. مشکل، رنج، شکست و حتی تصمیم به ماندن یا ترک درمان، همه‌اش مال مراجع است؛ نه درمانگر.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "قوانین ضدجنگ قدرت", value: 2, suffix: " قانون", highlight: true },
          { label: "حجم مقاله‌ی HOC", value: 20, suffix: " صفحه", highlight: false },
          { label: "صفحه‌ی مرجع اصلی", value: 274, suffix: "", highlight: false },
        ],
        sourceLabel: "8. CDS - HOC.pdf (Davanloo, 1999)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "توازن قدرت به نفع UTA",
      subtitle: "هرچه فشار شخصی کمتر، اتحاد درمانی ناآگاه قوی‌تر",
      voText: "قانون دوم، بی‌طرفی عاطفی در برابر لجاجت است. هرچه درمانگر کمتر بخواهد مراجع را راضی کند، کفه ترازو بیشتر به نفع بخش سالم و اتحاد درمانی ناآگاه سنگین می‌شود.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "تبلور مقاومت", value: 1, suffix: "" },
          { label: "HOC شفاف", value: 2, suffix: "" },
          { label: "واگذاری مسئولیت", value: 3, suffix: "" },
          { label: "بسیج UTA", value: 4, suffix: "" },
        ],
        sourceLabel: "پویایی برخورد رو در رو • Davanloo",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "مسئولیت = پایان جنگ قدرت",
      subtitle: "جلوگیری از شکست درمان در مراجعان مقاوم",
      voText: "وقتی مسئولیت پیش خود مراجع می‌ماند، جنگ قدرت همان لحظه می‌میرد. ذخیره کنید و بنویسید: تا حالا توی جلسه گرفتار جنگ اراده‌ها شده‌اید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "تا حالا توی جلسه گرفتار جنگ اراده‌ها شده‌اید؟",
      },
    },
  ],
};
