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
  topic: "دو مثلث طلایی روان‌پویشی (تعارض و شخص): ISTDP در برابر مالان کلاسیک",
  checklistHeader: "دو مثلث + تفاوت ISTDP با مالان:",
  rescuerQuestion: "در جلسه بیشتر روی کدام مثلث گیر می‌کنید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "دو مثلث طلایی روان‌پویشی",
      subtitle: "نقشه لحظه‌ای اتاق درمان و سنجه اصلی ظرفیت ایگو",
      voText: "مثلث تعارض و مثلث شخص فقط دو شکل آموزشی نیستند؛ نقشه لحظه‌ای اتاق درمان و سنجه ظرفیت ایگو هستند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: " مثلث مرجع",
        kpiCaption: "Triangle of Conflict & Triangle of Person (Malan, 1979)",
        sourceLabel: "Roadmap Josette.pdf • Malan (1979)",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "ساختار ۳ راس هر مثلث",
      subtitle: "چرا نام «مثلث زمان» همیشه دقیق نیست؟",
      voText: "در مثلث تعارض، سه راس داریم: دفاع، اضطراب بدنی، و احساس عمیق مثل خشم، گناه یا سوگ. در مثلث شخص هم درمانگر، افراد فعلی و افراد گذشته قرار می‌گیرند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "Triangle of Conflict",
        leftPoints: ["D: دفاع (بالا چپ)", "A: اضطراب بدنی (بالا راست)", "I/F: احساس/تکانه (پایین)"],
        rightTitle: "Triangle of Person",
        rightPoints: ["T: درمانگر (بالا چپ)", "C/O: افراد فعلی (بالا راست)", "P: چهره‌های گذشته (پایین)"],
        sourceLabel: "Menninger (1958) • Malan (1979, p.91)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "ISTDP در برابر مالان کلاسیک",
      subtitle: "از تعبیر شناختی O/P تا تبلور مقاومت در T",
      voText: "تفاوت ISTDP با پویشی کلاسیک مهم است: مالان روی تعبیر شناختی تمرکز داشت، اما داوانلو با فشار و چالش، مقاومت را در رابطه با درمانگر فعال و تضعیف می‌کند.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "مقاومت در T (ISTDP)", value: 3, suffix: " گام", highlight: true },
          { label: "تعبیر O→P (مالان)", value: 2, suffix: " گام", highlight: false },
          { label: "تفکیک D–A–F", value: 3, suffix: " راس", highlight: false },
        ],
        sourceLabel: "Kaplan 2005 • Roadmap Josette.pdf",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "مثال بالینی روی هر دو مثلث",
      subtitle: "از لبخند دفاعی (C) تا آه و سنگینی سینه (T) و اندوه گذشته (P)",
      voText: "مثلا دانشجو از بی‌احترامی استاد با لبخند می‌گذرد؛ بعد آه می‌کشد و از سنگینی سینه می‌گوید؛ و در نهایت خشم و اندوه قدیمی با پدر بالا می‌آید.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "لبخند (D/C)", value: 1, suffix: "" },
          { label: "آه و سینه (A/T)", value: 2, suffix: "" },
          { label: "تنظیم اضطراب", value: 3, suffix: "" },
          { label: "خشم و سوگ (F/P)", value: 4, suffix: "" },
        ],
        sourceLabel: "نقشه یکپارچه جلسه • Malan & Davanloo",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "کارکرد تشخیصی دو مثلث",
      subtitle: "قسمت بعدی: چرا تعبیر زیاد لزوما نتیجه بهتر نمی‌دهد؟",
      voText: "اگر مراجع نتواند این سه راس را جدا کند، یعنی ظرفیت ایگو پایین است. ذخیره کنید و بنویسید: در جلسه بیشتر روی کدام مثلث گیر می‌کنید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "در جلسه بیشتر روی کدام مثلث گیر می‌کنید؟",
      },
    },
  ],
};
