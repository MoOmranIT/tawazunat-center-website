import { Clocks } from "@/components/clocks";
import { MotionRoot } from "@/components/motion-root";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getNavigation, getSite, getUi } from "@/lib/cms";
import Link from "next/link";

export function PublicShell({ children }: { children: React.ReactNode }) {
  const nav = getNavigation();
  const ui = getUi();
  const site = getSite();
  return (
    <>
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
        searchPlaceholder={ui.searchPlaceholder.ar}
      />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
