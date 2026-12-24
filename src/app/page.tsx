import Link from "next/link";
import { BoardSection } from "@/components/board-section";
import { HashRedirect } from "@/components/hash-redirect";
import { HeroMap } from "@/components/hero";
import { IndexShowcase } from "@/components/index-showcase";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { getContact, getHero, getIndexProgram, getNavigation, getSite, getStats, getUi } from "@/lib/cms";
import { breadcrumbSchema, organizationSchema, personSchemas } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getSite().seo);

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.25" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16.2 16.2 L20.4 20.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export default function HomePage() {
  const site = getSite();
  const nav = getNavigation();
  const ui = getUi();
  const hero = getHero();
  const stats = getStats();
  const contact = getContact();
  const index = getIndexProgram();
  const gateways = [
    ...nav.header.filter((link) => link.href !== "/"),
    { href: "/contact", label: { ar: "التواصل", en: "Contact" } },
  ];

  return (
    <PublicShell>
      <HashRedirect />
      <JsonLd data={[organizationSchema(), ...personSchemas(), breadcrumbSchema([{ name: "الرئيسية", path: "/" }])]} />
      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="grain" />
        <div className="container hero-layout">
          <div>
            <h1>
              <span className="line"><span>{hero.line1.ar}</span></span>
              <span className="line line2"><span>{hero.line2.ar}</span></span>
            </h1>
            <p className="hero-desc">{hero.description.ar}</p>
            <div className="hero-ctas">
              <Link className="btn-hero" href="/initiatives">
                {ui.heroPrimary.ar}
                <span className="arr" aria-hidden="true">←</span>
              </Link>
              <Link className="text-link" href="/about">{ui.heroSecondary.ar} ←</Link>
            </div>
            <form className="hero-search" action="/library">
              <SearchIcon />
              <input name="q" placeholder={ui.searchPlaceholder.ar} aria-label={ui.searchPlaceholder.ar} />
            </form>
          </div>
          <HeroMap kuwait={hero.kuwaitLabel.ar} kuwaitRole={hero.kuwaitRole.ar} riyadh={hero.riyadhLabel.ar} />
        </div>
      </section>

      <section className="stats" aria-label={ui.statsLabel.ar}>
        <div className="container stats-grid">
          {stats.map((stat) => (
            <div className="stat" key={stat.id}>
              <b className={stat.accent ? "accent" : undefined}>{stat.value}</b>
              <span>{stat.label.ar}</span>
            </div>
          ))}
        </div>
      </section>

      <BoardSection />

      <section className="index-section" id="index">
        <IndexShowcase
          title={index.titleLines[0].ar}
          title2={index.titleLines[1].ar}
          description={index.description.ar}
          status={index.releaseStatus.ar}
          methodology={ui.methodology.ar}
          pillars={index.pillars}
        />
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head" data-reveal>
            <h2 className="sec-title">{ui.gatewayHeading.ar}</h2>
            <p className="sec-aside">{ui.gatewayIntro.ar}</p>
          </div>
          <span className="axis-rule" data-axis aria-hidden="true" />
          <div className="gateway-grid">
            {gateways.map((link) => (
              <Link className="gateway-card" href={link.href} key={link.href} data-reveal>
                <h3>{link.label.ar}</h3>
                <span>{ui.openPage.ar} ←</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="join">
        <div className="container">
          <div className="partner">
            <div className="grain" />
            <div className="partner-inner">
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
                <Link href="/contact">
                  <span>{contact.title.ar}</span>
                  <span aria-hidden="true">←</span>
                </Link>
              </div>
            </div>
          </div>
          <p className="hero-desc" style={{ marginTop: 24 }}>{site.email} · {site.offices.map((office) => office.phone).join(" · ")}</p>
        </div>
      </section>
    </PublicShell>
  );
}
