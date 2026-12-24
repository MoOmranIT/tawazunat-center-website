import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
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
          <div className="faq-list" style={{ marginTop: 24 }}>
            {news.items.map((item) => (
              <article className="faq-item" key={item.id}>
                <h2><Link href={`/news/${item.slug}`}>{item.title.ar}</Link></h2>
                <p>{item.summary.ar}</p>
                <time dateTime={item.date}>{item.dateLabel.ar}</time>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
