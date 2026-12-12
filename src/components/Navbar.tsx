import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", id: "top" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "internships" },
  { name: "Education", id: "education" },
  { name: "Projects", id: "projects" },
  { name: "Research", id: "publications" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("top");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navLinks.map(({ id }) => document.getElementById(id)).reverse();
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const readingLine = (header.current?.offsetHeight ?? 68) + Math.min(120, window.innerHeight * .17);
      const current = sections.find((section) => section && section.getBoundingClientRect().top <= readingLine);
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActiveSection(atEnd ? "contact" : current?.id ?? "top");
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    };

    if (window.location.hash || window.scrollY > 0) scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, []);

  return (
    <header ref={header} className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <nav
        className="site-container relative"
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape" && isMobileMenuOpen) {
            setIsMobileMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className="flex h-[var(--header-height)] items-center justify-between gap-5">
          <a href="#top" onClick={() => setIsMobileMenuOpen(false)} className="inline-flex min-h-11 shrink-0 items-center gap-3 rounded-md font-semibold" aria-label="Sohaib Chine, home">
            <span className="grid h-9 w-9 place-items-center rounded-md border border-primary/40 bg-primary/10 font-mono text-xs text-primary" aria-hidden="true">SC</span>
            <span>Sohaib Chine</span>
          </a>
          <ul className="hidden items-center lg:flex">
            {navLinks.map(({ id, name }) => (
              <li key={id}>
                <a className="nav-link" href={`#${id}`} aria-current={activeSection === id ? "location" : undefined}>
                  {name}
                  {id === "contact" && <ArrowUpRight aria-hidden="true" className="ml-1 h-4 w-4" />}
                </a>
              </li>
            ))}
          </ul>
          <button
            ref={menuButton}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md border border-border text-foreground transition-colors hover:border-primary lg:hidden"
            aria-label={isMobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                if (!event.repeat) setIsMobileMenuOpen((open) => !open);
              }
            }}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            {isMobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <ul id="mobile-navigation" hidden={!isMobileMenuOpen} className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto border-b border-border bg-background px-5 py-3 shadow-xl sm:px-8 lg:px-12 lg:hidden">
          {navLinks.map(({ id, name }) => (
            <li key={id}>
              <a
                className="nav-link"
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
