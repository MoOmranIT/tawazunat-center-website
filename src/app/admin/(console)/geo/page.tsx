import { requireAdmin } from "@/lib/admin-auth";
import { getSite } from "@/lib/cms";
import { buildLlmsTxt } from "@/lib/llms";

export const dynamic = "force-dynamic";

export default async function AdminGeoPage() {
  await requireAdmin();
  const site = getSite();
  const shortFile = buildLlmsTxt(false);
  const fullFile = buildLlmsTxt(true);
  return (
    <>
      <h1 className="sec-title" style={{ fontSize: 40 }}>جاهزية الذكاء (GEO)</h1>
      <h2>زواحف الذكاء الاصطناعي</h2>
      <table className="admin-table">
        <thead><tr><th>الزاحف</th><th>الحالة</th></tr></thead>
        <tbody>
          {Object.entries(site.robots.aiCrawlers).map(([agent, allowed]) => (
            <tr key={agent}>
              <td className="latin">{agent}</td>
              <td>
                <label>
                  <input type="checkbox" checked={allowed} readOnly disabled />
                  {allowed ? " مسموح" : " محظور"}
                </label>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>معاينة الاقتباس</h2>
      <article className="admin-card">
        <p>{site.geo.aiSummary}</p>
        <ul>{site.geo.keyFacts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
        <p>المصدر: {site.geo.primaryCitationSource}</p>
      </article>
      <h2>/llms.txt</h2>
      <pre className="pre">{shortFile}</pre>
      <h2>/llms-full.txt</h2>
      <pre className="pre">{fullFile}</pre>
      <h2>IndexNow</h2>
      <p className="note">قائمة IndexNow تبقى متوقفة حتى ضبط INDEXNOW_KEY وINDEXNOW_SUBMIT_TOKEN في بيئة الإنتاج. لا يوجد إرسال عام من هذه اللوحة.</p>
    </>
  );
}
