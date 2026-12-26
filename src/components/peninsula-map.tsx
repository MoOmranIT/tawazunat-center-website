"use client";

import { MapLens } from "@/components/map-lens";
import { peninsulaMapSvg } from "@/components/map-markup";

export function PeninsulaMap({
  kuwait,
  kuwaitRole,
  riyadh,
}: {
  kuwait: string;
  kuwaitRole: string;
  riyadh: string;
}) {
  return (
    <div className="map-stage peninsula-map">
      <div className="map-plane">
        <div dangerouslySetInnerHTML={{ __html: peninsulaMapSvg }} />
        <MapLens />
        <div className="map-card map-kwt">{kuwait} <span>· {kuwaitRole}</span></div>
        <div className="map-card map-ruh">{riyadh}</div>
      </div>
    </div>
  );
}
