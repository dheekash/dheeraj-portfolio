"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { ThemeSwitch } from "@/components/common/ThemeSwitch";
import { Logo } from "@/components/common/Logo";
import { CV_PDF, CV_PDF_NAME } from "@/lib/site";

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
 * A plain top bar that stays with the page: name, section links, the CV and
 * the theme toggle. Below 1024px the links move into a menu.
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

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (!onHome) return;
    const sections = links.filter(l => l.id !== "lab").map(l => document.getElementById(l.id));
    const mark = () => {
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= 100).pop();
      setActive(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
        ? "contact" : current?.id ?? "");
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    return () => {
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", mark);
    };
  }, [onHome]);

  /* Menu: Escape closes it, and so does widening to the desktop bar. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); menuButton.current?.focus(); } };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header className={scrolled || open ? "nav is-scrolled" : "nav"}>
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
          <a href={CV_PDF} download={CV_PDF_NAME} className="nav-cv"><Download aria-hidden className="inline-icon" />Download CV</a>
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
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
      </div>

      {open && (
        <nav id="nav-menu" className="nav-menu" aria-label="Menu">
          <ul className="wrap">
            {links.map((l) => (
              <li key={l.id}><a href={href(l.id)} aria-current={(onHome ? active : area) === l.id ? "true" : undefined} onClick={() => setOpen(false)}>{l.label}</a></li>
            ))}
            <li><a href={CV_PDF} download={CV_PDF_NAME} onClick={() => setOpen(false)}>Download CV (PDF)</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
