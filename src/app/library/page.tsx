import { LibraryBrowser } from "@/components/library-browser";
import { PublicShell } from "@/components/public-shell";
import { getLibrary } from "@/lib/cms";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getLibrary().page.seo);

export default function LibraryPage() {
  const library = getLibrary();
  return (
    <PublicShell>
      <section className="section">
        <div className="container">
          <h1 className="sec-title">{library.page.title.ar}</h1>
          <div style={{ marginTop: 28 }}>
            <LibraryBrowser categories={library.categories} items={library.items} />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
