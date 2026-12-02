"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "./Navbar";
import { ScrollProgress } from "@/components/common/ScrollProgress";
import { Logo } from "@/components/common/Logo";
import { BackToTop } from "@/components/common/BackToTop";

/**
 * Small contact bar for phones and tablets (desktop keeps "Let's talk" in
 * the sticky nav). Appears once the hero is passed and steps aside when the
 * contact section itself is on screen.
 */
function MobileContactBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    let contactVisible = false;
    const io = contact
      ? new IntersectionObserver(([e]) => {
          contactVisible = e.isIntersecting;
          update();
        })
      : null;
    function update() {
      setShow(window.scrollY > window.innerHeight * 0.9 && !contactVisible);
    }
    if (contact && io) io.observe(contact);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      io?.disconnect();
    };
  }, []);

  return (
    <div className={`contact-bar glass${show ? " is-shown" : ""}`} aria-hidden={!show}>
      <span className="contact-bar-id">
        <Logo size={32} />
        <span className="contact-bar-text">
          <strong>Dheeraj Kashyap</strong>
          <span>BI &amp; Analytics Engineer</span>
        </span>
      </span>
      <a href="#contact" className="btn btn-primary btn-sm" tabIndex={show ? 0 : -1}>
        Let&rsquo;s talk
      </a>
    </div>
  );
}

export function SiteChrome({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  const pathname = usePathname();
  // The first page paints at once; only later route changes fade in.
  const [firstPath] = useState(pathname);
  const navigated = pathname !== firstPath;


  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      {/* Keyed by route so each page fades in briefly on navigation. */}
      <main key={pathname} id="main-content" tabIndex={-1} className={navigated ? "route-in" : undefined}>
        {children}
      </main>
      {footer}
      <MobileContactBar />
      <BackToTop />
      <ScrollProgress />
    </>
  );
}
