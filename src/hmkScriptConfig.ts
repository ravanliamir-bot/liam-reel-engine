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
  topic: "چک‌لیست ارزیابی اولیه ISTDP: ۳ جلسه اول و ۴ محور بالینی (ten Have-de Labije)",
  checklistHeader: "زمان‌بندی و محورهای ارزیابی اولیه:",
  rescuerQuestion: "سخت‌ترین بخش ارزیابی اولیه برای شما کدام است؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "ارزیابی ساختاریافته در ISTDP",
      subtitle: "فرم‌های سوپرویژن Josette ten Have-de Labije",
      voText: "خیلی‌ها فکر می‌کنند روان‌درمانی پویشی ارزیابی ساختاریافته ندارد؛ اما در فرم‌های بالینی جوزت تن هاو، درمانگر دو ایستگاه زمانی دقیق دارد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 4.5,
        kpiSuffix: " ساعت اولیه",
        kpiCaption: "فرم مصاحبه اولیه: حداکثر ۳ جلسه ۹۰ دقیقه‌ای (مجموعاً ۴.۵ ساعت)",
        sourceLabel: "assessment form initial interview.docx",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "دو ایستگاه زمانی ارزیابی",
      subtitle: "Initial Interview vs Interim Assessment Form",
      voText: "ایستگاه اول بعد از سه جلسه نود دقیقه‌ای است، یعنی تا چهار و نیم ساعت؛ و ایستگاه دوم بعد از هر ده جلسه نود دقیقه‌ای یا پانزده ساعت کار بالینی.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "Initial Interview",
        leftPoints: ["حداکثر ۳ جلسه ۹۰ دقیقه‌ای", "مجموعاً ۴.۵ ساعت", "۷ محور کلیدی بالینی"],
        rightTitle: "Interim Assessment",
        rightPoints: ["هر ۱۰ جلسه ۹۰ دقیقه‌ای", "مجموعاً ۱۵ ساعت", "بازنگری مفهوم‌سازی کیس"],
        sourceLabel: "Josette ten Have-de Labije Forms",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "دفاع آغاز جلسه و فرافکنی",
      subtitle: "Front door / Cellar door • Syntonic vs Dystonic",
      voText: "در سه جلسه اول، اول دفاع‌های در جلویی و در زیرزمین را با همخوان یا ناهمخوان بودن جدا می‌کنیم، و بررسی می‌کنیم مراجع فرافکنی دارد یا تحریف واقعیت را می‌بیند.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "محورهای فرم اولیه", value: 7, suffix: " محور", highlight: true },
          { label: "دسته‌های اضطراب", value: 4, suffix: " دسته", highlight: false },
          { label: "ساعات میان‌دوره‌ای", value: 15, suffix: " ساعت", highlight: false },
        ],
        sourceLabel: "assessment form initial interview.docx",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "پروفایل ۴گانه اضطراب",
      subtitle: "سرعت اوج‌گیری، فروکش و مدت تداوم",
      voText: "بعد پروفایل چهارگانه اضطراب را ثبت می‌کنیم: عضلات مخطط، سمپاتیک، پاراسمپاتیک و شناختی ادراکی؛ همراه با سرعت اوج‌گیری، فروکش و مدت تداوم اضطراب.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "Striated", value: 4, suffix: "" },
          { label: "Sympathetic", value: 3, suffix: "" },
          { label: "Parasymp.", value: 2, suffix: "" },
          { label: "Cog/Percept", value: 1, suffix: "" },
        ],
        sourceLabel: "پایش ۴ مسیر اضطراب • ten Have-de Labije",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "سنجش Superego pathology",
      subtitle: "همانندسازی جزئی یا کامل با مراقب و عامل تداوم چرخه",
      voText: "در کنارش آسیب فرامن و شدت همانندسازی با مراقب را هم می‌سنجیم. ذخیره کنید و بنویسید: سخت‌ترین بخش ارزیابی اولیه برای شما کدام است؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "سخت‌ترین بخش ارزیابی اولیه برای شما کدام است؟",
      },
    },
  ],
};
