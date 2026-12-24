import { SeoInspector } from "@/components/admin/seo-inspector";
import { getAdminCatalog, getSite } from "@/lib/cms";
import { datasetSchema, homeGraph, organizationSchema, periodicalSchema } from "@/lib/schema";

function record(
  id: string,
  title: string,
  url: string,
  seo: { metaTitle: string; metaDescription: string; ogTitle: string; ogDescription: string },
  schema: unknown,
) {
  return { id, title, url, metaTitle: seo.metaTitle, metaDescription: seo.metaDescription, ogTitle: seo.ogTitle, ogDescription: seo.ogDescription, schema };
}

export default function AdminSeoPage() {
  const site = getSite();
  const catalog = getAdminCatalog();
  const records = [
    record("site", site.name.ar, site.websiteLabel, site.seo, homeGraph()),
    record("about", catalog.about.title.ar, catalog.about.seo.canonicalUrl, catalog.about.seo, organizationSchema()),
    ...catalog.leadership.map((item) => record(item.id, item.title.ar, item.seo.canonicalUrl, item.seo, { "@type": "Person", name: item.title.ar })),
    ...catalog.initiatives.map((item) => record(item.id, item.title.ar, item.seo.canonicalUrl, item.seo, { "@type": "CreativeWork", name: item.title.ar })),
    record(catalog.indexProgram.id, catalog.indexProgram.title.ar, catalog.indexProgram.seo.canonicalUrl, catalog.indexProgram.seo, datasetSchema()),
    record(catalog.journal.id, catalog.journal.title.ar, catalog.journal.seo.canonicalUrl, catalog.journal.seo, periodicalSchema()),
    ...catalog.libraryItems.map((item) => record(item.id, item.title.ar, item.seo.canonicalUrl, item.seo, { "@type": "CreativeWork", name: item.title.ar })),
    ...catalog.mediaItems.map((item) => record(item.id, item.title.ar, item.seo.canonicalUrl, item.seo, { "@type": "VideoObject", name: item.title.ar })),
    ...catalog.newsItems.map((item) => record(item.id, item.title.ar, item.seo.canonicalUrl, item.seo, { "@type": item.featured ? "Event" : "NewsArticle", name: item.title.ar })),
    ...catalog.faqs.map((item) => record(item.id, item.title.ar, item.seo.canonicalUrl, item.seo, { "@type": "Question", name: item.question.ar })),
  ];

  return (
    <>
      <h1 className="sec-title" style={{ fontSize: 40 }}>الـ SEO والبيانات المنظمة</h1>
      <p className="note">المعاينة تقرأ المحتوى المنشور في المستودع. تعديل المسودات يتم من إدارة المحتوى ولا يغيّر الموقع العام قبل ربط نظام الإنتاج.</p>
      <SeoInspector records={records} redirects={catalog.redirects} />
    </>
  );
}
