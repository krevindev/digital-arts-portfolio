import { useRef } from "react";
import { motion, useInView } from "motion/react";
import TypingEffect from "../../TypingEffect";

// === Types ===
interface HighlightItem {
  title: string;
  subtitle: string;
}

// === COMPONENT: ManifestoSection ===
export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.3,
  });

  // -- Data --
  const detailHighlightsData: HighlightItem[] = [
    { title: "METHOD", subtitle: "Digital Illustration" },
    { title: "PROCESS", subtitle: "Layered Techniques" },
    { title: "OUTPUT", subtitle: "Visual Experiments" },
  ];

  // -- Animation Variants --
  const glitchReveal = {
    hidden: {
      opacity: 0,
      x: -12,
      skewX: -8,
      clipPath: "inset(0 100% 0 0)",
    },
    visible: {
      opacity: [0, 1, 0.4, 1, 1],
      x: [-12, 5, -3, 2, 0],
      skewX: [-8, 4, -3, 1, 0],
      clipPath: [
        "inset(0 100% 0 0)",
        "inset(0 35% 0 0)",
        "inset(0 65% 0 0)",
        "inset(0 10% 0 0)",
        "inset(0 0% 0 0)",
      ],
      transition: {
        duration: 0.65,
        ease: "linear" as const,
      },
    },
  };

  const barReveal = {
    hidden: {
      scaleY: 0,
      opacity: 0,
    },
    visible: {
      scaleY: [0, 1.15, 0.8, 1],
      opacity: [0, 1, 0.5, 1],
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <motion.section
      ref={sectionRef}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="w-full max-w-7xl mx-auto bg-noise py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 flex flex-col lg:flex-row lg:items-center gap-8 sm:gap-10 lg:gap-16"
    >
      {/* Head Part */}
      <div className="relative pl-5 sm:pl-6 md:pl-10 lg:w-[45%]">
        {/* Glitch Accent Bar */}
        <motion.div
          variants={barReveal}
          style={{ originY: 0 }}
          className="absolute bg-primary w-1.5 md:w-2 h-full left-0"
        />

        {/* Eyebrow */}
        <p className="text-primary text-xs mb-2 uppercase tracking-[3px] font-mono">
          // ART DIRECTION
        </p>

        {/* Heading */}
        <motion.h1
          variants={glitchReveal}
          className="text-[clamp(2.25rem,12vw,4rem)] sm:text-5xl lg:text-6xl uppercase text-white font-display font-black leading-[0.95]"
        >
          Research Facility 001
        </motion.h1>
      </div>

      {/* Details Part */}
      <div className="w-full lg:w-[55%]">
        {/* Main Description */}
        <div className="hidden text-white font-mono text-sm sm:text-base leading-relaxed">
          {isInView && (
            <TypingEffect text="Experimental vector and vexel artworks exploring void themes and unapologetic high contrast, with vivid reds, electric pinks, deep purples, and heavy blacks. Focused on portraits and surreal forms, exploring the tension between darkness, the ethereal, and futuristic aesthetics." />
          )}
        </div>

        {/* Supporting Description */}
        <div className="text-neutral-400 font-mono text-sm leading-relaxed mt-4">
          {isInView && (
            <TypingEffect text="Experimental vector and vexel artworks exploring void themes and unapologetic high contrast, with vivid reds, electric pinks, deep purples, and heavy blacks. Focused on portraits and surreal forms, exploring the tension between darkness, the ethereal, and futuristic aesthetics." />
          )}
        </div>
        {/* Details Highlight */}
        <div className="mt-8 grid grid-cols-1 min-[420px]:grid-cols-3 gap-5 min-[420px]:gap-3 sm:gap-6">
          {detailHighlightsData.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{
                opacity: 0,
                x: idx % 2 === 0 ? -10 : 10,
                filter: "blur(4px)",
              }}
              animate={
                isInView
                  ? {
                      opacity: [0, 1, 0.4, 1],
                      x: [idx % 2 === 0 ? -10 : 10, 3, -2, 0],
                      filter: [
                        "blur(4px)",
                        "blur(0px)",
                        "blur(2px)",
                        "blur(0px)",
                      ],
                    }
                  : {
                      opacity: 0,
                      x: idx % 2 === 0 ? -10 : 10,
                      filter: "blur(4px)",
                    }
              }
              transition={{
                duration: 0.55,
                delay: 0.45 + idx * 0.12,
                ease: "linear",
              }}
              className="min-w-0"
            >
              <h2
                className={`font-black text-xl sm:text-2xl md:text-3xl ${
                  idx === 1 ? "text-primary" : "text-white"
                }`}
              >
                {item.title}
              </h2>

              <p className="uppercase text-neutral-500 text-[9px] sm:text-xs tracking-wider mt-1 leading-relaxed">
                {item.subtitle}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
