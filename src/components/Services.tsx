import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface ServiceItem {
  key: string;
  num: string;
  tag: string;
  title: string;
  shortTitle: string;
  desc: string;
  img: string;
  alt: string;
}

const publicImage = (fileName: string) =>
  `${import.meta.env.BASE_URL}images/${encodeURIComponent(fileName)}`;

const SERVICES: ServiceItem[] = [
  {
    key: "installation",
    num: "01",
    tag: "01 · Neuf & Rénovation",
    title: "Installation électrique",
    shortTitle: "Installation",
    desc: "Câblage complet pour villas, immeubles, bureaux et locaux commerciaux : prises, éclairage architectural, circuits spécialisés et mise à la terre conforme.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.32 (2).jpeg"),
    alt: "Installation électrique complète par NGK ELECTRICITY",
  },
  {
    key: "depannage",
    num: "02",
    tag: "02 · Intervention rapide",
    title: "Dépannage électrique",
    shortTitle: "Dépannage 24/7",
    desc: "Diagnostic précis et réparation rapide de pannes : coupure de courant, court-circuit, disjoncteur défectueux ou surcharge sur votre réseau.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.32 (1).jpeg"),
    alt: "Technicien NGK ELECTRICITY en intervention de dépannage",
  },
  {
    key: "cameras",
    num: "03",
    tag: "03 · Vidéosurveillance",
    title: "Installation de caméras de surveillance",
    shortTitle: "Vidéosurveillance",
    desc: "Pose et configuration de caméras HD/IP intérieures et extérieures avec accès à distance sur smartphone pour sécuriser vos sites.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.32 (5).jpeg"),
    alt: "Système de vidéosurveillance installé par NGK ELECTRICITY",
  },
  {
    key: "maintenance",
    num: "04",
    tag: "04 · Préventif & Curatif",
    title: "Maintenance électrique",
    shortTitle: "Maintenance",
    desc: "Contrôle préventif, resserrage des borniers, vérification d’isolement et suivi régulier pour entreprises, commerces et résidences.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.31.jpeg"),
    alt: "Maintenance et contrôle des installations électriques",
  },
  {
    key: "tableaux",
    num: "05",
    tag: "05 · Mono & Triphasé",
    title: "Installation de tableaux électriques",
    shortTitle: "Tableaux",
    desc: "Montage et câblage soigné de tableaux monophasés et triphasés avec différentiels, parafoudres et étiquetage clair des circuits.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.33 (2).jpeg"),
    alt: "Tableau électrique câblé par NGK ELECTRICITY",
  },
  {
    key: "normes",
    num: "06",
    tag: "06 · Conformité totale",
    title: "Mise aux normes des installations",
    shortTitle: "Mise aux normes",
    desc: "Audit complet des réseaux vétustes, remplacement des protections obsolètes et sécurisation contre les risques d’incendie et d’électrocution.",
    img: publicImage("WhatsApp Image 2026-12-30 at 12.43.32.jpeg"),
    alt: "Mise aux normes et sécurisation de tableau électrique",
  },
];

