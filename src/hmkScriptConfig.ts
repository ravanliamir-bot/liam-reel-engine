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
  topic: "استرس چطور دفاع‌ها را در بدن فعال می‌کند؟ (Cramer, 2003 & 1998)",
  checklistHeader: "امضای بدنی و ریشه رشدی دفاع:",
  rescuerQuestion: "توی جلسه بیشتر کدام نشانه بدنی دفاع را می‌بینید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "امضای بدنی مکانیسم دفاعی",
      subtitle: "چرا استرس آزمایشگاهی دفاع را مستقیم در بدن نشان می‌دهد؟",
      voText: "آیا دفاع‌های ما فقط در ذهن اتفاق می‌افتند؟ نه؛ پژوهش نشان می‌دهد وقتی استرس بالا می‌رود، هر دفاع امضای فیزیولوژیک مخصوص به خودش را در بدن دارد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 20,
        kpiSuffix: " سال پیگیری",
        kpiCaption: "تداوم الگوی انکار از ارزیابی معلم مهدکودک (۳ سالگی) تا بزرگسالی (۲۳ سالگی)",
        sourceLabel: "Cramer & Block (1998) • نقل در Cramer (2015)",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "SCL vs DBP در استرس",
      subtitle: "پاسخ متمایز دو دفاع به فشار آزمایشگاهی",
      voText: "در پژوهش آزمایشگاهی کرامر، وقتی افراد زیر فشار قرار گرفتند، دفاع انکار با بالا رفتن رسانایی پوست یا SCL همراه شد؛ و همانندسازی فشار خون دیاستولیک را بالا برد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "Denial (انکار)",
        leftPoints: ["افزایش رسانایی پوست (SCL)", "تنش خودمختار پنهان", "زیر فشار آزمایشگاهی"],
        rightTitle: "Identification (همانندسازی)",
        rightPoints: ["افزایش فشار خون دیاستولیک", "DBP بالاتر در استرس", "درگیری قلبی‌عروقی"],
        sourceLabel: "Cramer (2003) • واکنش فیزیولوژیک",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "پیوند مستقیم با کار بالینی ISTDP",
      subtitle: "چرا مسیر اضطراب را قبل از کلمات می‌خوانیم؟",
      voText: "یعنی بدن پیش از آنکه مراجع حتی دفاعش را نام ببرد، آن را در سیستم عصبی ثبت می‌کند؛ دقیقا همان جایی که در ISTDP مسیر اضطراب را می‌خوانیم.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "سن اولیه ارزیابی", value: 3, suffix: " سالگی", highlight: false },
          { label: "سن سنجش انکار", value: 23, suffix: " سالگی", highlight: true },
          { label: "نشانه بدنی متمایز", value: 2, suffix: " مسیر", highlight: false },
        ],
        sourceLabel: "Cramer (2003) • Cramer & Block (1998)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "تثبیت زودهنگام انکار (۳ ← ۲۳)",
      subtitle: "ارزیابی معلم مهدکودک و پیش‌بینی بزرگسالی",
      voText: "مهم‌تر اینکه در مطالعه طولی کرامر و بلاک، کسانی که در بیست و سه سالگی انکار شدید داشتند، همان در سه سالگی هم علائم بی‌ثباتی هیجانی و تکانشگری نشان می‌دادند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "۳ سالگی", value: 1, suffix: "" },
          { label: "ارزیابی رشدی", value: 2, suffix: "" },
          { label: "استرس مزمن", value: 3, suffix: "" },
          { label: "۲۳ سالگی", value: 4, suffix: "" },
        ],
        sourceLabel: "تداوم آسیب‌پذیری • Cramer & Block (1998)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "دفاع یک الگوی قدیمی بدن است",
      subtitle: "خودارزشمندی پایین، بی‌ثباتی هیجانی و ضعف کنترل تکانه",
      voText: "پس دفاع یک عادت دیروزی نیست؛ الگویی قدیمی است که بدن هنوز اجرایش می‌کند. ذخیره کنید و بنویسید: توی جلسه بیشتر کدام نشانه بدنی را می‌بینید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "توی جلسه بیشتر کدام نشانه بدنی دفاع را می‌بینید؟",
      },
    },
  ],
};
