import { ContentEditor } from "@/components/admin/content-editor";
import { requireAdmin } from "@/lib/admin-auth";
import { getAdminCatalog } from "@/lib/cms";

function row(collection: string, item: { id: string; title: { ar: string }; status: string; seo: { metaTitle: string; metaDescription: string; canonicalUrl: string }; geo: { aiSummary: string; keyFacts: string[] } }) {
  return {
    id: item.id,
    collection,
    title: item.title.ar,
    status: item.status,
    metaTitle: item.seo.metaTitle,
    metaDescription: item.seo.metaDescription,
    aiSummary: item.geo.aiSummary,
    keyFacts: item.geo.keyFacts.join("\n"),
    url: item.seo.canonicalUrl,
  };
}

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  await requireAdmin();
  const catalog = await getAdminCatalog();
  const rows = [
    row("كلمة المجلس", catalog.boardPage),
    row("كلمة المجلس", catalog.leadership[0]),
    row("كلمة المجلس", catalog.leadership[1]),
    row("من نحن", catalog.about),
    row("المبادرات والبرامج", catalog.initiativesPage),
    ...catalog.initiatives.map((item) => row("المبادرات والبرامج", item)),
    row("مؤشر توازنات", catalog.indexProgram),
    row("المجلة", catalog.journal),
    row("المكتبة", catalog.libraryPage),
    ...catalog.libraryItems.map((item) => row("المكتبة", item)),
    row("المرئيات", catalog.mediaPage),
    ...catalog.mediaItems.map((item) => row("المرئيات", item)),
    row("الأخبار", catalog.newsPage),
    ...catalog.newsItems.map((item) => row("الأخبار", item)),
    row("التواصل", catalog.contact),
    ...catalog.faqs.map((item) => row("الأسئلة", item)),
    row("إعدادات الموقع", { ...catalog.siteSettings, title: catalog.siteSettings.name }),
  ];

  return (
    <>
      <h1 className="sec-title" style={{ fontSize: 40 }}>إدارة المحتوى</h1>
      <p className="note">كل سجل يحمل حالة وSEO وGEO. التعديل هنا مسودة متصفح، وليس نشراً على الموقع العام.</p>
      <ContentEditor rows={rows} />
    </>
  );
}
