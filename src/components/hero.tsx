"use client";

import { PeninsulaMap } from "@/components/peninsula-map";

export function HeroMap({
  kuwait,
  kuwaitRole,
  riyadh,
}: {
  kuwait: string;
  kuwaitRole: string;
  riyadh: string;
}) {
  return <PeninsulaMap kuwait={kuwait} kuwaitRole={kuwaitRole} riyadh={riyadh} />;
}
