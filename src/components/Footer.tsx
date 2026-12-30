const FOOTER_LOGO_URL = "/images/ngk-logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#0d1b2a] border-t border-[#26364a] pt-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14">
        <div className="flex flex-col gap-4">
          <img
            src={FOOTER_LOGO_URL}
            alt="Logo NGK ELECTRICITY"
            className="h-11 w-auto object-contain self-start"
          />
          <p className="font-body text-body-md text-[#cbd5e1]">
            Installations électriques, dépannage urgent, tableaux et vidéosurveillance à Cotonou
            et Abomey-Calavi.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-title text-title-md text-[#f1f5f9]">Liens utiles</h4>
          <a
            href="#accueil"
            className="font-body text-body-md text-[#cbd5e1] hover:text-volt-neon"
          >
            Accueil
          </a>
          <a
            href="#services"
            className="font-body text-body-md text-[#cbd5e1] hover:text-volt-neon"
          >
            Nos services
          </a>
          <a
            href="#apropos"
            className="font-body text-body-md text-[#cbd5e1] hover:text-volt-neon"
          >
            À propos
          </a>
          <a
            href="#realisations"
            className="font-body text-body-md text-[#cbd5e1] hover:text-volt-neon"
          >
            Réalisations
          </a>
          <a
            href="#contact"
            className="font-body text-body-md text-[#cbd5e1] hover:text-volt-neon"
          >
            Contact
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-title text-title-md text-[#f1f5f9]">Services</h4>
          <span className="font-body text-body-md text-[#cbd5e1]">
            Installation électrique
          </span>
          <span className="font-body text-body-md text-[#cbd5e1]">
            Dépannage électrique
          </span>
          <span className="font-body text-body-md text-[#cbd5e1]">
            Caméras de surveillance
          </span>
          <span className="font-body text-body-md text-[#cbd5e1]">
            Tableaux &amp; Mise aux normes
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-title text-title-md text-[#f1f5f9]">Coordonnées</h4>
          <span className="font-mono text-mono-sm text-[#cbd5e1] tabular-nums">
            +229 01 91 25 49 71
          </span>
          <a
            href="https://wa.me/2290194350827"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-mono-sm text-[#cbd5e1] hover:text-volt-neon"
          >
            WhatsApp : +229 01 94 35 08 27
          </a>
          <span className="font-mono text-mono-sm text-[#cbd5e1]">
            nicolasgk171@gmail.com
          </span>
          <span className="font-body text-body-md text-[#cbd5e1]">
            Cotonou &amp; Abomey-Calavi, Bénin
          </span>
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://wa.me/2290194350827"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp NGK ELECTRICITY +229 01 94 35 08 27"
              className="w-10 h-10 rounded-sm bg-[#15263b] border border-[#34465e] flex items-center justify-center text-[#22c55e] hover:border-volt-neon"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                chat
              </span>
            </a>
            <a
              href="#contact"
              aria-label="Facebook NGK ELECTRICITY"
              className="w-10 h-10 rounded-sm bg-[#15263b] border border-[#34465e] flex items-center justify-center text-[#f1f5f9] hover:border-volt-neon"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                public
              </span>
            </a>
          </div>
        </div>
      </div>
      <div className="bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5">
          <p className="font-body text-body-sm text-light-on-surface-variant text-center">
            © {new Date().getFullYear()} NGK ELECTRICITY. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
