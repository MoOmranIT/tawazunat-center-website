import { CONTENT_META, geo, L, seo } from "./helpers";

export const journal = {
  ...CONTENT_META,
  id: "journal",
  slug: "journal",
  title: L("مجلة توازنات للبحث العلمي", "Tawazunat Journal of Scientific Research"),
  titleLines: [L("مجلة توازنات", "Tawazunat Journal"), L("للبحث العلمي", "of Scientific Research")],
  summary: L(
    "منصة علمية محكّمة تحمل رقم اعتماد دولي، تستقبل إسهامات الباحثين والأكاديميين وتُخضعها لأعلى معايير المراجعة والتحكيم.",
    "A peer-reviewed scholarly platform that receives contributions from researchers and academics.",
  ),
  issn: L("قيد الاستكمال", "In preparation"),
  doiPrefix: L("يُعلن مع العدد الأول", "To be announced with the first issue"),
  issue: {
    volume: "I",
    number: "01",
    year: "2026",
    label: "VOL. I  ·  ISSUE 01  ·  2026",
  },
  steps: [
    { id: "submit", en: "SUBMIT", title: L("تقديم الأبحاث", "Submit research") },
    { id: "review", en: "REVIEW", title: L("التحكيم العلمي", "Scholarly review") },
    { id: "archive", en: "ARCHIVE", title: L("الأعداد السابقة", "Past issues") },
  ],
  articles: [
    {
      ...CONTENT_META,
      id: "article-forthcoming",
      slug: "forthcoming-issue",
      title: L("العدد الأول قيد الإعداد", "The first issue is in preparation"),
      abstract: L(
        "تستقبل المجلة إسهامات الباحثين وفق معايير التحكيم المعلنة. لا يتوفر بعد نص منشور للعدد الأول.",
        "The journal receives submissions under its published review standards. The first issue is not yet published.",
      ),
      authors: [L("هيئة تحرير مجلة توازنات", "Tawazunat Journal editorial board")],
      pdf: null as string | null,
      doi: null as string | null,
      seo: seo({
        path: "/journal/forthcoming-issue",
        title: "العدد الأول | مجلة توازنات للبحث العلمي",
        description: "العدد الأول من مجلة توازنات للبحث العلمي قيد الإعداد.",
      }),
      geo: geo({
        summary: "مجلة توازنات للبحث العلمي مجلة محكّمة. العدد الأول لعام 2026 قيد الإعداد، ولم يُنشر بعد رقم ISSN أو DOI نهائي.",
        facts: ["المجلة: مجلة توازنات للبحث العلمي.", "العدد المعروض: المجلد الأول، العدد 01، 2026.", "حالة النشر: قيد الإعداد."],
      }),
    },
  ],
  seo: seo({
    path: "/initiatives#journal",
    title: "مجلة توازنات للبحث العلمي",
    description: "مجلة توازنات للبحث العلمي منصة علمية محكّمة تستقبل إسهامات الباحثين والأكاديميين.",
  }),
  geo: geo({
    summary:
      "مجلة توازنات للبحث العلمي منصة علمية محكّمة تابعة لمركز توازنات للشراكات الجيوستراتيجية. تستقبل إسهامات الباحثين والأكاديميين وتخضعها للمراجعة والتحكيم. العدد الأول قيد الإعداد.",
    facts: [
      "اسم المجلة: مجلة توازنات للبحث العلمي.",
      "الناشر: مركز توازنات للشراكات الجيوستراتيجية.",
      "العدد المعروض على الموقع: المجلد الأول، العدد 01، 2026.",
      "حالة العدد الأول: قيد الإعداد.",
    ],
  }),
};
