import { ContentEditor } from "@/components/admin/content-editor";
import { getAdminCatalog } from "@/lib/cms";

function row(collection: string, item: { id: string; title: { ar: string }; status: string; seo: { metaTitle: string; metaDescription: string }; geo: { aiSummary: string; keyFacts: string[] } }) {
  return {
    id: item.id,
    collection,
    title: item.title.ar,
    status: item.status,
    metaTitle: item.seo.metaTitle,
    metaDescription: item.seo.metaDescription,
    aiSummary: item.geo.aiSummary,
    keyFacts: item.geo.keyFacts.join("\n"),
  };
}

export default function AdminContentPage() {
  const catalog = getAdminCatalog();
  const rows = [
    row("كلمة المجلس", catalog.leadership[0]),
    row("كلمة المجلس", catalog.leadership[1]),
    row("من نحن", catalog.about),
    ...catalog.initiatives.map((item) => row("المبادرات والبرامج", item)),
    row("مؤشر توازنات", catalog.indexProgram),
    row("المجلة", catalog.journal),
    ...catalog.libraryItems.map((item) => row("المكتبة", item)),
    ...catalog.mediaItems.map((item) => row("المرئيات", item)),
    ...catalog.newsItems.map((item) => row("الأخبار", item)),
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
