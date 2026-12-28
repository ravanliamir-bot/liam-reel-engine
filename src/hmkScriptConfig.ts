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
  topic: "ISTDP در جمعیت‌های آسیب‌پذیر (۲۰۲۴–۲۰۲۵): خشونت خانگی، ناباروری، سوگ و نوجوانان",
  checklistHeader: "۴ کارآزمایی جمعیت‌های آسیب‌پذیر:",
  rescuerQuestion: "موضوع آموزشی بعدی پیج چه باشد؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "۴ کارآزمایی ۲۰۲۴ تا ۲۰۲۵",
      subtitle: "کاربرد ISTDP با تعدیل اضطراب در جمعیت‌های آسیب‌پذیر",
      voText: "آیا ISTDP برای جمعیت‌های آسیب‌پذیر مثل قربانیان خشونت خانگی یا نوجوانان در بحران هم کاربرد دارد؟ این چهار کارآزمایی جدید از سال دو هزار و بیست و چهار و بیست و پنج است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 165,
        kpiSuffix: " نفر نمونه",
        kpiCaption: "جمع ۴ پژوهش جدید ۲۰۲۴–۲۰۲۵ در جمعیت‌های آسیب‌پذیر",
        sourceLabel: "ISTDP OVERVIEW JULY 2025.docx",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "خشونت خانگی و ناباروری",
      subtitle: "Shokohifar (2025, n=45) و Bahremand (2024, n=60)",
      voText: "در زنان قربانی خشونت خانگی، ISTDP و ACT هر دو برابر و بهتر از گروه کنترل، پریشانی را کم کردند و قدرت ایگو را بالا بردند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "خشونت خانگی (2025, n=45)",
        leftPoints: ["ISTDP (15) = ACT (15) > Control (15)", "کاهش پریشانی و افزایش قدرت ایگو"],
        rightTitle: "زنان نابارور (2024, n=60)",
        rightPoints: ["ISTDP (20) = ET (20) > Control (20)", "بهبود خودشفقتی و اضطراب وجودی"],
        sourceLabel: "Shokohifar 2025 • Bahremand 2024",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "مقایسه حجم نمونه ۴ پژوهش",
      subtitle: "از ۴۵ تا ۶۰ نفر در طراحی‌های سه‌گروهی و دوگروهی",
      voText: "در زنان نابارور، شصت نفر بررسی شدند و اثر هشت جلسه درمان روی خودشفقتی و اضطراب وجودی برابر با درمان وجودی و بهتر از کنترل بود.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "ناباروری (2024)", value: 60, suffix: " نفر", highlight: true },
          { label: "خشونت خانگی (2025)", value: 45, suffix: " نفر", highlight: false },
          { label: "خشم و سوگ (2025)", value: 30, suffix: " نفر", highlight: false },
          { label: "نوجوانان (2025)", value: 30, suffix: " نفر", highlight: false },
        ],
        sourceLabel: "ISTDP OVERVIEW JULY 2025.docx",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "سوگ و بحران خودکشی نوجوانان",
      subtitle: "Abdoli (2025, n=30) و Ghadampour (2025, n=30)",
      voText: "در داغدیدگان، هشت جلسه گروهی خشم و سوگ را کم کرد؛ و در دختران نوجوان با افکار خودکشی، پروتکل تعدیل اضطراب مقابله انطباقی و تصمیم‌گیری را بهتر کرد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "تعدیل اضطراب", value: 1, suffix: "" },
          { label: "کاهش پریشانی", value: 2, suffix: "" },
          { label: "مقابله انطباقی", value: 3, suffix: "" },
          { label: "تصمیم‌گیری بهتر", value: 4, suffix: "" },
        ],
        sourceLabel: "Abdoli 2025 • Ghadampour 2025 (McCullough)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "ISTDP فقط برای نوروتیک‌ها نیست",
      subtitle: "با تعدیل دقیق اضطراب در بحران‌های سخت هم کاربرد دارد",
      voText: "پس ISTDP فقط برای نوروتیک‌های سطح بالا نیست؛ با تعدیل اضطراب در بحران‌های سخت هم کار می‌کند. ذخیره کنید و بنویسید: موضوع بعدی چه باشد؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "برای سری بعدی کدام موضوع را ترجیح می‌دهید؟",
      },
    },
  ],
};
