import { requireAdmin } from "@/lib/admin-auth";
import { getHealthReport, getNavigation, getSite } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  await requireAdmin();
  const health = await getHealthReport();
  const nav = getNavigation();
  const site = getSite();
  return (
    <>
      <h1 className="sec-title" style={{ fontSize: 40 }}>لوحة المتابعة</h1>
      <p className="note">
        الموقع العام يقرأ المحتوى المنشور من المستودع. تعديلات هذه اللوحة تُحفظ كمسودات في هذا المتصفح فقط، مع تصدير واستيراد JSON.
        قبل الإطلاق يُربط النظام بـ Payload CMS وPostgres وصلاحيات دخول حقيقية. لا توجد واجهة كتابة عامة غير موثّقة.
      </p>
      <div className="admin-grid" style={{ marginTop: 22 }}>
        <article className="admin-card"><span>منشور</span><b className="tabular">{health.counts.published}</b></article>
        <article className="admin-card"><span>مسودات</span><b className="tabular">{health.counts.drafts}</b></article>
        <article className="admin-card"><span>صحة SEO</span><b className="tabular">{health.seoScore}</b></article>
        <article className="admin-card"><span>جاهزية GEO</span><b className="tabular">{health.geoScore}</b></article>
        <article className="admin-card"><span>المبادرات والبرامج</span><b className="tabular">{health.counts.initiatives}</b></article>
        <article className="admin-card"><span>المكتبة</span><b className="tabular">{health.counts.library}</b></article>
        <article className="admin-card"><span>المرئيات</span><b className="tabular">{health.counts.media}</b></article>
        <article className="admin-card"><span>تغطية llms.txt</span><b className="tabular">{health.llmsCoverage}%</b></article>
      </div>
      <section style={{ marginTop: 28 }}>
        <h2>صفحات الموقع</h2>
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
      </section>
      <section style={{ marginTop: 28 }}>
        <h2>تنبيهات</h2>
        {health.alerts.length ? (
          <ul>{health.alerts.map((alert) => <li key={alert}>{alert}</li>)}</ul>
        ) : (
          <p>لا توجد تنبيهات حرجة في المحتوى المنشور. تغطية llms.txt: {health.llmsCoverage}%.</p>
        )}
      </section>
    </>
  );
}
