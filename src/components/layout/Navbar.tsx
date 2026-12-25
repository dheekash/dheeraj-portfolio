"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeSwitch } from "@/components/common/ThemeSwitch";
import { Logo } from "@/components/common/Logo";
import { MenuIcon } from "@/components/common/MenuIcon";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "lab", label: "Data Lab" },
  { id: "contact", label: "Contact" },
];

/**
 * A plain top bar that stays with the page: name, section links and the
 * theme toggle. Below 1024px the links move into a menu.
 */
export function Navbar() {
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const onHome = pathname === "/";
  const href = (id: string) => id === "lab" ? "/lab" : (onHome ? `#${id}` : `/#${id}`);
  /* Away from home, mark the section the current page belongs to */
  const area = /^\/(projects|work)(\/|$)/.test(pathname)
    ? "work"
    : /^\/(experience|certifications|lab)$/.test(pathname)
      ? pathname.slice(1)
      : "";

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  /* The section being read is the last one whose top has passed the line just under the bar.
     An observer watches a one-pixel band at that line, so it speaks only when a section
     crosses it; no scroll listener. The footer coming fully into view means the page has
     bottomed out, which counts as Contact. */
  useEffect(() => {
    if (!onHome) return;
    const sections = links.filter(l => l.id !== "lab").map(l => document.getElementById(l.id));
    const watched = [document.getElementById("top"), ...sections].filter((el): el is HTMLElement => !!el);
    const foot = document.querySelector<HTMLElement>(".foot");
    const mark = () => {
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= 100).pop();
      setActive(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
        ? "contact" : current?.id ?? "");
    };
    let band: IntersectionObserver | undefined;
    const observe = () => {
      band?.disconnect();
      band = new IntersectionObserver(mark, { rootMargin: `-100px 0px ${100 - window.innerHeight}px 0px`, threshold: [0, 1] });
      watched.forEach(el => band!.observe(el));
      mark();
    };
    const bottom = new IntersectionObserver(mark, { threshold: [1] });
    if (foot) bottom.observe(foot);
    observe();
    window.addEventListener("resize", observe);
    return () => {
      band?.disconnect();
      bottom.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [onHome]);

  /* Menu: Escape closes it, and so does widening to the desktop bar. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); menuButton.current?.focus(); } };
    const mq = window.matchMedia("(min-width: 1140px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href={onHome ? "#top" : "/"} className="brand">
          <Logo size={26} />
          <span className="brand-name">Dheeraj Kashyap</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map((l) => (
            <a key={l.id} href={href(l.id)} aria-current={(onHome ? active : area) === l.id ? "true" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>

        <ThemeSwitch />
        <button
          type="button"
          ref={menuButton} className="icon-btn nav-menu-btn"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <MenuIcon />
        </button>
      </div>

      {open && (
        <nav id="nav-menu" className="nav-menu" aria-label="Menu">
          <ul className="wrap">
            {links.map((l) => (
              <li key={l.id}><a href={href(l.id)} aria-current={(onHome ? active : area) === l.id ? "true" : undefined} onClick={() => setOpen(false)}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
      )}
      {/* How far down the page you are (Goal-gradient effect); filled by a scroll-driven animation in the CSS */}
      <div className="read-progress" aria-hidden="true"><span /></div>
    </header>
  );
}
