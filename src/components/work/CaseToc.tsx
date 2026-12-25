"use client";

import { useEffect, useState } from "react";

/**
 * The case study's list of sections. Marks the one being read with
 * aria-current="location": the last section whose top has passed a line
 * 30% down the window. An observer watches a one-pixel band at that line,
 * so it speaks only when a section crosses it, with no scroll listener.
 * When the footer comes fully into view the page has bottomed out, and the
 * last section still on screen is marked, so short final sections light up.
 */
export function CaseToc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items.map((b) => document.getElementById(b.id)).filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;
    const foot = document.querySelector<HTMLElement>(".foot");
    const update = () => {
      const line = window.innerHeight * 0.3;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = sections[0].id;
      for (const el of sections) if (el.getBoundingClientRect().top <= line) current = el.id;
      if (atBottom) {
        const visible = sections.filter((el) => el.getBoundingClientRect().top < window.innerHeight);
        if (visible.length) current = visible[visible.length - 1].id;
      }
      setActive(current);
    };
    let band: IntersectionObserver | undefined;
    const observe = () => {
      band?.disconnect();
      const line = Math.round(window.innerHeight * 0.3);
      band = new IntersectionObserver(update, { rootMargin: `-${line}px 0px ${line - window.innerHeight}px 0px`, threshold: [0, 1] });
      sections.forEach((el) => band!.observe(el));
      update();
    };
    const bottom = new IntersectionObserver(update, { threshold: [1] });
    if (foot) bottom.observe(foot);
    observe();
    window.addEventListener("resize", observe);
    return () => {
      band?.disconnect();
      bottom.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [items]);

  return (
    <nav className="toc" aria-label="On this page">
      <ol>
        {items.map((b) => (
          <li key={b.id}>
            <a href={`#${b.id}`} aria-current={active === b.id ? "location" : undefined}>{b.title}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
