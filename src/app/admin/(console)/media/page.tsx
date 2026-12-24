import { requireAdmin } from "@/lib/admin-auth";
import { getMediaLibrary } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  await requireAdmin();
  const assets = await getMediaLibrary();
  return (
    <>
      <h1 className="sec-title" style={{ fontSize: 40 }}>مكتبة الوسائط</h1>
      <p className="note">النص البديل العربي إلزامي لكل أصل ظاهر في الموقع.</p>
      <table className="admin-table">
        <thead><tr><th>الأصل</th><th>النوع</th><th>النص البديل</th><th>الفحص</th></tr></thead>
        <tbody>
          {assets.map((asset) => (
            <tr key={`${asset.src}-${asset.alt}`}>
              <td className="latin">{asset.src}</td>
              <td>{asset.kind}</td>
              <td>{asset.alt}</td>
              <td>{asset.altOk ? "مكتمل" : "ناقص"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
