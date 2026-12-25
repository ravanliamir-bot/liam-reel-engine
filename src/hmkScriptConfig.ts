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
  topic: "دفاع تاکتیکی گفتار غیرمستقیم (Indirect Speech) و سه مسیر تخلیه اضطراب در ISTDP",
  checklistHeader: "سه مسیر تخلیه اضطراب:",
  rescuerQuestion: "آخرین بار کجا با این حدس می زنم روبه رو شدی",
  durationSec: 52,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 9,
      title: "یک کلمه که هیجان را خاموش می کند",
      subtitle: "I guess • Perhaps • Sort of",
      voText: "مراجع وسط جلسه می گه: حدس می زنم یکم عصبی ام. تو هم ازش می گذری؟ توی آی اس تی دی پی، همین یک کلمه یعنی حدس می زنم، یک دفاع تاکتیکیه که اثر هیجان رو خنثی می کنه.",
      emotion: "calm",
      intensity: 0.84,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
    {
      id: "sign1",
      startSec: 9,
      endSec: 21,
      title: "پرونده مرد خفه کننده (داوانلو)",
      subtitle: "تمرکز روی واژه و اینجا و اکنون",
      voText: "در پرونده واقعی مرد خفه کننده، داوانلو از مراجع می پرسه الان اینجا چه حسی داری. مراجع می گه: حدس می زنم یکم عصبی ام. درمانگر وارد داستان نمی شه؛ روی همین واژه می ایسته و می پرسه: پرسیدم چه حسی داری، چرا می گی حدس می زنم؟",
      emotion: "insight",
      intensity: 0.86,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
    {
      id: "sign2",
      startSec: 21,
      endSec: 35,
      title: "هشدار بالینی: ۳ مسیر اضطراب",
      subtitle: "مخطط • صاف • شناختی ادراکی",
      voText: "اما این هشدار رو جدی بگیر. همین مراجع قبلش می گه: شفاف فکر کردن برام سخته. قبل از فشار روی دفاع، همیشه سه مسیر تخلیه اضطراب رو چک کن: اول عضلات مخطط، منطقه امن کاره. دوم عضلات صاف، نیاز به تنظیم داره. سوم اختلال شناختی ادراکی، مثل تاری دید یا مه آلودی؛ اینجا فشار باید فورا متوقف بشه.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
    {
      id: "sign3",
      startSec: 35,
      endSec: 45,
      title: "شواهد پژوهشی ISTDP (تا جولای ۲۰۲۵)",
      subtitle: "+۲۰۰ مطالعه پیامد • ۱۱۳ RCT",
      voText: "پشت این مدل کار، شواهد جدی هست. تا جولای ۲۰۲۵ بیش از دویست مطالعه پیامد و صد و سیزده کارآزمایی کنترل شده روی آی اس تی دی پی ثبت شده؛ و در پژوهش عباس و همکاران روی پانصد مراجع، فقط یک جلسه درمان آزمایشی کاهش معنادار علائم نشون داده.",
      emotion: "calm",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
    {
      id: "reframe",
      startSec: 45,
      endSec: 52,
      title: "سیو کن و تجربه ات را بنویس",
      subtitle: "آخرین بار کجا «حدس می زنم» شنیدی؟",
      voText: "اگر دانشجوی روانشناسی هستی، برای اینکه موقع جلسه ها دقیق تر ببینی، این ویدیو رو سیو کن و توی کامنت بنویس آخرین بار کجا با این حدس می زنم روبه رو شدی.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
  ],
};
