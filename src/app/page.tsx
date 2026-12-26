import { Partnership } from "@/components/partnership";
import { HeroSearch } from "@/components/search-expand";
import Link from "next/link";
import { BoardSection } from "@/components/board-section";
import { ContentSlider } from "@/components/content-slider";
import { HashRedirect } from "@/components/hash-redirect";
import { HeroHeading } from "@/components/hero-heading";
import { HeroMap } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { StatsMarquee } from "@/components/stats-marquee";
import { getHero, getIndexProgram, getMedia, getNews, getSite, getStats, getUi } from "@/lib/cms";
import { breadcrumbSchema, organizationSchema, personSchemas } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getSite().seo);

export default function HomePage() {
  const ui = getUi();
  const hero = getHero();
  const index = getIndexProgram();
  const stats = getStats();
  const news = getNews();
  const media = getMedia();

  return (
    <PublicShell>
      <HashRedirect />
      <JsonLd data={[organizationSchema(), ...personSchemas(), breadcrumbSchema([{ name: "الرئيسية", path: "/" }])]} />
      <section className="hero" id="top">
        <div className="container hero-layout">
          <div>
            <HeroHeading line1={hero.line1.ar} line2={hero.line2.ar} />
            <p className="hero-desc">{hero.description.ar}</p>
            <div className="hero-ctas">
              <Link className="btn-hero" href="/initiatives">
                {ui.heroPrimary.ar}
                <span className="arr" aria-hidden="true">←</span>
              </Link>
              <Link className="text-link" href="/about">{ui.heroSecondary.ar} ←</Link>
            </div>
            <HeroSearch placeholder={ui.searchPlaceholder.ar} />
          </div>
          <HeroMap kuwait={hero.kuwaitLabel.ar} kuwaitRole={hero.kuwaitRole.ar} riyadh={hero.riyadhLabel.ar} />
        </div>
      </section>

      <StatsMarquee stats={stats} label={ui.statsLabel.ar} />

      <BoardSection />

      <section className="section home-news">
        <div className="container">
          <ContentSlider
            variant="news"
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
              meta: item.dateLabel.ar,
            }))}
          />
        </div>
      </section>

      <section className="section home-visuals">
        <div className="container">
          <ContentSlider
            variant="media"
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
            <span className="kicker">{index.releaseStatus.ar}</span>
            <h2 className="sec-title">مؤشر توازنات السنوي</h2>
            <p className="hero-desc">إصدار بحثي دوري بمنهجية معلنة. الإصدار الأول قريباً، والأرقام المعروضة تمثيل منهجي توضيحي.</p>
            <Link className="text-link" href="/tawazunat-index">استكشف المؤشر ←</Link>
          </div>
          <ol>{index.pillars.map((pillar) => (
            <li key={pillar.id}><span className="latin">{pillar.num}</span>{pillar.title.ar}</li>
          ))}</ol>
        </div>
      </section>

      <section className="section" id="join">
        <div className="container">
          <Partnership />
        </div>
      </section>
    </PublicShell>
  );
}
