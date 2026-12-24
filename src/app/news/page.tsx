import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getNews } from "@/lib/cms";
import { breadcrumbSchema, newsSchemas } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getNews().page.seo);

export default function NewsPage() {
  const news = getNews();
  const [featured, ...rest] = news.items;
  return (
    <PublicShell>
      <JsonLd data={[...newsSchemas(), breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: news.page.title.ar, path: "/news" }])]} />
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <h1 className="sec-title">{news.page.title.ar}</h1>
          </div>
          <div className="news-grid">
            {featured ? (
              <Link className="news-feat" href={`/news/${featured.slug}`}>
                <Image className="photo-grade" src={featured.image} alt={featured.imageAlt.ar} fill sizes="50vw" />
                <span className="shade" />
                <span className="body">
                  <span className="news-pill">{featured.category.ar}</span>
                  <h2>{featured.title.ar}</h2>
                  <p>{featured.summary.ar}</p>
                </span>
              </Link>
            ) : null}
            <div className="news-list">
              {rest.map((item) => (
                <Link className="news-row" href={`/news/${item.slug}`} key={item.id}>
                  <Image className="photo-grade" src={item.image} alt={item.imageAlt.ar} width={150} height={112} />
                  <span>
                    <span className="news-pill light">{item.category.ar}</span>
                    <h3>{item.title.ar}</h3>
                    <p>{item.summary.ar}</p>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
