import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getFaqs, getFaqsPage } from "@/lib/cms";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getFaqsPage().seo);

export default function FaqPage() {
  const faqs = getFaqs();
  const page = getFaqsPage();
  return (
    <PublicShell>
      <JsonLd data={[faqSchema(), breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: page.title.ar, path: "/faq" }])]} />
      <section className="section">
        <div className="container">
          <h1 className="sec-title">{page.title.ar}</h1>
          <div className="faq-list" style={{ marginTop: 28 }}>
            {faqs.map((item) => (
              <article className="faq-item" key={item.id}>
                <h2>{item.question.ar}</h2>
                <p>{item.answer.ar}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
