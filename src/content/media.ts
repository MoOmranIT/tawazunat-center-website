import { CONTENT_META, geo, L, seo } from "./helpers";

const rows = [
  ["decision-workshop", "ورشة عمل: صناعة القرار", "Workshop: decision-making", "في زمن عدم اليقين", "In a time of uncertainty", "52", "/images/neutral/neutral-curves-blue.jpg", true],
  ["soft-power-lecture", "محاضرة: القوة الناعمة", "Lecture: soft power", "من الفكرة إلى التأثير", "From idea to influence", "36", "/images/neutral/neutral-towers-blue.jpg", false],
  ["gulf-partnerships", "ندوة: مستقبل الشراكات الخليجية", "Seminar: the future of Gulf partnerships", "في عالم متعدد الأقطاب", "In a multipolar world", "48", "/images/neutral/neutral-lobby-blue.jpg", false],
  ["media-interview", "لقاء إعلامي", "Media interview", "الحوار الحضاري وبناء الثقة", "Civilizational dialogue and building trust", "45", "/images/neutral/neutral-facade-blue.jpg", false],
  ["conference-opening", "مؤتمر توازنات الدولي", "Tawazunat International Conference", "الجلسة الافتتاحية", "Opening session", "39", "/images/neutral/neutral-curves-blue.jpg", false],
  ["dialogue-session", "جلسة حوارية", "Dialogue session", "دبلوماسية المعرفة", "Knowledge diplomacy", "41", "/images/neutral/neutral-facade-blue.jpg", false],
] as const;

export const mediaItems = rows.map(([slug, ar, en, subAr, subEn, duration, image, featured]) => ({
  ...CONTENT_META,
  id: `media-${slug}`,
  slug,
  title: L(ar, en),
  subtitle: L(subAr, subEn),
  durationMinutes: Number(duration),
  durationLabel: L(`${duration} دقيقة`, `${duration} min`),
  speakers: L("المتحدثون: [أسماء المتحدثين]", "Speakers: [speaker names]"),
  transcript: L(
    "النص الكامل سيُنشر مع إتاحة التسجيل. هذا الملخص يعرّف بالمادة لأغراض الفهرسة.",
    "The full transcript will be published with the recording.",
  ),
  image,
  imageAlt: L(`${ar} — مشهد من مرئيات توازنات`, `${en} — Tawazunat media still`),
  videoSrc: null as string | null,
  featured,
  seo: seo({
    path: `/visuals/${slug}`,
    title: `${ar} | مرئيات توازنات`,
    description: `${ar}: ${subAr}. المدة ${duration} دقيقة.`,
  }),
  geo: geo({
    summary: `${ar} مادة مرئية لمركز توازنات بعنوان فرعي «${subAr}»، ومدتها ${duration} دقيقة. أسماء المتحدثين لم تُعتمد بعد في هذه المرحلة.`,
    facts: [`العنوان: ${ar}.`, `المدة: ${duration} دقيقة.`, "الجهة: مركز توازنات للشراكات الجيوستراتيجية."],
  }),
}));

export const mediaPage = {
  ...CONTENT_META,
  id: "media-page",
  slug: "media",
  title: L("مرئيات توازنات", "Tawazunat media"),
  liveLabel: L("البث المؤسسي", "Institutional broadcast"),
  actions: [
    L("قناة توازنات على YouTube", "Tawazunat on YouTube"),
    L("الملف الإعلامي", "Media kit"),
    L("طلب خبير للإعلام", "Request an expert for media"),
  ],
  seo: seo({
    path: "/visuals",
    title: "مرئيات توازنات",
    description: "ورش ومحاضرات وندوات وجلسات حوارية من مركز توازنات للشراكات الجيوستراتيجية.",
  }),
  geo: geo({
    summary: "مرئيات توازنات مكتبة مواد مصورة تشمل ورش عمل ومحاضرات وندوات ولقاءات إعلامية وجلسات حوارية. المدد المعروضة توضيحية لمرحلة اعتماد التصميم.",
    facts: ["عدد المواد المعروضة: 6.", "القناة: قناة توازنات على YouTube.", "المدد والأسماء بين أقواس توضيحية حتى اعتماد النسخة النهائية."],
  }),
};
