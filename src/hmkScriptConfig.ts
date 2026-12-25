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
  topic: "منطق چراغ راهنمایی و عقب نشینی ایمن (Backing Off) در ISTDP",
  checklistHeader: "سه گام عقب نشینی ایمن:",
  rescuerQuestion: "توی جلسه با دیدن نشانه چراغ قرمز چیکار می کنی",
  durationSec: 54,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 9,
      title: "چرا در ISTDP همیشه فشار نمی آوریم؟",
      subtitle: "منطق چراغ سبز و چراغ قرمز",
      voText: "بزرگ ترین اشتباه درباره درمان پویشی کوتاه مدت اینه که فکر کنیم درمانگر همیشه فشار می آره. نه. توی این مدل همه چیز با یک چراغ راهنمایی تنظیم می شه.",
      emotion: "calm",
      intensity: 0.86,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
    },
    {
      id: "sign1",
      startSec: 9,
      endSec: 21,
      title: "چراغ سبز در برابر چراغ قرمز",
      subtitle: "عضلات مخطط ≠ اختلال شناختی ادراکی",
      voText: "وقتی اضطراب توی عضلات مخططه و ذهن روشنه، چراغ سبزه و کار ادامه داره. اما به محض اینکه دید مه آلود بشه یا شنیدن سخت بشه، چراغ قرمزه و فشار همون لحظه قطع می شه.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
    },
    {
      id: "sign2",
      startSec: 21,
      endSec: 36,
      title: "مثال واقعی: دیدن مه آلود و پرندگان",
      subtitle: "تشخیص ← عقب نشینی ← برگشت به چراغ سبز",
      voText: "مراجع می گه صداتون رو خوب نمی شنوم و توی مه می بینمتون. درمانگر بلافاصله عقب نشینی می کنه و می پرسه یکشنبه بازم رفتی پرنده ها رو تماشا کنی؟ تا وقتی ذهن شفاف نشه و تنش به دست و گردن برنگرده، برنمی گرده سر بحث.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 46,
      title: "شواهد پژوهشی نسخه درجه بندی شده",
      subtitle: "اختلالات شخصیت • مصرف مواد • سایکوتیک",
      voText: "همین تنظیم دقیق باعث شده حتی در بیماران پیچیده تر نتیجه واقعی بگیریم. از یازده مطالعه روی اختلالات شخصیت و بالا رفتن نرخ اشتغال، تا کاهش شدید ترک درمان و افزایش پاکی در مصرف مواد.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
    },
    {
      id: "reframe",
      startSec: 46,
      endSec: 54,
      title: "سیو کن و تجربه ات را بنویس",
      subtitle: "نشانه چراغ قرمز را چطور تشخیص دادی؟",
      voText: "اگر دانشجوی روانشناسی هستی، این ویدیو رو سیو کن و توی کامنت بنویس آخرین بار با دیدن نشانه چراغ قرمز توی جلسه چیکار کردی.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
    },
  ],
};
