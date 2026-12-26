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
          <LibraryCarousel items={library.items} />
          <div className="shelves">
            {library.shelves.map((shelf) => (
              <article key={shelf.id}>
                <span className="latin">{shelf.kicker}</span>
                <h2>{shelf.title.ar}</h2>
                <p>{shelf.body.ar}</p>
              </article>
            ))}
          </div>
          <div id="catalog" className="library-layout">
            <LibraryBrowser key={q} categories={library.categories} items={library.items} initialQuery={q ?? ""} />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
