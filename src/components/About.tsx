import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface AboutSlide {
  icon: string;
  tag: string;
  counter: string;
  title: string;
  desc: string;
  dotLabel: string;
}

const SLIDES: AboutSlide[] = [
  {
    icon: "visibility",
    tag: "01 · Cotonou & Abomey-Calavi",
    counter: "01 / 04",
    title: "Notre approche terrain",
    desc: "Basée au Bénin et active chaque jour à Cotonou et Abomey-Calavi, NGK ELECTRICITY réunit des techniciens qualifiés engagés sur la propreté, la sécurité électrique et la ponctualité.",
    dotLabel: "Slide 1 : Notre approche",
  },
  {
    icon: "track_changes",
    tag: "02 · Dimensionnement sur mesure",
    counter: "02 / 04",
    title: "Notre mission",
    desc: "Dimensionner des installations durables pour villas, immeubles locatifs, commerces et bureaux avec tests d’isolement, protection différentielle et mise à la terre vérifiée.",
    dotLabel: "Slide 2 : Notre mission",
  },
  {
    icon: "check_circle",
    tag: "03 · Conformité NF C 15-100",
    counter: "03 / 04",
    title: "Équipements certifiés",
    desc: "Câbles, disjoncteurs différentiels et parafoudres sélectionnés pour résister aux variations de tension et sécuriser durablement chaque circuit.",
    dotLabel: "Slide 3 : Équipements certifiés",
  },
  {
    icon: "bolt",
    tag: "04 · Contrôle 100% & Terrain 24/7",
    counter: "04 / 04",
    title: "Contrôle & Disponibilité",
    desc: "Vérification systématique de chaque installation avant mise sous tension et intervention rapide 24/7 sur Cotonou et Abomey-Calavi.",
    dotLabel: "Slide 4 : Contrôle 100% & 24/7",
  },
];

interface ArchLetter {
  char: string;
  archClass: string;
  sizeClass: string;
  isCenter?: boolean;
  gapBefore?: boolean;
}

const ARCH_LETTERS: ArchLetter[] = [
  {
    char: "À",
    archClass: "-rotate-6 translate-y-4",
    sizeClass: "text-[clamp(2rem,9.8vw,3.25rem)] sm:text-[88px] lg:text-[124px]",
  },
  {
    char: "P",
    archClass: "-rotate-3 translate-y-1",
    sizeClass: "text-[clamp(2rem,9.8vw,3.25rem)] sm:text-[88px] lg:text-[124px]",
    gapBefore: true,
  },
  {
    char: "R",
    archClass: "rotate-3 -translate-y-3",
    sizeClass: "text-[clamp(2rem,9.8vw,3.25rem)] sm:text-[88px] lg:text-[124px]",
  },
  {
    char: "O",
    archClass: "-rotate-2 -translate-y-6 text-volt-orange",
    sizeClass: "text-[clamp(2.2rem,10.6vw,3.5rem)] sm:text-[94px] lg:text-[132px]",
    isCenter: true,
  },
  {
    char: "P",
    archClass: "rotate-6 -translate-y-3",
    sizeClass: "text-[clamp(2rem,9.8vw,3.25rem)] sm:text-[88px] lg:text-[124px]",
  },
  {
    char: "O",
    archClass: "-rotate-3 translate-y-1",
    sizeClass: "text-[clamp(2rem,9.8vw,3.25rem)] sm:text-[88px] lg:text-[124px]",
  },
  {
    char: "S",
    archClass: "rotate-6 translate-y-4",
    sizeClass: "text-[clamp(2rem,9.8vw,3.25rem)] sm:text-[88px] lg:text-[124px]",
  },
];

