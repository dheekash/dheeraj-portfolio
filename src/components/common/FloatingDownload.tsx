/*
 * From Uiverse.io by vinodjangid07 - https://uiverse.io/vinodjangid07/wonderful-squid-57
 * MIT License, Copyright (c) vinodjangid07 (Vinod Jangid)
 *
 * The round download button, floating in the corner of every page.
 * A link, not a button, because it downloads a file. Styles: ".uv-dl" in globals.css.
 *
 * Where the page itself shows a "Download CV" pill (the home page's contact block),
 * the floating button steps aside while that pill is on screen, so two controls for
 * one action never compete (Von Restorff effect). An observer watches the pill; there
 * is no scroll listener. Hidden, it is out of the tab order too, and the pill is there.
 * The hidden state is an inline style, so it travels with this component's own code.
 */
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CV_PDF, CV_PDF_NAME } from "@/lib/site";

export function FloatingDownload() {
  const pathname = usePathname();
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const twins = document.querySelectorAll<HTMLElement>("a.uv-pill[download]");
    if (!twins.length) return;
    const inView = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      }
      setCovered(inView.size > 0);
    }, { threshold: 0.6 });
    twins.forEach((el) => io.observe(el));
    /* Leaving the page puts the button back, so the next page starts with it showing. */
    return () => {
      io.disconnect();
      setCovered(false);
    };
  }, [pathname]);

  const stepAside = covered
    ? { opacity: 0, visibility: "hidden" as const, pointerEvents: "none" as const }
    : undefined;

  return (
    <a className="uv-dl" style={stepAside} data-covered={covered || undefined} href={CV_PDF} download={CV_PDF_NAME} aria-label="Download CV (PDF)">
      <svg className="uv-dl-icon" viewBox="0 0 384 512" height="1em" aria-hidden focusable="false">
        <path d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
      </svg>
      <span className="uv-dl-label" aria-hidden>CV</span>
      <span className="uv-dl-tip" aria-hidden>Download CV</span>
    </a>
  );
}
