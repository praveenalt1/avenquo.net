import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHead } from '../components/Reveal';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  text: string;
  rating: number;
  likes: number;
}

const testimonials: Testimonial[] = [
  {
    id: 'jon',
    name: 'Jon C.',
    role: 'Lead Systems Architect',
    company: 'Digityza Aerospace',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80',
    text: 'I had an exceptional experience implementing Avenquo for our engineering and simulation pipelines. From start to finish, the platform demonstrated unmatched precision, traceability, and workflow clarity. The centralized CAD asset repository and simulation scenario management are modern, seamless, and perfectly tailored to complex multi-physics requirements. Truly a 5-star engineering platform!',
    rating: 5,
    likes: 128,
  },
  {
    id: 'dinesh',
    name: 'Dinesh Rajendran',
    role: 'Head of Structural Dynamics',
    company: 'Apex Mobility Labs',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80',
    text: 'Managing version branches for high-element FEA runs used to be a continuous struggle across fragmented local drives. Avenquo gives us rigorous parameter auditability and automated reporting right out of the box. Our design and simulation teams in New York and Colombo now operate from a single, verifiable version of truth!',
    rating: 5,
    likes: 94,
  },
  {
    id: 'lyra',
    name: 'Lyra Coleman',
    role: 'Principal CFD Engineer',
    company: 'Industrial Turbomachinery Group',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80',
    text: 'Traceability across CAD models, OpenUSD assemblies, and multi-physics scenarios is critical for our AS9100 regulatory reviews. Avenquo is the management backbone we were missing. Every boundary condition, mesh convergence metric, and sign-off report is locked, verifiable, and auditable across our entire team!',
    rating: 5,
    likes: 112,
  },
  {
    id: 'parthiba',
    name: 'Parthiba Srikanth',
    role: 'Director of Engineering QA',
    company: 'Hyperion Flight Systems',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=240&q=80',
    text: 'Avenquo eliminated our version drift overnight. Our engineering review boards now inspect design modifications, load cases, and simulation histories side-by-side with complete confidence. The intuitive interface and real-time project sync save our engineering leads hundreds of documentation hours every month.',
    rating: 5,
    likes: 87,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const prev = () => {
    setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setActiveIndex((i) => (i + 1) % testimonials.length);
  };

  const offsetDist = isMobile ? 32 : 170;
  const sideScale = isMobile ? 0.94 : 0.88;

  return (
    <section id="testimonials" className="section relative overflow-hidden bg-[#08142C]" aria-labelledby="tm-title">
      {/* Background ambient lighting matching Avenquo system colors */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[550px] w-[950px] rounded-full bg-indigo-600/15 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-cyan-500/15 blur-[130px]" />

      {/* Subtle technical background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="container-x relative z-10 max-w-6xl">
        <SectionHead
          id="tm-title"
          title="Engineered for Teams that Demand Technical Rigor."
        >
          Hear how engineering directors, CFD specialists, and computational architects standardize their simulation governance.
        </SectionHead>

        {/* 3D Stacked Card Carousel matching the uploaded reference image */}
        <div className="relative mt-6 sm:mt-8 flex flex-col items-center justify-center">
          {/* Card Stack Stage */}
          <div className="relative w-full max-w-[92vw] sm:max-w-[440px] h-[315px] sm:h-[325px] flex items-center justify-center overflow-visible">
            {testimonials.map((item, idx) => {
              // Calculate relative offset from active index
              const count = testimonials.length;
              let offset = (idx - activeIndex) % count;
              if (offset < -Math.floor(count / 2)) offset += count;
              if (offset > Math.floor(count / 2)) offset -= count;

              const isCenter = offset === 0;
              const isLeft = offset === -1 || (offset === count - 1 && count === 3);
              const isRight = offset === 1 || (offset === -(count - 1) && count === 3);
              const isVisible = isCenter || isLeft || isRight;

              if (!isVisible) return null;

              // Positioning and styling based on slot
              let zIndex = 10;
              let scale = sideScale;
              let xOffset = 0;
              let opacity = 0.45;
              let blur = 'blur-[1.5px]';

              if (isCenter) {
                zIndex = 30;
                scale = 1;
                xOffset = 0;
                opacity = 1;
                blur = 'blur-0';
              } else if (isLeft) {
                zIndex = 15;
                scale = sideScale;
                xOffset = -offsetDist;
                opacity = isMobile ? 0.35 : 0.45;
                blur = 'blur-[1.5px]';
              } else if (isRight) {
                zIndex = 15;
                scale = sideScale;
                xOffset = offsetDist;
                opacity = isMobile ? 0.35 : 0.45;
                blur = 'blur-[1.5px]';
              }

              return (
                <motion.div
                  key={item.id}
                  onClick={() => {
                    if (isLeft) prev();
                    if (isRight) next();
                  }}
                  drag={isCenter ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x > 40) prev();
                    else if (info.offset.x < -40) next();
                  }}
                  animate={{
                    x: xOffset,
                    scale: scale,
                    opacity: opacity,
                    zIndex: zIndex,
                  }}
                  transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                  className={`absolute inset-0 w-full h-full rounded-[22px] sm:rounded-[26px] p-5 sm:p-6 flex flex-col justify-between gap-3 overflow-hidden cursor-pointer select-none transition-all duration-300 ${blur} ${
                    isCenter
                      ? 'border border-cyan-400/45 ring-1 ring-inset ring-white/10 bg-gradient-to-br from-[#1C1745]/95 via-[#0D1D42]/95 to-[#07132B]/98 shadow-[0_24px_60px_rgba(6,182,212,0.28)] hover:border-cyan-300/60 hover:shadow-[0_28px_70px_rgba(6,182,212,0.38)]'
                      : 'border border-white/15 bg-[#0C1A38]/90 shadow-xl'
                  }`}
                  style={{ backdropFilter: 'blur(24px)' }}
                >
                  {/* Top Accent Line on Active Card */}
                  {isCenter && (
                    <div className="pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent" />
                  )}

                  {/* Subtle Top & Center Glow */}
                  <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-cyan-400/15 blur-3xl" />
                  <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-32 rounded-full bg-violet-600/15 blur-3xl" />

                  {/* Giant Stylized Watermark in background matching reference image */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.035] select-none">
                    <img
                      src="/images/Favicon.svg"
                      alt=""
                      aria-hidden="true"
                      className="h-36 w-36 object-contain"
                    />
                  </div>

                  {/* CARD HEADER (Name + 5 Stars + Role) */}
                  <div className="relative z-10 w-full pb-3 border-b border-white/10">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        {item.name}
                      </h4>
                      {/* 5 Glowing Gold Stars Badge */}
                      <div className="flex shrink-0 items-center rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 text-amber-400 text-[11px] tracking-wider filter drop-shadow-[0_0_6px_rgba(245,158,11,0.5)]">
                        ★★★★★
                      </div>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-300 font-medium mt-1">
                      {item.role} <span className="text-white/25 mx-1">•</span>{' '}
                      <span className="text-cyan-300 font-semibold">{item.company}</span>
                    </p>
                  </div>

                  {/* CARD BODY: Clean, comfortable quote typography */}
                  <div className="relative z-10 flex-1 flex items-center text-xs sm:text-[13.5px] leading-relaxed text-slate-200/95 font-normal text-left">
                    <p>
                      <span className="mr-1 font-serif text-lg leading-none text-cyan-400/60 select-none">
                        &ldquo;
                      </span>
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Navigation Controls: Arrows + Dots */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition-all hover:bg-white/20 hover:border-cyan-300/50 hover:shadow-[0_0_15px_rgba(56,189,248,0.3)]"
              aria-label="Previous testimonial"
            >
              ←
            </button>

            {/* Pagination Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => setActiveIndex(dotIdx)}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    dotIdx === activeIndex
                      ? 'w-8 bg-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]'
                      : 'w-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition-all hover:bg-white/20 hover:border-cyan-300/50 hover:shadow-[0_0_15px_rgba(56,189,248,0.3)]"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
