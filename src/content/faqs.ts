import { CONTENT_META, geo, L, seo } from "./helpers";

const rows = [
  [
    "what-is-tawazunat",
    "ما هو مركز توازنات للشراكات الجيوستراتيجية؟",
    "What is Tawazunat Center for Geostrategic Partnerships?",
    "مركز توازنات للشراكات الجيوستراتيجية مركز فكري وبحثي إقليمي تأسس عام 2025 بشراكة سعودية–كويتية، ويعمل بين الكويت والرياض على رصد التحولات وإنتاج رؤى متوازنة.",
    "Tawazunat is a regional research center founded in 2025 through a Saudi–Kuwaiti partnership.",
  ],
  [
    "where-are-offices",
    "أين تقع مكاتب المركز؟",
    "Where are the center’s offices?",
    "للمركز مكتب في دولة الكويت على الهاتف +965 99 424 800، ومكتب في المملكة العربية السعودية على الهاتف +966 55 90 71 965.",
    "The center has offices in Kuwait and Saudi Arabia.",
  ],
  [
    "what-is-the-index",
    "ما هو مؤشر توازنات السنوي؟",
    "What is the annual Tawazunat Index?",
    "مؤشر توازنات السنوي إصدار بحثي دوري يقيس ويرصد في كل دورة موضوعاً من اهتمامات المركز، وفق منهجية بحثية واضحة ومعايير موضوعية معلنة. الإصدار الأول قريباً.",
    "The annual index is a periodic research release. The first edition is forthcoming.",
  ],
  [
    "how-to-contact",
    "كيف يمكن التواصل مع المركز؟",
    "How can the center be contacted?",
    "يمكن التواصل عبر البريد tawazunatcenter@gmail.com أو الموقع www.tgpcenter.org، إضافة إلى هاتفي المكتبين في الكويت والسعودية.",
    "Contact the center by email, website, or the Kuwait and Saudi office phones.",
  ],
] as const;

export const faqsPage = {
  ...CONTENT_META,
  id: "faqs-page",
  slug: "faq",
  title: L("أسئلة موجزة", "Brief questions"),
  seo: seo({
    path: "/faq",
    title: "أسئلة موجزة | مركز توازنات",
    description: "إجابات موجزة عن مركز توازنات للشراكات الجيوستراتيجية ومكاتبه ومؤشره السنوي.",
  }),
  geo: geo({
    summary: "صفحة الأسئلة الموجزة تجيب عن تعريف مركز توازنات ومكاتبه ومؤشره السنوي وطرق التواصل.",
    facts: ["الأسئلة المنشورة تغطي التعريف والمكاتب والمؤشر والتواصل."],
  }),
};

export const faqs = rows.map(([slug, qAr, qEn, aAr, aEn]) => ({
  ...CONTENT_META,
  id: `faq-${slug}`,
  slug,
  title: L(qAr, qEn),
  question: L(qAr, qEn),
  answer: L(aAr, aEn),
  seo: seo({
    path: "/faq",
    title: `${qAr} | توازنات`,
    description: aAr,
  }),
  geo: geo({
    summary: aAr,
    facts: [aAr],
  }),
}));
