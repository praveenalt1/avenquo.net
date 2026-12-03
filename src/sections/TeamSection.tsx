import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Reveal, { SectionHead } from '../components/Reveal';
import { site } from '../config/site';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  discipline: string;
  bio: string;
  image: string;
}

const team: TeamMember[] = [
  {
    id: 'nilan',
    name: site.founder,
    role: 'Founder & Managing Director',
    discipline: 'Executive Leadership',
    bio: 'Directing strategic initiatives in computational design, engineering simulation governance, and cloud infrastructure.',
    image: '/images/Nilan Pathmanmathan.webp',
  },
  {
    id: 'lyra',
    name: 'Lyra Coleman',
    role: 'Simulation Architecture',
    discipline: 'FEA / CFD Systems',
    bio: 'Overseeing schema definitions, multiphysics parameter matrices, boundary conditions, and solver mesh convergence.',
    image: '/images/Lyra  Coloemn.webp',
  },
  {
    id: 'dinesh',
    name: 'Dinesh Rajendran',
    role: 'Computational Engineer',
    discipline: 'High-Performance Solvers',
    bio: 'Specializing in GPU-accelerated decomposition, nonlinear structural analysis, and transient dynamic modeling.',
    image: '/images/Dinesh Rajendra.webp',
  },
  {
    id: 'parthiba',
    name: 'Parthiba Srikanth',
    role: 'QA & Governance',
    discipline: 'Traceability & Compliance',
    bio: 'Ensuring AS9100/ISO engineering traceability standards, revision audit logging, and data verification protocols.',
    image: '/images/Parthiba  Srikanth.webp',
  },
];

