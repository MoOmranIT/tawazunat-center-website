import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getContact, getSite, getUi } from "@/lib/cms";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getContact().seo);

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const partnership = type === "partnership";
  const contact = getContact();
  const site = getSite();
  const ui = getUi();

  return (
    <PublicShell>
      <JsonLd data={[organizationSchema(), breadcrumbSchema([{ name: "الرئيسية", path: "/" }, { name: "التواصل", path: "/contact" }])]} />
      <section className="section">
        <div className="container">
          <h1 className="sec-title">{partnership ? "طلب شراكة" : "التواصل"}</h1>
          <p className="hero-desc">{contact.intro.ar}</p>
          <div className="contact-bar" style={{ marginTop: 28 }}>
            {site.offices.map((office) => (
              <article className="admin-card" key={office.id}>
                <span>{office.label.ar}</span>
                <b className="latin">{office.phone}</b>
              </article>
            ))}
            <article className="admin-card">
              <span>{ui.emailLabel.ar}</span>
              <b className="latin">{site.email}</b>
            </article>
            <article className="admin-card">
              <span>{ui.websiteLabel.ar}</span>
              <b className="latin">{site.websiteLabel}</b>
            </article>
          </div>
          <div className="contact-layout">
            <div>
              <h2>{partnership ? contact.partnershipTitle.ar : "نموذج الاستفسار"}</h2>
              <p>{partnership ? `${contact.partnershipTitle2.ar}. ${contact.paths[0].label.ar}` : contact.paths.map((path) => path.label.ar).join(" · ")}</p>
              <ContactForm
                email={site.email}
                partnership={partnership}
                labels={{
                  name: ui.contactName.ar,
                  email: ui.contactEmail.ar,
                  subject: ui.contactSubject.ar,
                  message: ui.contactMessage.ar,
                  send: ui.contactSend.ar,
                  partnershipSubject: ui.partnershipSubject.ar,
                }}
              />
            </div>
            <aside className="partner" id="partnership">
              <div className="grain" />
              <div className="partner-inner" style={{ gridTemplateColumns: "1fr", padding: 32 }}>
                <div>
                  <span className="kicker">{contact.partnershipEyebrow.ar}</span>
                  <h2>
                    {contact.partnershipTitle.ar}
                    <br />
                    {contact.partnershipTitle2.ar}
                  </h2>
                </div>
                <div className="partner-actions">
                  <Link href="/contact?type=partnership">
                    <span>{ui.partnershipCta.ar}</span>
                    <span aria-hidden="true">←</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
