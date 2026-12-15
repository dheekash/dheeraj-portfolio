"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { ThemeSwitch } from "@/components/common/ThemeSwitch";
import { Logo } from "@/components/common/Logo";
import { CV_PDF, CV_PDF_NAME } from "@/lib/site";

const links = [
  { id: "work", label: "Projects" },
  { id: "lab", label: "Data lab" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/**
 * A plain top bar that stays with the page: name, section links, the CV and
 * the theme toggle. Below 1000px the links move into a menu.
 */
export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  /* Away from home, mark the section the current page belongs to */
  const area = /^\/(projects|work)(\/|$)/.test(pathname)
    ? "work"
    : /^\/(experience|certifications)$/.test(pathname)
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

  /* Active section: whichever one crosses the middle of the screen. */
  useEffect(() => {
    if (!onHome) return;
    const els = ["top", ...links.map((l) => l.id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id === "top" ? "" : hit.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  /* Menu: Escape closes it, and so does widening to the desktop bar. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1000px)");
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
          className="icon-btn nav-menu-btn"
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
              <li key={l.id}><a href={href(l.id)} onClick={() => setOpen(false)}>{l.label}</a></li>
            ))}
            <li><a href={CV_PDF} download={CV_PDF_NAME} onClick={() => setOpen(false)}>Download CV (PDF)</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
