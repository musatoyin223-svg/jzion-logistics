
"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Package,
  Truck,
  Globe2,
  MapPin,
  CheckCircle2,
  X,
} from "lucide-react";

const whatsapp =
  "https://wa.me/2349046644298?text=" +
  encodeURIComponent(
    "Hello JZION LOGISTICS! I visited your website and would like to enquire about your services."
  );

const bookingWhatsapp =
  "https://wa.me/2349046644298?text=" +
  encodeURIComponent(
    "Hello JZION LOGISTICS! I would like to book a delivery. Please assist me."
  );

// CINEMATIC INTRO
function JzionIntro() {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const timers = [
      window.setTimeout(() => setPhase(1), 1400),
      window.setTimeout(() => setPhase(2), 3000),
      window.setTimeout(() => setPhase(3), 4800),
      window.setTimeout(() => setVisible(false), 8000),
    ];

    return () => timers.forEach(window.clearTimeout);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-[#050505] text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.9 }}
        >
          {/* BACKGROUND */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgba(220,20,30,0.25),transparent_60%)]" />

          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-red-950/20 to-transparent" />

          {/* WAREHOUSE LIGHTS */}
          <motion.div
            animate={{ opacity: [0.1, 0.35, 0.1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute left-1/4 top-0 h-full w-1/3 bg-gradient-to-b from-red-600/20 to-transparent blur-3xl"
          />

          <button
            onClick={() => setVisible(false)}
            className="absolute right-6 top-6 z-50 flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/70 hover:text-white"
          >
            Skip <X size={14} />
          </button>

          <div className="relative z-10 flex w-full max-w-5xl flex-col items-center px-5 text-center">

            {/* BRAND REVEAL */}
            <motion.div
              initial={{ opacity: 0, y: -35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2 }}
              className="mb-12"
            >
              <p className="text-xs uppercase tracking-[0.6em] text-red-500">
                Moving Beyond Boundaries
              </p>

              <h1 className="mt-5 text-6xl font-black tracking-[0.15em] sm:text-8xl">
                JZION<span className="text-red-600">.</span>
              </h1>

              <p className="mt-4 text-xs tracking-[0.5em] text-white/40">
                LOGISTICS & DELIVERY
              </p>
            </motion.div>

            {/* WAREHOUSE SCENE */}
            <div className="relative flex h-64 w-full max-w-3xl items-end justify-center overflow-hidden border-b border-white/20 sm:h-72">

              {/* Floor */}
              <div className="absolute bottom-0 h-12 w-full bg-gradient-to-t from-white/10 to-transparent" />

              {/* Parcel */}
              <AnimatePresence>
                {phase >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: -120, rotate: -15 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ type: "spring", duration: 1 }}
                    className="absolute bottom-10 left-[15%] z-20"
                  >
                    <div className="relative flex h-20 w-24 items-center justify-center border border-amber-300/50 bg-[#a66b32] shadow-[0_0_35px_rgba(220,150,50,0.3)]">
                      <Package size={38} className="text-amber-100" />
                      <div className="absolute left-1/2 top-0 h-full w-3 -translate-x-1/2 bg-amber-200/40" />
                    </div>

                    <p className="mt-2 text-[9px] font-bold tracking-widest text-amber-200">
                      JZION CARGO
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SCANNER */}
              {phase >= 2 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute bottom-8 left-[12%] z-30 h-28 w-32 border-2 border-red-500/70 shadow-[0_0_30px_rgba(220,20,30,0.4)]"
                >
                  <motion.div
                    animate={{ y: [0, 100, 0] }}
                    transition={{ duration: 1.5, repeat: 1 }}
                    className="h-0.5 w-full bg-red-400 shadow-[0_0_15px_red]"
                  />
                </motion.div>
              )}

              {/* DELIVERY TRUCK */}
              <motion.div
                initial={{ x: "120%", opacity: 0 }}
                animate={
                  phase >= 2
                    ? { x: "0%", opacity: 1 }
                    : { x: "120%", opacity: 0 }
                }
                transition={{ duration: 2.2, ease: "easeInOut" }}
                className="absolute bottom-7 right-[8%] z-20 flex items-end"
              >
                <div className="relative flex h-24 w-40 items-center justify-center border border-white/20 bg-gradient-to-br from-neutral-700 to-black sm:w-52">
                  <div className="absolute top-0 h-1 w-full bg-red-600" />
                  <span className="text-2xl font-black tracking-widest">
                    JZION
                  </span>
                  <div className="absolute bottom-0 h-1 w-full bg-red-600" />
                </div>

                <div className="relative h-20 w-20 rounded-r-lg border border-white/20 bg-gradient-to-br from-red-500 to-red-950 sm:w-24">
                  <div className="absolute right-2 top-3 h-7 w-12 rounded bg-sky-200/80" />
                </div>

                <div className="absolute -bottom-4 left-7 h-8 w-8 rounded-full border-4 border-neutral-400 bg-black" />
                <div className="absolute -bottom-4 left-36 h-8 w-8 rounded-full border-4 border-neutral-400 bg-black" />
                <div className="absolute -bottom-4 right-4 h-8 w-8 rounded-full border-4 border-neutral-400 bg-black" />
              </motion.div>
            </div>

            {/* STATUS */}
            <div className="mt-10 min-h-8">
              <AnimatePresence mode="wait">
                <motion.p
                  key={phase}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.3em]"
                >
                  {phase === 0 && "Preparing Your Shipment"}
                  {phase === 1 && (
                    <><Package size={17} className="text-amber-400" /> Packaging Your Parcel</>
                  )}
                  {phase === 2 && (
                    <><Truck size={18} className="text-red-500" /> Shipment On The Move</>
                  )}
                  {phase === 3 && (
                    <><CheckCircle2 size={18} className="text-green-400" /> Ready For Delivery</>
                  )}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* PROGRESS */}
            <div className="mt-5 h-1 w-64 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-red-600"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 7.8, ease: "linear" }}
              />
            </div>

            <p className="mt-7 text-[10px] uppercase tracking-[0.35em] text-white/40">
              Delivering Trust. Connecting Destinations.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// DRAG-TO-BOOK DELIVERY
