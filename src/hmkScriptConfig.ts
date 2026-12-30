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
  topic: "۶ معیار واقعی پایان درمان (Termination) در ISTDP و ماندگاری ۱۰ ساله",
  checklistHeader: "۶ معیار پایان درمان ISTDP:",
  rescuerQuestion: "کدام معیار پایان درمان چالش‌برانگیزتر است؟",
  durationSec: 60,
  voicePipeline: "gemini-tts-fenrir-stable-no-rvc",
  writingStyle: "ravanliam-specialist-data-first",
  beats: [
    {
      id: "hook",
      startSec: 0,
      endSec: 12,
      title: "کی درمان ISTDP واقعاً تمام می‌شود؟",
      subtitle: "۶ معیار واقعی پایان درمان (Roadmap p.357)",
      voText: "در ISTDP پایان درمان فقط به معنای از بین رفتن یک علامت نیست؛ شش معیار هم‌زمان باید کنار هم کامل شوند.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "spark",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "kpi",
        kpiValue: 6,
        kpiSuffix: " معیار پایان",
        kpiCaption: "فراتر از حذف یک علامت سطحی (Roadmap p.357)",
        sourceLabel: "Roadmap Josette.pdf • p.357",
      },
    },
    {
      id: "sign1",
      startSec: 12,
      endSec: 24,
      title: "معیار ۱ تا ۳: علامت، فرامن و ایگوی توجهگر",
      subtitle: "Axis I Remission • Ego ≠ Superego • Attentive Ego",
      voText: "اول، فروکش علائم محور یک. دوم، جدا شدن ایگو از صدای تنبیه‌گر فرامن. و سوم، شکل‌گیری ایگوی توجهگر که خود را روی دو مثلث می‌فهمد.",
      emotion: "insight",
      intensity: 0.90,
      sfx: "whoosh",
      visualSymbol: "shield",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "split",
        leftTitle: "معیار ۱ و ۲",
        leftPoints: ["فروکش علائم محور I", "جدایی ایگو از فرامن تنبیه‌گر", "پایان خودسرزنشی خودکار"],
        rightTitle: "معیار ۳",
        rightPoints: ["Attentive Ego (ایگوی توجهگر)", "فهم خود روی دو مثلث", "خودآگاهی لحظه‌ای در روابط"],
        sourceLabel: "Roadmap Josette.pdf • p.357",
      },
    },
    {
      id: "sign2",
      startSec: 24,
      endSec: 36,
      title: "معیار ۴ تا ۶: مراقبت، عمل و روابط واقعی",
      subtitle: "بررسی و عمل با عشق و دقت + روابط سازنده",
      voText: "چهارم، بررسی احساسات، خواسته‌ها و ارزش‌ها با عشق و دقت. پنجم، عمل کردن بر اساس همان‌ها؛ و ششم، ساختن روابط سازنده در زندگی واقعی.",
      emotion: "insight",
      intensity: 0.92,
      sfx: "tick",
      visualSymbol: "anchor",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "bar",
        data: [
          { label: "بررسی احساس و ارزش با مراقبت", value: 3, suffix: " گام", highlight: true },
          { label: "عمل واقعی با عشق و دقت", value: 3, suffix: " گام", highlight: true },
          { label: "روابط سازنده در زندگی واقعی", value: 3, suffix: " ثمره", highlight: false },
        ],
        sourceLabel: "Roadmap Josette.pdf • p.357",
      },
    },
    {
      id: "sign3",
      startSec: 36,
      endSec: 48,
      title: "طول درمان و ماندگاری ۱۰ ساله",
      subtitle: "1–2 تا 40–50 جلسه • Driessen 2010 • Cornelissen 2014",
      voText: "طول درمان از یک تا دو جلسه در موارد ساده تا چهل یا پنجاه جلسه نود دقیقه‌ای متغیر است. در پیگیری ده ساله کرنلیسن، اشتغال بیماران از سی‌ونه به هشتادوهشت درصد رسید.",
      emotion: "calm",
      intensity: 0.88,
      sfx: "impact",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "line",
        data: [
          { label: "شروع (Cornelissen)", value: 39, suffix: "%" },
          { label: "Driessen 2010 (1y)", value: 65, suffix: "%" },
          { label: "10y Follow-up (n=155)", value: 88, suffix: "%" },
        ],
        sourceLabel: "Cornelissen (2014) • Driessen (2010, n=1,365)",
      },
    },
    {
      id: "reframe",
      startSec: 48,
      endSec: 60,
      title: "جمع‌بندی ۲۴ متن علمی ISTDP",
      subtitle: "ذخیره کنید و بنویسید: کدام معیار برایتان دشوارتر است؟",
      voText: "پس هدف فقط خاموش کردن نشانه نیست؛ ساختن زندگی واقعی و پایدار است. ذخیره کنید و بنویسید: کدام معیار پایان درمان برایتان چالش‌برانگیزتر است؟",
      emotion: "insight",
      intensity: 0.88,
      sfx: "chime",
      visualSymbol: "unlocked_gate",
      voiceDirection: "deep grounded slightly raspy adult male Tehran Persian clinical voice, serious and characterful, natural spoken cadence with deliberate pauses",
      popup: {
        kind: "cta",
        ctaButtonLabel: "سیو + کامنت",
        ctaSubtext: "کدام معیار پایان درمان برایتان چالش‌برانگیزتر است؟",
      },
    },
  ],
};