export default function About() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [waveActive, setWaveActive] = useState(false);
  const timerRef = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { amount: 0.25, once: false });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !isInView) {
      setWaveActive(false);
      return;
    }

    setWaveActive(false);
    const waveTimer = window.setTimeout(() => {
      setWaveActive(true);
    }, ARCH_LETTERS.length * 80 + 550);

    return () => {
      window.clearTimeout(waveTimer);
    };
  }, [isInView, shouldReduceMotion]);

  const stopAutoSlide = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startAutoSlide = useCallback(() => {
    stopAutoSlide();
    timerRef.current = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 3800);
  }, [stopAutoSlide]);

  useEffect(() => {
    if (!isPaused) {
      startAutoSlide();
    } else {
      stopAutoSlide();
    }
    return stopAutoSlide;
  }, [isPaused, startAutoSlide, stopAutoSlide]);

  const goTo = (index: number) => {
    setCurrentSlide((index + SLIDES.length) % SLIDES.length);
    if (!isPaused) {
      startAutoSlide();
    }
  };

  const active = SLIDES[currentSlide];

  return (
    <section
      ref={sectionRef}
      id="apropos"
      className="relative overflow-hidden bg-dark-surface-container-low text-dark-on-surface py-20 lg:py-28 border-b border-dark-outline-variant"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-8 flex flex-col items-center">
        <h2 className="sr-only font-headline text-headline-lg">
          La rigueur technique au service de votre tranquillité
        </h2>

        {/* Grande typographie cinétique arquée */}
        <div
          role="img"
          aria-label="À PROPOS"
          className="relative w-full max-w-4xl mx-auto pt-4 pb-2 select-none"
        >
          <div className="flex flex-nowrap whitespace-nowrap items-end justify-center gap-0.5 sm:gap-2.5 lg:gap-4 font-display font-extrabold text-light-surface-container-lowest leading-none tracking-tight">
            {ARCH_LETTERS.map((letter, index) => (
              <span
                key={`${letter.char}-${index}`}
                className={letter.gapBefore ? "inline-flex items-end" : "inline-flex"}
                aria-hidden="true"
              >
                {letter.gapBefore && <span className="w-1.5 sm:w-4 shrink-0" />}
                <span className={`${letter.archClass} inline-block`}>
                  {shouldReduceMotion ? (
                    <span className={`${letter.sizeClass} inline-block`}>{letter.char}</span>
                  ) : (
                    <motion.span
                      className="inline-block"
                      initial={{ y: -110, opacity: 0 }}
                      animate={
                        isInView
                          ? { y: 0, opacity: 1 }
                          : { y: -110, opacity: 0 }
                      }
                      transition={
                        isInView
                          ? {
                              type: "spring",
                              stiffness: 320,
                              damping: 14,
                              mass: 0.9,
                              delay: index * 0.08,
                            }
                          : { duration: 0.15 }
                      }
                    >
                      <motion.span
                        className="inline-block"
                        animate={
                          waveActive
                            ? letter.isCenter
                              ? { y: [0, -8, 0], scale: [1, 1.07, 1] }
                              : { y: [0, -8, 0] }
                            : { y: 0, scale: 1 }
                        }
                        transition={
                          waveActive
                            ? {
                                duration: 3,
                                repeat: Infinity,
                                repeatType: "loop",
                                ease: "easeInOut",
                                delay: index * 0.18,
                              }
                            : { duration: 0.2 }
                        }
                      >
                        <motion.span
                          className={`${letter.sizeClass} inline-block cursor-pointer touch-manipulation`}
                          whileHover={
                            letter.isCenter
                              ? { y: -18, scale: 1.08 }
                              : { y: -18, scale: 1.08, color: "#ff7500" }
                          }
                          whileTap={
                            letter.isCenter
                              ? { y: -18, scale: 1.08 }
                              : { y: -18, scale: 1.08, color: "#ff7500" }
                          }
                          transition={{ type: "spring", stiffness: 450, damping: 18 }}
                        >
                          {letter.char}
                        </motion.span>
                      </motion.span>
                    </motion.span>
                  )}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Carte Slide interactive en verre fumé noir */}
        <div className="relative z-10 w-full max-w-xl mt-6 sm:mt-8">
          {/* Formes lumineuses visibles à travers le verre fumé */}
          <div
            aria-hidden="true"
            className="absolute -left-8 -top-6 w-52 h-52 rounded-full bg-volt-orange/55 blur-2xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -right-8 -bottom-4 w-52 h-52 rounded-full bg-volt-neon/45 blur-2xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-24 rounded-full bg-volt-orange/35 -rotate-6 blur-xl pointer-events-none"
          />

          <div
            id="apropos-slide-card"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative overflow-hidden rounded-lg bg-dark-surface-container-lowest/75 backdrop-blur-2xl text-light-surface-container-lowest border border-light-surface-container-lowest/25 ring-1 ring-volt-orange/45 shadow-2xl p-6 sm:p-8 flex flex-col gap-5"
          >
            {/* Reflet spéculaire du verre fumé */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-light-surface-container-lowest/20 via-transparent to-volt-orange/15 pointer-events-none"
            />

            {/* Barre haute : numéro + icône */}
            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-volt-orange text-on-volt-orange flex items-center justify-center shrink-0 shadow-sm">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    {active.icon}
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-volt-neon uppercase">
                  {active.tag}
                </span>
              </div>
              <span className="font-mono text-label-sm text-dark-on-surface-variant">
                {active.counter}
              </span>
            </div>

            {/* Contenu du slide actif */}
            <div className="relative z-10 min-h-[120px] flex flex-col justify-center gap-2 transition-opacity duration-300">
              <h3 className="font-headline text-headline-md text-light-surface-container-lowest">
                {active.title}
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty leading-relaxed">
                {active.desc}
              </p>
            </div>

            {/* Contrôles du slide (points + flèches) */}
            <div className="relative z-10 pt-4 border-t border-light-surface-container-lowest/15 flex items-center justify-between gap-4">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Points clés À propos"
              >
                {SLIDES.map((slide, idx) => {
                  const isActive = idx === currentSlide;
                  return (
                    <button
                      key={slide.title}
                      type="button"
                      role="tab"
                      aria-label={slide.dotLabel}
                      aria-selected={isActive}
                      onClick={() => goTo(idx)}
                      className={
                        isActive
                          ? "h-2 w-6 rounded-full bg-volt-neon transition-all duration-300 cursor-pointer"
                          : "h-2 w-2 rounded-full bg-dark-outline-variant hover:bg-dark-on-surface-variant transition-all duration-300 cursor-pointer"
                      }
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Élément précédent"
                  onClick={() => goTo(currentSlide - 1)}
                  className="w-9 h-9 rounded-full border border-light-surface-container-lowest/25 bg-dark-surface-container-lowest/50 text-light-surface-container-lowest hover:border-volt-neon hover:text-volt-neon flex items-center justify-center transition-colors cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    arrow_back
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Élément suivant"
                  onClick={() => goTo(currentSlide + 1)}
                  className="w-9 h-9 rounded-full border border-light-surface-container-lowest/25 bg-dark-surface-container-lowest/50 text-light-surface-container-lowest hover:border-volt-neon hover:text-volt-neon flex items-center justify-center transition-colors cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* CTA sous la carte slide */}
          <div className="mt-6 flex justify-center">
            <a
              href="#contact"
              className="font-label text-label-lg bg-volt-neon text-on-volt-neon px-6 py-3 rounded-full inline-flex items-center gap-2 hover:-translate-y-0.5 transition-transform shadow-sm"
            >
              <span>Parler à un technicien</span>
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
