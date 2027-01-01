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
  topic: "وقتی وسط جلسه رابطه ترک برمی‌دارد — گسست مواجهه‌ای vs عقب‌نشینی (Rupture–Repair)",
  checklistHeader: "سه گام فراارتباط برای ترمیم گسست:",
  rescuerQuestion: "در جلساتتان بیشتر با گسست مواجهه‌ای روبه‌رو می‌شوید یا عقب‌نشینی؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "فقط پرخاش نشانهٔ گسست است؟ نه!",
      subtitle: "Alliance Rupture: Confronting vs Withdrawing",
      voText: "وقتی وسط جلسه رابطه با مراجع ترک برمی‌دارد، فقط پرخاش نشانه گسست است؟ نه، برعکس. عقب‌نشینی آرام هم همانقدر خطرناک است.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: " شکل",
        kpiCaption: "دو الگوی اصلی گسست در اتحاد درمانی (Safran et al., 2009)",
        sourceLabel: "Textbook of Psychoanalysis, 2nd Ed. • p.409",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "دو چهرهٔ گسست در اتحاد درمانی",
      subtitle: "Confronting vs Withdrawing",
      voText: "در مدل گسست و ترمیم، فشار بین‌فردی دو شکل می‌گیرد: یا مواجهه و پرخاش با درمانگر، یا عقب‌نشینی و فاصله گرفتن از احساس همین لحظه.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "مواجهه‌ای (Confronting)",
        leftPoints: ["پرخاش یا گلایهٔ صریح", "نارضایتی از درمانگر", "فشار در رأس T"],
        rightTitle: "عقب‌نشینی (Withdrawing)",
        rightPoints: ["فاصله گرفتن از حس", "موافقت ظاهری یا سکوت", "انقطاع آرام از فرآیند"],
        sourceLabel: "Safran et al. (2009) • p.409",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "۳ گام فراارتباط (Metacommunication)",
      subtitle: "Process Over Content",
      voText: "در سه گام فراارتباط: اول، به جای بحث روی محتوا، فرآیند را ببینید. دوم، درباره آنچه همین الان بین شما می‌گذرد بپرسید. سوم، از چرخه تکراری خارج شوید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. تقدم فرآیند بر محتوا", value: 1, suffix: " تمرکز", highlight: false },
          { label: "۲. کاوش همین لحظه بین ما", value: 2, suffix: " گفتگو", highlight: false },
          { label: "۳. خروج از الگوی تکراری", value: 3, suffix: " ترمیم", highlight: true },
        ],
        sourceLabel: "Safran et al. (2009) • Rupture–Repair",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "تجربهٔ بین‌فردی اصلاحی در رأس T",
      subtitle: "Corrective Experience & Defense Link",
      voText: "همین مکث کاوشگرانه، یک تجربه اصلاحی در رابطه با درمانگر می‌سازد و هم‌زمان پیوندش را با دفاع‌های روابط بیرونی آشکار می‌کند.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "گسست", value: 1, suffix: "" },
          { label: "فراارتباط", value: 2, suffix: "" },
          { label: "ترمیم در T", value: 3, suffix: "" },
          { label: "پیوند با D", value: 4, suffix: "" },
        ],
        sourceLabel: "Textbook of Psychoanalysis, 2nd Ed. • p.409",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۳ از ۳ — متن ۳۲",
      subtitle: "قسمت بعدی: توهم سلامت روان (Shedler, 1993)",
      voText: "اگر این نقشه برای سوپرویژن یا جلساتت کاربرد داشت، ذخیره‌اش کن و برای یک هم‌کلاسی بفرست. بیشتر با مواجهه روبه‌رو می‌شوید یا عقب‌نشینی؟",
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
