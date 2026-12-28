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
  topic: "تمایز احساس گناه واقعی در برابر خودتنبیهی و شرم (Carveth 2006 & Wurmser 1981)",
  checklistHeader: "۳ تفاوت کلیدی گناه واقعی و خودتنبیهی:",
  rescuerQuestion: "مراجعان شما بیشتر در شرم و خودتنبیهی می‌مانند یا گناه واقعی؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "Self-Punishment as Guilt Evasion",
      subtitle: "چرا خودسرزنشی شدید همان احساس گناه اصیل نیست؟",
      voText: "آیا خودسرزنشی شدید واقعاً احساس گناه است؟ کاروت در سال دو هزار و شش می‌گوید در بسیاری از مراجعان، خودتنبیهی دقیقاً دفاعی برای فرار از گناه واقعی است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2006,
        kpiSuffix: " • Carveth",
        kpiCaption: "Self-Punishment as Guilt Evasion • Canadian J. of Psychoanalysis",
        sourceLabel: "On Guilt by Carveth.pdf (Vol. 14, No. 2)",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "Freud vs Klein & Winnicott",
      subtitle: "دو نگاه متضاد به ریشه احساس گناه در روان‌کاوی",
      voText: "فروید گناه را با پرخاشگری برگشته به درون یکی می‌گرفت؛ اما کلاین و وینی کات نشان دادند گناه بالغ یعنی ظرفیت نگرانی برای آسیب به دیگری.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "گناه واقعی (Depressive)",
        leftPoints: ["محرک: دلبستگی و عشق (Eros)", "کانون: آسیب به دیگری (Object)", "نتیجه: مسئولیت و Reparation"],
        rightTitle: "خودتنبیهی (Paranoid-Schizoid)",
        rightPoints: ["محرک: پرخاشگری به خود (Thanatos)", "کانون: تصویر خود (Self)", "نتیجه: خودسرزنشی مزمن"],
        sourceLabel: "Carveth (2006) • Klein • Winnicott",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "Shame vs Real Guilt",
      subtitle: "تمایز دقیق ورمسر (1981) میان حفاظت از خود و حفاظت از رابطه",
      voText: "تفاوت شرم و گناه هم روشن است: شرم از تصویر خود محافظت می‌کند، ولی گناه واقعی از تمامیت رابطه محافظت می‌کند و به ترمیم می‌رسد.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "گناه بالغ (Reparation)", value: 100, suffix: "% رابطه‌ای", highlight: true },
          { label: "شرم و خودتنبیهی (Self)", value: 30, suffix: "% خودمحور", highlight: false },
        ],
        sourceLabel: "Wurmser (1981) • On Guilt by Carveth.pdf",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "مثال بالینی پس از تعارض",
      subtitle: "از «من بی‌ارزشم» تا عذرخواهی و اصلاح واقعی رفتار",
      voText: "مثلاً بعد از بحث، گفتن من بی‌ارزشم فقط خودتنبیهی و شرم است؛ اما دیدن درد شریک عاطفی و جبران رفتار، نشانه گناه واقعی است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "تعارض/پرخاش", value: 1, suffix: "" },
          { label: "شرم/خودسرزنشی", value: 2, suffix: "" },
          { label: "دیدن درد دیگری", value: 3, suffix: "" },
          { label: "گناه و ترمیم", value: 4, suffix: "" },
        ],
        sourceLabel: "مسیر بلوغ از شرم به Reparation • Carveth",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "مرز بالینی شرم و گناه",
      subtitle: "ظرفیت تحمل گناه اصیل یعنی بلوغ رابطه‌ای بالاتر",
      voText: "در یک جمله: خودتنبیهی هنوز روی خود متمرکز است، اما گناه بالغ به ترمیم رابطه می‌رسد. ذخیره کنید و بنویسید: مراجعانتان بیشتر در شرم می‌مانند یا گناه؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "مراجعان شما بیشتر در شرم می‌مانند یا گناه واقعی؟",
      },
    },
  ],
};
