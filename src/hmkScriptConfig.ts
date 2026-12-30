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
  topic: "۴ لایه احساس در گشایش ناآگاه + مراقب منفعل دوم و حس بدنی گناه",
  checklistHeader: "۴ لایه گشایش ناآگاه + مراقب دوم:",
  rescuerQuestion: "بیشتر روی کدام لایه توقف دارید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "۴ لایه احساس در گشایش ناآگاه",
      subtitle: "Unlocking of the Unconscious (Roadmap pp.311–312)",
      voText: "وقتی در ISTDP دفاع‌ها کنار می‌روند و اضطراب پایین می‌آید، گشایش ناآگاه ناگهان رخ نمی‌دهد؛ بلکه در چهار لایه احساسی به‌هم‌پیوسته باز می‌شود.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 4,
        kpiSuffix: " لایه احساسی",
        kpiCaption: "نقشه گشایش ناآگاه (Unlocking of the Unconscious)",
        sourceLabel: "Roadmap Josette.pdf • pp.311–312",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "لایه ۱ تا ۴: از درد تروما تا شفقت به خود",
      subtitle: "Pain/Shame → Rage → Healthy Guilt → Grief",
      voText: "اول درد تروما و شرم هسته‌ای. دوم خشم تلافی‌جویانه نسبت به فرد آسیب‌زننده. سوم گناه سالم نسبت به آن خشم؛ و چهارم سوگ واقعی و شفقت به خود.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "لایه ۱ و ۲",
        leftPoints: ["درد تروما / شرم هسته‌ای", "خشم تلافی‌جویانه", "نسبت به چهره آسیب‌زننده"],
        rightTitle: "لایه ۳ و ۴",
        rightPoints: ["گناه سالم نسبت به خشم", "سوگ دلبستگی آسیب‌دیده", "شفقت به خود و ترمیم"],
        sourceLabel: "Roadmap Josette.pdf • pp.311–312",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "نکته کلیدی درباره مراقب دوم (ص ۱۳۴)",
      subtitle: "مراقبِ منفعل و ساکت گاهی از آسیب‌زننده اصلی تعیین‌کننده‌تر است",
      voText: "یک نکته فنی مهم این است که فقط روی آسیب‌زننده اصلی کار نکنید. احساسات پیچیده نسبت به مراقب منفعل که با سکوتش آسیب را ادامه داد، اغلب تعیین‌کننده است.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "مراقب منفعل و ساکت (p.134)", value: 3, suffix: " کلیدی", highlight: true },
          { label: "آسیب‌زننده اصلی", value: 3, suffix: " محوری", highlight: false },
          { label: "احساسات پیچیده دوگانه", value: 2, suffix: " لایه", highlight: false },
        ],
        sourceLabel: "Roadmap Josette.pdf • p.134",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "حس بدنی گناه همیشه شفاف و جدا نیست!",
      subtitle: "Davanloo (2000a, p.79) vs مشاهدات بالینی Roadmap",
      voText: "داوانلو گناه را دردناک‌ترین احساس و پیش‌نیاز سوگ می‌داند؛ اما مراجعان اغلب آن را پراکنده در بدن حس می‌کنند و همیشه مرزش با خشم و سوگ واضح نیست.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "درد تروما", value: 1, suffix: "" },
          { label: "خشم تلافی‌جویانه", value: 2, suffix: "" },
          { label: "گناه (حس پراکنده)", value: 3, suffix: "" },
          { label: "سوگ و شفقت", value: 4, suffix: "" },
        ],
        sourceLabel: "Davanloo (2000a, p.79) • Roadmap",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "جمع‌بندی متن ۲۵",
      subtitle: "قسمت بعدی: فریب کلمه «احساس کردم» (برون‌سازی پنهان)",
      voText: "این چهار لایه نقشه دقیق عمق جلسه است. ذخیره کنید و بنویسید: در عمل بیشتر روی کدام لایه توقف یا چالش دارید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "در عمل بیشتر روی کدام لایه توقف یا چالش دارید؟",
      },
    },
  ],
};
