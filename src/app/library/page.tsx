import { JsonLd } from "@/components/json-ld";
import { LibraryBrowser } from "@/components/library-browser";
import { LibraryCarousel } from "@/components/library-carousel";
import { PublicShell } from "@/components/public-shell";
import { getLibrary } from "@/lib/cms";
import { breadcrumbSchema } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getLibrary().page.seo);

export default async function LibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const library = getLibrary();
  return (
    <PublicShell>
      <JsonLd data={breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: library.page.title.ar, path: "/library" }])} />
      <section className="section">
        <div className="container">
          <h1 className="sec-title">{library.page.title.ar}</h1>
          <div style={{ marginTop: 28 }}>
            <LibraryCarousel items={library.items} />
            <LibraryBrowser categories={library.categories} items={library.items} initialQuery={q ?? ""} />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
