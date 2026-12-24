import type { MetadataRoute } from "next";
import { getSite } from "@/lib/cms";

export default function robots(): MetadataRoute.Robots {
  const site = getSite();
  const adminDisallow = site.robots.disallowAdmin ? ["/admin", "/admin/", "/api/"] : [];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: adminDisallow,
      },
      ...Object.entries(site.robots.aiCrawlers).map(([agent, allowed]) =>
        allowed
          ? { userAgent: agent, allow: "/", disallow: adminDisallow }
          : { userAgent: agent, disallow: ["/"] },
      ),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
