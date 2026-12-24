import { z } from "zod";

export const localeTextSchema = z.object({
  ar: z.string().min(1),
  en: z.string().min(1),
});

export const seoSchema = z.object({
  metaTitle: z.string().min(1),
  metaDescription: z.string().min(1),
  canonicalUrl: z.string().min(1),
  ogTitle: z.string().min(1),
  ogDescription: z.string().min(1),
  ogImage: z.string().min(1),
  keywords: z.array(z.string()),
  robots: z.object({
    index: z.boolean(),
    follow: z.boolean(),
  }),
  hreflang: z.array(
    z.object({
      lang: z.string(),
      href: z.string(),
    }),
  ),
});

export const geoSchema = z.object({
  aiSummary: z.string().min(1),
  keyFacts: z.array(z.string()).min(1),
  entityMentions: z.array(z.string()),
  primaryCitationSource: z.string().min(1),
  lastVerifiedAt: z.string().min(1),
  includeInLlmsTxt: z.boolean(),
});

export const contentStatusSchema = z.enum(["draft", "published", "scheduled"]);

export const baseEntrySchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  status: contentStatusSchema,
  updatedAt: z.string().min(1),
  author: z.string().min(1),
  title: localeTextSchema,
  seo: seoSchema,
  geo: geoSchema,
});

export const redirectSchema = z.object({
  from: z.string().min(1),
  to: z.string().min(1),
  status: z.union([z.literal(301), z.literal(302)]),
});

export const navLinkSchema = z.object({
  href: z.string(),
  label: localeTextSchema,
});

export type LocaleText = z.infer<typeof localeTextSchema>;
export type SeoFields = z.infer<typeof seoSchema>;
export type GeoFields = z.infer<typeof geoSchema>;
export type ContentStatus = z.infer<typeof contentStatusSchema>;
export type BaseEntry = z.infer<typeof baseEntrySchema>;
export type RedirectRule = z.infer<typeof redirectSchema>;
export type NavLink = z.infer<typeof navLinkSchema>;

export type CollectionName =
  | "initiatives"
  | "indexEditions"
  | "journal"
  | "library"
  | "media"
  | "news"
  | "faqs"
  | "leadership"
  | "pages";
