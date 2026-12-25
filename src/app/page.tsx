import Link from "next/link";
import { BoardSection } from "@/components/board-section";
import { ContentSlider } from "@/components/content-slider";
import { HashRedirect } from "@/components/hash-redirect";
import { HeroMap } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { SearchExpand } from "@/components/search-expand";
import { StatsMarquee } from "@/components/stats-marquee";
import { getContact, getHero, getMedia, getNews, getSite, getStats, getUi } from "@/lib/cms";
import { breadcrumbSchema, organizationSchema, personSchemas } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getSite().seo);

export default function HomePage() {
  const site = getSite();
  const ui = getUi();
  const hero = getHero();
  const stats = getStats();
  const contact = getContact();
  const news = getNews();
  const media = getMedia();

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
            <div className="hero-search-wrap">
              <SearchExpand placeholder={ui.searchPlaceholder.ar} />
            </div>
          </div>
          <HeroMap kuwait={hero.kuwaitLabel.ar} kuwaitRole={hero.kuwaitRole.ar} riyadh={hero.riyadhLabel.ar} />
        </div>
      </section>

      <StatsMarquee stats={stats} label={ui.statsLabel.ar} />

      <BoardSection />

      <section className="section">
        <div className="container home-sliders">
          <ContentSlider
            label="الأخبار والفعاليات"
            listingHref="/news"
            listingLabel={ui.allNews.ar}
            items={news.items.map((item) => ({
              href: `/news/${item.slug}`,
              title: item.title.ar,
              summary: item.summary.ar,
              image: item.image,
              imageAlt: item.imageAlt.ar,
              kicker: item.category.ar,
            }))}
          />
          <ContentSlider
            label="المكتبة المرئية"
            listingHref="/visuals"
            listingLabel={ui.allMedia.ar}
            items={media.items.map((item) => ({
              href: `/visuals/${item.slug}`,
              title: item.title.ar,
              summary: item.subtitle.ar,
              image: item.image,
              imageAlt: item.imageAlt.ar,
              kicker: item.durationLabel.ar,
            }))}
          />
        </div>
      </section>

      <section className="section section-tint" id="index-hook">
        <div className="container index-hook">
          <div>
            <span className="kicker">مؤشر توازنات</span>
            <h2 className="sec-title">مؤشر توازنات السنوي</h2>
            <p className="hero-desc">إصدار بحثي دوري بمنهجية معلنة. الإصدار الأول قريباً، والأرقام المعروضة تمثيل منهجي توضيحي.</p>
          </div>
          <Link className="btn" href="/tawazunat-index">استكشف المؤشر ←</Link>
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
