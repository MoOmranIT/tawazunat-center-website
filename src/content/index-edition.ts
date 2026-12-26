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
  overview: L(
    "يقيس مؤشر توازنات السنوي في كل دورة موضوعاً واحداً من اهتمامات المركز، ويستند إلى معايير موضوعية معلنة. ويجمع بين العمل البحثي والتحليل بالتعاون مع الخبراء والشركاء.",
    "Each cycle of the annual Tawazunat Index measures one topic of the center’s concern, using published objective criteria and research conducted with experts and partners.",
  ),
  methodLead: L(
    "تمر كل دورة بحثية بأربع مراحل مترابطة، من اختيار الموضوع إلى إتاحة المخرجات.",
    "Each research cycle moves through four connected stages, from selecting the topic to releasing the outputs.",
  ),
  methodTitle: L("كيف يُعدّ المؤشر؟", "How is the index prepared?"),
  overviewTitle: L("عن المؤشر", "About the index"),
  releasesTitle: L("الإصدارات", "Editions"),
  folioImprint: L("مركز توازنات للشراكات الجيوستراتيجية", "Tawazunat Center for Geostrategic Partnerships"),
  contactTitle: L("للاستفسارات والتعاون البحثي", "Research inquiries and cooperation"),
  contactLead: L("تواصل مع مركز توازنات للشراكات الجيوستراتيجية.", "Contact Tawazunat Center for Geostrategic Partnerships."),
  contactCta: L("تواصل معنا", "Contact us"),
  localNav: [
    { href: "#overview", num: "01", label: L("عن المؤشر", "About the index") },
    { href: "#method", num: "02", label: L("المنهجية", "Methodology") },
    { href: "#releases", num: "03", label: L("الإصدارات", "Editions") },
  ],
  releaseStatus: L("الإصدار الأول قريباً", "First edition forthcoming"),
  releaseState: "forthcoming" as const,
  scaleLabel: L("ميزان توازنات", "Tawazunat balance"),
  methodCta: L("المنهجية", "Methodology"),
  pillars: [
    { id: "topic", num: "01", title: L("اختيار موضوع الدورة", "Selecting the cycle topic"), body: L("تحديد موضوع واحد محوري لكل إصدار.", "One central topic is set for each edition.") },
    { id: "method", num: "02", title: L("المنهجية والمعايير", "Method and criteria"), body: L("تحديد معايير موضوعية ومؤشرات معلنة.", "Objective criteria and published indicators are defined.") },
    { id: "data", num: "03", title: L("البيانات والتحليل", "Data and analysis"), body: L("العمل بالتعاون مع الخبراء والشركاء.", "The work proceeds with experts and partners.") },
    { id: "report", num: "04", title: L("التقرير والأرشيف", "Report and archive"), body: L("نشر التقرير الكامل والبيانات وفق شروط الإتاحة.", "The full report and data are released according to the stated access terms.") },
  ],
  edition: {
    title: L("الإصدار الأول", "First edition"),
    status: L("قيد الإعداد", "In preparation"),
    lead: L(
      "يصدر المؤشر سنوياً، ويُحفظ كل إصدار مع تقريره ومواده البحثية.",
      "The index is issued annually, and each edition is kept with its report and research materials.",
    ),
  },
  editions: [
    {
      id: "edition-1",
      num: "01",
      title: L("الإصدار الأول", "First edition"),
      status: L("قيد الإعداد", "In preparation"),
      state: "forthcoming" as const,
    },
  ],
  facts: [
    { label: L("الناشر", "Publisher"), value: L("مركز توازنات", "Tawazunat Center") },
    { label: L("الدورية", "Frequency"), value: L("سنوي", "Annual") },
    { label: L("النطاق", "Scope"), value: L("موضوع واحد في كل دورة", "One topic in each cycle") },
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
      "مؤشر توازنات السنوي إصدار بحثي دوري لمركز توازنات للشراكات الجيوستراتيجية. يقيس ويرصد في كل دورة موضوعاً واحداً من اهتمامات المركز، وفق منهجية بحثية واضحة ومعايير موضوعية معلنة. الإصدار الأول قريباً.",
    facts: [
      "الاسم: مؤشر توازنات السنوي.",
      "الجهة الناشرة: مركز توازنات للشراكات الجيوستراتيجية.",
      "الحالة: الإصدار الأول قريباً.",
      "المنهجية المعلنة: اختيار موضوع الدورة، المنهجية والمعايير، البيانات والتحليل، التقرير والأرشيف.",
      "مجموعة البيانات: قيد الإعداد للإصدار الأول، وليست متاحة بعد.",
    ],
  }),
};
