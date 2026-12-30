import { useCallback, useEffect, useRef, useState } from "react";

interface ProjectItem {
  location: string;
  title: string;
  desc: string;
  img: string;
  alt: string;
  orbitLabel: string;
  widthClass: string;
  heightClass: string;
  initialTransform: string;
}

const publicImage = (fileName: string) =>
  `${import.meta.env.BASE_URL}images/${encodeURIComponent(fileName)}`;

const PROJECTS: ProjectItem[] = [
  {
    location: "Akpakpa, Cotonou",
    title: "Tableau triphasé & repérage",
    desc: "Remplacement complet d’un coffret de distribution avec protection différentielle et parafoudre pour un immeuble de bureaux.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.32 (3).jpeg"),
    alt: "Tableau triphasé câblé à Akpakpa, Cotonou",
    orbitLabel: "Afficher Tableau triphasé à Akpakpa",
    widthClass: "w-[170px]",
    heightClass: "h-[120px]",
    initialTransform: "translate3d(345px, -60px, 0)",
  },
  {
    location: "Abomey-Calavi",
    title: "Vidéosurveillance résidentielle",
    desc: "Déploiement de 6 caméras extérieures vision nocturne avec enregistreur sécurisé et accès mobile en temps réel.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.32 (5).jpeg"),
    alt: "Vidéosurveillance résidentielle à Abomey-Calavi",
    orbitLabel: "Afficher Vidéosurveillance à Abomey-Calavi",
    widthClass: "w-[175px]",
    heightClass: "h-[122px]",
    initialTransform: "translate3d(219px, 102px, 0)",
  },
  {
    location: "Fidjrossè, Cotonou",
    title: "Installation complète & LED",
    desc: "Réseau encastré, éclairage architectural basse consommation et appareillage complet pour une villa contemporaine.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.33 (2).jpeg"),
    alt: "Éclairage architectural et appareillage à Fidjrossè",
    orbitLabel: "Afficher Éclairage architectural à Fidjrossè",
    widthClass: "w-[170px]",
    heightClass: "h-[125px]",
    initialTransform: "translate3d(-85px, 165px, 0)",
  },
  {
    location: "Haie Vive, Cotonou",
    title: "Éclairage architectural & bureaux",
    desc: "Distribution électrique tertiaire, lignes dédiées climatisation et éclairage d’ambiance haute efficacité.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.33 (1).jpeg"),
    alt: "Installation complète à Haie Vive, Cotonou",
    orbitLabel: "Afficher Installation complète à Haie Vive",
    widthClass: "w-[175px]",
    heightClass: "h-[120px]",
    initialTransform: "translate3d(-394px, 102px, 0)",
  },
  {
    location: "Ganhi, Cotonou",
    title: "Mise aux normes & sécurisation",
    desc: "Audit complet d’un réseau commercial, reprise de mise à la terre et installation de protections différentielles.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.32 (1).jpeg"),
    alt: "Mise aux normes et dépannage à Ganhi, Cotonou",
    orbitLabel: "Afficher Mise aux normes à Ganhi",
    widthClass: "w-[165px]",
    heightClass: "h-[125px]",
    initialTransform: "translate3d(-515px, -60px, 0)",
  },
  {
    location: "Godomey",
    title: "Coffret de protection & parafoudre",
    desc: "Sécurisation complète de l’alimentation principale contre les surtensions et équilibrage des phases.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.32 (4).jpeg"),
    alt: "Coffret de distribution et parafoudre à Godomey",
    orbitLabel: "Afficher Coffret de protection à Godomey",
    widthClass: "w-[175px]",
    heightClass: "h-[120px]",
    initialTransform: "translate3d(-394px, -222px, 0)",
  },
  {
    location: "Cadjèhoun, Cotonou",
    title: "Sécurité périmétrique villa",
    desc: "Câblage dissimulé et caméras haute définition pour une couverture continue jour et nuit.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.33.jpeg"),
    alt: "Caméras extérieures vision nocturne à Cadjèhoun",
    orbitLabel: "Afficher Sécurité villa à Cadjèhoun",
    widthClass: "w-[170px]",
    heightClass: "h-[120px]",
    initialTransform: "translate3d(-85px, -285px, 0)",
  },
  {
    location: "Les Cocotiers, Cotonou",
    title: "Mise en lumière façade & jardin",
    desc: "Circuits extérieurs étanches IP65 avec programmation crépusculaire et luminaires LED durables.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.32.jpeg"),
    alt: "Éclairage architectural aux Cocotiers, Cotonou",
    orbitLabel: "Afficher Éclairage façade aux Cocotiers",
    widthClass: "w-[175px]",
    heightClass: "h-[122px]",
    initialTransform: "translate3d(219px, -222px, 0)",
  },
];

