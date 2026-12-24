"use client";

import { useEffect } from "react";

const HASH_ROUTES: Record<string, string> = {
  "#words": "/#board",
  "#about": "/about",
  "#initiatives": "/initiatives",
  "#index": "/tawazunat-index",
  "#journal": "/initiatives#journal",
  "#library": "/library",
  "#media": "/visuals",
  "#news": "/news",
  "#contact": "/contact",
  "#join": "/contact?type=partnership",
};

export function HashRedirect() {
  useEffect(() => {
    const destination = HASH_ROUTES[window.location.hash];
    if (destination) window.location.replace(destination);
  }, []);
  return null;
}
