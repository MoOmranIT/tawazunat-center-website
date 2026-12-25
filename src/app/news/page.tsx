import { JsonLd } from "@/components/json-ld";
import { NewsBrowser } from "@/components/news-browser";
import { PublicShell } from "@/components/public-shell";
import { getNews } from "@/lib/cms";
import { breadcrumbSchema, newsSchemas } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getNews().page.seo);

export default function NewsPage() {
  const news = getNews();
  return (
    <PublicShell>
      <JsonLd data={[...newsSchemas(), breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: news.page.title.ar, path: "/news" }])]} />
      <section className="section">
        <div className="container">
          <h1 className="sec-title">{news.page.title.ar}</h1>
          <div style={{ marginTop: 24 }}>
            <NewsBrowser items={news.items} />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
