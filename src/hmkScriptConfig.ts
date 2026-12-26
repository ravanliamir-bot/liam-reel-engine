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
  topic: "نقش دلبستگی و مغز راست در تنظیم هیجان (مدل Allan Schore)",
  checklistHeader: "مکانیزم‌های مغز راست:",
  rescuerQuestion: "در جلسه بیشتر روی بینش کلامی می‌روید یا هم‌تنظیمی غیرکلامی؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "چرا بینش کلامی کافی نیست؟",
      subtitle: "مدل Right-Brain-to-Right-Brain در روان‌درمانی",
      voText: "چرا خیلی وقت‌ها مراجع همه چیز را منطقی می‌فهمد، اما هیچ تغییری نمی‌کند؟ آلن شر نشان داد کلید تغییر، بینش کلامی نیست؛ ارتباط مغز راست با مغز راست است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 3,
        kpiSuffix: " سال اول",
        kpiCaption: "دوره‌ی طلایی شکل‌گیری مدارهای دلبستگی و تنظیم هیجان در مغز راست",
        sourceLabel: "Schore (2000) • Attachment & Human Development",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "مغز چپ در برابر مغز راست",
      subtitle: "تفاوت پردازش کلامی خودآگاه و تنظیم هیجان ناآگاه",
      voText: "مغز چپ زبان و منطق خودآگاه را می‌سازد. اما مغز راست در سه سال اول زندگی، با دلبستگی شکل می‌گیرد و چهره، لحن صدا و هیجان ناآگاه را پردازش می‌کند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "مغز چپ (Explicit)",
        leftPoints: ["پردازش کلامی و ترتیبی", "بینش منطقی و خودآگاه", "روایت صریح علائم"],
        rightTitle: "مغز راست (Implicit)",
        rightPoints: ["چهره، لحن صدا و تماس چشمی", "حافظه‌ی ضمنی و بدنی", "تنظیم ناآگاه هیجان"],
        sourceLabel: "Schore (1994, 2012) • Right Brain Model",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "هم‌تنظیمی و خودتنظیمی",
      subtitle: "نقش قشر Orbitofrontal راست در دلبستگی ایمن و ترومای اولیه",
      voText: "پژوهش‌های سال دو هزار و یک شر نشان دادند قشر اوربیتوفرونتال راست، دو مسیر تنظیم هیجان می‌سازد: هم‌تنظیمی در رابطه با دیگران و خودتنظیمی مستقل در لحظه‌های تنهایی.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "دلبستگی و مغز راست (۲۰۰۰)", value: 25, suffix: " صفحه", highlight: false },
          { label: "دلبستگی ایمن (۲۰۰۱a)", value: 60, suffix: " صفحه", highlight: false },
          { label: "ترومای رابطه‌ای (۲۰۰۱b)", value: 69, suffix: " صفحه", highlight: true },
        ],
        sourceLabel: "Schore • Infant Mental Health Journal (2001)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "خط زمانی تکامل مدل شر",
      subtitle: "از Origin of the Self تا Right Brain Psychotherapy",
      voText: "از کتاب سال نود و چهار تا روان‌درمانی مغز راست در سال دو هزار و نوزده، پیام یکسان است: درمان فقط گفت‌وگو نیست، بلکه تنظیم سیستم عصبی در حضور درمانگر است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "Origin of Self", value: 1994, suffix: "" },
          { label: "مقالات دلبستگی", value: 2001, suffix: "" },
          { label: "Science of Art", value: 2012, suffix: "" },
          { label: "Right Brain", value: 2019, suffix: "" },
        ],
        sourceLabel: "آثار کلیدی Allan N. Schore (۱۹۹۴–۲۰۱۹)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "ترمیم نه بی‌نقص بودن",
      subtitle: "Interactive Repair در اتاق درمان",
      voText: "هم‌نوایی نیازی به بی‌نقص بودن ندارد؛ مهم ترمیم دوباره است. ذخیره کنید و بنویسید: در جلسه بیشتر روی بینش کلامی می‌روید یا تنظیم غیرکلامی؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "در جلسه بیشتر روی بینش کلامی می‌روید یا هم‌تنظیمی غیرکلامی؟",
      },
    },
  ],
};
