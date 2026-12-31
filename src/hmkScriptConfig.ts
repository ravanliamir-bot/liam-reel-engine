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
  topic: "۱۶ مداخله فنی برخورد رو در رو (HOC) و بازگشایی در ۲۰–۳۵ دقیقه + داده‌های پژوهشی",
  checklistHeader: "سه فاز کلیدی از ۱۶ مداخله HOC:",
  rescuerQuestion: "شما از کدام بخش برخورد رو در رو بیشتر استفاده می‌کنید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "گشایش حتماً سال‌ها طول می‌کشد؟ نه!",
      subtitle: "16 HOC Interventions • 20–35 Min Window",
      voText: "آیا برای باز کردن مقاومت سنگین حتما باید سالها صبر کرد؟ نه، برعکس. در برخورد رو در رو، شانزده مداخله دقیق در بیست تا سی و پنج دقیقه گشایش می‌سازد.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 16,
        kpiSuffix: " مداخله",
        kpiCaption: "زنجیرهٔ برخورد رو در رو (HOC) — پنجرهٔ ۲۰ تا ۳۵ دقیقه",
        sourceLabel: "Kaplan 2005 chapter.pdf • HOC",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "ساختار زنجیره‌ای (Interlocking Chain)",
      subtitle: "Removing Omnipotence & Activating Will",
      voText: "مراجع می‌گوید نمی‌توانم، اما درمانگر قدرت مطلق را رد می‌کند و مسئولیت را به خودش برمی‌گرداند. همین تغییر موضع، زنجیره درهم‌تنیده مداخلات را فعال می‌کند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "دام «نمی‌توانم»",
        leftPoints: ["انتظار معجزه از درمانگر", "پذیرش قدرت مطلق", "تثبیت انفعال در T"],
        rightTitle: "زنجیرهٔ HOC",
        rightPoints: ["رد قدرت مطلق درمانگر", "بازگرداندن مسئولیت به مراجع", "بسیج اتحاد درمانی (UTA)"],
        sourceLabel: "Davanloo (2005) • HOC Section",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "۳ فاز از ۱۶ مداخلهٔ رسمی HOC",
      subtitle: "Cost • Deactivation • Closeness Pressure",
      voText: "نقشه سه گامی این شانزده مداخله: اول، نشان دادن هزینه مقاومت در همین لحظه. دوم، خنثی کردن سرپیچی و وابستگی. سوم، فشار روی دیوار فاصله و پرسش از اتحاد ناآگاه.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. هزینهٔ مقاومت در T و روابط", value: 1, suffix: " گام ۱–۱۰", highlight: false },
          { label: "۲. خنثی‌سازی سرپیچی و وابستگی", value: 2, suffix: " گام ۱۲–۱۴", highlight: false },
          { label: "۳. فشار بر مقاومت صمیمیت", value: 3, suffix: " گام ۱۵–۱۶", highlight: true },
        ],
        sourceLabel: "Kaplan 2005 chapter.pdf • 16 HOC",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "شواهد بالینی و اقتصادی",
      subtitle: "Solbakken & Abbass 2016 • Halifax $13,333",
      voText: "در پرونده مرد با درد خردکننده قفسه سینه، گشایش در سی و پنج دقیقه رخ داد. در پژوهش بستری روی نود و پنج بیمار مقاوم، نیاز به خدمات کمتر شد و در هلیفکس هر پرونده سیزده هزار دلار صرفه‌جویی داشت.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "۲۰ دقیقه", value: 1, suffix: " شروع" },
          { label: "۳۵ دقیقه", value: 2, suffix: " Chest Pain" },
          { label: "n=95", value: 3, suffix: " بستری" },
          { label: "Halifax", value: 4, suffix: " $13,333" },
        ],
        sourceLabel: "ISTDP Overview 2025 • Solbakken & Abbass 2016",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۳ از ۳ — متن ۳۱",
      subtitle: "قسمت بعدی: حد مجاز ۴ تعبیر در جلسه (گابارد)",
      voText: "اگر این نقشه بالینی به کارت آمد، همین الان برای یک هم‌کلاسی یا سوپروایزر بفرست و ذخیره کن. شما از کدام بخش برخورد رو در رو بیشتر استفاده می‌کنید؟",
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
