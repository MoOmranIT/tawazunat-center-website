import { CONTENT_META, geo, L, seo } from "./helpers";

export const indexProgram = {
  ...CONTENT_META,
  id: "tawazunat-index",
  slug: "annual-index",
  title: L("مؤشر توازنات السنوي", "Annual Tawazunat Index"),
  titleLines: [L("مؤشر توازنات", "Tawazunat Index"), L("السنوي", "Annual")],
  description: L(
    "إصدار بحثي دوري يقيس ويرصد في كل دورة موضوعاً من اهتمامات المركز، وفق منهجية بحثية واضحة ومعايير موضوعية معلنة.",
    "A periodic research release that measures one topic of the center’s concern in each cycle, according to a clear method and published objective criteria.",
  ),
  releaseStatus: L("الإصدار الأول قريباً", "First edition forthcoming"),
  releaseState: "forthcoming" as const,
  illustrativeNote: L("نموذج منهجي توضيحي — لا يمثل نتائج إصدار منشور", "Illustrative method model — not published edition results"),
  pillars: [
    { id: "topic", num: "01", title: L("اختيار موضوع الدورة", "Selecting the cycle topic"), body: L("موضوع واحد محوري في كل إصدار", "One central topic in each edition") },
    { id: "method", num: "02", title: L("المنهجية والمعايير", "Method and criteria"), body: L("معايير موضوعية ومؤشرات معلنة", "Objective criteria and published indicators") },
    { id: "data", num: "03", title: L("البيانات والتحليل", "Data and analysis"), body: L("بالتعاون مع الخبراء والشركاء", "In cooperation with experts and partners") },
    { id: "report", num: "04", title: L("التقرير والأرشيف", "Report and archive"), body: L("تقرير كامل وبيانات مفتوحة", "A full report and open data") },
  ],
  metrics: [
    { id: "partnerships", label: L("الشراكات الإقليمية", "Regional partnerships"), value: 78 },
    { id: "knowledge", label: L("الدبلوماسية المعرفية", "Knowledge diplomacy"), value: 74 },
    { id: "policy", label: L("استقرار السياسات", "Policy stability"), value: 69 },
  ],
  dataset: {
    name: L("مجموعة بيانات مؤشر توازنات", "Tawazunat Index dataset"),
    status: L("قيد الإعداد للإصدار الأول", "In preparation for the first edition"),
    license: L("ستُعلن شروط الإتاحة مع الإصدار الأول", "Access terms will be announced with the first edition"),
  },
  seo: seo({
    path: "/tawazunat-index",
    title: "مؤشر توازنات السنوي | مركز توازنات",
    description: "مؤشر توازنات السنوي إصدار بحثي دوري يقيس موضوعاً من اهتمامات المركز وفق منهجية معلنة. الإصدار الأول قريباً.",
  }),
  geo: geo({
    summary:
      "مؤشر توازنات السنوي إصدار بحثي دوري لمركز توازنات للشراكات الجيوستراتيجية. يقيس ويرصد في كل دورة موضوعاً واحداً من اهتمامات المركز، وفق منهجية بحثية واضحة ومعايير موضوعية معلنة. الإصدار الأول قريباً، ولم تُنشر بعد نتائج رقمية رسمية.",
    facts: [
      "الاسم: مؤشر توازنات السنوي.",
      "الجهة الناشرة: مركز توازنات للشراكات الجيوستراتيجية.",
      "الحالة: الإصدار الأول قريباً.",
      "المنهجية المعلنة: اختيار موضوع الدورة، المنهجية والمعايير، البيانات والتحليل، التقرير والأرشيف.",
      "الأرقام المعروضة في الواجهة نموذج منهجي توضيحي وليست نتائج إصدار منشور.",
    ],
  }),
};
