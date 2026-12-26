import Link from "next/link";
import { getContact } from "@/lib/cms";

export function Partnership() {
  const contact = getContact();
  const destinations: Record<string, string> = {
    org: "/contact?type=partnership#inquiry",
    researchers: "/initiatives/fellowship",
    media: "/contact#inquiry",
  };

  return (
    <aside className="partner" id="partnership">
      <svg viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M0 ${32 + i * 7} C480 ${32 + i * 4} 620 ${242 + i * 3} 1000 ${198 + i * 5} L1000 260 H0Z`} />
        ))}
      </svg>
      <div className="partner-inner">
        <div>
          <p className="latin">PARTNERSHIP</p>
          <h2>{contact.partnershipTitle.ar}<br />{contact.partnershipTitle2.ar}</h2>
        </div>
        <div className="partner-actions">
          {contact.paths.map((path) => (
            <Link href={destinations[path.id] ?? "/contact"} key={path.id}>
              {path.label.ar}<span aria-hidden="true">←</span>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
