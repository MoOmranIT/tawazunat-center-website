import Link from "next/link";
import { PublicShell } from "@/components/public-shell";
import { getSite, getUi } from "@/lib/cms";

export const metadata = {
  title: "English edition | Tawazunat",
  robots: { index: false, follow: true },
};

export default function EnglishStubPage() {
  const site = getSite();
  const ui = getUi();
  return (
    <PublicShell>
      <section className="section">
        <div className="container">
          <h1 className="sec-title">{ui.englishSoon.ar}</h1>
          <p className="hero-desc">{site.description.en}</p>
          <p><Link className="btn" href="/">العودة إلى النسخة العربية</Link></p>
        </div>
      </section>
    </PublicShell>
  );
}
