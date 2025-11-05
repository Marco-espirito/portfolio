import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Ombre au scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`tw-sticky tw-top-0 tw-z-50 tw-backdrop-blur 
                  tw-border-b tw-border-white/10 tw-transition
                  ${scrolled ? "tw-bg-[#0b1620]/70" : "tw-bg-transparent"}`}
    >
      <div className="tw-mx-auto tw-max-w-6xl tw-px-4">
        <nav className="tw-flex tw-h-16 tw-items-center tw-justify-between">
          {/* Logo */}
          <a href="#" className="tw-flex tw-items-center tw-gap-2">
            <span className="tw-h-8 tw-w-8 tw-rounded-xl"
              style={{ background: "linear-gradient(135deg, rgba(34,211,238,.9), rgba(59,130,246,.9))" }}
              aria-hidden
            />
            <span className="tw-text-white/80 tw-font-medium">Portfolio</span>
          </a>

          {/* Liens desktop */}
          <ul className="tw-hidden md:tw-flex tw-items-center tw-gap-6 tw-text-white/70">
            <li><a className="tw-hover:tw-text-white" href="#projects">Projets</a></li>
            <li><a className="tw-hover:tw-text-white" href="#skills">Compétences</a></li>
            <li><a className="tw-hover:tw-text-white" href="#certs">Certifications</a></li>
            <li><a className="tw-hover:tw-text-white" href="#contact">Contact</a></li>
            <li>
              <a href="/cv.pdf"
                 className="tw-rounded-xl tw-bg-white/10 tw-px-4 tw-py-2 tw-border tw-border-white/10 hover:tw-bg-white/20">
                Télécharger le CV
              </a>
            </li>
          </ul>

          {/* Bouton burger */}
          <button
            onClick={() => setOpen(v => !v)}
            className="md:tw-hidden tw-inline-flex tw-items-center tw-justify-center tw-rounded-xl tw-p-2 
                       tw-border tw-border-white/10 tw-text-white/80 hover:tw-bg-white/10"
            aria-expanded={open}
            aria-label="Ouvrir la navigation"
          >
            {/* Icône burger / close */}
            {!open ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="tw-pointer-events-none">
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="tw-pointer-events-none">
                <path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            )}
          </button>
        </nav>

        {/* Menu mobile */}
        <div
          className={`md:tw-hidden tw-overflow-hidden tw-origin-top tw-transition-[max-height,opacity] 
                     ${open ? "tw-max-h-96 tw-opacity-100" : "tw-max-h-0 tw-opacity-0"}`}
        >
          <ul className="tw-flex tw-flex-col tw-gap-2 tw-pb-4 tw-text-white/80">
            {[
              ["Projets", "#projects"],
              ["Compétences", "#skills"],
              ["Certifications", "#certs"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href}
                   onClick={() => setOpen(false)}
                   className="tw-block tw-rounded-xl tw-px-3 tw-py-2 hover:tw-bg-white/10 hover:tw-text-white">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href="/cv.pdf"
                 className="tw-block tw-rounded-xl tw-border tw-border-white/10 tw-bg-white/10 tw-px-3 tw-py-2 
                            hover:tw-bg-white/20">
                Télécharger le CV
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
