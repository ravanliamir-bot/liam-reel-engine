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
  topic: "۵ سیگنال بی‌صدای بدن که قبل از کلمات، مقاومت را لو می‌دهند",
  checklistHeader: "سیستم سیگنال‌دهی ناآگاه:",
  rescuerQuestion: "کدام نشانه‌ی غیرکلامی را بیشتر در اتاق درمان می‌بینید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "بدن از کلمات جلوتر است",
      subtitle: "Nonverbal Cues به‌عنوان سیستم سیگنال‌دهی ناآگاه",
      voText: "در ISTDP بدن همیشه از کلمات جلوتر است. حتی قبل از اینکه مراجع یک کلمه حرف بزند، پنج سیگنال بی‌صدای بدن فورا لو می‌دهند که مقاومت فعال شده.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 5,
        kpiSuffix: " سیگنال",
        kpiCaption: "نشانه‌های غیرکلامی کلیدی که داوانلو لحظه‌به‌لحظه پایش می‌کند (ص ۱۹۱)",
        sourceLabel: "Davanloo • 5. Tactical Defenses II.pdf",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "صورت، نگاه و لبخند دفاعی",
      subtitle: "وقتی فاصله‌گیری در چشم‌ها و عضلات صورت دیده می‌شود",
      voText: "دوتا از اولین نشانه‌ها روی صورت و نگاه است: پرهیز از تماس چشمی یا خیره شدن به سقف، و لبخند دفاعی که وسط یک موضوع دردناک می‌آید.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "سیگنال‌های صورت و نگاه",
        leftPoints: ["پرهیز از تماس چشمی", "لبخند دفاعی (Smiling)", "تیک عضلات صورت و پلک"],
        rightTitle: "سیگنال‌های تنش بدنی",
        rightPoints: ["مشت کردن دست‌ها", "آه‌های عمیق (Deep Sighs)", "حالت تخته‌مانند بدن"],
        sourceLabel: "Davanloo • ص ۱۸۶–۱۹۸",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "از مشت تا بدن تخته‌مانند",
      subtitle: "Immobile Board-Like Position، آه عمیق و تیک پلک",
      voText: "سه نشانه‌ی دیگر در بدن دیده می‌شود: مشت کردن دست‌ها، آه‌های عمیق پشت سر هم، تیک پلک، و حالت بی‌حرکت و تخته‌مانند که مثل دیوار عمل می‌کند.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "مقاومت‌های تاکتیکی", value: 4, suffix: " مورد", highlight: false },
          { label: "نشانه‌های غیرکلامی", value: 5, suffix: " سیگنال", highlight: true },
          { label: "بازه صفحات منبع", value: 13, suffix: " صفحه", highlight: false },
        ],
        sourceLabel: "5. Tactical Defenses II.pdf (ص ۱۸۶–۱۹۸)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "اصل غیرارادی بودن دفاع",
      subtitle: "سرزنش ممنوع — تبدیل سیگنال ناآگاه به آگاهی",
      voText: "نکته‌ی حیاتی برای دانشجو این است: این دفاع‌ها عمدی و آگاهانه نیستند؛ سیستم سیگنال‌دهی ناآگاه‌اند. کار درمانگر سرزنش نیست، دیدن لحظه‌ای و آوردنشان به هوشیاری است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "احساس انتقالی", value: 1, suffix: "" },
          { label: "سیگنال بدنی", value: 2, suffix: "" },
          { label: "توضیح غیرقضاوتی", value: 3, suffix: "" },
          { label: "هوشیاری مراجع", value: 4, suffix: "" },
        ],
        sourceLabel: "پایش لحظه‌به‌لحظه‌ی غیرکلامی • Davanloo",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "اول بدن را ببینید",
      subtitle: "پایش غیرکلامی پیش از تحلیل محتوای کلام",
      voText: "قبل از تحلیل کلمات، بدن را ببینید. ذخیره کنید و بنویسید: کدام نشانه غیرکلامی را بیشتر از همه در اتاق درمان می‌بینید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "کدام نشانه‌ی غیرکلامی را بیشتر در اتاق درمان می‌بینید؟",
      },
    },
  ],
};
