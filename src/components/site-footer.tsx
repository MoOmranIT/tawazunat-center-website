import { FooterNav } from "@/components/footer-nav";
import { Logo } from "@/components/logo";
import { getFooter, getNavigation, getSite, getUi } from "@/lib/cms";

export function SiteFooter() {
  const site = getSite();
  const nav = getNavigation();
  const footer = getFooter();
  const ui = getUi();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo tone="white" width={280} />
          <p style={{ marginTop: 16, maxWidth: 340, lineHeight: 1.85 }}>{footer.blurb.ar}</p>
        </div>
        <div>
          <h2>المركز</h2>
          <FooterNav links={nav.footerCenter} />
        </div>
        <div>
          <h2>المعرفة والرصد</h2>
          <FooterNav links={nav.footerKnowledge} />
        </div>
        <div>
          <h2>التواصل والمكاتب</h2>
          <ul>
            {site.offices.map((office) => (
              <li key={office.id}>{office.city.ar} · <a className="latin" href={`tel:${office.phone.replace(/\s/g, "")}`}>{office.phone}</a></li>
            ))}
            <li><a className="latin" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li className="latin">{site.websiteLabel}</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>{ui.copyright.ar}</span>
        <span>{ui.footerNote.ar}</span>
      </div>
    </footer>
  );
}
