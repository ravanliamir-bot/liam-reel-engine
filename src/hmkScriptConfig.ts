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
  topic: "گسست شبه‌جسمانی و شکست رمزگذاری واگ پشتی — چرا حافظهٔ خودزندگینامه‌ای خالی است؟",
  checklistHeader: "سه تفاوت بالینی مسیرهای واگ و مغز راست:",
  rescuerQuestion: "تو در جلسه چطور خلأ گسستی را از مقاومت ارادی تشخیص می‌دهی؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "خلأ و بی‌حسی = مقاومت ارادی؟ نه!",
      subtitle: "Somatoform Dissociation & Dorsal Vagal State",
      voText: "آیا بی‌حسی و خلأ طولانی مراجع، مقاومت ارادی یا بی‌علاقگی است؟ نه، برعکس. در ترومای دلبستگی اولیه، مغز برای بقا روی حالت عصب واگ پشتی می‌رود.",
      emotion: "calm",
      intensity: 0.90,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 80,
        kpiPrefix: "",
        kpiSuffix: "٪ تیپ D",
        kpiCaption: "دلبستگی آشفته در نوزادان بدرفتاری‌شده",
        sourceLabel: "Main & Solomon (1986) • Schore Ch.8, p.114",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "چرا حافظهٔ ترومای اولیه «خالی» است؟",
      subtitle: "Encoding Failures • Allen et al. (1998)",
      voText: "پژوهش‌ها نشان می‌دهد دلبستگی آشفته در هشتاد درصد نوزادان بدرفتاری‌شده دیده می‌شود. وقتی ناهماهنگی شدید مراقب ترمیم نمی‌شود، حالت کم‌متابولیک باعث شکست در رمزگذاری حافظه می‌شود.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "ناهماهنگی مداوم مراقب",
        leftPoints: ["بدکارکردی شدید اولیهٔ مادر", "بی‌ترمیم ماندن تنش", "۸۰٪ دلبستگی آشفته (تیپ D)"],
        rightTitle: "واکنش کم‌متابولیک مغز",
        rightPoints: ["سوئیچ به واگ پشتی", "شکست در رمزگذاری حافظه", "گسست شبه‌جسمانی (Nijenhuis 2000)"],
        sourceLabel: "Schore Ch.8 • pp.112–115, 121",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "۳ تمایز کلیدی: ۲ مسیر واگ + مغز راست",
      subtitle: "Nucleus Ambiguus vs Dorsal Vagal • Right vmPFC",
      voText: "سه تفاوت بالینی را بشناسید: اول، هسته مبهم با درد گذرا همراه است. دوم، هسته پشتی واگ حالت‌های خلأ طولانی می‌سازد. سوم، مدارهای قشر پیش‌پیشانی راست مهار هیجان را از دست می‌دهند.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "۱. هستهٔ مبهم (درد گذرا)", value: 1, suffix: " سریع", highlight: false },
          { label: "۲. واگ پشتی (خلأ طولانی)", value: 2, suffix: " گسست", highlight: true },
          { label: "۳. پیش‌پیشانی راست (vmPFC)", value: 3, suffix: " مهار", highlight: true },
        ],
        sourceLabel: "Schore Ch.8 • Lyons et al. (2002, p.51)",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "قانون طلایی: توقف فشار و تنظیم اضطراب",
      subtitle: "Red Light: Stop Pressure • Restore Safety",
      voText: "پس به جای برچسب زدن، این بی‌حسی را نشانه گسست شبه‌جسمانی ببینید؛ فشار را متوقف کنید و اول امنیت و تنظیم اضطراب را برگردانید.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "بی‌حسی", value: 1, suffix: "" },
          { label: "تشخیص گسست", value: 2, suffix: "" },
          { label: "توقف فشار", value: 3, suffix: "" },
          { label: "تنظیم ایمن", value: 4, suffix: "" },
        ],
        sourceLabel: "Draijer & Langeland (1999) • Roelofs et al. (2002)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۲ از ۳ — متن ۳۴",
      subtitle: "قسمت بعدی: درس بزرگ پروندهٔ کاگلین (۱۹۹۱، ص ۲۱۵)",
      voText: "اگر این نقشه به کارت آمد، ذخیره‌اش کن و برای یک همکار روانشناسی بفرست. تو در جلسه چطور خلأ گسستی را از مقاومت تشخیص می‌دهی؟",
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
