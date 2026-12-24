import type { Metadata } from "next";
import type { SeoFields } from "@/content/types";
import { getSite } from "@/lib/cms";

export function metadataFromSeo(seo: SeoFields, path = "/"): Metadata {
  const site = getSite();
  return {
    metadataBase: new URL(site.url),
    title: seo.metaTitle,
    description: seo.metaDescription,
    keywords: seo.keywords,
    alternates: {
      canonical: seo.canonicalUrl,
      languages: Object.fromEntries(seo.hreflang.map((item) => [item.lang, item.href])),
    },
    robots: {
      index: seo.robots.index,
      follow: seo.robots.follow,
    },
    openGraph: {
      title: seo.ogTitle,
      description: seo.ogDescription,
      url: seo.canonicalUrl || `${site.url}${path}`,
      siteName: site.name.ar,
      locale: "ar_KW",
      type: "website",
      images: [{ url: seo.ogImage }],
    },
  };
}
