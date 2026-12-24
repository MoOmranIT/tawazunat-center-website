"use client";

import { useEffect, useState } from "react";

function stamp(timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone,
  }).format(new Date());
}

export function Clocks() {
  const [now, setNow] = useState({ kwt: "--:--", ruh: "--:--" });
  useEffect(() => {
    const tick = () => setNow({ kwt: stamp("Asia/Kuwait"), ruh: stamp("Asia/Riyadh") });
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="clocks latin">
      KWT {now.kwt} <span>|</span> RUH {now.ruh}
    </div>
  );
}
