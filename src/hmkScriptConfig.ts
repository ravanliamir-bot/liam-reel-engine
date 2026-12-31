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
  topic: "«من نمی‌فهمم!» — چرا نباید دوباره توضیح منطقی بدهیم؟ + منفعت ثانویه",
  checklistHeader: "خنثی‌کردن دفاع «نمی‌فهمم» و منفعت ثانویه:",
  rescuerQuestion: "مراجعان شما بیشتر پشت کدام جمله پنهان می‌شوند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "«من نمی‌فهمم!» — توضیح بدهیم؟ نه!",
      subtitle: "Davanloo (2005) • Kaplan & Sadock p.2639",
      voText: "وقتی مراجع می‌گوید من نمی‌فهمم، آیا باید دوباره برایش توضیح منطقی بدهیم؟ نه، برعکس. این اغلب یک دفاع برای فاصله گرفتن از احساس است.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 1,
        kpiSuffix: " سؤال",
        kpiCaption: "بسیج اراده و اتحاد به‌جای توضیح منطقیِ دوباره (p.2639)",
        sourceLabel: "Kaplan 2005 chapter.pdf • p.2639",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "مواجهه با «نمی‌فهمم» در اتاق درمان",
      subtitle: "Mobilization of Will & Alliance",
      voText: "در اوج فشار، مراجع به جمله نمی‌فهمم پناه می‌برد. درمانگر دوباره توضیح نمی‌دهد، بلکه مستقیم می‌پرسد: واقعا می‌خواهی درباره این الگو کاری بکنی یا تا آخر عمر نگهش داری؟",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "خطای رایج",
        leftPoints: ["توضیح منطقی دوباره", "تکرار استدلال برای مراجع", "تقویت دفاع انفعال"],
        rightTitle: "مداخله ISTDP",
        rightPoints: ["نام‌گذاری دفاع «نمی‌فهمم»", "برگرداندن مسئولیت انتخاب", "بسیج اراده (Will)"],
        sourceLabel: "Kaplan 2005 chapter.pdf • p.2639",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "عبور از تردید به آستانه احساس",
      subtitle: "D (Not knowing) → I/F (Suppressed anger)",
      voText: "مراجع فورا انفعال را کنار می‌گذارد و خودش اعتراف می‌کند که فقط داشته خشمش را سرکوب می‌کرده. این‌طور، از تردید به آستانه احساس می‌رسیم.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. پناه به «نمی‌فهمم»", value: 1, suffix: " دفاع", highlight: false },
          { label: "۲. چالش مسئولیت انتخاب", value: 2, suffix: " بسیج", highlight: false },
          { label: "۳. اعتراف به سرکوب خشم", value: 3, suffix: " گشایش", highlight: true },
        ],
        sourceLabel: "Davanloo (2005) • p.2639",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "منفعت ثانویه در شروع اضطراب",
      subtitle: "Secondary Gain (Phase of Pressure)",
      voText: "مثل اضطراب وقتی همسر می‌خواهد چند ساعت بیرون برود: آرامش با حضور او و اضطراب با رفتنش، می‌تواند منفعت ثانویه برای نگه داشتن او باشد.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "حضور همسر", value: 1, suffix: " آرامش" },
          { label: "قصد خروج", value: 2, suffix: " تنش" },
          { label: "شروع اضطراب", value: 3, suffix: " دفاع D" },
          { label: "نگه داشتن او", value: 4, suffix: " منفعت" },
        ],
        sourceLabel: "Kaplan 2005 chapter.pdf • Phase of Pressure",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۲ از ۳ — متن ۳۰",
      subtitle: "قسمت بعدی: نردبان ۳پله‌ای خشم در داوانلو",
      voText: "توضیح منطقی روی دفاع، آن را قوی‌تر می‌کند. این نقشه را برای یک هم‌کلاسی یا سوپروایزر بفرستید و ذخیره کنید. در اتاق درمان شما مراجعان بیشتر پشت کدام جمله پنهان می‌شوند؟",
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