export default function TeamSection() {
  const [activeId, setActiveId] = useState<string>('nilan');

  const currentIndex = team.findIndex((t) => t.id === activeId);

  const prevMember = () => {
    const nextIdx = (currentIndex - 1 + team.length) % team.length;
    setActiveId(team[nextIdx].id);
  };

  const nextMember = () => {
    const nextIdx = (currentIndex + 1) % team.length;
    setActiveId(team[nextIdx].id);
  };

  return (
    <section id="team" className="section relative overflow-hidden bg-[#07142E]" aria-labelledby="team-head">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[900px] rounded-full bg-violet-600/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-[350px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="container-x relative z-10">
        <SectionHead
          id="team-head"
          title="Engineering Leadership & Core Team."
        >
          A dedicated team of computational engineers, systems architects, and simulation specialists committed to transforming engineering project governance and technical traceability.
        </SectionHead>

        {/* Team Display: Accordion on Desktop / Clean Carousel on Mobile */}
        <Reveal>
          <div className="relative mt-8">
            {/* Mobile View (< md): Clean Interactive Profile Card */}
            <div className="block md:hidden space-y-4">
              {/* Member Selector Pills */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none px-1">
                {team.map((m) => {
                  const isSel = m.id === activeId;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setActiveId(m.id)}
                      className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all border ${
                        isSel
                          ? 'border-cyan-400/60 bg-gradient-to-r from-violet-600/80 to-cyan-500/80 text-white shadow-md'
                          : 'border-white/15 bg-white/[0.05] text-slate-300 hover:text-white'
                      }`}
                    >
                      <img src={m.image} alt={m.name} className="h-5 w-5 rounded-full object-cover" />
                      <span>{m.name.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Mobile Member Card */}
              {(() => {
                const activeMember = team.find((t) => t.id === activeId) || team[0];
                return (
                  <motion.div
                    key={activeMember.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="relative h-[440px] rounded-3xl border border-white/20 bg-gradient-to-b from-[#1C1A42] via-[#0E2046] to-[#071329] p-6 shadow-2xl overflow-hidden flex flex-col justify-between"
                  >
                    {/* Background Portrait Photo */}
                    <div className="absolute inset-0 overflow-hidden">
                      <img
                        src={activeMember.image}
                        alt={activeMember.name}
                        className="h-full w-full object-cover object-top filter contrast-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071329] via-[#08152E]/70 to-[#0A1A3B]/80" />
                    </div>

                    {/* Member Details */}
                    <div className="relative z-10">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 font-mono">
                        {activeMember.role}
                      </span>
                      <h3 className="text-2xl font-extrabold text-white tracking-tight mt-1">
                        {activeMember.name}
                      </h3>
                      <span className="inline-block mt-2 rounded-full bg-cyan-400/15 border border-cyan-400/30 px-3 py-0.5 text-[10px] font-semibold text-cyan-200">
                        {activeMember.discipline}
                      </span>
                    </div>

                    {/* Bio & Navigation */}
                    <div className="relative z-10">
                      <p className="text-xs text-slate-200 leading-relaxed bg-[#07142E]/70 p-3.5 rounded-2xl border border-white/10 backdrop-blur-md">
                        {activeMember.bio}
                      </p>
                    </div>
                  </motion.div>
                );
              })()}
            </div>

            {/* Desktop View (>= md): Interactive Expanding Team Accordion */}
            <div className="hidden md:flex items-center justify-center gap-2 sm:gap-3 md:gap-4 h-[440px] md:h-[530px] max-w-6xl mx-auto">
              {team.map((member) => {
                const isActive = member.id === activeId;

                return (
                  <motion.div
                    layout
                    key={member.id}
                    onClick={() => setActiveId(member.id)}
                    onMouseEnter={() => setActiveId(member.id)}
                    className={`relative h-full overflow-hidden rounded-2xl sm:rounded-3xl border transition-all duration-300 cursor-pointer select-none ${
                      isActive
                        ? 'flex-[3.5] sm:flex-[4] border-white/30 bg-gradient-to-b from-[#1C1A42]/90 via-[#0E2046]/95 to-[#071329] shadow-[0_0_35px_rgba(139,92,246,0.35)]'
                        : 'flex-[0.7] sm:flex-[0.85] border-white/15 bg-white/[0.04] hover:border-cyan-300/40 hover:bg-white/[0.08]'
                    }`}
                    transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                  >
                    {/* Collapsed State: Grayscale vertical photo strip matching reference image */}
                    {!isActive && (
                      <div className="relative h-full w-full">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="h-full w-full object-cover object-center filter grayscale contrast-125 opacity-75 hover:opacity-100 transition-opacity"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-slate-950/30 hover:bg-transparent transition-colors" />
                        {/* Vertical name indicator */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap [writing-mode:vertical-rl] rotate-180 text-[10px] sm:text-xs font-mono font-semibold text-slate-300/80 tracking-widest uppercase">
                          {member.name}
                        </div>
                      </div>
                    )}

                    {/* Active Expanded State: Full portrait with top-left title matching reference image */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="relative h-full w-full flex flex-col justify-between p-6 sm:p-8"
                        >
                          {/* Ambient soft glow at top */}
                          <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#1E1B4B]/80 via-[#0E2046]/40 to-transparent z-10" />

                          {/* Member Role & Name at Top Left (exactly matching reference) */}
                          <div className="relative z-20">
                            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-cyan-300 font-mono">
                              {member.role}
                            </span>
                            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mt-1">
                              {member.name}
                            </h3>
                            <span className="inline-block mt-2 rounded-full bg-white/10 border border-white/15 px-3 py-0.5 text-[10px] font-semibold text-cyan-200">
                              {member.discipline}
                            </span>
                            <p className="mt-3 text-xs sm:text-sm text-slate-200 max-w-md leading-relaxed hidden sm:block">
                              {member.bio}
                            </p>
                          </div>

                          {/* Center/Bottom Portrait Photo */}
                          <div className="absolute inset-0 overflow-hidden">
                            <img
                              src={member.image}
                              alt={member.name}
                              className="h-full w-full object-cover object-top sm:object-center filter contrast-105"
                            />
                            {/* Subtle dark vignette to ensure text readability */}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071329] via-transparent to-[#101F42]/60" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            {/* Carousel Navigation Controls & Indicators */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 max-w-6xl mx-auto px-2">
              <div className="flex items-center gap-2">
                {team.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setActiveId(m.id)}
                    aria-label={`View ${m.name}`}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      m.id === activeId
                        ? 'w-8 bg-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]'
                        : 'w-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevMember}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition-all hover:bg-white/20 hover:border-cyan-300/40"
                  aria-label="Previous team member"
                >
                  ←
                </button>
                <button
                  onClick={nextMember}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl transition-all hover:bg-white/20 hover:border-cyan-300/40"
                  aria-label="Next team member"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
