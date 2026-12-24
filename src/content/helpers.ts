import type { GeoFields, LocaleText, SeoFields } from "./types";

const SITE = "https://www.tgpcenter.org";

export function L(ar: string, en: string): LocaleText {
  return { ar, en };
}

export function seo(input: {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  index?: boolean;
}): SeoFields {
  const canonical = `${SITE}${input.path}`;
  return {
    metaTitle: input.title,
    metaDescription: input.description,
    canonicalUrl: canonical,
    ogTitle: input.title,
    ogDescription: input.description,
    ogImage: input.image ?? `${SITE}/brand/logo-color.png`,
    keywords: input.keywords ?? ["توازنات", "شراكات جيوستراتيجية", "الكويت", "الرياض"],
    robots: { index: input.index ?? true, follow: true },
    hreflang: [
      { lang: "ar", href: canonical },
      { lang: "en", href: `${SITE}/en` },
      { lang: "x-default", href: canonical },
    ],
  };
}

export function geo(input: {
  summary: string;
  facts: string[];
  entities?: string[];
  source?: string;
  llms?: boolean;
}): GeoFields {
  return {
    aiSummary: input.summary,
    keyFacts: input.facts,
    entityMentions: input.entities ?? [
      "مركز توازنات للشراكات الجيوستراتيجية",
      "الكويت",
      "الرياض",
    ],
    primaryCitationSource: input.source ?? "https://www.tgpcenter.org",
    lastVerifiedAt: "2026-12-24",
    includeInLlmsTxt: input.llms ?? true,
  };
}

export const CONTENT_META = {
  status: "published" as const,
  updatedAt: "2026-12-24",
  author: "مركز توازنات للشراكات الجيوستراتيجية",
};
