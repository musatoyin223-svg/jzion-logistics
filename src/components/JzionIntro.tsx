
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Truck, Package, ArrowRight, CheckCircle2 } from "lucide-react";

export default function JzionIntro() {
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("jzion-intro-seen");

    if (!alreadySeen) {
      setVisible(true);
    }

    setReady(true);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const timers = [
      window.setTimeout(() => setPhase(1), 1200),
      window.setTimeout(() => setPhase(2), 2600),
      window.setTimeout(() => setPhase(3), 4100),
      window.setTimeout(() => finishIntro(), 6500),
    ];

    return () => timers.forEach(window.clearTimeout);
  }, [visible]);

  const finishIntro = () => {
    sessionStorage.setItem("jzion-intro-seen", "true");
    setVisible(false);
  };

  if (!ready) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[9999] bg-[#050505] text-white overflow-hidden flex items-center justify-center"
        >
          {/* Warehouse lighting */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(190,20,20,0.18),transparent_65%)]" />

          <motion.div
            animate={{ opacity: [0.15, 0.55, 0.15] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-full bg-red-600/10 blur-[100px]"
          />

          {/* Skip intro */}
          <button
            onClick={finishIntro}
            className="absolute top-7 right-7 z-50 flex items-center gap-2 text-xs tracking-widest text-gray-400 hover:text-white transition"
          >
            SKIP INTRO <ArrowRight size={15} />
          </button>

          <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center">

            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: -25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-center mb-12"
            >
              <p className="text-red-500 text-xs font-bold tracking-[0.5em] mb-3">
                WELCOME TO
              </p>

              <h1 className="text-5xl md:text-7xl font-black tracking-tighter">
                JZION<span className="text-red-600">.</span>
              </h1>

              <p className="text-gray-500 text-xs tracking-[0.35em] mt-3">
                LOGISTICS WITHOUT LIMITS
              </p>
            </motion.div>

            {/* Warehouse scene */}
            <div className="relative w-full h-64 md:h-80 border-b border-red-900/50 overflow-hidden">

              {/* Warehouse lights */}
              <div className="absolute top-0 left-1/4 w-1 h-20 bg-red-500/50 blur-sm" />
              <div className="absolute top-0 right-1/4 w-1 h-20 bg-red-500/50 blur-sm" />

              {/* Floor */}
              <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-red-950/30 to-transparent" />

              {/* Animated truck */}
              <motion.div
                initial={{ x: "-120%", opacity: 0 }}
                animate={{
                  x: phase >= 1 ? "0%" : "-120%",
                  opacity: phase >= 1 ? 1 : 0,
                }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-end gap-1"
              >
                <div className="relative w-44 md:w-60 h-20 bg-[#202020] border border-red-700 rounded-md flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.25)]">
                  <span className="text-2xl md:text-3xl font-black tracking-tighter">
                    JZION<span className="text-red-500">.</span>
                  </span>
                  <div className="absolute -bottom-3 left-5 w-7 h-7 rounded-full bg-black border-4 border-gray-500" />
                  <div className="absolute -bottom-3 right-5 w-7 h-7 rounded-full bg-black border-4 border-gray-500" />
                </div>

                <div className="w-20 md:w-24 h-14 bg-red-700 rounded-r-lg flex items-center justify-center">
                  <Truck size={34} />
                </div>

                <div className="absolute -right-4 top-8 w-3 h-5 bg-yellow-300 blur-sm rounded-full" />
              </motion.div>

              {/* Parcel */}
              <AnimatePresence>
                {phase >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: -100, rotate: -15 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.8 }}
                    className="absolute left-1/2 -translate-x-1/2 bottom-16"
                  >
                    <div className="relative w-24 h-20 bg-[#B8793C] border-2 border-[#D69B5D] shadow-xl flex items-center justify-center">
                      <div className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-red-700" />
                      <Package size={30} className="relative z-10 text-white" />
                      <span className="absolute -bottom-6 text-[9px] tracking-widest text-red-400 font-bold">
                        JZION CARGO
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Parcel loading */}
              <AnimatePresence>
                {phase >= 3 && (
                  <motion.div
                    initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                    animate={{
                      x: 180,
                      y: 70,
                      scale: 0.25,
                      opacity: 0,
                    }}
                    transition={{ duration: 1.1, ease: "easeInOut" }}
                    className="absolute left-1/2 bottom-16 -translate-x-1/2"
                  >
                    <div className="w-24 h-20 bg-[#B8793C] border-2 border-[#D69B5D] flex items-center justify-center">
                      <Package size={30} className="text-white" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Road markings */}
              <div className="absolute bottom-4 left-0 w-full flex gap-8 overflow-hidden opacity-30">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-12 h-1 bg-red-500 shrink-0"
                  />
                ))}
              </div>
            </div>

            {/* Loading status */}
            <motion.div
              key={phase}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 text-center"
            >
              <p className="text-sm font-bold tracking-[0.3em] text-white">
                {phase === 0 && "PREPARING YOUR JOURNEY"}
                {phase === 1 && "ARRIVING AT THE WAREHOUSE"}
                {phase === 2 && "PACKAGING YOUR SHIPMENT"}
                {phase === 3 && "READY FOR DISPATCH"}
              </p>

              <p className="text-gray-500 text-xs mt-3">
                {phase === 3
                  ? "Your journey starts here."
                  : "JZION LOGISTICS — MOVING THE FUTURE."}
              </p>
            </motion.div>

            {/* Progress bar */}
            <div className="mt-8 w-48 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-red-600"
                initial={{ width: "0%" }}
                animate={{
                  width:
                    phase === 0 ? "15%" :
                    phase === 1 ? "40%" :
                    phase === 2 ? "70%" : "100%",
                }}
                transition={{ duration: 0.6 }}
              />
            </div>

            {/* Final reveal */}
            {phase >= 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="mt-7 flex items-center gap-2 text-red-500 text-xs tracking-widest font-bold"
              >
                <CheckCircle2 size={17} />
                JZION — READY TO MOVE
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
