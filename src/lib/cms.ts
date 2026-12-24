import { about, boardPage, contact, footer, hero, leadership, stats } from "@/content/home";
import { faqs, faqsPage } from "@/content/faqs";
import { indexProgram } from "@/content/index-edition";
import { initiatives, initiativesPage } from "@/content/initiatives";
import { journal } from "@/content/journal";
import { libraryCategories, libraryItems, libraryPage, libraryShelves } from "@/content/library";
import { mediaItems, mediaPage } from "@/content/media";
import { newsItems, newsPage } from "@/content/news";
import { navigation, redirects, siteSettings, ui } from "@/content/site";
import { baseEntrySchema, redirectSchema } from "@/content/types";
import { assertNoForbiddenPhrase } from "@/lib/forbidden";

function published<T extends { status: string }>(items: T[]) {
  return items.filter((item) => item.status === "published");
}

function validateEntries(label: string, items: unknown[]) {
  items.forEach((item, index) => {
    const parsed = baseEntrySchema.safeParse(item);
    if (!parsed.success) {
      throw new Error(`${label}[${index}] failed CMS validation: ${parsed.error.message}`);
    }
  });
}

const snapshot = {
  siteSettings,
  navigation,
  redirects,
  ui,
  hero,
  stats,
  leadership,
  about,
  boardPage,
  contact,
  footer,
  initiatives,
  initiativesPage,
  indexProgram,
  journal,
  libraryCategories,
  libraryItems,
  libraryShelves,
  libraryPage,
  mediaItems,
  mediaPage,
  newsItems,
  newsPage,
  faqs,
  faqsPage,
};

assertNoForbiddenPhrase(snapshot, "cms");
redirects.forEach((rule, index) => {
  const parsed = redirectSchema.safeParse(rule);
  if (!parsed.success) throw new Error(`redirects[${index}] invalid`);
});
validateEntries("leadership", leadership);
validateEntries("initiatives", initiatives);
validateEntries("library", libraryItems);
validateEntries("media", mediaItems);
validateEntries("news", newsItems);
validateEntries("faqs", faqs);
validateEntries("journalArticles", journal.articles);

export function getSite() {
  return siteSettings;
}

export function getNavigation() {
  return navigation;
}

export function getUi() {
  return ui;
}

export function getRedirects() {
  return redirects;
}

export function getHero() {
  return hero;
}

export function getStats() {
  return stats;
}

export function getLeadership() {
  return published(leadership);
}

export function getAbout() {
  return about;
}

export function getBoardPage() {
  return boardPage;
}

export function getContact() {
  return contact;
}

export function getFooter() {
  return footer;
}

export function getInitiatives() {
  return published(initiatives);
}

export function getInitiativesPage() {
  return initiativesPage;
}

export function getIndexProgram() {
  return indexProgram;
}

export function getJournal() {
  return journal;
}

export function getLibrary() {
  return {
    page: libraryPage,
    categories: libraryCategories,
    items: published(libraryItems),
    shelves: libraryShelves,
  };
}

export function getMedia() {
  return { page: mediaPage, items: published(mediaItems) };
}

export function getNews() {
  return { page: newsPage, items: published(newsItems) };
}

export function getFaqs() {
  return published(faqs);
}

export function getFaqsPage() {
  return faqsPage;
}

export async function getAdminCatalog() {
  const { requireAdmin } = await import("@/lib/admin-auth");
  await requireAdmin();
  return {
    siteSettings,
    leadership,
    about,
    boardPage,
    contact,
    initiatives,
    initiativesPage,
    libraryPage,
    mediaPage,
    newsPage,
    indexProgram,
    journal,
    libraryItems,
    mediaItems,
    newsItems,
    faqs,
    redirects,
  };
}

export type AdminCatalog = Awaited<ReturnType<typeof getAdminCatalog>>;

type Scored = {
  status: string;
  seo: { metaTitle: string; metaDescription: string; ogImage: string };
  geo: { aiSummary: string; keyFacts: string[]; lastVerifiedAt: string; includeInLlmsTxt: boolean };
  imageAlt?: { ar: string };
};

