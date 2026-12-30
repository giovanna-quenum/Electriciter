import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";

const publicImage = (fileName: string) =>
  `${import.meta.env.BASE_URL}images/${encodeURIComponent(fileName)}`;

const BG_IMAGE_URL = publicImage("WhatsApp Image 2026-12-30 at 12.43.33 (1).jpeg");

interface CommitmentItem {
  num: string;
  title: string;
  desc: string;
}

const COMMITMENTS: CommitmentItem[] = [
  {
    num: "01",
    title: "Qualité du travail",
    desc: "Finitions soignées, câblage ordonné et composants sélectionnés pour durer.",
  },
  {
    num: "02",
    title: "Sécurité",
    desc: "Respect des normes, mise à la terre vérifiée et protection différentielle systématique.",
  },
  {
    num: "03",
    title: "Disponibilité",
    desc: "Déplacement rapide à Cotonou et Abomey-Calavi pour vos urgences et chantiers.",
  },
  {
    num: "04",
    title: "Devis avant travaux",
    desc: "Chiffrage détaillé et transparent validé ensemble avant le démarrage de l'intervention.",
  },
];

export default function Commitments() {
  const [activeIdx, setActiveIdx] = useState(1);
  const [activationCount, setActivationCount] = useState(0);
  const [sideOffset, setSideOffset] = useState(265);
  const shouldReduceMotion = useReducedMotion();
  const timerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const updateOffset = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setSideOffset(Math.min(54, Math.max(28, Math.round(w * 0.11))));
      } else if (w < 768) {
        setSideOffset(180);
      } else {
        setSideOffset(265);
      }
    };

    updateOffset();
    window.addEventListener("resize", updateOffset);
    return () => window.removeEventListener("resize", updateOffset);
  }, []);

  const activateCard = useCallback((nextIndex: number) => {
    const normalized = (nextIndex + COMMITMENTS.length) % COMMITMENTS.length;
    setActiveIdx(normalized);
    setActivationCount((c) => c + 1);
  }, []);

  const stopAutoPlay = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startAutoPlay = useCallback(() => {
    stopAutoPlay();
    if (shouldReduceMotion) return;
    timerRef.current = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % COMMITMENTS.length);
      setActivationCount((c) => c + 1);
    }, 4000);
  }, [stopAutoPlay, shouldReduceMotion]);

  useEffect(() => {
    if (!shouldReduceMotion) {
      startAutoPlay();
    } else {
      stopAutoPlay();
    }
    return stopAutoPlay;
  }, [shouldReduceMotion, startAutoPlay, stopAutoPlay]);

  const handleCardClick = (index: number) => {
    activateCard(index);
    startAutoPlay();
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
      if (dx < 0) {
        activateCard(activeIdx + 1);
      } else {
        activateCard(activeIdx - 1);
      }
      startAutoPlay();
    }
  };

  return (
    <section
      id="engagements"
      className="relative overflow-hidden bg-dark-surface-container-lowest py-20 lg:py-28 border-b border-dark-outline-variant"
    >
      <img
        src={BG_IMAGE_URL}
        alt="Installation électrique architecturale réalisée par NGK ELECTRICITY"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-dark-surface-container-lowest/95 via-dark-surface-container-lowest/85 to-dark-surface-container-lowest/95"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14 flex flex-col items-center gap-3">
          <span className="font-label text-label-sm text-dark-tertiary uppercase">
            Nos engagements
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
            Pourquoi choisir NGK ELECTRICITY ?
          </h2>
          <p className="font-body text-body-lg text-dark-on-surface-variant italic text-pretty">
            Une seule équipe : vous confiez vos travaux, nous sécurisons et garantissons chaque
            installation.
          </p>
        </div>

        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative h-[305px] sm:h-[325px] max-w-5xl mx-auto flex items-center justify-center touch-pan-y"
        >
          {COMMITMENTS.map((item, i) => {
            let diff = i - activeIdx;
            if (diff < -1) diff += COMMITMENTS.length;
            if (diff > 2) diff -= COMMITMENTS.length;

            const isActive = diff === 0;
            const tx =
              diff === 0 ? 0 : diff === -1 ? -sideOffset : diff === 1 ? sideOffset : 0;
            const sc = diff === 0 ? 1.08 : Math.abs(diff) === 1 ? 0.92 : 0.84;
            const rot = diff === 0 ? 0 : diff === -1 ? -4 : diff === 1 ? 4 : 0;
            const zIndex = diff === 0 ? 30 : Math.abs(diff) === 1 ? 20 : 10;
            const opacity = diff === 0 ? 1 : Math.abs(diff) === 1 ? 0.78 : 0.7;

            const cardKey = isActive ? `active-${activationCount}` : "inactive";

            return (
              <motion.button
                key={item.num}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCardClick(i)}
                style={{ zIndex }}
                initial={false}
                animate={{
                  x: tx,
                  scale: sc,
                  rotate: rot,
                  opacity,
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : isActive
                      ? {
                          type: "spring",
                          duration: 0.6,
                          bounce: 0.28,
                        }
                      : {
                          duration: 0.5,
                          ease: [0.22, 1, 0.36, 1],
                        }
                }
                className={
                  isActive
                    ? "group absolute w-[256px] sm:w-[290px] h-[265px] p-6 rounded-md border border-volt-neon bg-dark-surface-container-lowest flex flex-col items-center justify-center text-center gap-3 shadow-2xl cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-volt-neon"
                    : "group absolute w-[248px] sm:w-[280px] h-[250px] p-6 rounded-md border border-dark-outline-variant bg-dark-surface-container-lowest flex flex-col items-center justify-center text-center gap-3 shadow-xl cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-volt-neon"
                }
              >
                {/* Dégradé vert apparaissant progressivement de haut en bas */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-md"
                >
                  <motion.span
                    key={`grad-${cardKey}`}
                    className="block w-full h-full bg-gradient-to-b from-volt-neon/20 via-dark-surface-container to-dark-surface-container-lowest origin-top"
                    initial={
                      shouldReduceMotion
                        ? { opacity: isActive ? 1 : 0, scaleY: 1 }
                        : isActive
                          ? { opacity: 0, scaleY: 0 }
                          : false
                    }
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scaleY: isActive ? 1 : 0,
                    }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : isActive
                          ? { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                          : { duration: 0.35, ease: "easeOut" }
                    }
                  />
                </span>

                {/* Lueur jaune citron pulsant autour du contour */}
                {isActive && (
                  <motion.span
                    key={`glow-${activationCount}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-md"
                    animate={
                      shouldReduceMotion
                        ? {
                            boxShadow: "0 0 18px 0 rgba(232, 255, 0, 0.28)",
                          }
                        : {
                            boxShadow: [
                              "0 0 0 0 rgba(232, 255, 0, 0.22), 0 0 16px 0 rgba(232, 255, 0, 0.28)",
                              "0 0 0 2px rgba(232, 255, 0, 0.4), 0 0 30px 6px rgba(232, 255, 0, 0.48)",
                              "0 0 0 0 rgba(232, 255, 0, 0.22), 0 0 16px 0 rgba(232, 255, 0, 0.28)",
                            ],
                          }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 2.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                    }
                  />
                )}

                {/* Contenu avec apparition séquentielle (titre -> texte -> numéro) */}
                <motion.h3
                  key={`title-${cardKey}`}
                  initial={
                    isActive && !shouldReduceMotion
                      ? { opacity: 0, y: 12 }
                      : false
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    shouldReduceMotion || !isActive
                      ? { duration: 0.2 }
                      : { duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
                  }
                  className={
                    isActive
                      ? "relative z-10 font-headline text-title-lg text-volt-neon transition-colors"
                      : "relative z-10 font-headline text-title-lg text-dark-on-surface transition-colors"
                  }
                >
                  {item.title}
                </motion.h3>

                <motion.p
                  key={`desc-${cardKey}`}
                  initial={
                    isActive && !shouldReduceMotion
                      ? { opacity: 0, y: 12 }
                      : false
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    shouldReduceMotion || !isActive
                      ? { duration: 0.2 }
                      : { duration: 0.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }
                  }
                  className={
                    isActive
                      ? "relative z-10 font-body text-body-md text-dark-on-surface text-pretty"
                      : "relative z-10 font-body text-body-md text-dark-on-surface-variant text-pretty"
                  }
                >
                  {item.desc}
                </motion.p>

                <motion.span
                  key={`num-${cardKey}`}
                  initial={
                    isActive && !shouldReduceMotion
                      ? { opacity: 0, y: 10 }
                      : false
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    shouldReduceMotion || !isActive
                      ? { duration: 0.2 }
                      : { duration: 0.38, delay: 0.32, ease: [0.22, 1, 0.36, 1] }
                  }
                  className={
                    isActive
                      ? "z-10 font-mono text-label-sm text-volt-neon absolute bottom-4 right-5 pointer-events-none"
                      : "z-10 font-mono text-label-sm text-dark-on-surface-variant absolute bottom-4 right-5 pointer-events-none"
                  }
                >
                  {item.num}
                </motion.span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
