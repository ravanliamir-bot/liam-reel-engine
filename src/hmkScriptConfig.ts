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
  topic: "فاز چالش (Phase of Challenge)، ۳ فرم اصلی و Head-On Collision در ISTDP",
  checklistHeader: "سه فرم اصلی چالش:",
  rescuerQuestion: "توی جلساتت سخت‌ترین فرم چالش برای تو کدام است: Pointing Out، Countering یا Blocking؟",
  durationSec: 58,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 11,
      title: "چالش در ISTDP یعنی حمله به بیمار؟",
      subtitle: "احترام به مراجع، بی‌احترامی به مقاومت خودتخریب‌گر",
      voText: "چالش در ISTDP یعنی حمله به بیمار؟ نه، برعکس. درمانگر بیشترین احترام را برای خود مراجع دارد، اما هیچ احترامی برای مقاومت خودتخریب‌گر او نشان نمی‌دهد. کل هنر فاز چالش همین تضاد سازنده است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 3,
        kpiSuffix: "",
        kpiCaption: "فرم اصلی مداخله در Phase of Challenge",
        sourceLabel: "Davanloo (1999) • CDS - Challenge",
      },
    },
    {
      id: "sign1",
      startSec: 11,
      endSec: 25,
      title: "۳ فرم اصلی چالش در جلسه",
      subtitle: "Pointing Out • Countering • Blocking",
      voText: "این فاز سه فرم اصلی دارد: Pointing Out برای اشاره به ابهام، Countering برای خروج از دوپهلویی، و Blocking برای مسدود کردن انحراف موضوع. اما تا مقاومت در انتقال روشن نشود، چالش منظم شروع نمی‌شود.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "نگرش طلایی درمانگر",
        leftPoints: ["حداکثر همدلی با خود مراجع", "بدون همدلی با مقاومت", "تقویت UTA در برابر دفاع"],
        rightTitle: "۳ ابزار Phase of Challenge",
        rightPoints: ["Pointing Out (اشاره به ابهام)", "Countering (تقابل و مشخص‌سازی)", "Blocking (مسدود کردن انحراف)"],
        sourceLabel: "Davanloo (1999, pp. 237, 247, 258)",
      },
    },
    {
      id: "sign2",
      startSec: 25,
      endSec: 37,
      title: "مثال بالینی: چالش لبخند و منطق‌تراشی",
      subtitle: "نتیجه: گذر از کلمه رقیق و دیدن پوشش خشم",
      voText: "در یک نمونه بالینی واقعی، وقتی مراجع می‌خندد و منطق‌تراشی می‌کند، درمانگر فقط به لبخند او اشاره می‌کند و اجازه فرار نمی‌دهد. نتیجه؟ مراجع می‌فهمد لبخندش برای پوشاندن خشم است.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "Nabizadeh (2019) n=26", value: 26, suffix: " نفر", highlight: false },
          { label: "Rahmani (2020b) n=41", value: 41, suffix: " نفر", highlight: false },
          { label: "Rahmani (2020a) n=42", value: 42, suffix: " نفر", highlight: true },
        ],
        sourceLabel: "ISTDP Overview July 2025 • Tactical Defenses & SAD",
      },
    },
    {
      id: "sign3",
      startSec: 37,
      endSec: 49,
      title: "شواهد پژوهشی و صرفه‌جویی اقتصادی",
      subtitle: "Nowoweiski (2020): $15,024 صرفه‌جویی به ازای هر مورد",
      voText: "در پژوهش‌های ISTDP، چالش دفاع‌های تاکتیکی اضطراب را کاهش می‌دهد. در اضطراب اجتماعی چهل و دو نفره و اختلال خوردن با میانگین حدود نه تا ده جلسه، پانزده هزار دلار صرفه‌جویی گزارش شده است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "Eating Disorders (n=27)", value: 9.8, suffix: " جلسه" },
          { label: "Tactical Defenses (n=26)", value: 10, suffix: " جلسه" },
          { label: "Social Anxiety (n=42)", value: 10, suffix: " جلسه" },
        ],
        sourceLabel: "Nowoweiski et al. (2020) • $15,024 saved/case",
      },
    },
    {
      id: "reframe",
      startSec: 49,
      endSec: 58,
      title: "Head-On Collision و دعوت به گفتگو",
      subtitle: "در اوج مقاومت: پرسش خطاب به اتحاد درمانی",
      voText: "و وقتی مقاومت به اوج می‌رسد، Head-On Collision با یک پرسش خطاب به اتحاد درمانی وارد می‌شود. این پست را سیو کن و در کامنت بنویس سخت‌ترین نوع چالش برایت کدام است.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "سخت‌ترین چالش در جلسه‌ات کدام است؟",
      },
    },
  ],
};