function collectScored(): Scored[] {
  return [
    ...leadership,
    ...initiatives,
    ...libraryItems,
    ...mediaItems,
    ...newsItems,
    ...faqs,
    ...journal.articles,
    indexProgram,
    about,
    hero,
    journal,
    siteSettings,
  ];
}

export async function getHealthReport() {
  const { requireAdmin } = await import("@/lib/admin-auth");
  await requireAdmin();
  const items = collectScored();
  const publishedItems = items.filter((item) => item.status === "published");
  const missingTitle = publishedItems.filter((item) => item.seo.metaTitle.trim().length < 8).length;
  const missingDescription = publishedItems.filter((item) => item.seo.metaDescription.trim().length < 40).length;
  const missingAlt = publishedItems.filter((item) => item.imageAlt && item.imageAlt.ar.trim().length < 4).length;
  const missingSummary = publishedItems.filter((item) => item.geo.aiSummary.trim().length < 40).length;
  const missingFacts = publishedItems.filter((item) => item.geo.keyFacts.length === 0).length;
  const stale = publishedItems.filter((item) => item.geo.lastVerifiedAt < "2026-06-01").length;
  const llmsEligible = publishedItems.filter((item) => item.geo.includeInLlmsTxt).length;
  const seoPenalty = missingTitle * 8 + missingDescription * 8 + missingAlt * 6;
  const geoPenalty = missingSummary * 8 + missingFacts * 8 + stale * 5;
  return {
    counts: {
      published: publishedItems.length,
      drafts: items.filter((item) => item.status === "draft").length,
      scheduled: items.filter((item) => item.status === "scheduled").length,
      initiatives: published(initiatives).length,
      library: published(libraryItems).length,
      media: published(mediaItems).length,
      news: published(newsItems).length,
      faqs: published(faqs).length,
    },
    seoScore: Math.max(0, 100 - seoPenalty),
    geoScore: Math.max(0, 100 - geoPenalty),
    alerts: [
      missingTitle ? `${missingTitle} عناصر بلا عنوان SEO كافٍ` : null,
      missingDescription ? `${missingDescription} عناصر بوصف SEO قصير` : null,
      missingAlt ? `${missingAlt} صور بلا نص بديل عربي` : null,
      missingSummary ? `${missingSummary} عناصر بلا ملخص ذكاء اصطناعي` : null,
      missingFacts ? `${missingFacts} عناصر بلا حقائق مقتبسة` : null,
      stale ? `${stale} عناصر تحتاج إعادة تحقق` : null,
    ].filter((item): item is string => Boolean(item)),
    llmsCoverage: publishedItems.length ? Math.round((llmsEligible / publishedItems.length) * 100) : 0,
  };
}

export async function getMediaLibrary() {
  const { requireAdmin } = await import("@/lib/admin-auth");
  await requireAdmin();
  const assets = [
    { src: "/brand/logo-color.png", alt: siteSettings.name.ar, kind: "شعار" },
    { src: "/brand/logo-white.png", alt: `${siteSettings.name.ar} — النسخة البيضاء`, kind: "شعار" },
    { src: "/brand/mark-color.png", alt: "رمز مركز توازنات", kind: "رمز" },
    { src: leadership[0].image, alt: leadership[0].imageAlt.ar, kind: "صورة شخصية" },
    { src: leadership[1].image, alt: leadership[1].imageAlt.ar, kind: "صورة شخصية" },
    ...libraryItems.map((item) => ({ src: item.image, alt: item.imageAlt.ar, kind: "مكتبة" })),
    ...mediaItems.map((item) => ({ src: item.image, alt: item.imageAlt.ar, kind: "مرئيات" })),
    ...newsItems.filter((item) => item.status === "published").map((item) => ({ src: item.image, alt: item.imageAlt.ar, kind: "أخبار" })),
    ...about.domains.map((item) => ({ src: item.image, alt: item.imageAlt.ar, kind: "مجالات" })),
  ];
  const unique = new Map<string, (typeof assets)[number]>();
  assets.forEach((asset) => {
    const key = `${asset.src}|${asset.alt}`;
    if (!unique.has(key)) unique.set(key, asset);
  });
  return [...unique.values()].map((asset) => ({
    ...asset,
    altOk: asset.alt.trim().length >= 8,
  }));
}
