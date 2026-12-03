import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

export default function Hero() {
  const reduce = useReducedMotion();
  const [isLooping, setIsLooping] = useState(false);

  const triggerFlightLap = () => {
    if (isLooping || reduce) return;
    setIsLooping(true);
  };

  const getLapKeyframes = () => {
    const isLg = typeof window !== 'undefined' ? window.innerWidth >= 1024 : true;
    const isSm = typeof window !== 'undefined' ? window.innerWidth >= 640 : false;
    const xMult = isLg ? 1 : isSm ? 0.6 : 0.35;
    const yMult = isLg ? 1 : isSm ? 0.65 : 0.45;
    return {
      x: [0, 80 * xMult, -140 * xMult, -360 * xMult, -540 * xMult, -440 * xMult, -220 * xMult, -60 * xMult, 0],
      y: [0, -60 * yMult, -140 * yMult, -170 * yMult, -30 * yMult, 120 * yMult, 140 * yMult, 50 * yMult, 0],
      rotate: [0, 14, 8, -12, -22, -12, 12, 6, 0],
      scale: [1, 1.08, 0.94, 0.84, 0.92, 1.08, 1.12, 1.04, 1],
    };
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16" aria-labelledby="hero-title">
      {/* 1. Full Hero Cinematic Sci-Fi Landscape Background matching the uploaded image */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <picture>
          <source srcSet="/images/scifi-hero-landscape.jpg" type="image/jpeg" />
          <img
            src="/images/hero-bg.jpg"
            alt="Cinematic alpine lake with celestial exoplanet"
            className="h-full w-full object-cover object-center scale-105 filter contrast-105 brightness-95"
          />
        </picture>

        {/* Atmospheric twilight overlays for contrast and text clarity */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08142C] via-[#08142C]/40 to-[#08142C]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08142C]/90 via-[#08142C]/50 to-[#08142C]/80" />

        {/* Ambient celestial glow spots */}
        <div className="absolute top-10 right-1/4 h-[420px] w-[420px] rounded-full bg-pink-500/15 blur-[120px] animate-float" />
        <div className="absolute top-1/3 left-10 h-[500px] w-[500px] rounded-full bg-cyan-400/20 blur-[140px] animate-cloud-pulse" />
      </div>

      <div className="container-x relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* LEFT COLUMN: Main Typography & Actions */}
          <div className="lg:col-span-7 text-left">
            {/* Top Pill Badge matching reference */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-[#0E224A]/70 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-cyan-200 shadow-[0_0_20px_rgba(56,189,248,0.25)] backdrop-blur-xl mb-6 max-w-full"
            >
              <span className="text-cyan-300">★</span>
              <span className="tracking-wide">Next Generation AI Engineering Platform</span>
            </motion.div>

            {/* Giant Headline: Line 1 White, Line 2 Cyan-to-Sky gradient */}
            <motion.h1
              id="hero-title"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-[29px] xs:text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.08] break-words"
            >
              <span className="block text-white drop-shadow-md">
                Smarter <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">AI</span>
              </span>
              <span className="block text-white drop-shadow-md">
                for Engineering Simulation
              </span>
            </motion.h1>

            {/* Subtitle (Preserved exact BA Report Content) */}
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-200/95 font-normal"
            >
              Your intelligent centralized workspace for engineering design, CAD models, simulation scenarios, and analysis records. Let AI organize the complex, so your team focuses on engineering what truly matters.
            </motion.p>

            {/* Dual CTA Buttons */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto"
            >
              <Link
                to="/#platform"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-600 px-7 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-white shadow-[0_0_30px_rgba(56,189,248,0.5)] hover:shadow-[0_0_45px_rgba(56,189,248,0.7)] hover:-translate-y-0.5 transition-all text-center"
              >
                <span>Avenquo Forge X.1</span>
              </Link>
            </motion.div>


          </div>

          {/* RIGHT COLUMN: Realistic Flying Cute AI Companion Robot */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative select-none py-6 lg:py-0 overflow-visible">
            {/* Ambient cyber glow behind the robot */}
            <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-cyan-400/25 blur-[110px]" />
            <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-violet-500/20 blur-[100px]" />

            {/* Flying Cute Robot with Multi-Axis Realistic Physics & Dynamic Flight Lap on Hover */}
            <div className="relative flex flex-col items-center justify-center">
              <motion.div
                animate={
                  reduce
                    ? false
                    : isLooping
                    ? {
                        ...getLapKeyframes(),
                        transition: {
                          duration: 4.8,
                          ease: [0.4, 0, 0.2, 1],
                          times: [0, 0.12, 0.24, 0.36, 0.48, 0.62, 0.74, 0.86, 0.94, 1],
                        },
                      }
                    : {
                        y: [-16, 16, -16],
                        x: [-7, 7, -7],
                        rotate: [-3.5, 3.5, -3.5],
                        rotateZ: [-2, 2, -2],
                        scale: 1,
                        transition: {
                          duration: 4.8,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        },
                      }
                }
                onAnimationComplete={() => {
                  if (isLooping) setIsLooping(false);
                }}
                onMouseEnter={triggerFlightLap}
                onClick={triggerFlightLap}
                className="relative z-30 cursor-pointer select-none"
              >
                <img
                  src="/images/flying-robot.png"
                  alt="Avenquo Cute AI Companion Robot Flying in Mid-air - Hover to perform flight lap"
                  className={`w-64 sm:w-72 lg:w-80 max-w-full h-auto object-contain transition-all duration-300 filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.65)] ${
                    isLooping
                      ? 'drop-shadow-[0_0_50px_rgba(56,189,248,0.7)]'
                      : 'drop-shadow-[0_0_35px_rgba(56,189,248,0.4)] hover:brightness-110'
                  }`}
                />

                {/* Realistic Ion Thruster Jet beneath the robot */}
                <motion.div
                  animate={
                    reduce
                      ? false
                      : isLooping
                      ? {
                          scaleY: [1.2, 1.8, 1.4, 1.9, 1.1],
                          scaleX: [1, 1.3, 1.1, 1.4, 1],
                          opacity: [0.9, 1, 0.85, 1, 0.8],
                        }
                      : {
                          scaleY: [0.85, 1.25, 0.85],
                          scaleX: [0.9, 1.15, 0.9],
                          opacity: [0.7, 1, 0.7],
                        }
                  }
                  transition={{
                    duration: isLooping ? 0.9 : 1.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute -bottom-5 left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center"
                >
                  {/* Hot cyan ion core */}
                  <div className={`rounded-full bg-cyan-100 blur-[2px] transition-all ${isLooping ? 'h-4 w-12 bg-white' : 'h-3 w-8'}`} />
                  {/* Outer atmospheric plume */}
                  <div className={`rounded-full bg-gradient-to-b from-cyan-400 via-blue-500/50 to-transparent blur-md -mt-1.5 transition-all ${isLooping ? 'h-16 w-28 opacity-100' : 'h-10 w-20 opacity-80'}`} />
                  {/* Expanding ion ring */}
                  <div className="h-1.5 w-12 rounded-full border border-cyan-300/40 blur-[1px] animate-ping -mt-1" />
                </motion.div>
              </motion.div>

              {/* Dynamic Ground Shadow that breathes with altitude and fades during flight lap */}
              <motion.div
                animate={
                  reduce
                    ? false
                    : isLooping
                    ? {
                        scale: [1, 0.4, 0.2, 0.1, 0.1, 0.2, 0.5, 0.8, 1],
                        opacity: [0.35, 0.05, 0, 0, 0, 0, 0.05, 0.2, 0.35],
                        transition: { duration: 4.8, ease: 'easeInOut' },
                      }
                    : {
                        scale: [0.85, 1.15, 0.85],
                        opacity: [0.35, 0.15, 0.35],
                        transition: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                className="h-5 w-44 rounded-full bg-black/60 blur-xl pointer-events-none mt-6"
              />
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}
