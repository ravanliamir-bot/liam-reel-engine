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
  topic: "بیش از ۴ تعبیر در یک جلسه ممنوع؟ — چرا زیاده‌روی در تعبیر، مراجع را دفاعی‌تر می‌کند",
  checklistHeader: "سه گام تنظیم دوز تعبیر در جلسه:",
  rescuerQuestion: "شما معمولاً در هر جلسه چند تعبیر می‌دهید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "تعبیر بیشتر = عمق بیشتر؟ نه، برعکس!",
      subtitle: ">4 Interpretations Per Session Warning",
      voText: "آیا هر چه بیشتر تعبیر بدهیم، جلسه عمیق‌تر می‌شود؟ نه، برعکس. در برخی پژوهش‌ها، بیش از چهار تعبیر در یک جلسه مراجع را دفاعی‌تر می‌کند.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 4,
        kpiSuffix: " تعبیر",
        kpiCaption: "بیش از ۴ تعبیر در یک جلسه ← افزایش دفاع و خطر گسست",
        sourceLabel: "Gabbard, 2nd Ed. • p.409+ (Key Points)",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "تلهٔ «توضیح بیشتر برای قانع کردن»",
      subtitle: "Defensiveness & Alliance Rupture",
      voText: "درمانگر با خودش می‌گوید چرا هر چه بیشتر توضیح می‌دهم، مراجع بیشتر گارد می‌گیرد؟ وقتی اتحاد هنوز شکننده است، انبوه تعبیرها به جای بینش، گسست در رابطه می‌سازد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "زیاده‌روی (>۴ تعبیر)",
        leftPoints: ["افزایش گارد و دفاع (D)", "کاهش کاوش مراجع", "خطر گسست در اتحاد"],
        rightTitle: "تنظیم دقیق دوز",
        rightPoints: ["سنجش لحظه‌ای اتحاد", "تقدم فرآیند بر محتوا", "تعبیر فقط با آمادگی مراجع"],
        sourceLabel: "Textbook of Psychoanalysis, 2nd Ed.",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "۳ گام تنظیم دوز تعبیر",
      subtitle: "Pause • Assess • Repair First",
      voText: "قاعده سه گامی برای تنظیم دوز تعبیر: اول، پس از هر تعبیر مکث کنید. دوم، همکاری یا گارد مراجع را بسنجید. سوم، اگر مقاومت بالا رفت، به جای تعبیر بعدی رابطه را ترمیم کنید.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. مکث پس از هر تعبیر", value: 1, suffix: " مشاهده", highlight: false },
          { label: "۲. سنجش همکاری و دفاع", value: 2, suffix: " ارزیابی", highlight: false },
          { label: "۳. ترمیم پیش از تعبیر بعدی", value: 3, suffix: " اولویت", highlight: true },
        ],
        sourceLabel: "Gabbard, 2nd Ed. • Process Research",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "هشدار پژوهشی ریزش از درمان",
      subtitle: "Piper et al. (1999) • 22 vs 22 Matched",
      voText: "در پژوهش مقایسه بیست و دو بیمار ترک‌کرده با بیست و دو بیمار تکمیل‌کننده، در گروه ریزش، کیفیت اتحاد پایین‌تر و میزان کار انتقالی بالاتر بود.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "تعبیر بی‌موقع", value: 1, suffix: "" },
          { label: "دفاع بالاتر", value: 2, suffix: "" },
          { label: "اتحاد پایین‌تر", value: 3, suffix: "" },
          { label: "ریزش (n=22)", value: 4, suffix: "" },
        ],
        sourceLabel: "Piper et al. (1999) • via Gabbard 2nd Ed.",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۱ از ۳ — متن ۳۲",
      subtitle: "قسمت بعدی: انتقال پُرریسک و پُرسود (29% تا 81%)",
      voText: "اگر این خطای رایج را در سوپرویژن دیده‌اید، این نقشه را برای یک هم‌کلاسی یا سوپروایزر بفرستید و ذخیره کنید. در هر جلسه چند تعبیر می‌دهید؟",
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
