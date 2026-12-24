import type { MetadataRoute } from "next";
import { getInitiatives, getJournal, getLibrary, getMedia, getNews, getSite } from "@/lib/cms";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSite();
  const now = new Date("2026-12-24");
  const paths = [
    "/",
    "/board",
    "/about",
    "/initiatives",
    "/tawazunat-index",
    "/journal",
    "/library",
    "/visuals",
    "/news",
    "/contact",
    "/faq",
    "/en",
    ...getInitiatives().map((item) => `/initiatives/${item.slug}`),
    ...getLibrary().items.map((item) => `/library/${item.slug}`),
    ...getJournal().articles.filter((item) => item.status === "published").map((item) => `/journal/${item.slug}`),
    ...getMedia().items.map((item) => `/visuals/${item.slug}`),
    ...getNews().items.map((item) => `/news/${item.slug}`),
  ];
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
