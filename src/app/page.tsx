import Link from "next/link";
import Image from "next/image";
import { Areas } from "@/components/areas";
import { Clocks } from "@/components/clocks";
import { HeroMap } from "@/components/hero";
import { IndexShowcase } from "@/components/index-showcase";
import { JournalCover } from "@/components/journal-cover";
import { JsonLd } from "@/components/json-ld";
import { LibraryBrowser } from "@/components/library-browser";
import { MediaPanel } from "@/components/media-panel";
import { MotionRoot } from "@/components/motion-root";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  getAbout,
  getContact,
  getFaqs,
  getHero,
  getIndexProgram,
  getInitiatives,
  getInitiativesPage,
  getJournal,
  getLeadership,
  getLibrary,
  getMedia,
  getNavigation,
  getNews,
  getSite,
  getStats,
  getUi,
} from "@/lib/cms";
import { homeGraph } from "@/lib/schema";
import { metadataFromSeo } from "@/lib/seo";

export const metadata = metadataFromSeo(getSite().seo);

export default function HomePage() {
  const site = getSite();
  const nav = getNavigation();
  const ui = getUi();
  const hero = getHero();
  const stats = getStats();
  const leaders = getLeadership();
  const about = getAbout();
  const initiatives = getInitiatives();
  const initiativesPage = getInitiativesPage();
  const index = getIndexProgram();
  const journal = getJournal();
  const library = getLibrary();
  const media = getMedia();
  const news = getNews();
  const contact = getContact();
  const faqs = getFaqs();
  const featuredNews = news.items.find((item) => item.featured) ?? news.items[0];
  const otherNews = news.items.filter((item) => item.slug !== featuredNews.slug);

  return (
    <>
      <JsonLd data={homeGraph()} />
      <MotionRoot />
      <Link className="skip-link" href="#main">{ui.skip.ar}</Link>
      <div className="utility">
        <div className="grain" />
        <div className="container">
          <span>{site.utilityLine.ar}</span>
          <div className="utility-center">
            <span className="utility-tag">{site.announcementTag.ar}</span>
            <span>{site.announcement.ar}</span>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Clocks />
            <Link className="lang-link" href="/en">EN</Link>
          </div>
        </div>
      </div>
      <SiteHeader
        links={nav.header}
        cta={ui.partnershipCta.ar}
        lightLabel={ui.themeLight.ar}
        darkLabel={ui.themeDark.ar}
        menuLabel={ui.menu.ar}
      />

      <main id="main">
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
                <Link className="btn-hero" href="#initiatives">
                  {ui.heroPrimary.ar}
                  <span className="arr" aria-hidden="true">←</span>
                </Link>
                <Link className="text-link" href="#about">{ui.heroSecondary.ar} ←</Link>
              </div>
              <form className="hero-search" action="/#library">
                <span aria-hidden="true">⌕</span>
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

        <section className="section section-tint" id="words">
          <div className="container">
            <div className="sec-head" data-reveal>
              <h2 className="sec-title">{ui.leadershipHeading.ar}</h2>
            </div>
            <div className="trustees">
              {leaders.map((person) => (
                <article className="trustee" key={person.id} data-reveal>
                  <Image src={person.image} alt={person.imageAlt.ar} width={168} height={210} />
                  <div>
                    <span className={`role${person.slug.includes("shatha") ? " vice" : ""}`}>{person.role.ar}</span>
                    <blockquote className="quote">
                      {person.quoteLead.ar}
                      <strong>{person.quoteStrong.ar}</strong>
                      {person.quoteTail.ar}
                    </blockquote>
                    <div className="trustee-foot">
                      <div>
                        <div className="person">{person.title.ar}</div>
                        <div className="bio">{person.bio.ar}</div>
                      </div>
                      <Link className="text-link" href="/faq">{ui.readFull.ar} ←</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <div className="sec-head" data-reveal>
              <h2 className="sec-title">{about.title.ar}</h2>
              <p className="sec-aside">{about.aside.ar}</p>
            </div>
            <div className="about-intro">
              <div>
                <span className="kicker">{about.kicker.ar}</span>
                <h3>
                  {about.headingLines[0].ar}
                  <br />
                  {about.headingLines[1].ar}
                </h3>
              </div>
              <div className="prose">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph.ar}>{paragraph.ar}</p>
                ))}
              </div>
            </div>
            <div className="vm-grid">
              <article className="vm-card vm-vision" data-reveal>
                <div className="meta-row latin"><span>01</span><span>VISION</span></div>
                <h3>{about.vision.title.ar}</h3>
                <p>{about.vision.body.ar}</p>
              </article>
              <article className="vm-card vm-mission" data-reveal>
                <div className="meta-row latin"><span>02</span><span>MISSION</span></div>
                <h3>{about.mission.title.ar}</h3>
                <p>{about.mission.body.ar}</p>
              </article>
            </div>
            <div className="subhead">
              <h3>{ui.valuesHeading.ar}</h3>
              <p>{about.valuesIntro.ar}</p>
            </div>
            <div className="values">
              {about.values.map((value) => (
                <article className={`value${value.num === "05" ? " value-wide" : ""}`} key={value.id}>
                  <span className="num latin">{value.num}</span>
                  <h4>{value.title.ar}</h4>
                  <p>{value.body.ar}</p>
                </article>
              ))}
            </div>
            <div className="subhead" style={{ marginTop: 72 }}>
              <div>
                <h3>{ui.domainsHeading.ar}</h3>
                <p style={{ marginTop: 8 }}>{about.domainsNote.ar}</p>
              </div>
              <p>{about.domainsIntro.ar}</p>
            </div>
            <Areas domains={about.domains} explore={ui.exploreDomain.ar} />
          </div>
        </section>

        <section className="section" id="initiatives">
          <div className="container">
            <div className="sec-head" data-reveal>
              <h2 className="sec-title">{initiativesPage.title.ar}</h2>
              <Link className="btn-ghost" href="/initiatives">{ui.allInitiatives.ar} ←</Link>
            </div>
            <div className="init-grid">
              {initiatives.map((item) => (
                <Link className={`initiative${item.featured ? " featured" : ""}`} href={`/initiatives/${item.slug}`} key={item.id}>
                  <Image src={item.image} alt={item.imageAlt.ar} width={640} height={360} />
                  <span className="pad">
                    <span className="top"><span className="num latin">{item.number}{item.featured ? " · FLAGSHIP" : ""}</span><span>↙</span></span>
                    <span>
                      <h3>{item.title.ar}</h3>
                      <p>{item.summary.ar}</p>
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="index-section" id="index">
          <IndexShowcase
            title={index.titleLines[0].ar}
            title2={index.titleLines[1].ar}
            description={index.description.ar}
            status={index.releaseStatus.ar}
            note={index.illustrativeNote.ar}
            methodology={ui.methodology.ar}
            pillars={index.pillars}
            metrics={index.metrics}
          />
        </section>

        <section className="section journal-sec" id="journal">
          <div className="container journal-wrap">
            <div data-reveal>
              <p className="kicker latin">{ui.journalKicker.ar}</p>
              <h2>
                {journal.titleLines[0].ar}
                <span>{journal.titleLines[1].ar}</span>
              </h2>
              <p className="hero-desc">{journal.summary.ar}</p>
              <div className="journal-steps">
                {journal.steps.map((step) => (
                  <div key={step.id}>
                    <span>{step.en}</span>
                    <b>{step.title.ar}</b>
                  </div>
                ))}
              </div>
              <div className="hero-ctas">
                <Link className="btn" href="/journal">{ui.submitPaper.ar} ←</Link>
              </div>
            </div>
            <JournalCover line1={journal.titleLines[0].ar} line2={journal.titleLines[1].ar} vol={journal.issue.label} />
          </div>
        </section>

        <section className="section" id="library">
          <div className="container">
            <div className="sec-head" data-reveal>
              <h2 className="sec-title">{library.page.title.ar}</h2>
              <Link className="btn-ghost" href="/library">{ui.allLibrary.ar} ←</Link>
            </div>
            <LibraryBrowser categories={library.categories} items={library.items} />
            <div className="shelves">
              {library.shelves.map((shelf) => (
                <article className="shelf" key={shelf.id}>
                  <span className="kicker-en latin">{shelf.kicker}</span>
                  <h3>{shelf.title.ar}</h3>
                  <p>{shelf.body.ar}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="media">
          <div className="container">
            <MediaPanel
              title={media.page.title.ar}
              liveLabel={media.page.liveLabel.ar}
              allLabel={ui.allMedia.ar}
              items={media.items}
              actions={media.page.actions.map((item) => item.ar)}
            />
          </div>
        </section>

        <section className="section" id="news">
          <div className="container">
            <div className="sec-head" data-reveal>
              <h2 className="sec-title">{news.page.title.ar}</h2>
              <Link className="btn-ghost" href="/news">{ui.allNews.ar} ←</Link>
            </div>
            <div className="news-grid">
              <article className="news-feat">
                <Image src={featuredNews.image} alt={featuredNews.imageAlt.ar} fill sizes="50vw" />
                <span className="shade" />
                <div className="body">
                  <span className="news-pill">{featuredNews.category.ar}</span>
                  <h3>{featuredNews.title.ar}</h3>
                  <p>{featuredNews.summary.ar}</p>
                  <time dateTime={featuredNews.date}>{featuredNews.dateLabel.ar}</time>
                  <div style={{ marginTop: 12 }}><Link href={`/news/${featuredNews.slug}`}>{ui.eventDetails.ar} ←</Link></div>
                </div>
              </article>
              <div className="news-list">
                {otherNews.map((item) => (
                  <article className="news-row" key={item.id}>
                    <Image src={item.image} alt={item.imageAlt.ar} width={150} height={112} />
                    <div>
                      <span className="news-pill light">{item.category.ar}</span>
                      <h3>{item.title.ar}</h3>
                      <p>{item.summary.ar}</p>
                      <time dateTime={item.date}>{item.dateLabel.ar}</time>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container">
            <div className="contact-head">
              <h2 className="sec-title">{contact.title.ar}</h2>
              <p>{contact.intro.ar}</p>
            </div>
            <div className="contact-bar">
              <div><span>{ui.websiteLabel.ar}</span><b className="latin">{site.websiteLabel}</b></div>
              <div><span>{ui.emailLabel.ar}</span><b className="latin">{site.email}</b></div>
              {site.offices.map((office) => (
                <div key={office.id}><span>{office.label.ar}</span><b className="latin" dir="ltr">{office.phone}</b></div>
              ))}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Link className="btn" href="#join">{ui.joinMembership.ar} ←</Link>
                <Link className="btn-ghost" href="#join">{ui.partnershipCta.ar}</Link>
              </div>
            </div>

            <div className="partner" id="join">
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
                  {contact.paths.map((path) => (
                    <a key={path.id} href={`mailto:${site.email}`}>
                      <span>{path.label.ar}</span>
                      <span aria-hidden="true">←</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="faq-list" style={{ marginTop: 48 }}>
              <h2 className="sec-title" style={{ fontSize: 32, marginBottom: 16 }}>{ui.faqHeading.ar}</h2>
              {faqs.map((item) => (
                <article className="faq-item" key={item.id}>
                  <h3>{item.question.ar}</h3>
                  <p>{item.answer.ar}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
