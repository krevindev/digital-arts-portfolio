import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSplashStore } from "../store/splashStore";
import { playAudio } from "../../utils/audio";

export default function SplashScreen() {
  const isSplashOut = useSplashStore((s) => s.isSplashOut);
  const setIsSplashOut = useSplashStore((s) => s.setIsSplashOut);

  useEffect(() => {
    const audio = playAudio("/assets/audio/splash.wav");
    return () => audio.stop();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsSplashOut(true), 2400);
    return () => clearTimeout(timer);
  }, [setIsSplashOut]);

  return (
    <AnimatePresence>
      {!isSplashOut && (
        <motion.main
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-neutral-950"
        >
          {/* Background */}
          <div className="hidden pointer-events-none absolute inset-0 opacity-[0.06] bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-size-[50px_50px]" />

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[100px]"
          />

          {/* Connected KR Logo */}
          <div className="relative flex items-center justify-center">
            {/* Main Logo */}
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 90 }}
              transition={{
                //type: "spring",
                //stiffness: 220,
                //damping: 15,
                delay: 0.5,
              }}
              className="relative flex items-center justify-center text-7xl font-black leading-none text-white"
            >
              {/* Mirrored K: enters from RIGHT to LEFT */}
              <motion.div
                initial={{
                  x: 65,
                  opacity: 0,
                  clipPath: "inset(0 0 0 100%)",
                }}
                animate={{
                  x: 0,
                  opacity: 1,
                  clipPath: "inset(0 0 0 0%)",
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.15,
                }}
                className="relative z-10 -mr-[0.16em] inline-block"
              >
                <span className="block -scale-x-100">K</span>
              </motion.div>

              {/* Normal R: enters from LEFT to RIGHT */}
              <motion.div
                initial={{
                  x: -65,
                  opacity: 0,
                  clipPath: "inset(0 100% 0 0)",
                }}
                animate={{
                  x: 0,
                  opacity: 1,
                  clipPath: "inset(0 0% 0 0)",
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.15,
                }}
                className="relative z-20 -ml-[0.16em] inline-block"
              >
                <span className="block">R</span>
              </motion.div>
            </motion.div>

            {/* Red Glitch Overlay */}
            <motion.div
              aria-hidden="true"
              initial={{ rotate: 0 }}
              animate={{
                x: [0, -5, 4, -2, 0],
                opacity: [0, 0.8, 0.6, 0.8, 0],
                clipPath: [
                  "inset(0 0 100% 0)",
                  "inset(15% 0 65% 0)",
                  "inset(55% 0 25% 0)",
                  "inset(25% 0 55% 0)",
                  "inset(0 0 100% 0)",
                ],
                rotate: 90,
              }}
              transition={{
                duration: 0.65,
                repeat: Infinity,
                repeatDelay: 0.8,
                ease: "linear",
                rotate: {
                  type: "spring",
                  stiffness: 180,
                  damping: 12,
                  delay: 0.5,
                },
              }}
              className="pointer-events-none hidden absolute inset-0 z-30 items-center justify-center text-7xl font-black leading-none text-red-500"
            >
              <div className="hidflex items-center">
                <span className="-scale-x-100 -mr-[0.16em]">K</span>
                <span className="-ml-[0.16em]">R</span>
              </div>
            </motion.div>

            {/* Purple Glitch Overlay */}
            <motion.div
              aria-hidden="true"
              initial={{ rotate: 0 }}
              animate={{
                x: [0, 25, -4],
                opacity: [0, 0.7, 0.5, 0.7, 0],
                clipPath: [
                  "inset(100% 0 0 0)",
                  "inset(65% 0 15% 0)",
                  "inset(25% 0 55% 0)",
                  "inset(60% 0 20% 0)",
                  "inset(100% 0 0 0)",
                ],
                rotate: 90,
              }}
              transition={{
                duration: 0.25,
                //repeat: Infinity,
                repeatDelay: 0.8,
                ease: "linear",
                delay: 0.04,
                rotate: {
                  type: "spring",
                  stiffness: 180,
                  damping: 12,
                  delay: 0.5,
                },
              }}
              className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center text-7xl font-black leading-none text-purple-500"
            >
              <div className="flex items-center">
                <span className="-scale-x-100 -mr-[0.16em]">K</span>
                <span className="-ml-[0.16em]">R</span>
              </div>
            </motion.div>
          </div>

          {/* Status */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute bottom-8 sm:bottom-10 flex flex-col items-center gap-2 px-4 text-center font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.3em] text-neutral-500"
          >
            <div className="flex items-center gap-2">
              <motion.span
                className="h-1.5 w-1.5 rounded-full bg-red-500"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              Initializing Visual Interface
            </div>

            <span className="text-neutral-700">KR // SYSTEM 001</span>
          </motion.div>

          <span className="absolute left-6 top-6 font-mono text-[9px] tracking-[0.2em] text-neutral-600">
            KR / PORTFOLIO
          </span>

          <span className="absolute bottom-6 right-6 font-mono text-[9px] tracking-[0.2em] text-neutral-600">
            BOOT_SEQUENCE
          </span>
        </motion.main>
      )}
    </AnimatePresence>
  );
}
