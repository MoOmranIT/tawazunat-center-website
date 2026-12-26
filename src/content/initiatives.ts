import { CONTENT_META, geo, L, seo } from "./helpers";

const images = [
  "/images/neutral/neutral-facade-blue.jpg",
  "/images/neutral/neutral-towers-blue.jpg",
  "/images/neutral/neutral-lobby-blue.jpg",
  "/images/neutral/neutral-curves-blue.jpg",
];

const rows = [
  ["accreditation", "وسام الاعتماد والتحكيم", "Accreditation and peer-review medal", "جودة الإنتاج العلمي والأكاديمي", "Quality of scholarly and academic output"],
  ["annual-index", "مؤشر توازنات السنوي", "Annual Tawazunat Index", "إصدار بحثي دوري بمنهجية واضحة", "A periodic research release with a clear method"],
  ["award", "جائزة توازنات", "Tawazunat Award", "تكريم الإسهامات البحثية المتميزة", "Recognizing distinguished research contributions"],
  ["conference", "مؤتمر توازنات الدولي", "Tawazunat International Conference", "حضور إقليمي وصنّاع قرار وخبراء", "Regional presence, decision-makers, and experts"],
  ["membership", "العضوية المؤسسية والمهنية", "Institutional and professional membership", "للأفراد والجهات البحثية المؤهلة", "For qualified individuals and research bodies"],
  ["fellowship", "الزمالة البحثية", "Research fellowship", "استقطاب المشروعات البحثية الرصينة", "Attracting rigorous research projects"],
  ["publishing", "مبادرة المعرفة والنشر", "Knowledge and publishing initiative", "إتاحة الإنتاج المعرفي المتخصص", "Making specialized knowledge available"],
  ["journal-program", "مجلة توازنات للبحث العلمي", "Tawazunat Journal of Scientific Research", "محكّمة وذات تصنيف دولي", "Peer-reviewed, with an international classification"],
] as const;

const seoDescriptions: Record<string, string> = {
  accreditation:
    "وسام الاعتماد والتحكيم في مركز توازنات يضبط جودة الإنتاج العلمي والأكاديمي وفق معايير مراجعة معلنة، ويدعم الثقة في البحوث المنشورة.",
  "annual-index":
    "مؤشر توازنات السنوي إصدار بحثي دوري لمركز توازنات، يقيس في كل دورة موضوعاً واحداً وفق منهجية معلنة. الإصدار الأول قريباً.",
  award:
    "جائزة توازنات تكرّم الإسهامات البحثية المتميزة، وتبرز الأعمال الرصينة التي تثري المعرفة وتدعم الحوار والشراكات بين المؤسسات.",
  conference:
    "مؤتمر توازنات الدولي يجمع الباحثين والخبراء وصنّاع القرار لمناقشة القضايا ذات الاهتمام الدولي وتبادل المعرفة، حضورياً أو افتراضياً.",
  membership:
    "العضوية المؤسسية والمهنية في مركز توازنات متاحة للأفراد والجهات البحثية المؤهلة الراغبة في المشاركة المعرفية وبناء الشراكات.",
  fellowship:
    "الزمالة البحثية في مركز توازنات تستقطب المشروعات البحثية الرصينة، وتفتح مجالاً للباحثين للعمل ضمن شبكة الخبراء والشركاء.",
  publishing:
    "مبادرة المعرفة والنشر تتيح الإنتاج المعرفي المتخصص لمركز توازنات، من الدراسات وأوراق السياسات إلى التقارير والإحاطات التنفيذية.",
  "journal-program":
    "مجلة توازنات للبحث العلمي مجلة محكّمة تستقبل إسهامات الباحثين والأكاديميين، وعددها الأول قيد الإعداد وفق معايير التحكيم.",
};

export const initiatives = rows.map((row, index) => {
  const [slug, ar, en, descAr, descEn] = row;
  const num = String(index + 1).padStart(2, "0");
  return {
    ...CONTENT_META,
    id: `initiative-${slug}`,
    slug,
    title: L(ar, en),
    summary: L(descAr, descEn),
    number: num,
    featured: slug === "conference",
    image: images[index % images.length],
    imageAlt: L(`${ar} — صورة معمارية محايدة`, `${en} — neutral architectural image`),
    seo: seo({
      path: `/initiatives/${slug}`,
      title: `${ar} | المبادرات والبرامج | توازنات`,
      description: seoDescriptions[slug],
    }),
    geo: geo({
      summary: `${ar} مبادرة من مبادرات وبرامج مركز توازنات للشراكات الجيوستراتيجية. ${descAr}.`,
      facts: [`المبادرة: ${ar}.`, `الوصف: ${descAr}.`, "الجهة: مركز توازنات للشراكات الجيوستراتيجية."],
    }),
  };
});

export const initiativesPage = {
  ...CONTENT_META,
  id: "initiatives-page",
  slug: "initiatives",
  title: L("المبادرات والبرامج", "Initiatives and programs"),
  seo: seo({
    path: "/initiatives",
    title: "المبادرات والبرامج | مركز توازنات",
    description: "مبادرات وبرامج مركز توازنات للشراكات الجيوستراتيجية، ومنها مؤشر توازنات السنوي ومؤتمر توازنات الدولي ومجلة توازنات العلمية.",
  }),
  geo: geo({
    summary: "يقدّم مركز توازنات ثماني مبادرات وبرامج نوعية، تشمل وسام الاعتماد والتحكيم، ومؤشر توازنات السنوي، وجائزة توازنات، ومؤتمر توازنات الدولي، والعضوية، والزمالة البحثية، ومبادرة المعرفة والنشر، ومجلة توازنات للبحث العلمي.",
    facts: ["عدد المبادرات والبرامج المعلنة: 8.", "المؤتمر الدولي هو المبادرة الرئيسية المعروضة.", "مؤشر توازنات السنوي إصدار بحثي دوري، وإصداره الأول قريباً."],
  }),
};
