import { useEffect, useRef, useState } from "react";
import About from "./components/About";
import Commitments from "./components/Commitments";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Realisations from "./components/Realisations";
import Services from "./components/Services";

const HERO_LOGO_URL = "/images/ngk-logo.png";
const HERO_ELECTRICIAN_URL = "/images/hero-technicien.png";

const navItems = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "À propos", href: "#apropos" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Contact", href: "#contact" },
];

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <section
      id="accueil"
      className="relative z-20 overflow-x-clip bg-dark-surface-container-lowest min-h-[760px] lg:min-h-[820px] flex flex-col justify-between pb-10"
    >
      {/* Halos ambiants subtils */}
      <div
        aria-hidden="true"
        className="absolute -left-32 top-1/4 w-[480px] h-[480px] rounded-full bg-volt-orange/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 w-[520px] h-[420px] rounded-full bg-volt-neon/5 blur-3xl pointer-events-none"
      />

      {/* Floating Navbar inside Hero */}
      <header
        ref={headerRef}
        className="relative z-40 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-4 sm:pt-6"
      >
        <div className="flex items-center justify-between gap-4 sm:gap-6">
          {/* Brand on top-left */}
          <a
            href="#accueil"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center shrink-0 min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-volt-neon rounded-sm"
          >
            <img
              src={HERO_LOGO_URL}
              alt="NGK ELECTRICITY"
              className="h-12 sm:h-14 lg:h-16 w-auto max-w-[200px] sm:max-w-none object-contain"
            />
          </a>

          {/* Frosted Pill Navbar on top-right */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-1 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md px-2 py-1.5 border border-light-surface-container-lowest/50 shadow-sm"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 rounded-full font-label text-label-lg text-light-on-surface whitespace-nowrap hover:bg-light-surface-container-lowest/70 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-1 px-5 py-2 rounded-full bg-volt-neon text-on-volt-neon font-label text-label-lg whitespace-nowrap transition-transform duration-state-change ease-state-change hover:-translate-y-0.5"
            >
              Devis gratuit
            </a>
          </nav>

          {/* Mobile & Tablet toggle */}
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden shrink-0 inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md text-light-on-surface border border-light-surface-container-lowest/50 shadow-sm cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-volt-neon"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>

        {menuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden absolute left-4 right-4 sm:left-6 sm:right-6 top-full mt-3 z-50 rounded-md bg-light-surface-container-lowest/95 backdrop-blur-md border border-light-outline-variant px-4 py-3 sm:px-5 sm:py-4 shadow-xl"
          >
            <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
              {navItems.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`min-h-[44px] px-3 py-2.5 rounded-sm flex items-center font-label text-label-lg transition-colors hover:bg-light-surface-container-low ${
                    idx === 0 ? "text-light-primary" : "text-light-on-surface"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-volt-neon text-on-volt-neon font-label text-label-lg"
              >
                Devis gratuit
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Split Content */}
      <div className="relative z-20 flex-1 w-full max-w-7xl mx-auto px-6 lg:px-10 pt-10 lg:pt-12 pb-4 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 lg:gap-12 items-center">
        {/* Colonne gauche : Typographie monumentale + CTAs + Repères */}
        <div className="md:col-span-6 flex flex-col gap-6">
          <div className="ngk-hero-in inline-flex items-center gap-2.5 self-start px-3.5 py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant">
            <span className="w-2 h-2 rounded-full bg-volt-orange shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-sm text-dark-on-surface uppercase tracking-wider">
              Cotonou &amp; Abomey-Calavi · 24/7
            </span>
          </div>

          <h1 className="ngk-hero-in ngk-delay-1 font-display text-display-lg-mobile md:text-display-lg text-light-surface-container-lowest text-balance">
            Puissance fiable. <span className="text-volt-orange">Équipe certifiée.</span>
          </h1>

          <p className="ngk-hero-in ngk-delay-2 font-body text-body-lg text-dark-on-surface-variant text-pretty max-w-xl">
            Installations électriques résidentielles et commerciales, tableaux triphasés,
            vidéosurveillance et dépannage rapide sur le terrain.
          </p>

          {/* Dual CTA */}
          <div className="ngk-hero-in ngk-delay-3 flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#services"
              className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-volt-neon text-on-volt-neon font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 shadow-sm"
            >
              <span>Découvrir nos services</span>
              <span className="w-8 h-8 rounded-full bg-dark-surface-container-lowest text-volt-neon flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  north_east
                </span>
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-dark-surface-container border border-dark-outline-variant text-light-surface-container-lowest font-label text-label-lg hover:border-volt-neon hover:text-volt-neon transition-colors"
            >
              <span>Demander un devis</span>
            </a>
          </div>

          {/* Repères chiffrés */}
          <div className="ngk-hero-in ngk-delay-3 grid grid-cols-3 gap-4 pt-6 mt-2 border-t border-dark-outline-variant/70">
            <div>
              <p className="font-headline text-headline-md text-light-surface-container-lowest">
                &lt; 45 min
              </p>
              <p className="font-body text-label-sm text-dark-on-surface-variant mt-0.5">
                Dépannage urgent
              </p>
            </div>
            <div>
              <p className="font-headline text-headline-md text-volt-neon">100%</p>
              <p className="font-body text-label-sm text-dark-on-surface-variant mt-0.5">
                Tests d&#39;isolement
              </p>
            </div>
            <div>
              <p className="font-headline text-headline-md text-light-surface-container-lowest">
                24/7
              </p>
              <p className="font-body text-label-sm text-dark-on-surface-variant mt-0.5">
                Astreinte terrain
              </p>
            </div>
          </div>

        </div>
        <div className="md:col-span-6 relative flex justify-center md:justify-end items-end md:self-end -mb-16 md:-mb-24">
          <div className="relative w-full max-w-[640px] md:w-[112%] md:max-w-none md:-mr-6 flex items-end justify-center">
            <img
              src={HERO_ELECTRICIAN_URL}
              alt="Technicien électricien NGK ELECTRICITY"
              width={715}
              height={997}
              fetchPriority="high"
              className="relative z-10 w-full h-auto object-contain object-bottom select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <Realisations />
        <Commitments />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
