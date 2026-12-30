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
  topic: "تله مراجع خوش‌برخورد و مطیع — تمکین منفعلانه در برابر همکاری فعال",
  checklistHeader: "تمایز تمکین منفعلانه از اتحاد درمانی:",
  rescuerQuestion: "مراجع کدام انتخاب را به شما واگذار کرد؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "تله مراجع خوش‌برخورد و مطیع!",
      subtitle: "Passive Compliance ≠ Working Alliance",
      voText: "وقتی مراجع با لبخند می‌گوید هر کدوم شما می‌گین، فکر نکنید همکاری فعاله. این یک تله پنهان در اتاق درمان است به نام تمکین منفعلانه.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 2,
        kpiSuffix: " الگوی متضاد",
        kpiCaption: "تمکین منفعلانه (D) در برابر همکاری فعال (Alliance)",
        sourceLabel: "Roadmap Josette.pdf • Mistake of the therapist",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "نمونه واقعی: خطای درمانگر (Vignette)",
      subtitle: "Roadmap Josette.pdf — انتخاب موضوع به جای مراجع",
      voText: "در نمونه خطای درمانگر در کتاب رودمپ، مراجع می‌پرسد درباره درگیری با دوستان حرف بزند یا همسر؛ درمانگر هم اشتباهی موضوع همسر را انتخاب می‌کند.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "درخواست ظاهری مراجع",
        leftPoints: ["«شما بگویید دوستان یا همسر»", "ظاهر مودب و خوش‌برخورد", "سپردن تصمیم به درمانگر"],
        rightTitle: "خطای درمانگر",
        rightPoints: ["حدس زدن موضوع دردناک‌تر", "تصمیم‌گیری به جای مراجع", "تایید ناخواسته تمکین"],
        sourceLabel: "Roadmap Josette.pdf • Mistake of the therapist",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "چرا این مداخله به جلسه آسیب می‌زند؟",
      subtitle: "Hidden Projection & Pathological Superego",
      voText: "او تمکین منفعلانه را با اتحاد درمانی اشتباه گرفت، فرافکنی پنهان مراجع را ندید، با فرامن آسیب‌زا همراه شد و ایگوی سالم را کوچک کرد.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "همراهی با فرامن آسیب‌زا", value: 1, suffix: " خطر", highlight: false },
          { label: "نمایش فرافکنی پنهان", value: 2, suffix: " تشخیص", highlight: false },
          { label: "بازگشت انتخاب به ایگوی سالم", value: 3, suffix: " مداخله درست", highlight: true },
        ],
        sourceLabel: "Roadmap Josette.pdf • D/T Focus",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "شواهد آموزشی: اثر کار روی دفاع و انتقال",
      subtitle: "Rocco, Abbass et al. (2014, 2021)",
      voText: "درمانگر باید این فرافکنی را نشان دهد و حق انتخاب را به مراجع برگرداند. پژوهش روکو و عباس نشان می‌دهد کارآموزان با یادگیری این مهارت، تغییرات علامتی و ساختاری می‌سازند.",
      emotion: "calm",
      intensity: 0.89,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "تشخیص تمکین (D)", value: 1, suffix: "" },
          { label: "نمایش فرافکنی (T)", value: 2, suffix: "" },
          { label: "بازگشت مسئولیت به ایگو", value: 3, suffix: "" },
          { label: "تغییر علامتی و ساختاری", value: 4, suffix: "" },
        ],
        sourceLabel: "Rocco, Abbass et al. (2014, 2021) • ISTDP Overview",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "قسمت ۲ از ۳ — متن ۲۶",
      subtitle: "قسمت بعدی: سرزنش ≠ خشم سالم (p.163) + لبخند عصبی",
      voText: "همکاری واقعی وقتی شروع می‌شود که مراجع خودش انتخاب کند، نه اینکه مطیع شما بماند. ذخیره کنید و بنویسید: این تله در جلسات شما چطور ظاهر می‌شود؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "این تله در جلسات شما چطور ظاهر می‌شود؟",
      },
    },
  ],
};
