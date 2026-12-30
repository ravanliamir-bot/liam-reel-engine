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
  topic: "مهار حاشیه‌گویی و فرار به گذشته (Diversification) در اتاق درمان",
  checklistHeader: "مهار فرار احساس به زمان گذشته:",
  rescuerQuestion: "آیا مراجع حس همین لحظه را به گذشته می‌برد؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "«اون موقع ناراحت شدم، الان نه!»",
      subtitle: "Diversification & Past-Tense Escape (p.166)",
      voText: "وقتی مراجع می‌گوید آن موقع ناراحت شدم اما الان نه، اگر قبول کنید و بگذرید، اجازه داده‌اید حاشیه‌گویی و زمان گذشته احساس واقعی را پنهان کند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 1,
        kpiSuffix: " دفاع پنهان",
        kpiCaption: "حاشیه‌گویی و حبس احساس در زمان گذشته (Diversification)",
        sourceLabel: "5. Tactical Defenses II.pdf • Davanloo 1996, p.166",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "نمونه واقعی: لیست انتظار و آه‌های عمیق",
      subtitle: "Blocking Diversification → Anxiety Sighs (p.166)",
      voText: "در نمونه صفحه 166 داوانلو، درمانگر حاشیه‌گویی را می‌بندد و روی آه‌های عمیق تمرکز می‌کند. مراجع کلافگی تماس بی‌جواب را می‌پذیرد اما آن را در گذشته حبس می‌کند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "حرکت دفاعی (D)",
        leftPoints: ["حاشیه‌گویی و پراکنده‌گویی", "«فقط آن زمان کلافه بودم»", "حبس احساس در گذشته"],
        rightTitle: "مداخله ISTDP (A/T)",
        rightPoints: ["بستن حاشیه‌گویی (Blocking)", "توجه به آه عمیق اضطراب", "چالش زمان فعل در همین لحظه"],
        sourceLabel: "Davanloo (1996, p.166)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "تمرکز بر اینجا و اکنون در انتقال (T)",
      subtitle: "Here-and-Now Transference & Somatic Anxiety",
      voText: "درمانگر با دقت زمان فعل را به چالش می‌کشد تا روشن شود آیا کلافگی واقعا فقط برای گذشته بوده یا همین الان در حضور درمانگر هم فعال است.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "قبول جمله گذشته", value: 1, suffix: " خطا", highlight: false },
          { label: "پایش آه عمیق (A)", value: 2, suffix: " نشانه بدنی", highlight: false },
          { label: "بررسی اینجا و اکنون (T)", value: 3, suffix: " مداخله اصلی", highlight: true },
        ],
        sourceLabel: "5. Tactical Defenses II.pdf • Roadmap",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "پژوهش: تقویت کارکردهای اجرایی در افسردگی",
      subtitle: "Ajilchi et al. (2016) — n = 32, avg 15 sessions",
      voText: "پژوهش آجلچی روی 32 مراجع با میانگین 15 جلسه و پیگیری 12 ماهه نشان داد درمان پویشی فشرده افسردگی را کم و کارکردهای اجرایی مغز را تقویت می‌کند.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "گروه ISTDP", value: 16, suffix: " نفر" },
          { label: "گروه کنترل", value: 16, suffix: " نفر" },
          { label: "میانگین جلسات", value: 15, suffix: " جلسه" },
          { label: "پیگیری", value: 12, suffix: " ماهه" },
        ],
        sourceLabel: "Ajilchi et al. (2016) • ISTDP Overview 2025",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۲ از ۳ — متن ۲۷",
      subtitle: "قسمت بعدی: تأیید ظاهری (Lip-service) و خودارزش‌کاهی",
      voText: "هر بار احساس به گذشته رفت، آه‌های بدن را دنبال کنید و به همین لحظه برگردید. ذخیره کنید و بنویسید: این فرار زمانی در جلسات شما زیاد اتفاق می‌افتد؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "این فرار زمانی در جلسات شما زیاد رخ می‌دهد؟",
      },
    },
  ],
};
