"use client";

import { useEffect } from "react";

export type NavDir = "forward" | "back";

export function setNavDirection(dir: NavDir) {
  document.documentElement.dataset.nav = dir;
}

// Remembers which way the next navigation goes, for the page slide.
// Tapping into something is "forward" unless the link says otherwise
// (data-nav="back" — the bottom tabs set it by position); the browser's
// own back/forward and the in-app back button are "back".
export function NavDirection() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      setNavDirection(link.dataset.nav === "back" ? "back" : "forward");
    }
    function onSubmit() {
      setNavDirection("forward");
    }
    function onPopState() {
      setNavDirection("back");
    }
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  return null;
}
