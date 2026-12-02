import { Navbar } from "./Navbar";

/** The frame every page shares: skip link, navigation, content, footer. */
export function SiteChrome({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>{children}</main>
      {footer}
    </>
  );
}
