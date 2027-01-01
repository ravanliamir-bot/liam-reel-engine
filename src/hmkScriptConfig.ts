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
  topic: "ترومای پیشاکلامی و حافظهٔ بدن — وقتی خاطرهٔ کلامی نیست اما مچ دست و معده حرف می‌زنند",
  checklistHeader: "سه گام ورود به ترومای پیشاکلامی در T:",
  rescuerQuestion: "شما در اتاق درمان با کدام نشانه‌های بدنی اضطراب پنهان بیشتر روبه‌رو می‌شوید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "یادم نمی‌آید = اتفاقی نیفتاده؟ نه!",
      subtitle: "Pre-verbal Trauma & Somatic Memory",
      voText: "آیا اگر مراجع چیزی از کودکی یادش نمی‌آید، یعنی اتفاقی نیفتاده است؟ نه، برعکس. گاهی ترومای پیشاکلامی مستقیم از بدن و انتقال بیرون می‌زند.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 36,
        kpiPrefix: "18–",
        kpiSuffix: " ماهگی",
        kpiCaption: "دورهٔ جدایی–فردیت‌یابی و ثبت حسی ترومای پیشاکلامی",
        sourceLabel: "Della Selva / Coughlin (1991) • pp.195–196",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "سرنخ ورود: ۱۰ دقیقه تأخیر پس از تغییر ساعت",
      subtitle: "3 PM → 1 PM Shift in Transference (T)",
      voText: "در پرونده کاگلین، مراجع پس از تغییر ساعت جلسه از سه به یک، ده دقیقه دیر رسید. همین سرنخ ساده در رابطه با درمانگر، فشار مچ دست و وحشت قدیمی را بیدار کرد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "محرک ظاهراً ساده",
        leftPoints: ["تغییر ساعت: ۳ به ۱ بعدازظهر", "۱۰ دقیقه تأخیر پس از تعطیلات", "گره معده و سردرد تنشی"],
        rightTitle: "بازگشت ترومای بدنی",
        rightPoints: ["فشار متمرکز در مچ دست‌ها", "وحشت و حالت تهوع", "حس دورهٔ ۱۸–۳۶ ماهگی"],
        sourceLabel: "coughlin_pre-verbal-trauma_1991.pdf • pp.195–196",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "۳ گام بالینی با حافظهٔ بدنی",
      subtitle: "Frame Shift • T Focus • Somatic Memory",
      voText: "در سه گام بالینی: اول، تغییرهای کوچک چارچوب جلسه را جدی بگیرید. دوم، واکنش را در رابطه با درمانگر پیگیری کنید. سوم، حافظه بدنی را از دوره هجده تا سی و شش ماهگی در نظر بگیرید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. رصد تغییرهای کوچک چارچوب", value: 1, suffix: " دقت", highlight: false },
          { label: "۲. اتصال به رابطه در رأس T", value: 2, suffix: " کاوش", highlight: false },
          { label: "۳. احترام به حافظهٔ بدن", value: 3, suffix: " تنظیم", highlight: true },
        ],
        sourceLabel: "Della Selva / Coughlin (1991)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "چرا داستان کلامی خالی است؟",
      subtitle: "Pre-verbal Sensorimotor Encoding",
      voText: "نبودن خاطره کلامی نشانه سالم بودن نیست؛ بلکه نشانه ثبت تجربه در لایه‌های حسی و حرکتی پیش از رشد زبان است.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "تغییر ساعت", value: 1, suffix: "" },
          { label: "تنش در T", value: 2, suffix: "" },
          { label: "فشار مچ دست", value: 3, suffix: "" },
          { label: "ترومای بدنی", value: 4, suffix: "" },
        ],
        sourceLabel: "Case of the Sacrificial Lamb • 1991",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۱ از ۳ — متن ۳۴",
      subtitle: "قسمت بعدی: گسست شبه‌جسمانی و ۸۰٪ دلبستگی تیپ D",
      voText: "اگر این نکته بالینی به کارت آمد، ذخیره‌اش کن و برای یک هم‌کلاسی یا سوپروایزر بفرست. شما در جلسه با کدام نشانه‌های بدنی بیشتر روبه‌رو می‌شوید؟",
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
