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
  topic: "کاربرد ISTDP در کودکان و نوجوانان: دفاع‌ها، اتحاد درمانی و زمان مداخله",
  checklistHeader: "اصول کار با کودک و نوجوان:",
  rescuerQuestion: "در کار با نوجوانان CBT را ترجیح می‌دهید یا رویکرد پویشی؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "ISTDP در کودکان و نوجوانان",
      subtitle: "وقتی GAF ≤ 50 است و نیمی در سرپرستی جایگزین‌اند",
      voText: "آیا ISTDP برای کودکان و نوجوانان هم جواب می‌دهد؟ وقتی با کودکانی کار می‌کنیم که نیمی در سرپرستی جایگزین‌اند و نمره عملکردشان زیر پنجاه است، بازی کاملاً فرق می‌کند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 76,
        kpiSuffix: " نفر",
        kpiCaption: "بزرگ‌ترین RCT افسردگی نوجوانان (IPDT در برابر حمایتی)",
        sourceLabel: "Lindqvist et al. (2020) • ISTDP Overview 2025",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "تفاوت دفاع و اتحاد درمانی",
      subtitle: "شبه-ADHD به‌عنوان دفاع در برابر اضطراب و افسردگی",
      voText: "کودکان معمولاً مثل بزرگسالان افسرده دیده نمی‌شوند. خیلی وقت‌ها بی‌تفاوت می‌شوند یا رفتارهایی شبیه ADHD می‌سازند که کارکرد دفاعی دارد؛ یعنی راهی برای پنهان کردن اضطراب و دوری از نزدیکی هیجانی.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "کودکان (مداخله‌ی محتاطانه)",
        leftPoints: ["بی‌تفاوتی یا فاصله‌گیری هیجانی", "شبه-ADHD به‌عنوان دفاع", "خطر تکیه بر گزارش والدین"],
        rightTitle: "نوجوانان (کار مستقیم‌تر)",
        rightPoints: ["آگاهی بیشتر از رنج درونی", "مواجهه‌ی مستقیم با دفاع", "اتحاد درمانی قوی‌تر"],
        sourceLabel: "Gilbert • kids ISTDP.pdf",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "شواهد RCT در کودک و نوجوان",
      subtitle: "افسردگی، اضطراب جدایی، ODD و تعارض مادر-کودک",
      voText: "از نظر پژوهشی، کارآزمایی‌های تصادفی نتیجه روشنی دارند. در افسردگی نوجوانان با هفتاد و شش نفر، در اضطراب جدایی پنج تا شش سال، و در ODD و اضطراب، ISTDP برتر بوده.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "افسردگی نوجوانان (IPDT)", value: 76, suffix: " نفر", highlight: true },
          { label: "اضطراب جدایی (۵-۶ سال)", value: 45, suffix: " نفر", highlight: false },
          { label: "ODD و اضطراب دختران", value: 30, suffix: " نفر", highlight: false },
          { label: "تعارض مادر و کودک", value: 16, suffix: " نفر", highlight: false },
        ],
        sourceLabel: "ISTDP Overview (July 2025) • کارآزمایی‌های RCT",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "انتخاب زمان و Graded Format",
      subtitle: "از مرزبندی خشم در ۹ سالگی تا کار درجه‌بندی‌شده در ۱۶ سالگی",
      voText: "نکته‌ی کلیدی، انتخاب درست زمان و روش است. برای دختران دوازده تا چهارده ساله‌ی درگیر خودآسیب‌رسانی، اغلب CBT بهتر است. اما در نوجوان شانزده ساله‌ی مضطرب، قالب درجه‌بندی‌شده ظرفیت تحمل را می‌سازد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "مرزبندی خشم", value: 9, suffix: " سال" },
          { label: "CBT همسالان", value: 13, suffix: " سال" },
          { label: "Graded Format", value: 16, suffix: " سال" },
          { label: "کار پویشی کامل", value: 18, suffix: " سال" },
        ],
        sourceLabel: "Gilbert & Whittemore (1996) • آمادگی سنی",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "اصل کلیدی پیش از چالش",
      subtitle: "تبدیل دفاع‌های Ego-Syntonic به Ego-Dystonic",
      voText: "قبل از فشار و چالش، دفاع‌های همخوان با ایگو باید به ناهمخوان تبدیل شوند. ذخیره کنید و بنویسید: با نوجوانان CBT را ترجیح می‌دهید یا پویشی؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "در کار با نوجوانان CBT را ترجیح می‌دهید یا رویکرد پویشی؟",
      },
    },
  ],
};
