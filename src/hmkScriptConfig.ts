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
  topic: "تمایز عملی اضطراب سمپاتیک و پاراسمپاتیک + ۳ زنگ خطر داوانلو",
  checklistHeader: "۴ دسته نشانه + ۳ زنگ خطر اضطراب:",
  rescuerQuestion: "در جلسه بیشتر کدام نشانه را می‌بینید؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "سمپاتیک vs پاراسمپاتیک در اتاق درمان",
      subtitle: "۴ دسته نشانه اضطراب + ۳ زنگ خطر داوانلو",
      voText: "آیا می‌توانید لرز سمپاتیک را از لرزش تخلیه‌ای عضلات جدا کنید؟ در ISTDP تشخیص مسیر بدنی اضطراب، مرز بین کار ایمن و آسیب به مراجع است.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 4,
        kpiSuffix: " دسته نشانه",
        kpiCaption: "نقشه بدنی تنظیم سالم تا ناسالم اضطراب در ISTDP",
        sourceLabel: "Roadmap Josette.pdf • Carpenter (1972)",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "عضلات مخطط در برابر واکنش سمپاتیک",
      subtitle: "Striated (Sighs/Tension) vs Sympathetic (Shivering ≠ Trembling)",
      voText: "تنش دست و شانه و آه کشیدن در عضلات مخطط نشانه تنظیم سالم‌تر است. اما خشکی دهان، تعریق، سردی دست و لرز سمپاتیک با لرزش تخلیه‌ای عضله فرق دارد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "Striated (مخطط)",
        leftPoints: ["تنش دست، ساعد، شانه", "دیواره شکم و آه کشیدن", "نشانه تنظیم سالم‌تر"],
        rightTitle: "Sympathetic (سمپاتیک)",
        rightPoints: ["خشکی دهان/چشم، تعریق", "سردی دست، سرخ شدن، تپش", "Shivering ≠ Trembling"],
        sourceLabel: "ten Have-de Labije (1999)",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "پاراسمپاتیک و نکته غافلگیرکننده اشک‌ریزش",
      subtitle: "Dizziness • Nausea • Diarrhea • Even Tearfulness!",
      voText: "در مسیر پاراسمپاتیک با سرگیجه، خواب‌آلودگی، تهوع، اسهال و فوریت ادراری روبه‌رو می‌شویم. نکته غافلگیرکننده این است که حتی اشک‌ریزش گاهی نه سوگ، بلکه اضطراب پاراسمپاتیک است.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "سرگیجه، خواب‌آلودگی، غش", value: 3, suffix: " خطر", highlight: true },
          { label: "اسهال، یبوست، تهوع، اسید", value: 3, suffix: " گوارشی", highlight: true },
          { label: "اشک‌ریزش پاراسمپاتیک", value: 2, suffix: " تله", highlight: false },
        ],
        sourceLabel: "Roadmap Josette.pdf • فصل اضطراب",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "شناختی–ادراکی و ۳ زنگ خطر داوانلو",
      subtitle: "Diarrhea • Dizziness • Jelly Legs → بررسی شکنندگی ایگو",
      voText: "اگر وزوز گوش، تاری دید یا گسست ببینید باید فورا فشار را کم کنید. داوانلو سه زنگ خطر را جدی می‌گیرد: اسهال، سرگیجه و سستی پاها.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "مخطط (سالم‌تر)", value: 1, suffix: "" },
          { label: "سمپاتیک", value: 2, suffix: "" },
          { label: "پاراسمپاتیک", value: 3, suffix: "" },
          { label: "شناختی–ادراکی", value: 4, suffix: "" },
        ],
        sourceLabel: "۳ زنگ خطر داوانلو: اسهال، سرگیجه، Jelly Legs",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قاعده تناسب در ارزیابی اضطراب",
      subtitle: "قسمت بعدی: ۳ شاخص زمانی شدت اضطراب و راز IBS",
      voText: "هرچه سهم پاراسمپاتیک و ادراکی بیشتر شود، ظرفیت ایگو پایین‌تر است. ذخیره کنید و بنویسید: در جلسه بیشتر کدام نشانه را می‌بینید؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "در جلسه بیشتر کدام نشانه را می‌بینید؟",
      },
    },
  ],
};
