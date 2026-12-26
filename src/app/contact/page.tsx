import { Partnership } from "@/components/partnership";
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
        <div className="container contact-page">
          <h1 className="sec-title">{partnership ? "طلب شراكة" : contact.title.ar}</h1>
          <p className="hero-desc">{contact.intro.ar}</p>
          <div className="contact-bar">
            {site.offices.map((office) => (
              <article className="office" key={office.id}>
                <span>{office.label.ar}</span>
                <a className="latin" href={`tel:${office.phone.replace(/\s/g, "")}`}>{office.phone}</a>
              </article>
            ))}
            <article className="office">
              <span>{ui.emailLabel.ar}</span>
              <a className="latin" href={`mailto:${site.email}`}>{site.email}</a>
            </article>
            <article className="office">
              <span>{ui.websiteLabel.ar}</span>
              <b className="latin">{site.websiteLabel}</b>
            </article>
            <div className="contact-links">
              <Link className="btn" href="/initiatives/membership">{ui.joinMembership.ar} ←</Link>
              <Link href="/contact?type=partnership#inquiry">{ui.partnershipCta.ar}</Link>
            </div>
          </div>
          <Partnership />
          <div className="contact-layout" id="inquiry">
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
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
