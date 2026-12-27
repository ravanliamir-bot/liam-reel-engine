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
  topic: "علم دفاع‌های بالغ: چرا کیفیت دفاع‌ها مهم‌تر از هوش و تحصیلات است؟",
  checklistHeader: "۵ دفاع بالغ اصلی (Vaillant):",
  rescuerQuestion: "کدام دفاع بالغ برای شما از همه سخت‌تر است؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "مهم‌تر از IQ و مدرک تحصیلی",
      subtitle: "نتیجه‌ی ۳ مطالعه‌ی طولی ۵۰ ساله‌ی George E. Vaillant",
      voText: "فکر می‌کنی هوش بالا یا مدرک دانشگاهی ضامن موفقیت و سلامت روانه؟ سه مطالعه‌ی پنجاه ساله‌ی وایلانت نشان داد کیفیت دفاع‌های تو، از هوش و تحصیلات مهم‌تر است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 50,
        kpiSuffix: " سال پیگیری",
        kpiCaption: "سه مطالعه‌ی طولی آینده‌نگر وایلانت: College، Core City و Terman Women",
        sourceLabel: "Vaillant (2000) • American Psychologist",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "آیا همه‌ی دفاع‌ها بد هستند؟",
      subtitle: "مقیاس کارکرد دفاعی DSM-IV و ۵ دفاع انطباقی بالا",
      voText: "همه‌ی دفاع‌ها بد نیستند. فرونشانی، پیش‌بینی، نوع‌دوستی، والایش و شوخ‌طبعی، پنج دفاع بالغ‌اند که به‌جای تحریف واقعیت، انرژی درونی را حفظ و جهت‌دهی می‌کنند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "دفاع‌های نابالغ",
        leftPoints: ["فرافکنی (Projection)", "برون‌ریزی تکانشی", "جسمانی‌سازی"],
        rightTitle: "۵ دفاع بالغ اصلی",
        rightPoints: ["Suppression و Anticipation", "Altruism و Sublimation", "Humor بدون گسست"],
        sourceLabel: "Vaillant (2000) • ص ۸۹–۹۸",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "خروج از فقر: ۱٪ در برابر ۲۱٪",
      subtitle: "بقا در طبقه‌ی اجتماعی V در مطالعه‌ی Core City",
      voText: "توی مطالعه‌ی Core City، از خانواده‌های فقیر فقط یک درصد گروه دارای دفاع بالغ در فقر ماندند؛ در برابر بیست و یک درصد گروه دفاع نابالغ.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "دفاع‌های بالغ (باقیمانده در فقر)", value: 1, suffix: "٪", highlight: true },
          { label: "دفاع‌های نابالغ (باقیمانده در فقر)", value: 21, suffix: "٪", highlight: false },
          { label: "همبستگی با IQ (Core City)", value: 14, suffix: "٪", highlight: false },
        ],
        sourceLabel: "Vaillant (2000) • Core City (n=189)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "سپر در برابر PTSD (0.19 vs 1.70)",
      subtitle: "تفاوت معنادار در ۳۳ مرد جنگ جهانی دوم (p = .01)",
      voText: "بعد از نبرد شدید جنگ جهانی دوم، مردان با دفاع بالغ میانگین کمتر از دو دهم نشانه PTSD داشتند؛ در برابر یک و هفت دهم در گروه نابالغ.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "Core City", value: 22, suffix: "٪" },
          { label: "College Men", value: 25, suffix: "٪" },
          { label: "Terman Women", value: 34, suffix: "٪" },
        ],
        sourceLabel: "درصد دارای دفاع عمدتا بالغ • Vaillant (2000)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "پیوند با هدف اصلی ISTDP",
      subtitle: "ارتقای ظرفیت ایگو از دفاع نابالغ به بلوغ هیجانی",
      voText: "هدف ISTDP همین است: تبدیل دفاع‌های نابالغ به مواجهه‌ی بالغانه و انطباقی. ذخیره کنید و بنویسید: کدام دفاع بالغ برای شما از همه سخت‌تر است؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "کدام دفاع بالغ برای شما از همه سخت‌تر است؟",
      },
    },
  ],
};