function DeliverySlider() {
  const [booked, setBooked] = useState(false);

  const x = useMotionValue(0);
  const progress = useTransform(x, [0, 220], [0, 100]);

  const handleDragEnd = () => {
    if (x.get() >= 195 && !booked) {
      setBooked(true);
      window.open(bookingWhatsapp, "_blank", "noopener,noreferrer");
    } else {
      x.set(0);
    }
  };

  const resetBooking = () => {
    setBooked(false);
    x.set(0);
  };

  return (
    <div className="mt-10 w-full max-w-lg">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs font-bold tracking-[0.2em] text-gray-400">
          {booked ? "DELIVERY INITIATED" : "READY TO SHIP?"}
        </p>

        <span className="text-xs font-bold text-red-500">
          {booked ? "JZION ON THE MOVE" : "DRAG TO BOOK"}
        </span>
      </div>

      <div className="relative flex h-24 items-center overflow-hidden rounded-2xl border border-white/10 bg-[#151515] px-3">
        <div className="absolute inset-x-4 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/10" />

        <motion.div
          className="absolute left-4 top-1/2 h-1 -translate-y-1/2 rounded-full bg-red-600"
          style={{ width: progress }}
        />

        <div className="absolute right-4 z-10 flex flex-col items-center gap-1">
          {booked ? (
            <CheckCircle2 className="text-green-500" size={28} />
          ) : (
            <MapPin className="text-red-500" size={28} />
          )}
          <span className="text-[9px] font-bold text-gray-400">
            DESTINATION
          </span>
        </div>

        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 220 }}
          dragElastic={0}
          dragMomentum={false}
          style={{ x }}
          onDragEnd={handleDragEnd}
          whileDrag={{ scale: 1.12 }}
          className="relative z-20 flex h-16 w-16 shrink-0 cursor-grab touch-pan-y items-center justify-center rounded-xl bg-red-600 shadow-lg shadow-red-600/30 active:cursor-grabbing"
        >
          <Truck size={34} className="text-white" />
        </motion.div>

        {!booked && (
          <div className="pointer-events-none absolute right-16 text-[10px] font-bold tracking-widest text-gray-500">
            DRAG →
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {booked
            ? "Your WhatsApp booking has been initiated."
            : "Move the truck to the destination"}
        </span>

        {booked && (
          <button
            onClick={resetBooking}
            className="text-xs text-red-500 hover:text-white"
          >
            Reset ↻
          </button>
        )}
      </div>
    </div>
  );
}

