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
  topic: "تاریخچه و اعداد تولد ISTDP: ۵۷۵ پرونده ویدئویی",
  checklistHeader: "مسیر شکل‌گیری ISTDP:",
  rescuerQuestion: "کدام نقطه عطف در تاریخچه ISTDP برایتان جالب‌تر بود؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "تولد ISTDP از دل ۵۷۵ ویدئو",
      subtitle: "چگونه ضبط واقعی جلسات یک مدل جدید درمانی ساخت",
      voText: "آی اس تی دی پی پشت میز ساخته نشد. داوانلو از نوزده شصت و سه تا هفتاد و چهار، پانصد و هفتاد و پنج بیمار را روی ویدئو ضبط و بازبینی کرد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 575,
        kpiSuffix: "",
        kpiCaption: "بیمار ارزیابی‌شده با ضبط ویدئویی (۱۹۶۳–۱۹۷۴)",
        sourceLabel: "Beeber (2018) • Current Psychiatry Reviews",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "چرا روان‌کاوی را کوتاه کرد؟",
      subtitle: "لیست انتظار طولانی در مک‌گیل و تولد برنامه سال ۱۹۶۲",
      voText: "خسته از لیست انتظار طولانی، در نوزده شصت و دو برنامه کوتاه مدتش را ساخت. از آن پانصد و هفتاد و پنج پرونده، صد و سی نفر واجد شرایط شدند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "کوتاه‌مدت‌های اولیه",
        leftPoints: ["فقط مراجع کم‌مقاومت", "یک محور محدود", "تکیه بر تعبیر شناختی"],
        rightTitle: "ISTDP (Davanloo)",
        rightPoints: ["بیماران بسیار مقاوم", "فشار، چالش و HOC", "Unlocking با ویدئو"],
        sourceLabel: "Beeber (2018) • Malan & Sifneos vs Davanloo",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "۱১৫ درمان موفق در ۲۰ جلسه",
      subtitle: "پیگیری ۲ تا ۷ ساله بر پایه‌ی داده‌ی عینی",
      voText: "صد و پانزده نفر با موفقیت درمان شدند؛ میانگین فقط بیست جلسه و پیگیری دو تا هفت ساله. این یعنی ویدئوی واقعی جای حدس و خاطره درمانگر را گرفت.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "ارزیابی اولیه", value: 575, suffix: " نفر", highlight: false },
          { label: "واجد گزینش ۱۹۶۵", value: 130, suffix: " نفر", highlight: false },
          { label: "درمان موفق", value: 115, suffix: " نفر", highlight: true },
        ],
        sourceLabel: "میانگین ۲۰ جلسه • پیگیری ۲ تا ۷ سال",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "۱۹۷۵ تا دهه ۱۹۸۰: Unlocking",
      subtitle: "گذار از تعبیر شناختی به Unlocking the Unconscious",
      voText: "در نوزده هفتاد و پنج، برعکس مالان و سیفنیوس، نشان داد بیماران بسیار مقاوم هم درمان پذیرند. دهه هشتاد هم تمرکز به سمت Unlocking the Unconscious رفت.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "تأسیس برنامه", value: 1962, suffix: "" },
          { label: "سمپوزیوم ۱", value: 1975, suffix: "" },
          { label: "متاپسیکولوژی", value: 1983, suffix: "" },
          { label: "کارگاه مداربسته", value: 2007, suffix: "" },
        ],
        sourceLabel: "خط زمانی تکامل ISTDP (1962–2007)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "میراث مونترال و آموزش تجربی",
      subtitle: "جلسات بلوکی ۳ روزه (۱۹۹۰) و کارگاه مداربسته (۲۰۰۷)",
      voText: "دهه نود جلسات بلوکی سه روزه را آورد، و دو هزار و هفت آموزش مداربسته مونترال شروع شد. ذخیره کن و بنویس کدام نقطه عطف برایت جالب تر بود.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "کدام نقطه عطف ISTDP برایتان جالب‌تر بود؟",
      },
    },
  ],
};
