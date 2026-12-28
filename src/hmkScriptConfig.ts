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
  topic: "خطای تبرئه کردن (de-guilting) و جایگاه گناه ناآگاه در راس F مثلث تعارض ISTDP",
  checklistHeader: "۳ نکته بالینی کار با گناه در ISTDP:",
  rescuerQuestion: "آیا تا حالا ناخواسته مراجع را با تبرئه کردن آرام کرده‌اید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "The De-Guilting Mistake",
      subtitle: "چرا گفتن «دلیلی برای عذاب وجدان نداری» فرصت درمان را می‌سوزاند؟",
      voText: "وقتی مراجع خودش را سرزنش می‌کند، خیلی از درمانگرها سریع می‌گویند دلیلی برای احساس گناه نداری. اما این خطای تبرئه کردن چه فرصتی را می‌سوزاند؟",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 1998,
        kpiSuffix: " • Safa-Gerard",
        kpiCaption: "تحلیل خطای De-Guilting • با استناد به Carveth (2006)",
        sourceLabel: "On Guilt by Carveth.pdf",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "De-Guilting vs Real Guilt",
      subtitle: "تبرئه کردن شبه‌گناه را آرام می‌کند اما ترمیم را می‌بندد",
      voText: "بر اساس کاروت و صفا جرارد در سال هزار و نهصد و نود و هشت، تبرئه کردن معمولا روی شبه‌گناه خودتنبیهی عمل می‌کند و راه گناه اصیل و ترمیم را می‌بندد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "تبرئه کردن (De-Guilting)",
        leftPoints: ["کار با شبه‌گناه خودتنبیهی", "سوزاندن فرصت مسئولیت و ترمیم"],
        rightTitle: "تحمل گناه واقعی (Reparation)",
        rightPoints: ["مواجهه با درد آسیب به دیگری", "تضعیف خودتنبیه‌گری از درون"],
        sourceLabel: "Carveth (2006) • Safa-Gerard (1998)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "چرا گناه واقعی تحمل‌ناپذیر است؟",
      subtitle: "دو مانع کلیدی: Splitting و ترس از صمیمیت",
      voText: "چرا گناه واقعی برای بعضی مراجعان تحمل‌ناپذیر است؟ اول دوپاره‌سازی، یعنی ترس از اینکه یک خطا مساوی تماما بد بودن است؛ و دوم ترس از صمیمیت و وابستگی.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "Splitting (تماما بد بودن)", value: 1, suffix: " مانع", highlight: true },
          { label: "ترس از صمیمیت و وابستگی", value: 2, suffix: " مانع", highlight: false },
        ],
        sourceLabel: "On Guilt by Carveth.pdf",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "گناه در راس F مثلث تعارض",
      subtitle: "اتصال مستقیم مقاله کاروت به نقشه بالینی ISTDP",
      voText: "در نقشه ISTDP، گناه ناآگاه روی راس احساس مثلث تعارض است. خودتنبیهی فقط فرار از تجربه این گناه و سوگ در بدن است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "دفاع: خودتنبیهی (D)", value: 1, suffix: "" },
          { label: "اضطراب و شرم (A)", value: 2, suffix: "" },
          { label: "گناه در بدن (F)", value: 3, suffix: "" },
          { label: "ترمیم و تغییر", value: 4, suffix: "" },
        ],
        sourceLabel: "مثلث تعارض ISTDP • Carveth (2006)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "تجربه بدنی گناه = پایان خودتنبیهی",
      subtitle: "مسیر شفقت واقعی به خود و تغییر پایدار رابطه‌ای",
      voText: "وقتی گناه واقعی در بدن تجربه و تحمل شود، خودتنبیه‌گری فرو می‌ریزد و ترمیم شروع می‌شود. ذخیره کنید و بنویسید: تا حالا ناخواسته مراجع را تبرئه کرده‌اید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "تا حالا ناخواسته مراجع را تبرئه کرده‌اید؟",
      },
    },
  ],
};
