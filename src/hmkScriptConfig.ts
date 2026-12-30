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
  topic: "۳ نوع اشک در اتاق درمان و الگوی بدنی موج سوگ اصیل (ISTDP)",
  checklistHeader: "۳ نوع اشک + الگوی موج سوگ:",
  rescuerQuestion: "بیشتر کدام نوع اشک را در جلسه می‌بینید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "همه اشک‌های اتاق درمان «سوگ» نیستند!",
      subtitle: "۳ نوع اشک در ISTDP + الگوی موجی سوگ اصیل",
      voText: "همه اشک‌های اتاق درمان سوگ نیستند. در ISTDP تشخیص اینکه مراجع از سر درماندگی گریه می‌کند، از اضطراب یا از سوگ اصیل، مسیر جلسه را تغییر می‌دهد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 3,
        kpiSuffix: " نوع اشک",
        kpiCaption: "تفکیک سوگ اصیل از درماندگی و اضطراب پاراسمپاتیک",
        sourceLabel: "Roadmap Josette.pdf",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "اشک درماندگی در برابر اشک اضطراب",
      subtitle: "Defence of Helplessness vs Parasympathetic Tearfulness",
      voText: "اگر درست وقتی درباره خشم می‌پرسید مراجع فورا اشک بریزد، این اشک درماندگی و یک دفاع است. گاهی هم اشک همراه جهش ناگهانی اضطراب، صرفا تخلیه پاراسمپاتیک است.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "اشک درماندگی (D)",
        leftPoints: ["بلافاصله پس از سوال خشم", "کارکرد دفاعی و اجتناب", "دوری از تجربه واقعی"],
        rightTitle: "اشک پاراسمپاتیک (A)",
        rightPoints: ["همراه با جهش ناگهانی اضطراب", "بدون آگاهی از احساس اصلی", "تخلیه خودمختار بدنی"],
        sourceLabel: "Roadmap Josette.pdf • فصل ارزیابی سوگ",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "اشک سوگ اصیل (Genuine Grief)",
      subtitle: "پذیرش واقعیت دردناک و غیرقابل‌برگشتِ از دست دادن",
      voText: "سوگ اصیل فرق دارد: همراه با پذیرش این واقعیت دردناک است که گذشته و آسیب‌هایش برنمی‌گردند و یک از دست دادن واقعی رخ داده است.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "سوگ اصیل (پذیرش واقعیت)", value: 3, suffix: " عمق", highlight: true },
          { label: "اشک پاراسمپاتیک (تخلیه)", value: 2, suffix: " اضطراب", highlight: false },
          { label: "اشک درماندگی (دفاع)", value: 1, suffix: " طفره", highlight: false },
        ],
        sourceLabel: "Roadmap Josette.pdf • Davanloo",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "الگوی بدنی و موجی سوگ (بین‌فرهنگی)",
      subtitle: "بی‌حرکتی → شکم و آه → سینه → حنجره → شانه → خم شدن سر",
      voText: "سوگ واقعی موجی و رو به بالاست: بی‌حرکتی کوتاه، آه شکمی، باز شدن سینه، درگیری صدا، تکان شانه و خم شدن سر؛ و آخر موج فاصله آه‌ها طولانی‌تر می‌شود.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "شکم و آه عمیق", value: 1, suffix: "" },
          { label: "قفسه سینه", value: 2, suffix: "" },
          { label: "حنجره و شانه", value: 3, suffix: "" },
          { label: "خم شدن سر / موج", value: 4, suffix: "" },
        ],
        sourceLabel: "یافته بین‌فرهنگی • Roadmap Josette.pdf",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قاعده تشخیصی در لحظه جلسه",
      subtitle: "قسمت بعدی: ۴ لایه گشایش ناآگاه + مراقب منفعل دوم",
      voText: "پس قبل از همدلی با گریه، زمان‌بندی و بدن مراجع را بخوانید. ذخیره کنید و بنویسید: در جلسه بیشتر کدام نوع اشک را می‌بینید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "در جلسه بیشتر کدام نوع اشک را می‌بینید؟",
      },
    },
  ],
};
