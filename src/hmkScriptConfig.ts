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
  topic: "دو پاسخ متضاد تروما: Hyperarousal در برابر گسست و کورتیزول پایین",
  checklistHeader: "دو الگوی فیزیولوژیک تروما:",
  rescuerQuestion: "توی جلسه بیشتر با بیش‌انگیختگی روبه‌رو می‌شوید یا گسست؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "انفجار در برابر خاموشی بدن",
      subtitle: "تمایز زیستی آزار (Abuse) و غفلت (Neglect) در تروما",
      voText: "ترومای رابطه‌ای فقط یک واکنش در بدن نمی‌سازد؛ گاهی بدن منفجر می‌شود و گاهی کامل خاموش می‌شود. فرق آزار با غفلت توی هورمون‌های بدن لو می‌رود.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 3,
        kpiSuffix: " مرحله افت",
        kpiCaption: "سه مرحله‌ی فیزیولوژیک افت کارکرد زیر سطح سلامت در PTSD مزمن",
        sourceLabel: "Wang, Wilson & Mason • نقل در Schore",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "Hyperarousal vs Dissociation",
      subtitle: "دو مسیر متضاد سیستم عصبی خودمختار در برابر تهدید",
      voText: "در بیش‌انگیختگی سمپاتیک، کورتیزول و گلوتامات بالا می‌روند و حتی می‌توانند باعث هرس بیش‌ازحد سیناپس‌ها شوند. اما در گسست، سیستم عصبی خاموش می‌شود.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "Hyperarousal (آزار)",
        leftPoints: ["جهش کورتیزول و کاتکول‌آمین", "فعال‌سازی NMDA", "هرس بیش‌ازحد سیناپسی"],
        rightTitle: "Dissociation (غفلت/خاموشی)",
        rightPoints: ["Dorsal Vagal Shutdown", "کورتیزول پایین در بزرگسالی", "کاهش تحرک و انرژی"],
        sourceLabel: "Schore • Porges & Yehuda",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "تفاوت آزار و غفلت در کورتیزول",
      subtitle: "چرا همه‌ی تروماها کورتیزول بالا ایجاد نمی‌کنند؟",
      voText: "اینجا یک تمایز مهم هست: نوزادان آزاردیده بیشتر کورتیزول بالا دارند، اما نوزادانی که غفلت دیده‌اند اغلب الگوی کورتیزول شبانه‌روزی پایین نشان می‌دهند.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "الگوهای عصبی متضاد", value: 2, suffix: " مسیر", highlight: false },
          { label: "مراحل افت PTSD مزمن", value: 3, suffix: " مرحله", highlight: true },
          { label: "تیپ D در بدرفتاری", value: 80, suffix: "٪", highlight: false },
        ],
        sourceLabel: "SchoreAN_DysregulationOfTheRightBrain.pdf",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "Hypocortisolism و PTSD مزمن",
      subtitle: "افت تدریجی خودانگیختگی و کاهش تماس با محیط",
      voText: "همین کورتیزول پایین در بزرگسالی یکی از پیش‌بینی‌کننده‌های شناخته‌شده‌ی PTSD است و در سه مرحله‌ی متمایز، تماس فرد با محیط را کم می‌کند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "سطح سالم", value: 4, suffix: "" },
          { label: "بیش‌انگیختگی", value: 3, suffix: "" },
          { label: "افزایش گسست", value: 2, suffix: "" },
          { label: "قطع تماس", value: 1, suffix: "" },
        ],
        sourceLabel: "مراحل افت کارکرد زیر سطح سلامت • Wang et al.",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "اول تنظیم، بعد مواجهه",
      subtitle: "چرا در مراجع خاموش فشار کور جواب نمی‌دهد؟",
      voText: "توی جلسه با مراجع خاموش، فشار کور جواب نمی‌دهد؛ اول باید سیستم عصبی را دوباره تنظیم کرد. ذخیره کنید و بنویسید: بیش‌انگیختگی را بیشتر می‌بینید یا گسست؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "توی جلسه بیشتر با بیش‌انگیختگی روبه‌رو می‌شوید یا گسست؟",
      },
    },
  ],
};
