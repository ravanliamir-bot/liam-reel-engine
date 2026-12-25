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
  topic: "دفاع تاکتیکی کلمات پوششی (Cover Words) و پیوند آن با علائم جسمانی در ISTDP",
  checklistHeader: "کلمات پوششی رایج:",
  rescuerQuestion: "توی جلسه ها بیشتر کدام کلمه پوششی را شنیدی",
  durationSec: 54,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 9,
      title: "وقتی مراجع می گوید فقط ناراحتم",
      subtitle: "Upset • Bothered • Irritated",
      voText: "مراجع می گه فقط یکم ناراحتم یا کلافه ام. اما در درمان پویشی کوتاه مدت، این کلمات نرم اغلب یک دفاع تاکتیکی هستن که خشم عمیق و حتی خشم مرگبار رو پنهان می کنن.",
      emotion: "calm",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
    {
      id: "sign1",
      startSec: 9,
      endSec: 21,
      title: "پرونده زن بیش تهویه کننده (داوانلو)",
      subtitle: "خشم ← کلافگی ← ناراحتی ← حمله تنفسی",
      voText: "در پرونده زن بیش تهویه کننده، داوانلو می پرسه شاید بین خشم و حمله تنفسی ارتباطی باشه. مراجع بلافاصله از خشم عقب می شینه و می گه اسمش رو می ذارم کلافگی، حدس می زنم فقط ناراحت شدم.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
    {
      id: "sign2",
      startSec: 21,
      endSec: 34,
      title: "پرونده مکانیک خودرو (جسمانی سازی)",
      subtitle: "درد قفسه سینه بدون علت پزشکی",
      voText: "در پرونده مکانیک چهل و چهار ساله با درد تیز قفسه سینه، وقتی درمانگر می گه به جای خشم گفتی ناراحتم، مراجع اعتراف می کنه نمی خواستم بیام اینجا بگم حس می کردم می خوام طرف رو بکشم.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
    {
      id: "sign3",
      startSec: 34,
      endSec: 46,
      title: "شواهد پژوهشی مشکلات روان تنی",
      subtitle: "۶۳ مطالعه • درد مزمن • تشنج کاذب",
      voText: "این پیوند روی کاغذ نیست. شصت و سه مطالعه روی مشکلات روان تنی منتشر شده. در پژوهش های درد مزمن و تشنج کاذب روان زاد، درمان کوتاه مدت هم علائم رو کم کرده و هم هزینه درمانی رو به شدت پایین آورده.",
      emotion: "calm",
      intensity: 0.87,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
    {
      id: "reframe",
      startSec: 46,
      endSec: 54,
      title: "سیو کن و تجربه ات را بنویس",
      subtitle: "زیر کدام کلمه نرم، خشم پنهان بوده؟",
      voText: "اگر دانشجوی روانشناسی هستی، این ویدیو رو سیو کن و توی کامنت بنویس بیشتر با کدام کلمه پوششی مثل ناراحتم یا کلافه ام روبه رو شدی.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "steady mid-register adult male Tehran voice, authoritative, calm and clear",
    },
  ],
};
