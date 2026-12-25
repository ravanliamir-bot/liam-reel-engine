import type { HmkVisualSymbol } from "./HmkVisualMetaphor";
import type { HmkEmotionCategory } from "./hmkMotionConfig";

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
  topic: "شروع مسیر آموزشی درمان مراجع تحت سوپرویژن زنده و حضوری قبل از پروانه نظام روانشناسی",
  checklistHeader: "مراحل مسیر آموزشی:",
  rescuerQuestion: "چک لیست شروع سوپرویژن زنده و حضوری را می خواهی؟ کامنت کن سوپرویژن",
  durationSec: 42,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 6,
      title: "صفر مراجع واقعی قبل از پروانه؟",
      subtitle: "باور رایج دانشجویان ارشد روانشناسی",
      voText: "خیلی از دانشجوها و فارغ التحصیل های ارشد روانشناسی، تا گرفتن پروانه نظام، دست به هیچ جلسه واقعی نمی زنن؛ چون فکر می کنن هیچ مسیر آموزشی قانونی وجود نداره.",
      emotion: "calm",
      intensity: 0.82,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
    {
      id: "sign1",
      startSec: 6,
      endSec: 15,
      title: "کار مستقل با مسیر آموزشی فرق دارد",
      subtitle: "تحت سوپرویژن زنده و حضوری",
      voText: "در حالی که مسیر کار مستقل بدون پروانه با مسیر آموزشی کاملاً فرق داره. وقتی تحت سوپرویژن زنده و حضوری و با هماهنگی یک استاد وارد عمل می شی، دقیقاً می بینی توی اتاق درمان چه اتفاقی می افته.",
      emotion: "insight",
      intensity: 0.84,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
    {
      id: "sign2",
      startSec: 15,
      endSec: 25,
      title: "تفاوت آمادگی واقعی در اتاق درمان",
      subtitle: "کتاب در برابر سوپرویژن زنده",
      voText: "تفاوتش توی عمل واضحه: خوندن کتاب فقط تئوری می سازه، دیدن فیلم فقط زاویه بیرونی می ده؛ اما سوپرویژن زنده، واکنش واقعی تو رو جلوی استاد اصلاح می کنه.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "tick",
      visualSymbol: "compass",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
    {
      id: "sign3",
      startSec: 25,
      endSec: 34,
      title: "مسیر ورود حرفه ای قبل از پروانه",
      subtitle: "ارشد → هماهنگی استاد → سوپرویژن زنده",
      voText: "لازم نیست تا روز دریافت پروانه فقط تماشاگر باشی. با هماهنگی با استاد و قرار گرفتن توی مسیر آموزشی سوپرویژن، اعتماد به نفس بالینیت سریع تر شکل می گیره.",
      emotion: "calm",
      intensity: 0.85,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
    {
      id: "reframe",
      startSec: 34,
      endSec: 42,
      title: "چک لیست شروع سوپرویژن",
      subtitle: "تو کامنت بنویس سوپرویژن",
      voText: "اگر می خوای چک لیست شروع مسیر آموزشی تحت سوپرویژن زنده و حضوری رو داشته باشی، کلمه سوپرویژن رو کامنت کن تا برات ارسال کنم.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
  ],
};
