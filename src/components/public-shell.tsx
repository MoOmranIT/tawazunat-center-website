import { MotionRoot } from "@/components/motion-root";
import { RevealRoot } from "@/components/reveal-root";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getNavigation, getUi } from "@/lib/cms";

export function PublicShell({ children }: { children: React.ReactNode }) {
  const nav = getNavigation();
  const ui = getUi();
  return (
    <>
      <MotionRoot />
      <RevealRoot />
      <SiteHeader
        links={[...nav.header, { href: "/contact", label: { ar: "التواصل", en: "Contact" } }]}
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
