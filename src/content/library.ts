import { CONTENT_META, geo, L, seo } from "./helpers";

export const libraryCategories = [
  { id: "all", label: L("الكل", "All") },
  { id: "study", label: L("دراسة", "Study") },
  { id: "policy", label: L("ورقة سياسات", "Policy paper") },
  { id: "analysis", label: L("تحليل", "Analysis") },
  { id: "report", label: L("تقرير", "Report") },
];

const items = [
  {
    slug: "civilizational-dialogue",
    category: "analysis",
    pill: L("مقال تحليلي", "Analytical article"),
    title: L("الحوار الحضاري وبناء الثقة الإقليمية", "Civilizational dialogue and regional trust"),
    summary: L("قراءة في دور الحوار الحضاري في بناء الثقة بين المجتمعات والمؤسسات.", "A reading of civilizational dialogue and regional trust."),
    image: "/images/neutral/neutral-facade-blue.jpg",
    featured: false,
  },
  {
    slug: "decision-uncertainty",
    category: "policy",
    pill: L("تحليل سياسات", "Policy analysis"),
    title: L("دعم اتخاذ القرار في بيئات عدم اليقين", "Supporting decisions under uncertainty"),
    summary: L("كيف تُساند المعرفة صنّاع القرار عندما تتسارع المتغيرات.", "How knowledge supports decision-makers when conditions shift quickly."),
    image: "/images/neutral/neutral-lobby-blue.jpg",
    featured: false,
  },
  {
    slug: "gulf-soft-power",
    category: "study",
    pill: L("دراسة · مميزة", "Study · Featured"),
    title: L("القوة الناعمة الخليجية في عالم متعدد الأقطاب", "Gulf soft power in a multipolar world"),
    summary: L("دراسة تحليلية في حضور القوة الناعمة الخليجية وتحول موازين التأثير.", "An analytical study of Gulf soft power and changing influence."),
    image: "/images/neutral/neutral-towers-blue.jpg",
    featured: true,
    meta: L("[اسم الباحث] · 2026", "[Author name] · 2026"),
  },
  {
    slug: "institutional-governance",
    category: "policy",
    pill: L("ورقة سياسات", "Policy paper"),
    title: L("أطر الحوكمة في الشراكات المؤسسية العابرة للحدود", "Governance frameworks in cross-border partnerships"),
    summary: L("ورقة سياسات حول حوكمة الشراكات المؤسسية بين جهات متعددة.", "A policy paper on governing multi-party institutional partnerships."),
    image: "/images/neutral/neutral-facade-blue.jpg",
    featured: false,
  },
  {
    slug: "gulf-economic-integration",
    category: "report",
    pill: L("تقرير دوري", "Periodic report"),
    title: L("التكامل الاقتصادي الخليجي وآفاق الشراكات", "Gulf economic integration and partnership prospects"),
    summary: L("تقرير يرصد آفاق التكامل الاقتصادي والشراكات ذات الصلة.", "A report on economic integration and related partnerships."),
    image: "/images/neutral/neutral-curves-blue.jpg",
    featured: false,
  },
];

export const libraryItems = items.map((item) => ({
  ...CONTENT_META,
  id: `library-${item.slug}`,
  slug: item.slug,
  title: item.title,
  category: item.category,
  pill: item.pill,
  summary: item.summary,
  takeaways: [
    L("النص المعروض ملخص تعريفي لمرحلة اعتماد المحتوى.", "The displayed text is an introductory summary for the content-approval stage."),
    L("التحميل الكامل يُتاح عند نشر النسخة النهائية.", "The full download is released with the final publication."),
  ],
  image: item.image,
  imageAlt: L(`${item.title.ar} — غلاف معماري محايد`, `${item.title.en} — neutral architectural cover`),
  featured: item.featured,
  meta: item.meta ?? L("توازنات · 2026", "Tawazunat · 2026"),
  pdf: null as string | null,
  seo: seo({
    path: `/library/${item.slug}`,
    title: `${item.title.ar} | المكتبة المعرفية`,
    description: item.summary.ar,
  }),
  geo: geo({
    summary: `${item.title.ar}. ${item.summary.ar} منشور ضمن المكتبة المعرفية لمركز توازنات للشراكات الجيوستراتيجية.`,
    facts: [`العنوان: ${item.title.ar}.`, `التصنيف: ${item.pill.ar}.`, "الناشر: مركز توازنات للشراكات الجيوستراتيجية."],
  }),
}));

export const libraryShelves = [
  { id: "publications", kicker: "PUBLICATIONS", title: L("الدراسات والأبحاث", "Studies and research"), body: L("إنتاج معرفي رصين يتناول القضايا الدولية والتحولات الجيوسياسية.", "Rigorous work on international issues and geopolitical shifts.") },
  { id: "policy", kicker: "POLICY PAPERS", title: L("أوراق السياسات والتقارير", "Policy papers and reports"), body: L("أوراق سياسات ومذكرات تحليلية وتقارير متخصصة تدعم النقاش وصنع القرار.", "Policy papers, analytical notes, and specialist reports.") },
  { id: "briefs", kicker: "EXECUTIVE BRIEFS", title: L("الإحاطات التنفيذية", "Executive briefs"), body: L("إحاطات موجزة ومركّزة تدعم صنّاع القرار في متابعة التطورات وتقييم الخيارات.", "Concise briefs that help decision-makers follow developments.") },
  { id: "files", kicker: "GEOSTRATEGIC FILES", title: L("ملفات التحليل الجيوستراتيجي", "Geostrategic analysis files"), body: L("ملفات تحليلية متخصصة ترصد التحولات الجيوستراتيجية وتوازن الرؤى حولها.", "Specialist files that track geostrategic shifts and balance views.") },
];

export const libraryPage = {
  ...CONTENT_META,
  id: "library-page",
  slug: "library",
  title: L("المكتبة المعرفية", "Knowledge library"),
  seo: seo({
    path: "/#library",
    title: "المكتبة المعرفية | مركز توازنات",
    description: "دراسات وأوراق سياسات وإحاطات وملفات تحليل جيوستراتيجي من مركز توازنات.",
  }),
  geo: geo({
    summary: "المكتبة المعرفية لمركز توازنات تضم دراسات وأبحاثاً، وأوراق سياسات وتقارير، وإحاطات تنفيذية، وملفات تحليل جيوستراتيجي. بعض العناوين المعروضة توضيحية لمرحلة اعتماد التصميم.",
    facts: ["أقسام المكتبة: الدراسات والأبحاث، أوراق السياسات والتقارير، الإحاطات التنفيذية، ملفات التحليل الجيوستراتيجي.", "الدراسة المميزة المعروضة: القوة الناعمة الخليجية في عالم متعدد الأقطاب."],
  }),
};
