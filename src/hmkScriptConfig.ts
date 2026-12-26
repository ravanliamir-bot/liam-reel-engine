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
  topic: "خطای توالی در ISTDP: ۴ گیت تصمیم قبل از هر مداخله (جمع‌بندی تازه ۶ اپیزود)",
  checklistHeader: "۴ گیت ترتیب مداخله:",
  rescuerQuestion: "تو جلساتت بیشتر کدام گیت را جا می‌اندازی؟",
  durationSec: 56,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 11,
      title: "چرا تکنیک درست در جلسه شکست می‌خورد؟",
      subtitle: "خطای اصلی: جابه‌جایی ترتیب مداخله در ISTDP",
      voText: "بیشتر شکست‌های جلسه به خاطر بلد نبودن تکنیک نیست، به خاطر اجرای تکنیک درست در ثانیه غلط است. این چهار گیت نشان می‌دهد کجا نباید جلو بروی.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 4,
        kpiSuffix: "",
        kpiCaption: "گیت ترتیب مداخله قبل از Phase of Challenge",
        sourceLabel: "ISTDP 6-Module Clinical Synthesis",
      },
    },
    {
      id: "sign1",
      startSec: 11,
      endSec: 24,
      title: "گیت ۱ و ۲: ظرفیت اضطراب و اولویت ورودی",
      subtitle: "Backing off در برابر فشار • Front-door پیش از Cellar-door",
      voText: "اول ظرفیت و مسیر را چک کن. وقتی Traffic light system به Cognitive-perceptual disruption نزدیک است، وقت Backing off است. و با Front-door defense نباید به Cellar-door defense بچسبی.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "ممنوع (خطای توالی)",
        leftPoints: ["فشار در چراغ قرمز اضطراب", "اصرار روی خشم با ورودی بسته", "چالش پیش از تبلور انتقال"],
        rightTitle: "اولویت درست",
        rightPoints: ["Backing off برای تنظیم", "باز کردن Front-door defense", "فاز فشار تا روشن شدن مقاومت"],
        sourceLabel: "Frijda (1993) • Davanloo (1987, 1999)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "گیت ۳: زبان دفاعی و سرعت پردازش",
      subtitle: "از Indirect speech و Cover words تا تشخیص سرعت",
      voText: "بعد از کلام مراجع یعنی Indirect speech و Cover words، سرعت دفاع را بخوان: Instant repressor همان لحظه ذهن را خالی می‌کند، اما Slower repressor بعد از تحلیل منطق‌تراشی می‌کند.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "1. Cover words", value: 25, suffix: "%", highlight: false },
          { label: "2. Front-door", value: 50, suffix: "%", highlight: false },
          { label: "3. Transference", value: 75, suffix: "%", highlight: false },
          { label: "4. Challenge", value: 100, suffix: "%", highlight: true },
        ],
        sourceLabel: "Sequencing Ladder • Ep01 to Ep06",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 47,
      title: "گیت ۴: خط قرمز Phase of Challenge",
      subtitle: "بدون فاز فشار و انتقال، چالش مثل حمله دیده می‌شود",
      voText: "و خط قرمز چالش: بدون فاز فشار و انتقال، رفتن سراغ Pointing Out یا Blocking یا Head-On Collision به جای تقویت UTA مثل حمله دیده می‌شود.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "Inquiry", value: 1, suffix: "" },
          { label: "Pressure", value: 2, suffix: "" },
          { label: "Challenge", value: 3, suffix: "" },
          { label: "HOC / UTA", value: 4, suffix: "" },
        ],
        sourceLabel: "Central Dynamic Sequence (CDS) • Davanloo",
      },
    },
    {
      id: "reframe",
      startSec: 47,
      endSec: 56,
      title: "نقشه ترتیب مداخله، نه جعبه تکنیک",
      subtitle: "الان مراجع پشت کدام گیت گیر کرده؟",
      voText: "قبل از مداخله بعدی فقط بپرس مراجع پشت کدام گیت گیر کرده است. این نقشه را سیو کن و در کامنت بنویس کدام گیت را جا می‌اندازی.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "بیشتر کدام گیت را جا می‌اندازی؟",
      },
    },
  ],
};
