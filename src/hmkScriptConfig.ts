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
  topic: "چرا سوپرویژن ویدیویی ضروری است؟ + طول استاندارد جلسات ISTDP",
  checklistHeader: "استاندارد سوپرویژن و زمان‌بندی ISTDP:",
  rescuerQuestion: "سخت‌ترین بخش سوپرویژن ویدیویی چیست؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "چرا سوپرویژن ویدیویی ضروری است؟",
      subtitle: "نقاط کور بالینی با خودگزارش‌دهی درمانگر دیده نمی‌شوند",
      voText: "چرا در ISTDP روی سوپرویژن ویدیویی اصرار داریم؟ چون درمانگر نقاط کور خودش را در لحظه نمی‌بیند و حافظه جلسه جای تصویر واقعی را نمی‌گیرد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 90,
        kpiSuffix: " دقیقه",
        kpiCaption: "طول استاندارد هر جلسه ISTDP (نه ۴۵ دقیقه)",
        sourceLabel: "Roadmap Josette.pdf • Abbass (2002)",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "ویژگی‌های درمانگر و پژوهش تک‌موردی",
      subtitle: "Ackerman & Hilsenroth (2001/2003) • Henry et al. • N=1",
      voText: "پژوهش‌های آکرمن، هیلزنرات و هنری نشان می‌دهند لحن و واکنش‌های ظریف درمانگر مستقیم روی اتحاد اثر می‌گذارد؛ و ویدیو، جلسه را به داده دقیق پژوهش تک‌موردی تبدیل می‌کند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "خودگزارش‌دهی (Self-Report)",
        leftPoints: ["نقاط کور دیده نمی‌شوند", "تحریف حافظه جلسه", "سختی تحلیل میکرو-سیگنال"],
        rightTitle: "سوپرویژن ویدیویی (N=1)",
        rightPoints: ["لحن و وقفه واقعی درمانگر", "رصد دقیق اضطراب و دفاع", "داده قابل‌بررسی عینی"],
        sourceLabel: "Ackerman & Hilsenroth • Henry et al.",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "چرا ۴۵ دقیقه برای ISTDP کوتاه است؟",
      subtitle: "زمان استاندارد جلسه: ۹۰ دقیقه • مصاحبه اولیه: ۳ تا ۵ ساعت",
      voText: "در ساختار واقعی ISTDP، جلسه چهل‌وپنج دقیقه‌ای برای تنظیم اضطراب و پردازش هیجان کوتاه است. استاندارد بالینی نود دقیقه و مصاحبه اولیه سه تا پنج ساعت است.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "مصاحبه اولیه (Trial)", value: 4, suffix: " ساعت (3–5)", highlight: true },
          { label: "جلسه استاندارد ISTDP", value: 90, suffix: " دقیقه", highlight: true },
          { label: "جلسه کوتاه کلاسیک", value: 45, suffix: " دقیقه", highlight: false },
        ],
        sourceLabel: "Kaplan (2005) • Davanloo (1999)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "طول کل دوره درمان چقدر است؟",
      subtitle: "Abbass (2002): میانگین ۱۴ تا ۴۰ جلسه استاندارد",
      voText: "بر اساس پژوهش عباس، بسیاری از مراجعان طی چهارده تا چهل جلسه به تغییر ساختاری پایدار می‌رسند؛ وقتی هر جلسه با ویدیو و سوپرویژن دقیق پیش برود.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "مصاحبه 3–5h", value: 1, suffix: "" },
          { label: "جلسه 10", value: 2, suffix: "" },
          { label: "جلسه 14–40", value: 3, suffix: "" },
          { label: "تغییر پایدار", value: 4, suffix: "" },
        ],
        sourceLabel: "Abbass (2002) • N=1 Video Review",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "استاندارد حرفه‌ای یادگیری ISTDP",
      subtitle: "پایان بخش ۲ از ۲ — سری متون ۲۱ و ۲۲ کامل شد",
      voText: "ضبط ویدیویی فقط برای نقد نیست؛ برای دیدن رشد واقعی خودتان است. ذخیره کنید و بنویسید: سخت‌ترین بخش سوپرویژن ویدیویی برایتان چیست؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "سخت‌ترین بخش سوپرویژن ویدیویی برایتان چیست؟",
      },
    },
  ],
};
