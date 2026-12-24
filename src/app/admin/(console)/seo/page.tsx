import { SeoInspector } from "@/components/admin/seo-inspector";
import { requireAdmin } from "@/lib/admin-auth";
import { getAdminCatalog, getNavigation, getSite } from "@/lib/cms";
import { aboutSchema, datasetSchema, homeGraph, organizationSchema, periodicalSchema } from "@/lib/schema";

function record(
  id: string,
  title: string,
  url: string,
  seo: { metaTitle: string; metaDescription: string; ogTitle: string; ogDescription: string },
  schema: unknown,
) {
  return { id, title, url, metaTitle: seo.metaTitle, metaDescription: seo.metaDescription, ogTitle: seo.ogTitle, ogDescription: seo.ogDescription, schema };
}

export const dynamic = "force-dynamic";

export default async function AdminSeoPage() {
  await requireAdmin();
  const site = getSite();
  const catalog = await getAdminCatalog();
  const nav = getNavigation();
  const records = [
    record("site", site.name.ar, site.seo.canonicalUrl, site.seo, homeGraph()),
    record("board", catalog.boardPage.title.ar, catalog.boardPage.seo.canonicalUrl, catalog.boardPage.seo, organizationSchema()),
    record("about", catalog.about.title.ar, catalog.about.seo.canonicalUrl, catalog.about.seo, aboutSchema()),
    record("initiatives-page", catalog.initiativesPage.title.ar, catalog.initiativesPage.seo.canonicalUrl, catalog.initiativesPage.seo, { "@type": "CollectionPage", name: catalog.initiativesPage.title.ar }),
    record(catalog.indexProgram.id, catalog.indexProgram.title.ar, catalog.indexProgram.seo.canonicalUrl, catalog.indexProgram.seo, datasetSchema()),
    record(catalog.journal.id, catalog.journal.title.ar, catalog.journal.seo.canonicalUrl, catalog.journal.seo, periodicalSchema()),
    record("library-page", catalog.libraryPage.title.ar, catalog.libraryPage.seo.canonicalUrl, catalog.libraryPage.seo, { "@type": "CollectionPage", name: catalog.libraryPage.title.ar }),
    record("media-page", catalog.mediaPage.title.ar, catalog.mediaPage.seo.canonicalUrl, catalog.mediaPage.seo, { "@type": "CollectionPage", name: catalog.mediaPage.title.ar }),
    record("news-page", catalog.newsPage.title.ar, catalog.newsPage.seo.canonicalUrl, catalog.newsPage.seo, { "@type": "CollectionPage", name: catalog.newsPage.title.ar }),
    record("contact", catalog.contact.title.ar, catalog.contact.seo.canonicalUrl, catalog.contact.seo, organizationSchema()),
    ...catalog.leadership.map((item) => record(item.id, item.title.ar, item.seo.canonicalUrl, item.seo, { "@type": "Person", name: item.title.ar })),
    ...catalog.initiatives.map((item) => record(item.id, item.title.ar, item.seo.canonicalUrl, item.seo, { "@type": "CreativeWork", name: item.title.ar })),
    ...catalog.libraryItems.map((item) => record(item.id, item.title.ar, item.seo.canonicalUrl, item.seo, { "@type": "CreativeWork", name: item.title.ar })),
    ...catalog.mediaItems.map((item) => record(item.id, item.title.ar, item.seo.canonicalUrl, item.seo, { "@type": "VideoObject", name: item.title.ar })),
    ...catalog.newsItems.map((item) => record(item.id, item.title.ar, item.seo.canonicalUrl, item.seo, { "@type": item.featured ? "Event" : "NewsArticle", name: item.title.ar })),
    ...catalog.faqs.map((item) => record(item.id, item.title.ar, item.seo.canonicalUrl, item.seo, { "@type": "Question", name: item.question.ar })),
  ];

  return (
    <>
      <h1 className="sec-title" style={{ fontSize: 40 }}>تحسين البحث (SEO)</h1>
      <p className="note">المعاينة تقرأ المحتوى المنشور في المستودع. تعديل المسودات يتم من إدارة المحتوى ولا يغيّر الموقع العام قبل ربط نظام الإنتاج.</p>
      <h2>صفحات التنقل</h2>
      <table className="admin-table">
        <thead><tr><th>الصفحة</th><th>الرابط</th></tr></thead>
        <tbody>
          {[
            ...nav.header,
            { href: "/contact", label: { ar: "التواصل", en: "Contact" } },
          ].map((link) => (
            <tr key={link.href}>
              <td>{link.label.ar}</td>
              <td className="latin"><a href={link.href}>{site.url}{link.href === "/" ? "/" : link.href}</a></td>
            </tr>
          ))}
        </tbody>
      </table>
      <SeoInspector records={records} redirects={catalog.redirects} />
    </>
  );
}
