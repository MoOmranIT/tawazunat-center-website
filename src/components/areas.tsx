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
      {domains.map((domain, index) => {
        const open = index === active;
        return (
          <button
            key={domain.id}
            type="button"
            className={`area ${open ? "area-open" : "area-strip"}`}
            onClick={() => setActive(index)}
            aria-pressed={open}
          >
            <Image className="photo-grade" src={domain.image} alt={domain.imageAlt.ar} fill sizes="(max-width: 1100px) 100vw, 40vw" />
            <span className="shade" />
            <span className="area-body">
              <span className="latin">{domain.num}</span>
              {open ? (
                <span>
                  <h3>{domain.title.ar}</h3>
                  <p>{domain.body.ar}</p>
                  {domain.tags.length ? (
                    <span className="tags">
                      {domain.tags.map((tag) => (
                        <span key={tag.ar}>{tag.ar}</span>
                      ))}
                    </span>
                  ) : null}
                  <span className="btn" style={{ marginTop: 8 }}>{explore}</span>
                </span>
              ) : (
                <span className="vtitle">{domain.title.ar}</span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
