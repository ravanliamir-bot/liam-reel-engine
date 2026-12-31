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
  topic: "«فهمیدم، از این به بعد سعی می‌کنم!» — فرار به آینده و دفاع در برابر تغییر",
  checklistHeader: "برگرداندن تغییر از آینده به همین لحظه (HOC):",
  rescuerQuestion: "مراجعان شما تغییر را چطور به آینده می‌سپارند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "«فهمیدم، سعی می‌کنم!» — تغییر است؟ نه!",
      subtitle: "Kaplan 2005 chapter.pdf • Davanloo p.2638",
      voText: "وقتی مراجع می‌گوید فهمیدم، از این به بعد سعی می‌کنم، آیا آماده تغییر است؟ نه، برعکس. موکول کردن تغییر به آینده یک دفاع مودبانه است.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 1,
        kpiSuffix: " دفاع",
        kpiCaption: "موکول کردن تغییر به آینده = حفظ فاصله در اینجا و اکنون",
        sourceLabel: "Kaplan 2005 chapter.pdf • p.2638",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "تضاد کلام آینده با رفتار حاضر",
      subtitle: "Avoiding Eye Contact in Here & Now",
      voText: "در اتاق درمان، مراجع می‌گوید تلاش می‌کنم این دیوار را بردارم، اما همین الان همچنان از تماس چشمی فرار می‌کند و فاصله را نگه می‌دارد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "کلام مراجع",
        leftPoints: ["«تلاش آگاهانه می‌کنم»", "«از این به بعد فرق داره»", "وعده تغییر در آینده"],
        rightTitle: "واقعیت جلسه",
        rightPoints: ["فرار از تماس چشمی", "حفظ دیوار در اینجا و اکنون", "دفاع در رأس T"],
        sourceLabel: "Kaplan 2005 chapter.pdf • p.2638",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "۳ گام برخورد رو در رو (HOC)",
      subtitle: "Deactivation of Transference & Defiance",
      voText: "در برخورد رو در رو، اول فرق بین فهمیدن و انجام دادن را نشان بدهید. دوم، مراجع را به همین لحظه برگردانید. سوم، اراده‌اش را آزاد بگذارید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. تفاوت فهمیدن و عمل", value: 1, suffix: " گام اول", highlight: false },
          { label: "۲. بازگشت به اینجا و اکنون", value: 2, suffix: " گام دوم", highlight: false },
          { label: "۳. آزاد گذاشتن اراده مراجع", value: 3, suffix: " هدف", highlight: true },
        ],
        sourceLabel: "Davanloo (2005) • Head-On Collision",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "بسیج اتحاد بدون جنگ قدرت",
      subtitle: "UTA vs Character Resistance (D)",
      voText: "وقتی درمانگر بدون جنگ قدرت می‌پرسد مگر اینکه خودت نخواهی کاری بکنی، کفه به نفع اتحاد درمانی سنگین می‌شود.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "وعده به آینده", value: 1, suffix: "" },
          { label: "آزادی اراده", value: 2, suffix: "" },
          { label: "عقب‌نشینی دفاع", value: 3, suffix: "" },
          { label: "قدرت گرفتن UTA", value: 4, suffix: "" },
        ],
        sourceLabel: "Kaplan 2005 chapter.pdf • Davanloo",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۱ از ۳ — متن ۳۱",
      subtitle: "قسمت بعدی: مقاومت در برابر صمیمیت هیجانی (p.2635)",
      voText: "فهمیدن الگو، بدون تغییر در اینجا و اکنون، فقط حفظ فاصله است. این نکته را برای یک هم‌کلاسی یا سوپروایزر بفرستید و ذخیره کنید. مراجعان شما تغییر را چطور به آینده می‌سپارند؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "ارسال به همکار + سیو",
        ctaSubtext: "برای هم‌کلاسی یا سوپروایزرت بفرست تا مرور کنید",
      },
    },
  ],
};
