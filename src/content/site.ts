import { geo, L, seo } from "./helpers";
import type { NavLink, RedirectRule } from "./types";

export const siteSettings = {
  id: "site-settings",
  slug: "site",
  status: "published" as const,
  updatedAt: "2026-12-24",
  author: "مركز توازنات للشراكات الجيوستراتيجية",
  name: L("مركز توازنات للشراكات الجيوستراتيجية", "Tawazunat Center for Geostrategic Partnerships"),
  shortName: L("توازنات", "Tawazunat"),
  tagline: L("نرصد التحولات ونوازن الرؤى", "We observe shifts and balance perspectives"),
  description: L(
    "مركز فكري وبحثي إقليمي بين الكويت والرياض، يحوّل المعرفة الرصينة والحوار المسؤول إلى رؤى متوازنة تدعم صنّاع القرار وتعزّز الشراكات بين الدول والمؤسسات.",
    "A regional research center between Kuwait and Riyadh that turns rigorous knowledge and responsible dialogue into balanced insight.",
  ),
  founded: "2025",
  defaultTheme: "light" as const,
  url: "https://www.tgpcenter.org",
  email: "tawazunatcenter@gmail.com",
  websiteLabel: "www.tgpcenter.org",
  offices: [
    {
      id: "kuwait",
      label: L("مكتب دولة الكويت", "Kuwait office"),
      phone: "+965 99 424 800",
      city: L("الكويت", "Kuwait"),
    },
    {
      id: "saudi",
      label: L("مكتب المملكة العربية السعودية", "Saudi Arabia office"),
      phone: "+966 55 90 71 965",
      city: L("الرياض", "Riyadh"),
    },
  ],
  social: [
    { id: "youtube", label: "YouTube", href: "https://www.youtube.com", note: L("قناة توازنات", "Tawazunat channel") },
  ],
  announcement: L(
    "القوة الناعمة الخليجية في عالم متعدد الأقطاب — دراسة تحليلية",
    "Gulf soft power in a multipolar world — an analytical study",
  ),
  announcementTag: L("إصدار حديث", "New release"),
  utilityLine: L(
    "مركز فكري وبحثي إقليمي · الكويت والرياض · تأسس 2025",
    "Regional research center · Kuwait and Riyadh · Founded 2025",
  ),
  seo: seo({
    path: "/",
    title: "مركز توازنات للشراكات الجيوستراتيجية",
    description:
      "مركز فكري وبحثي إقليمي بين الكويت والرياض يرصد التحولات ويوازن الرؤى لدعم صنّاع القرار والشراكات بين الدول والمؤسسات.",
    keywords: ["توازنات", "مركز إقليمي", "الكويت", "الرياض", "شراكات جيوستراتيجية"],
  }),
  geo: geo({
    summary:
      "مركز توازنات للشراكات الجيوستراتيجية مركز فكري وبحثي إقليمي تأسس عام 2025 بشراكة سعودية–كويتية، ومقرّاه في الكويت والرياض. يرصد التحولات الدولية وينتج معرفة متوازنة تدعم الحوار والشراكات بين الدول والمؤسسات.",
    facts: [
      "الاسم الرسمي: مركز توازنات للشراكات الجيوستراتيجية.",
      "الصفة: مركز فكري وبحثي إقليمي، تأسس عام 2025 بشراكة سعودية–كويتية.",
      "المكاتب: الكويت +965 99 424 800، والمملكة العربية السعودية +966 55 90 71 965.",
      "البريد: tawazunatcenter@gmail.com. الموقع: www.tgpcenter.org.",
      "رئيس مجلس الأمناء: أسعد الفهد. نائب رئيس مجلس الأمناء: شذى الجدعان.",
    ],
  }),
  robots: {
    allowPublic: true,
    disallowAdmin: true,
    aiCrawlers: {
      GPTBot: true,
      "OAI-SearchBot": true,
      ClaudeBot: true,
      PerplexityBot: true,
      Grok: true,
      Googlebot: true,
    },
  },
};

