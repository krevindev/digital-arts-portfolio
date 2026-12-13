import { useArchiveModalStore } from "../../../store/archiveModalStore";
import heroSliderData from "../../../data/images-data.json";
import { useEffect } from "react";
import { playAudio } from "../../../../utils/audio";
import { AnimatePresence, motion } from "motion/react";

export default function ArchiveModalView() {
  const activeImageItemIdx = useArchiveModalStore((s) => s.activeImageItemIdx);
  const setActiveImageItemIdx = useArchiveModalStore(
    (s) => s.setActiveImageItemIdx,
  );

  useEffect(() => {
    if (activeImageItemIdx === null || activeImageItemIdx === undefined) {
      return;
    }

    const modalAudio = playAudio("/assets/audio/modal.wav");
    modalAudio.audio.currentTime = 0.2;
    modalAudio.audio.playbackRate = 2.5;
    modalAudio.audio.volume = 0.3;

    return () => {
      modalAudio.stop();
    };
  }, [activeImageItemIdx]);

  return (
    <AnimatePresence>
      {activeImageItemIdx !== null && activeImageItemIdx !== undefined && (
        <motion.div
          onClick={() => setActiveImageItemIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 bg-black/80 backdrop-blur-md cursor-pointer animate-fade-in"
        >
          {/* outer tech container */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: [1, 0.5, 1, 0.5, 0],
              scale: 0.98,
              transition: {
                duration: 0.3,
              },
            }}

            onClick={(e) => e.stopPropagation()} // prevents closing when clicking inside the frame
            className="relative flex items-center justify-center border border-white/10 bg-neutral-950/40 p-1 shadow-[0_0_50px_-12px_rgba(255,255,255,0.1)] backdrop-blur-xl w-[calc(100vw-2rem)] h-[calc(100dvh-2rem)] sm:w-[calc(100vw-3rem)] sm:h-[calc(100dvh-3rem)] md:w-[75vw] md:h-[90dvh] lg:w-[95vw]"
          >
            {/* subtle tech corners */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/40" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/40" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/40" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/40" />

            {/* index / tech hud indicator */}
            <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest text-white/40 uppercase">
              sys_ref // 0{activeImageItemIdx + 1}
            </div>

            {/* close button hud */}
            <button
              onClick={() => setActiveImageItemIdx(null)}
              className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-white/40 hover:text-white transition-colors duration-200 uppercase z-20"
            >
              [ esc_close ]
            </button>

            {/* image container with ambient glow */}
            <div className="relative w-full h-full flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-hidden group">
              {/* internal image glowing backing */}
              <div className="absolute inset-0 bg-radial from-white/5 to-transparent pointer-events-none mix-blend-screen" />

              <motion.img
                animate={{
                  opacity: [0, 0.5, 1, 0.5, 0, 0.5, 0.1, 0.5, 1],
                  transition: {
                    delay: 0.3,
                    duration: 0.3,
                  },
                }}
                exit={{
                  opacity: 0,
                }}
                className="max-w-full max-h-full object-contain filter drop-shadow-[0_0_20px_rgba(255,255,255,0.05)] select-none"
                src={heroSliderData[activeImageItemIdx]?.imgSrc}
                alt={`archive item ${activeImageItemIdx}`}
              />

              <motion.div
                initial={{
                  opacity: 1,
                }}
                animate={{
                  opacity: 0.2,
                  transition: {
                    delay: 1,
                  },
                }}
                className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_2px,rgba(255,255,255,0.08)_3px,transparent_4px)] opacity-70 mix-blend-screen"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
