"use client";

import Image from "next/image";
import { useState } from "react";

type Domain = {
  id: string;
  num: string;
  title: { ar: string };
  body: { ar: string };
  tags: { ar: string }[];
  image: string;
  imageAlt: { ar: string };
};

export function Areas({ domains, explore }: { domains: Domain[]; explore: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="areas">
      {domains.map((domain, index) => (
        <button type="button" className="area" key={domain.id} aria-pressed={index === active}
          onClick={() => setActive(index)}>
          <Image src={domain.image} alt="" fill sizes="(max-width: 820px) 90vw, 46vw" />
          <span className="latin">{domain.num}{index === active && ` / ${String(domains.length).padStart(2, "0")} · ACTIVE DOMAIN`}</span>
          {index === active ? (
            <span className="area-body">
              <strong>{domain.title.ar}</strong>
              <span>{domain.body.ar}</span>
              <span className="tags">{domain.tags.map((tag) => <span key={tag.ar}>{tag.ar}</span>)}</span>
              <span className="explore">{explore} ←</span>
            </span>
          ) : <span className="vtitle">{domain.title.ar}</span>}
        </button>
      ))}
    </div>
  );
}
