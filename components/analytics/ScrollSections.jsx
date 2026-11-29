"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

const SECTION_IDS = ["top", "services", "about", "day", "difference", "contact"];

/**
 * Fires `scroll_depth_section` once per section when it crosses the vertical middle of the
 * viewport (works for sections taller than the screen, unlike a 50% area threshold).
 */
export default function ScrollSections() {
  useEffect(() => {
    const seen = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (!entry.isIntersecting || seen.has(id)) return;
          seen.add(id);
          track("scroll_depth_section", { section_id: id });
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return null;
}