// HOMEPAGE
export default function Home() {
  return (
    <>
      <JzionIntro />

      <main className="min-h-screen overflow-hidden bg-[#080808] text-white">

        {/* NAVIGATION */}
        <nav className="flex items-center justify-between border-b border-white/10 px-6 py-6 md:px-16">
          <a href="#" className="text-2xl font-black tracking-tighter">
            JZION<span className="text-red-500">.</span>
          </a>

          <div className="hidden gap-10 text-sm text-gray-400 md:flex">
            <a href="#about" className="transition hover:text-red-500">About</a>
            <a href="#services" className="transition hover:text-red-500">Services</a>
            <a href="#contact" className="transition hover:text-red-500">Contact</a>
          </div>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm bg-red-600 px-5 py-3 text-sm font-bold transition hover:bg-red-700"
          >
            Get a Quote ↗
          </a>
        </nav>

        {/* HERO */}
        <section className="relative flex min-h-[85vh] items-center px-6 md:px-16">
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-black via-black/80 to-transparent" />

          <div className="absolute right-0 top-0 h-full w-full bg-[radial-gradient(ellipse_at_70%_50%,rgba(180,20,20,0.22),transparent_65%)] md:w-3/4" />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-20 max-w-4xl py-24"
          >
            <p className="mb-8 text-xs font-bold uppercase tracking-[0.4em] text-red-500">
              Logistics without limits
            </p>

            <h1 className="text-6xl font-black leading-[0.95] tracking-tighter md:text-8xl">
              MOVING
              <br />
              THE <span className="text-red-600">FUTURE.</span>
            </h1>

            <p className="mt-8 max-w-lg text-base leading-relaxed text-gray-400 md:text-lg">
              Reliable logistics. Seamless delivery.
              Moving your world forward with JZION.
            </p>

            <DeliverySlider />

            <a
              href="#services"
              className="mt-7 inline-flex border border-white/20 px-8 py-4 font-bold transition hover:bg-white hover:text-black"
            >
              Explore Services <ArrowUpRight size={20} className="ml-3" />
            </a>
          </motion.div>

          <div className="absolute bottom-8 right-8 z-20 text-xs tracking-widest text-gray-500">
            JZION LOGISTICS — EST. 2026
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="bg-[#101010] px-6 py-24 md:px-16">
          <p className="text-xs font-bold tracking-[0.3em] text-red-500">
            WHAT WE DO
          </p>

          <h2 className="mb-12 mt-4 text-4xl font-black md:text-6xl">
            LOGISTICS <span className="text-red-600">REDEFINED.</span>
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Package,
                title: "Package Delivery",
                desc: "Moving packages with care and reliability.",
              },
              {
                icon: Truck,
                title: "Transportation",
                desc: "Reliable movement of goods from place to place.",
              },
              {
                icon: Globe2,
                title: "Logistics Solutions",
                desc: "Connecting people and businesses through logistics.",
              },
            ].map((service) => {
              const Icon = service.icon;

              return (
                <motion.div
                  whileHover={{ y: -8 }}
                  key={service.title}
                  className="border border-white/10 bg-[#151515] p-8 transition hover:border-red-600/60"
                >
                  <Icon size={35} className="mb-8 text-red-500" />

                  <h3 className="mb-3 text-xl font-bold">
                    {service.title}
                  </h3>

                  <p className="leading-relaxed text-gray-400">
                    {service.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="px-6 py-24 md:px-16">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-[0.3em] text-red-500">
              THE JZION DIFFERENCE
            </p>

            <h2 className="mt-5 text-4xl font-black md:text-6xl">
              EVERY DELIVERY
              <br />
              <span className="text-red-600">MATTERS.</span>
            </h2>

            <p className="mt-7 leading-relaxed text-gray-400">
              We believe logistics should be simple, dependable and efficient.
              JZION is committed to connecting businesses and people through
              reliable delivery solutions.
            </p>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-red-600 px-6 py-20 md:px-16">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 md:flex-row">
            <div>
              <h2 className="text-4xl font-black md:text-6xl">
                LET&apos;S MOVE.
              </h2>

              <p className="mt-4 text-white/80">
                Your next delivery starts with a conversation.
              </p>
            </div>

            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 bg-black px-8 py-5 font-bold text-white transition hover:bg-white hover:text-black"
            >
              Contact on WhatsApp <ArrowUpRight />
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col justify-between gap-4 bg-black px-6 py-8 text-sm text-gray-500 md:flex-row md:px-16">
          <span>© 2026 JZION LOGISTICS. All rights reserved.</span>
          <span>Moving the future.</span>
        </footer>
      </main>
    </>
  );
}