export const navigation: { header: NavLink[]; footerCenter: NavLink[]; footerKnowledge: NavLink[] } = {
  header: [
    { href: "/", label: L("الرئيسية", "Home") },
    { href: "/about", label: L("من نحن", "About") },
    { href: "/initiatives", label: L("المبادرات والبرامج", "Initiatives and programs") },
    { href: "/tawazunat-index", label: L("مؤشر توازنات", "Tawazunat Index") },
    { href: "/library", label: L("المكتبة المعرفية", "Library") },
    { href: "/visuals", label: L("المرئيات", "Media") },
    { href: "/news", label: L("الأخبار والفعاليات", "News and events") },
  ],
  footerCenter: [
    { href: "/about", label: L("عن توازنات", "About Tawazunat") },
    { href: "/about", label: L("مجالات العمل الستة", "Six fields of work") },
    { href: "/initiatives", label: L("المبادرات والبرامج", "Initiatives and programs") },
    { href: "/#board", label: L("كلمة رئيس المجلس ونائبه", "Chair and vice-chair messages") },
  ],
  footerKnowledge: [
    { href: "/library", label: L("المكتبة المعرفية", "Knowledge library") },
    { href: "/tawazunat-index", label: L("مؤشر توازنات السنوي", "Annual Tawazunat Index") },
    { href: "/initiatives#journal", label: L("مجلة توازنات العلمية", "Tawazunat journal") },
    { href: "/news", label: L("الفعاليات والإعلام", "Events and media") },
    { href: "/contact", label: L("التواصل", "Contact") },
  ],
};

export const redirects: RedirectRule[] = [
  { from: "/initiatives-old", to: "/initiatives", status: 301 },
  { from: "/index-old", to: "/tawazunat-index", status: 301 },
  { from: "/media", to: "/visuals", status: 301 },
  { from: "/media/:slug", to: "/visuals/:slug", status: 301 },
  { from: "/board", to: "/#board", status: 301 },
  { from: "/journal", to: "/initiatives#journal", status: 301 },
];

export const ui = {
  partnershipCta: L("طلب شراكة", "Request a partnership"),
  themeLight: L("نهاري", "Light"),
  themeDark: L("ليلي", "Dark"),
  menu: L("القائمة", "Menu"),
  close: L("إغلاق", "Close"),
  searchPlaceholder: L("ابحث في المكتبة المعرفية: دراسة، ورقة سياسات، خبير...", "Search the library"),
  heroPrimary: L("استكشف مبادراتنا", "Explore our initiatives"),
  heroSecondary: L("خدمات المؤسسات", "Institutional services"),
  readFull: L("الكلمة كاملة", "Read the full message"),
  allInitiatives: L("استعراض جميع المبادرات والبرامج", "View all initiatives and programs"),
  allLibrary: L("المكتبة كاملة", "Full library"),
  allMedia: L("جميع المرئيات", "All media"),
  allNews: L("جميع الأخبار والفعاليات", "All news and events"),
  joinMembership: L("انضم إلى عضوية المركز", "Join the center"),
  methodology: L("المنهجية", "Methodology"),
  submitPaper: L("قدّم بحثك", "Submit your paper"),
  footerNote: L(
    "بعض الأرقام والأغلفة وتواريخ الفعاليات توضيحية لمرحلة اعتماد التصميم",
    "Some figures, covers, and event dates are illustrative for the design-approval stage.",
  ),
  copyright: L(
    "© 2026 مركز توازنات للشراكات الجيوستراتيجية · جميع الحقوق محفوظة",
    "© 2026 Tawazunat Center for Geostrategic Partnerships. All rights reserved.",
  ),
  englishSoon: L("النسخة الإنجليزية قيد الإعداد", "The English edition is in preparation"),
  skip: L("تخطٍ إلى المحتوى", "Skip to content"),
  leadershipHeading: L("كلمة رئيس المجلس ونائبه", "Messages from the chair and vice-chair"),
  valuesHeading: L("قيمنا", "Our values"),
  domainsHeading: L("مجالات العمل والاختصاص", "Fields of work"),
  exploreDomain: L("استكشف المجال", "Explore the field"),
  journalKicker: L("SCIENTIFIC JOURNAL", "SCIENTIFIC JOURNAL"),
  eventDetails: L("تفاصيل الفعالية", "Event details"),
  issueDetails: L("تفاصيل العدد", "Issue details"),
  websiteLabel: L("الموقع الإلكتروني", "Website"),
  emailLabel: L("البريد الإلكتروني", "Email"),
  faqHeading: L("أسئلة موجزة", "Brief questions"),
  statsLabel: L("أرقام المركز", "Center figures"),
  transcriptHeading: L("النص", "Transcript"),
  gatewayHeading: L("صفحات المركز", "Center pages"),
  gatewayIntro: L(
    "صفحات المركز، من التعريف والمبادرات والبرامج إلى المؤشر والمكتبة والتواصل.",
    "Center pages, from the introduction and the initiatives and programs to the index, library, and contact.",
  ),
  openPage: L("افتح الصفحة", "Open the page"),
  contactName: L("الاسم", "Name"),
  contactEmail: L("البريد الإلكتروني", "Email"),
  contactSubject: L("الموضوع", "Subject"),
  contactMessage: L("الرسالة", "Message"),
  contactSend: L("إرسال الاستفسار", "Send the inquiry"),
  partnershipSubject: L("طلب شراكة", "Partnership request"),
};