const SLIDE_TRANSITION = {
  duration: 0.5,
  ease: [0.22, 1, 0.36, 1] as const,
};

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();
  const timerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const stopCycle = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startCycle = useCallback(() => {
    stopCycle();
    if (shouldReduceMotion) return;
    timerRef.current = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    }, 4000);
  }, [stopCycle, shouldReduceMotion]);

  useEffect(() => {
    if (!shouldReduceMotion) {
      startCycle();
    } else {
      stopCycle();
    }
    return stopCycle;
  }, [shouldReduceMotion, startCycle, stopCycle]);

  const goToRelative = (step: number) => {
    setDirection(step >= 0 ? 1 : -1);
    setActiveIndex((prev) => (prev + step + SERVICES.length) % SERVICES.length);
    startCycle();
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      goToRelative(dx < 0 ? 1 : -1);
    }
  };

  const currentService = SERVICES[activeIndex];
  const nextService = SERVICES[(activeIndex + 1) % SERVICES.length];

  const transition = shouldReduceMotion ? { duration: 0 } : SLIDE_TRANSITION;
  const enterOffset = shouldReduceMotion ? 0 : direction * 20;
  const exitOffset = shouldReduceMotion ? 0 : -direction * 20;

  return (
    <section
      id="services"
      className="relative z-10 bg-light-surface-container-lowest py-16 lg:py-24 border-b border-light-outline-variant overflow-x-clip"
    >
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="max-w-7xl mx-auto px-6 lg:px-8 touch-pan-y"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Colonne gauche : Titre en haut + Détail du service actif en bas */}
          <div className="lg:col-span-6 flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-sm text-copper-accent uppercase">
                Nos expertises
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Des services électriques pensés pour la durée
              </h2>
            </div>

            {/* Bloc détail du service actif */}
            <div
              id="service-detail-panel"
              role="tabpanel"
              className="flex flex-col sm:flex-row items-start gap-6"
            >
              <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-md overflow-hidden shrink-0 bg-light-surface-container-low border border-light-outline-variant">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={`detail-img-${currentService.key}`}
                    src={currentService.img}
                    alt={currentService.alt}
                    initial={{ opacity: 0, x: enterOffset }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: exitOffset }}
                    transition={transition}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>

              <div className="flex flex-col items-start gap-2.5 flex-1">
                <motion.div
                  key={`detail-text-${currentService.key}`}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={transition}
                  className="flex flex-col items-start gap-2.5 w-full"
                >
                  <div className="w-full flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm text-copper-accent uppercase">
                      {currentService.tag}
                    </span>
                  </div>

                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {currentService.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {currentService.desc}
                  </p>
                </motion.div>

                <a
                  href="#contact"
                  className="mt-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-volt-neon text-on-volt-neon font-label text-label-lg hover:bg-volt-orange hover:text-on-volt-orange transition-colors duration-state-change ease-state-change"
                >
                  <span>Demander un devis</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Colonne droite : 2 grandes cartes photo décalées */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-5 items-start pt-6 lg:pt-0">
            {/* Carte 1 (décalée vers le bas) */}
            <div className="relative mt-12 sm:mt-16">
              <button
                type="button"
                aria-pressed="true"
                onClick={startCycle}
                className="group relative w-full h-72 sm:h-80 lg:h-96 rounded-md overflow-hidden border-2 border-volt-orange bg-dark-surface-container-lowest flex flex-col justify-end text-left transition-all duration-state-change ease-state-change shadow-md cursor-pointer"
              >
                <AnimatePresence initial={false}>
                  <motion.img
                    key={`primary-img-${currentService.key}`}
                    src={currentService.img}
                    alt={currentService.alt}
                    initial={{ opacity: 0, x: enterOffset }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: exitOffset }}
                    transition={transition}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-10 bg-gradient-to-t from-dark-surface-container-lowest/95 via-dark-surface-container-lowest/75 to-transparent"
                />
                <span
                  className="absolute top-3 right-3 z-20 w-2.5 h-2.5 rounded-full bg-volt-neon"
                  aria-hidden="true"
                />
                <motion.div
                  key={`primary-copy-${currentService.key}`}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={transition}
                  className="relative z-20 p-4 flex flex-col gap-0.5"
                >
                  <span className="font-mono text-label-sm text-volt-neon">
                    {currentService.num}
                  </span>
                  <span className="font-headline text-title-md text-light-surface-container-lowest">
                    {currentService.shortTitle}
                  </span>
                </motion.div>
              </button>
            </div>

            {/* Carte 2 (plus haute à droite, service suivant cliquable) */}
            <button
              type="button"
              aria-pressed="false"
              onClick={() => goToRelative(1)}
              className="group relative w-full h-80 sm:h-96 lg:h-[420px] rounded-md overflow-hidden border-2 border-light-outline-variant bg-dark-surface-container-lowest flex flex-col justify-end text-left transition-all duration-state-change ease-state-change hover:border-light-on-surface cursor-pointer"
            >
              <AnimatePresence initial={false}>
                <motion.img
                  key={`secondary-img-${nextService.key}`}
                  src={nextService.img}
                  alt={nextService.alt}
                  initial={{ opacity: 0, x: enterOffset }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: exitOffset }}
                  transition={transition}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="absolute inset-0 z-10 bg-gradient-to-t from-dark-surface-container-lowest/95 via-dark-surface-container-lowest/75 to-transparent"
              />
              <motion.div
                key={`secondary-copy-${nextService.key}`}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={transition}
                className="relative z-20 p-4 flex flex-col gap-0.5"
              >
                <span className="font-mono text-label-sm text-dark-tertiary">
                  {nextService.num}
                </span>
                <span className="font-headline text-title-md text-light-surface-container-lowest">
                  {nextService.shortTitle}
                </span>
              </motion.div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
