import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  AnimatePresence,
} from "motion/react";
import { useTranslation } from "react-i18next";
import { useView } from "../contexts/ViewContext";
import EmailButton from "@/utils/EmailContact";
import { useEffect, useState } from "react";

export default function HeroToAbout() {
  const { t } = useTranslation();
  const { showAbout, toggleView } = useView();
  const [isHovered, setIsHovered] = useState(false);

  const MORPH_DURATION = 0.85;
  const EASE = [0.22, 1, 0.36, 1] as const;

  useEffect(() => {
    const timer = setTimeout(() => {
      toggleView();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      id="heroToAbout"
      tabIndex={0}
      className="min-h-[80vh] w-full flex items-center justify-center overflow-hidden px-4 md:px-6 mb-8 mt-14 select-none"
    >
      <div
        role="button"
        onClick={toggleView}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") toggleView();
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`w-full flex items-center justify-center cursor-pointer ${
          showAbout ? "max-w-4xl flex-col md:flex-row gap-5" : "flex-col gap-4"
        }`}
      >
        <GradientBorder isHovered={isHovered} className="rounded-2xl">
          <motion.div
            layout
            initial={{ opacity: 0, "--font-scale": 1 } as any}
            animate={{
              opacity: 1,
              "--font-scale": showAbout ? 1.85 : 1,
              paddingLeft: showAbout ? "0px" : "24px",
              paddingRight: showAbout ? "0px" : "24px",
              paddingTop: showAbout ? "0px" : "8px",
              paddingBottom: showAbout ? "0px" : "8px",
              width: showAbout ? "5.5rem" : "14rem",
              height: showAbout ? "5.5rem" : "4rem",
            }}
            style={{
              fontSize:
                "calc(clamp(1rem, 8vw, 1.875rem) * var(--font-scale, 1))",
            }}
            transition={{ duration: MORPH_DURATION, ease: EASE }}
            className={`shrink-0 rounded-2xl max-w-full bg-[#C2B5A3] text-[#1E1311] font-['Amatic_SC'] font-extrabold leading-none flex items-center justify-center overflow-hidden ${
              showAbout ? "shadow-xl tracking-tighter" : "tracking-normal"
            }`}
          >
            {/* Letter J */}
            <motion.span
              transition={{ duration: MORPH_DURATION, ease: EASE }}
              className="inline-block"
            >
              J
            </motion.span>
            <motion.span
              initial={false}
              animate={{
                width: showAbout ? 0 : "auto",
                opacity: showAbout ? 0 : 1,
              }}
              transition={{
                width: { duration: MORPH_DURATION * 0.8, ease: EASE },
                opacity: {
                  duration: MORPH_DURATION * 0.4,
                  delay: showAbout ? 0 : MORPH_DURATION * 0.7,
                },
              }}
              className="inline-block overflow-hidden whitespace-pre"
            >
              erry{" "}
            </motion.span>
            {/* Letter C */}
            <motion.span
              transition={{ duration: MORPH_DURATION, ease: EASE }}
              className="inline-block"
            >
              C
            </motion.span>
            <motion.span
              initial={false}
              animate={{
                width: showAbout ? 0 : "auto",
                opacity: showAbout ? 0 : 1,
              }}
              transition={{
                width: { duration: MORPH_DURATION * 0.8, ease: EASE },
                opacity: {
                  duration: MORPH_DURATION * 0.4,
                  delay: showAbout ? 0 : MORPH_DURATION * 0.7,
                },
              }}
              className="inline-block overflow-hidden whitespace-nowrap"
            >
              hang
            </motion.span>
          </motion.div>
        </GradientBorder>

        <AnimatePresence mode="popLayout">
          {showAbout && (
            <motion.div
              key="about-text"
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  delay: MORPH_DURATION * 0.45,
                  duration: 0.55,
                  ease: "easeOut",
                },
              }}
              exit={{
                opacity: 0,
                y: 10,
                transition: { duration: 0.25, ease: "easeIn" },
              }}
              className="space-y-4 text-center md:text-left lg:max-w-1/3"
            >
              <h2 className="text-xl md:text-3xl font-bold mb-4">
                {t("about.title")},
              </h2>
              <p className="text-[16px] md:text-md opacity-50 text-md leading-relaxed">
                {t("about.content")}
              </p>
              <div className="w-full flex gap-2 justify-center md:justify-start">
                <EmailButton />
                <a
                  href="https://github.com/redjeacs"
                  target="_blank"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1 whitespace-nowrap hover:scale-110"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    id="github"
                    className="w-5 h-5 cursor-pointer"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                  </svg>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

type GradientBorderProps = React.HTMLAttributes<HTMLDivElement> & {
  duration?: number;
  isHovered: boolean;
};

function GradientBorder({
  className = "",
  children,
  duration = 3,
  isHovered = false,
}: GradientBorderProps) {
  if (!isHovered) return <div>{children}</div>;
  const turn = useMotionValue(0);

  useEffect(() => {
    animate(turn, 1, {
      ease: "linear",
      duration,
      repeat: Infinity,
    });
  }, [duration, turn]);

  const gradient = useMotionTemplate`conic-gradient(from ${turn}turn, transparent 0%, #f472b600 5%, #f472b600 10%, #c084fc 18%, #818cf8 26%, #38bdf8 34%, #2dd4bf 42%, #fbbf24 46%, #fbbf2400 52%, transparent 56%`;
  return (
    <div className={`relative p-0.5 ${className}`}>
      <motion.div
        style={{
          backgroundImage: gradient,
        }}
        className="absolute inset-0 rounded-[inherit]"
      ></motion.div>
      <div className="relative rounded-[inherit] overflow-hidden">
        <div className="relative">{children}</div>
        <motion.div
          style={{ backgroundImage: gradient }}
          className="glow-spill-mask opacity-70 blur-2xl pointer-events-none absolute inset-[-40] z-10 overflow-hidden"
        ></motion.div>
      </div>
    </div>
  );
}
