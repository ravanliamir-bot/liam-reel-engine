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
  topic: "تأیید ظاهری (Lip-service) و خودارزش‌کاهی در برابر بینش واقعی",
  checklistHeader: "سنجش تأیید ظاهری و خودارزش‌کاهی:",
  rescuerQuestion: "مراجع کدام تغییر را فقط در کلام تأیید می‌کند؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "«کاملاً حق با شماست!» — اما هیچ تغییری نیست!",
      subtitle: "Lip-service & Self-devaluing (Roadmap p.351)",
      voText: "وقتی مراجع می‌گوید کاملا حق با شماست اما هیچ تغییری در رفتارش نمی‌بینید، دلخوش نشوید. این می‌تواند تأیید ظاهری و دفاع خودارزش‌کاهی باشد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: " دفاع همخوان",
        kpiCaption: "تأیید ظاهری (Lip-service) و بی‌توجهی به خود",
        sourceLabel: "Roadmap Josette.pdf • p.351",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "مقاومت منش‌شناختی همخوان (Syntonic)",
      subtitle: "Target: Syntonic Defence of Neglect",
      voText: "طبق کتاب رودمپ، مراجع در کلام می‌پذیرد که نادیده گرفتن اضطراب بدنی خودتخریب‌گر است، اما با کوچک شمردن خودش طوری حرف می‌زند که انگار هیچ انتخابی ندارد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "تأیید ظاهری (D)",
        leftPoints: ["«آره کاملا درسته»", "منطق‌تراشی و بی‌اهمیت‌سازی خود", "نداشتن حق انتخاب"],
        rightTitle: "مداخله ISTDP",
        rightPoints: ["همدلی با شخص مراجع، نه دفاع", "توقف محترمانه خودارزش‌کاهی", "برجسته کردن حق انتخاب"],
        sourceLabel: "Roadmap Josette.pdf • p.351",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "جداسازی ایگوی سالم از فرامن تنبیه‌گر",
      subtitle: "مواجهه محترمانه + توقف فشار در چراغ قرمز",
      voText: "درمانگر با احترام کامل به خود مراجع، این چرخه خودارزش‌کاهی را متوقف می‌کند و بررسی می‌کند آیا پذیرش او واقعی است یا صرفا در سطح کلام.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "همراهی با «من مهم نیستم»", value: 1, suffix: " خطا", highlight: false },
          { label: "شفاف‌سازی هزینه رنج", value: 2, suffix: " گام اول", highlight: false },
          { label: "سنجش بینش در رفتار لحظه‌ای", value: 3, suffix: " مداخله درست", highlight: true },
        ],
        sourceLabel: "Roadmap Josette.pdf • Syntonic Neglect",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "کارآزمایی بالینی: کاهش سرکوب هیجانی",
      subtitle: "Heshmati et al. (2023) — RCT, n = 86",
      voText: "کارآزمایی بالینی حشمتی روی 86 مراجع مبتلا به افسردگی مقاوم به درمان نشان داد این رویکرد افسردگی، سرکوب هیجانی و عاطفه منفی را کاهش می‌دهد.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "گروه ISTDP", value: 43, suffix: " نفر" },
          { label: "لیست انتظار", value: 43, suffix: " نفر" },
          { label: "حجم کل RCT", value: 86, suffix: " نفر" },
        ],
        sourceLabel: "Heshmati et al. (2023) • ISTDP Overview 2025",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۳ از ۳ — متن ۲۷",
      subtitle: "قسمت بعدی: عقلانی‌سازی و کندی گفتار (Fig.51)",
      voText: "بینش واقعی در رفتار لحظه‌ای جلسه دیده می‌شود، نه در تایید لفظی. ذخیره کنید و بنویسید: این تأیید ظاهری را چطور در جلسه تشخیص می‌دهید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "تأیید ظاهری را چطور در جلسه تشخیص می‌دهید؟",
      },
    },
  ],
};
