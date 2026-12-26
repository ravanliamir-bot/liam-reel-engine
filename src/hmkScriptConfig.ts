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
  topic: "چرا در خودآسیب‌رسانی دختران ۱۲–۱۴ ساله، CBT اولویت دارد؟",
  checklistHeader: "پیش‌شرط کار با نوجوان:",
  rescuerQuestion: "برای خودآسیب‌رسانی نوجوان با CBT شروع می‌کنید یا پویشی؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "خط قرمز ISTDP در نوجوانان",
      subtitle: "دختران ۱۲ تا ۱۴ ساله دارای خودآسیب‌رسانی",
      voText: "همه فکر می‌کنند ISTDP برای همه‌ی نوجوانان انتخاب اول است. اما گیلبرت می‌گوید در دختران دوازده تا چهارده ساله‌ی دارای خودآسیب‌رسانی، خیلی وقت‌ها نباید با ISTDP شروع کرد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 14,
        kpiSuffix: " سال",
        kpiCaption: "بازه‌ی سنی حساس (۱۲ تا ۱۴ سال) که در خودآسیب‌رسانی، CBT اغلب مقدم است",
        sourceLabel: "Gilbert • kids ISTDP.pdf",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "CBT یا رویکرد پویشی؟",
      subtitle: "نقش فشار همسالان و انتخاب درمانگر زن",
      voText: "وقتی فشار همسالان شدید است، در این بازه‌ی سنی رویکرد CBT با یک درمانگر زن اغلب گزینه‌ی امن‌تری است. هرچه سن بالاتر می‌رود، آمادگی برای کار پویشی بیشتر می‌شود.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "۱۲–۱۴ سال (خودآسیب‌رسانی)",
        leftPoints: ["فشار شدید همسالان", "اولویت CBT با درمانگر زن", "تثبیت پیش از کار عمیق"],
        rightTitle: "۱۶+ سال (آمادگی پویشی)",
        rightPoints: ["آگاهی بیشتر از رنج درونی", "اتحاد درمانی پایدارتر", "ظرفیت Graded Format"],
        sourceLabel: "Gilbert • kids ISTDP.pdf",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "کیس دختر ۱۶ ساله‌ی مضطرب",
      subtitle: "چرا دفاع‌های Ego-Syntonic فشار مستقیم را نمی‌پذیرند؟",
      voText: "اما وقتی سراغ یک دختر شانزده ساله‌ی به‌شدت مضطرب می‌رویم، مشکل این است که دفاع‌ها همخوان با ایگو هستند و فشار مستقیم، اضطراب را از کنترل خارج می‌کند.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "شروع بازه‌ی CBT", value: 12, suffix: " سال", highlight: false },
          { label: "پایان بازه‌ی CBT", value: 14, suffix: " سال", highlight: false },
          { label: "Graded Format موفق", value: 16, suffix: " سال", highlight: true },
        ],
        sourceLabel: "مشاهدات بالینی Gilbert • kids ISTDP.pdf",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "اصل Whittemore (1996)",
      subtitle: "تبدیل دفاع Ego-Syntonic به Ego-Dystonic",
      voText: "اینجا اصل وایت‌مور سال نود و شش نجات‌بخش است: قبل از فشار و چالش، باید دفاع‌های همخوان با ایگو را به ناهمخوان تبدیل کنیم تا ظرفیت تحمل بالا برود.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "شناسایی دفاع", value: 1, suffix: "" },
          { label: "Ego-Syntonic", value: 2, suffix: "" },
          { label: "Ego-Dystonic", value: 3, suffix: "" },
          { label: "فشار و چالش", value: 4, suffix: "" },
        ],
        sourceLabel: "Whittemore (1996) • نقل در Gilbert",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "اول ظرفیت، بعد چالش",
      subtitle: "از کاهش اضطراب تا قطع داروی ضدافسردگی",
      voText: "تبدیل دفاع به مسئله، پیش‌نیاز کار با نوجوان مضطرب است. ذخیره کنید و بنویسید: برای خودآسیب‌رسانی نوجوان با CBT شروع می‌کنید یا پویشی؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "برای خودآسیب‌رسانی نوجوان با CBT شروع می‌کنید یا پویشی؟",
      },
    },
  ],
};
