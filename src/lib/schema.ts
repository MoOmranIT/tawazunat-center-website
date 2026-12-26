import { getAbout, getFaqs, getIndexProgram, getJournal, getLeadership, getNews, getSite } from "@/lib/cms";

const siteUrl = "https://www.tgpcenter.org";

export function organizationSchema() {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name.ar,
    alternateName: site.name.en,
    url: siteUrl,
    email: site.email,
    foundingDate: site.founded,
    description: site.geo.aiSummary,
    logo: `${siteUrl}/brand/logo-color.png`,
    address: site.offices.map((office) => ({
      "@type": "PostalAddress",
      addressLocality: office.city.ar,
      telephone: office.phone,
    })),
    contactPoint: site.offices.map((office) => ({
      "@type": "ContactPoint",
      telephone: office.phone,
      contactType: "office",
      areaServed: office.city.en,
      email: site.email,
    })),
  };
}

export function personSchemas() {
  return getLeadership().map((person) => ({
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.title.ar,
    jobTitle: person.role.ar,
    description: person.geo.aiSummary,
    image: `${siteUrl}${person.image}`,
    worksFor: { "@type": "Organization", name: getSite().name.ar },
  }));
}

export function periodicalSchema() {
  const journal = getJournal();
  return {
    "@context": "https://schema.org",
    "@type": "Periodical",
    name: journal.title.ar,
    description: journal.geo.aiSummary,
    publisher: { "@type": "Organization", name: getSite().name.ar },
    issn: journal.issn.ar,
  };
}

export function scholarlyArticleSchemas() {
  const journal = getJournal();
  return journal.articles
    .filter((article) => article.status === "published")
    .map((article) => ({
      "@context": "https://schema.org",
      "@type": "ScholarlyArticle",
      headline: article.title.ar,
      abstract: article.abstract.ar,
      author: article.authors.map((author) => ({ "@type": "Organization", name: author.ar })),
      isPartOf: { "@type": "Periodical", name: journal.title.ar },
      publisher: { "@type": "Organization", name: getSite().name.ar },
    }));
}

export function datasetSchema() {
  const index = getIndexProgram();
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: index.title.ar,
    description: index.geo.aiSummary,
    creator: { "@type": "Organization", name: getSite().name.ar },
    creativeWorkStatus: index.releaseStatus.ar,
    conditionsOfAccess: index.dataset.status.ar,
    url: `${siteUrl}/tawazunat-index`,
  };
}

export function newsSchemas() {
  return getNews().items.map((item) => ({
    "@context": "https://schema.org",
    "@type": item.featured ? "Event" : "NewsArticle",
    name: item.title.ar,
    headline: item.title.ar,
    description: item.summary.ar,
    datePublished: item.date,
    image: `${siteUrl}${item.image}`,
    location: item.featured
      ? { "@type": "Place", name: item.location.ar }
      : undefined,
    organizer: { "@type": "Organization", name: getSite().name.ar },
    author: { "@type": "Organization", name: getSite().name.ar },
  }));
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: getFaqs().map((item) => ({
      "@type": "Question",
      name: item.question.ar,
      acceptedAnswer: { "@type": "Answer", text: item.answer.ar },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function aboutSchema() {
  const about = getAbout();
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: about.title.ar,
    description: about.geo.aiSummary,
  };
}

export function homeGraph() {
  return [
    organizationSchema(),
    ...personSchemas(),
    periodicalSchema(),
    ...scholarlyArticleSchemas(),
    datasetSchema(),
    ...newsSchemas(),
    faqSchema(),
    breadcrumbSchema([{ name: "الرئيسية", path: "/" }]),
    aboutSchema(),
  ];
}
