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
  topic: "موارد منع مصرف، طیف ۵گانه و نقش داروها در Trial Therapy",
  checklistHeader: "ارزیابی پیش از Trial Therapy:",
  rescuerQuestion: "در ارزیابی اول کدام مورد منع مصرف یا دارو را بیشتر می‌بینید؟",
  durationSec: 63,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "چه کسی برای ISTDP مناسب است؟",
      subtitle: "طیف ۵گانه و ۶ مورد Contra-indication در Roadmap Josette",
      voText: "آی اس تی دی پی برای همه مناسب نیست. توی نقشه راه داوانلو، جایگاه مراجع روی طیف پنج گانه و شش مورد منع مصرف قطعی، کل مسیر درمان را تعیین می کند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 6,
        kpiSuffix: "",
        kpiCaption: "مورد منع مصرف قطعی (Contra-indications)",
        sourceLabel: "Roadmap Josette (p. 10) • Davanloo",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 26,
      title: "رابطه معکوس ایگو و فرامن",
      subtitle: "Spectrum of Psychoneurotic Disorders و ساختار Fragile",
      voText: "سمت چپ طیف، ایگو قوی و آسیب فرامن کم است و اضطراب در عضلات مخطط می ماند. سمت راست و ساختار fragile، ایگو ضعیف و آسیب فرامن بالاست و اول تقویت می خواهد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "سمت چپ طیف",
        leftPoints: ["ظرفیت ایگوی بالا", "superego pathology ناچیز", "اضطراب در عضلات مخطط"],
        rightTitle: "سمت راست و Fragile",
        rightPoints: ["ظرفیت ایگوی پایین", "آسیب فرامن بسیار بالا", "اول تقویت ایگو و تنظیم"],
        sourceLabel: "Roadmap Josette (pp. 8–10, 50)",
      },
    },
    {
      id: "sign2",
      startSec: 26,
      endSec: 39,
      title: "۶ مورد منع مصرف قطعی",
      subtitle: "از سایکوز و افسردگی شدید تا سایکوپاتی شدید",
      voText: "شش مورد منع مصرف قطعی شامل سایکوز، افسردگی شدید، وابستگی شدید به الکل یا مواد، بیماری روان تنی تهدیدکننده حیات، نبود حمایت اجتماعی، و شخصیت سایکوپاتیک شدید است.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "Left End (1-2)", value: 2, suffix: " جلسه", highlight: false },
          { label: "ECT Avg (n=33)", value: 9, suffix: " جلسه", highlight: false },
          { label: "Axis II Roadmap", value: 50, suffix: " جلسه", highlight: true },
        ],
        sourceLabel: "Roadmap Josette (p. 10) • Abbass (2013)",
      },
    },
    {
      id: "sign3",
      startSec: 39,
      endSec: 51,
      title: "داروها پیش از Trial Therapy",
      subtitle: "رد علل ارگانیک و تاثیر Benzodiazepines روی نشانه اضطراب",
      voText: "پیش از Trial Therapy، علل جسمی باید رد شوند. داروهای بنزودیازپین می توانند نشانه اضطراب را پنهان کنند؛ پس با صلاحدید پزشک بهتر است قبل از جلسه اول قطع شوند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "Abbass 2013 (ECT)", value: 33, suffix: " بیمار" },
          { label: "Driessen 2010", value: 1365, suffix: " بیمار" },
        ],
        sourceLabel: "23 مطالعه • پیگیری ۱ ساله • $1,400/ECT",
      },
    },
    {
      id: "reframe",
      startSec: 51,
      endSec: 63,
      title: "فراتحلیل افسردگی و کاهش ECT",
      subtitle: "Driessen (2010, n=1,365) • Abbass (2013, $1,400/case)",
      voText: "فراتحلیل روی هزار و سیصد و شصت و پنج بیمار ماندگاری یک ساله نشان داده، و در بستری هزینه شوک درمانی کاهش یافته. ذخیره کن و بنویس در ارزیابی اول بیشتر چه مانعی می بینی.",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "در ارزیابی اول بیشتر چه مانعی می‌بینید؟",
      },
    },
  ],
};
