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
  topic: "چرا شناختن یک دفاع باعث می‌شود دیگر کار نکند؟ (Cramer, 2015)",
  checklistHeader: "مسیر رشدی و شناخت دفاع:",
  rescuerQuestion: "اول با مراجع روی کدام دفاع کار می‌کنید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "وقتی دفاع لو می‌رود",
      subtitle: "چرا شناخت دفاع در ISTDP کاربرد آن را کاهش می‌دهد؟",
      voText: "چرا در ISTDP اینقدر روی شناخت دفاع کار می‌کنیم؟ چون پژوهش نشان می‌دهد وقتی مراجع بفهمد دفاعش چطور کار می‌کند، کاربرد آن دفاع افت می‌کند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 3,
        kpiSuffix: " دفاع رشدی",
        kpiCaption: "توالی رشدی انکار (Denial)، فرافکنی (Projection) و همانندسازی (Identification)",
        sourceLabel: "Cramer (2015) • Psychodynamic Psychiatry",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "Defense Mechanism vs Behavior",
      subtitle: "تفکیک سازه ناهشیار از نشانه قابل مشاهده در جلسه",
      voText: "کرامر یک تفکیک مهم می‌گذارد: Defense Mechanism یک سازه ناهشیار است، اما Defensive Behavior همان نشانه‌های کلامی و رفتاری قابل مشاهده است که وارد آگاهی می‌شوند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "Defense Mechanism",
        leftPoints: ["سازه نظری ناهشیار", "به‌صورت مستقیم دیده نمی‌شود", "در سطح کارکرد ایگو"],
        rightTitle: "Defensive Behavior",
        rightPoints: ["نشانه‌های کلامی و غیرکلامی", "قابل مشاهده در جلسه", "قابل‌آوردن به آگاهی مراجع"],
        sourceLabel: "Cramer (2015) • p. 523–552",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "ترتیب رشدی ۳ دفاع اصلی",
      subtitle: "از سادگی انکار تا پیچیدگی همانندسازی",
      voText: "سه دفاع اصلی یک ترتیب رشدی دارند: انکار تا حدود هفت سالگی غالب است، فرافکنی بعد از هفت سالگی بالا می‌آید، و همانندسازی در اواخر نوجوانی اوج می‌گیرد.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "اوج غلبه Denial", value: 7, suffix: " سالگی", highlight: false },
          { label: "درک بهتر Denial", value: 8, suffix: " سالگی", highlight: false },
          { label: "درک بهتر Projection", value: 11, suffix: " سالگی", highlight: true },
        ],
        sourceLabel: "Cramer (2015) • نقاط عطف سنی",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "رابطه خطی درک و افت دفاع",
      subtitle: "Cramer & Brilliant (2001) • تکرار در بزرگسالان",
      voText: "پژوهش کرامر و بریلیانت نشان داد درک یک دفاع از صفر تا کامل، رابطه خطی با کاهش استفاده از آن دارد؛ حتی در دانشجویان هم تکرار شد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "عدم درک", value: 4, suffix: "" },
          { label: "درک ناقص", value: 3, suffix: "" },
          { label: "درک نسبی", value: 2, suffix: "" },
          { label: "درک کامل", value: 1, suffix: "" },
        ],
        sourceLabel: "کاهش کاربرد دفاع • Cramer & Brilliant (2001)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "آگاهی، دفاع را خلع‌سلاح می‌کند",
      subtitle: "تکرار یافته در Newman, Duff & Baumeister (1997)",
      voText: "در پنج سالگی هیچ کودکی فرافکنی را نمی‌فهمد؛ در یازده سالگی درک آن بهتر می‌شود. ذخیره کنید و بنویسید: اول با مراجع روی کدام دفاع کار می‌کنید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "اول با مراجع روی کدام دفاع کار می‌کنید؟",
      },
    },
  ],
};