export default function Realisations() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const constellationRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isFocusedRef = useRef(false);
  const angleOffsetRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);

  const isFocused = selectedIndex !== null;
  isFocusedRef.current = isFocused;

  const positionOrbitItems = useCallback((offset: number) => {
    const container = constellationRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const rx = Math.min(435, Math.max(280, rect.width * 0.36));
    const ry = 225;
    const count = PROJECTS.length;

    for (let i = 0; i < count; i++) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const angle = offset + (i * (Math.PI * 2)) / count;
      const w = el.offsetWidth || 170;
      const h = el.offsetHeight || 120;
      const x = Math.cos(angle) * rx - w / 2;
      const y = Math.sin(angle) * ry - h / 2;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }
  }, []);

  useEffect(() => {
    positionOrbitItems(angleOffsetRef.current);

    const handleResize = () => {
      positionOrbitItems(angleOffsetRef.current);
    };
    window.addEventListener("resize", handleResize);

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionPreference.matches;

    let rafId = 0;
    const tick = (ts: number) => {
      if (lastTimeRef.current !== null && !reduceMotion && !isFocusedRef.current) {
        const dt = Math.min(48, ts - lastTimeRef.current);
        angleOffsetRef.current += dt * 0.00028;
        positionOrbitItems(angleOffsetRef.current);
      }
      lastTimeRef.current = ts;
      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMotionPreferenceChange = () => {
      reduceMotion = motionPreference.matches;
      lastTimeRef.current = null;
      if (reduceMotion && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!reduceMotion && !rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (!reduceMotion) {
      rafId = window.requestAnimationFrame(tick);
    }
    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      window.removeEventListener("resize", handleResize);
      motionPreference.removeEventListener("change", handleMotionPreferenceChange);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [positionOrbitItems]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const timeoutId = window.setTimeout(() => setSelectedIndex(null), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [selectedIndex]);

  useEffect(() => {
    if (!isFocused) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + PROJECTS.length) % PROJECTS.length
        );
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % PROJECTS.length));
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isFocused]);

  const activeProject = selectedIndex !== null ? PROJECTS[selectedIndex] : PROJECTS[0];

  return (
    <section
      id="realisations"
      className="relative overflow-hidden bg-light-surface-container-lowest text-light-on-surface py-20 lg:py-24 border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* En-tête mobile/tablette */}
        <div className="lg:hidden text-center max-w-xl mx-auto mb-10 flex flex-col items-center gap-3">
          <span className="font-label text-label-sm text-copper-accent uppercase">
            Nos réalisations
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Des chantiers propres et durables
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Tableaux triphasés, vidéosurveillance et éclairage architectural à Cotonou et
            Abomey-Calavi.
          </p>
        </div>

        {/* Grille mobile/tablette */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:hidden">
          {PROJECTS.slice(0, 6).map((project, idx) => (
            <button
              key={project.location}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative aspect-[4/3] rounded-md overflow-hidden border border-light-outline-variant shadow-sm focus:outline-none focus:ring-2 focus:ring-volt-orange cursor-pointer"
            >
              <img
                src={project.img}
                alt={project.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>

        {/* Orbite circulaire Desktop */}
        <div
          ref={constellationRef}
          id="rea-constellation"
          className="hidden lg:block relative h-[640px] w-full"
        >
          {/* Anneau orbital discret en arrière-plan */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[880px] h-[460px] rounded-full border border-dashed border-light-outline-variant/60"
          />

          {/* Centre éditorial dégagé */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
            <div className="pointer-events-auto max-w-md text-center px-8 py-7 rounded-lg bg-light-surface-container-lowest/90 backdrop-blur-md flex flex-col items-center gap-3">
              <span className="font-label text-label-sm text-copper-accent uppercase">
                Nos réalisations
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance leading-tight">
                Des chantiers propres et durables
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Tableaux triphasés, vidéosurveillance et éclairage architectural. Cliquez sur une
                photo pour l&#39;afficher devant.
              </p>
              <a
                href="#contact"
                className="mt-2 font-label text-label-lg bg-volt-neon text-on-volt-neon px-5 py-2.5 rounded-full inline-flex items-center gap-2 hover:-translate-y-0.5 transition-transform shadow-sm"
              >
                <span>Discuter de votre projet</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>

          {/* 8 photos en orbite circulaire */}
          {PROJECTS.map((project, idx) => (
            <div
              key={project.location}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={`absolute left-1/2 top-1/2 z-10 hover:z-30 transition-opacity duration-300 ${
                isFocused ? "opacity-35" : ""
              }`}
              style={{ transform: project.initialTransform }}
            >
              <button
                type="button"
                aria-label={project.orbitLabel}
                onClick={() => setSelectedIndex(idx)}
                className={`group ${project.widthClass} ${project.heightClass} rounded-md overflow-hidden border border-light-outline-variant bg-dark-surface-container-lowest shadow-lg hover:scale-105 hover:shadow-2xl hover:border-volt-orange transition-all duration-300 cursor-pointer block`}
              >
                <img
                  src={project.img}
                  alt={project.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            </div>
          ))}
        </div>

        {/* Backdrop & carte moyenne mise en avant au clic */}
        {isFocused && (
          <div
            aria-hidden="true"
            onClick={() => setSelectedIndex(null)}
            className="fixed lg:absolute inset-0 z-30 bg-light-surface-container-lowest/45 backdrop-blur-[2px] rounded-lg transition-opacity duration-300"
          />
        )}

        <div
          role="dialog"
          aria-modal={isFocused}
          aria-labelledby="rea-modal-title"
          aria-hidden={!isFocused}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedIndex(null);
            }
          }}
          className={`transition-all duration-300 ease-out fixed lg:absolute inset-0 z-40 flex items-center justify-center p-4 ${
            isFocused
              ? "pointer-events-auto opacity-100 scale-100"
              : "pointer-events-none opacity-0 scale-75"
          }`}
        >
          <div className="w-full max-w-md rounded-xl overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-2xl flex flex-col">
            <div className="relative aspect-[16/10] w-full bg-dark-surface-container-lowest overflow-hidden">
              <img
                src={activeProject.img}
                alt={activeProject.alt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                aria-label="Revenir à l'orbite"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-light-surface-container-lowest/90 backdrop-blur-md border border-light-outline-variant text-light-on-surface hover:border-volt-orange hover:text-copper-accent flex items-center justify-center transition-colors cursor-pointer shadow-sm"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-copper-accent uppercase">
                  {activeProject.location}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Chantier précédent"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + PROJECTS.length) % PROJECTS.length
                      )
                    }
                    className="w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-volt-orange hover:text-copper-accent flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_back
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label="Chantier suivant"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % PROJECTS.length
                      )
                    }
                    className="w-8 h-8 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-volt-orange hover:text-copper-accent flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
              <h3 id="rea-modal-title" className="font-headline text-title-lg text-light-on-surface">
                {activeProject.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {activeProject.desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
