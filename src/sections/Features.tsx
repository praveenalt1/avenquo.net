import { motion } from 'framer-motion';
import { SectionHead } from '../components/Reveal';

export default function Features() {
  return (
    <section id="features" className="section relative overflow-hidden bg-[#07132D]">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-[600px] w-[1000px] rounded-full bg-[#1A3A8F]/20 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-[450px] w-[500px] rounded-full bg-cyan-500/15 blur-[140px]" />

      <div className="container-x relative z-10 max-w-5xl">
        <SectionHead title="Engineering Project Management & Technical Capabilities.">
          Manage engineering projects, organize design information, and maintain technical records in one workspace.
        </SectionHead>

        {/* 2x2 Master Visual Cards Grid matching the uploaded reference image */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* ========================================================= */}
          {/* CARD 1 (Top-Left): "Engineering Project Organization" + Hologram */}
          {/* ========================================================= */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="group relative min-h-[220px] sm:min-h-[250px] rounded-[20px] sm:rounded-[24px] border border-cyan-400/25 bg-gradient-to-br from-[#0C2569] via-[#081B50] to-[#040E2C] p-5 sm:p-6 shadow-[0_20px_50px_rgba(2,8,28,0.7)] overflow-hidden flex flex-col justify-between"
          >
            {/* Ambient volumetric lighting */}
            <div className="pointer-events-none absolute -right-16 top-1/2 -translate-y-1/2 h-52 w-52 rounded-full bg-cyan-400/20 blur-[70px] group-hover:bg-cyan-400/30 transition-all" />
            <div className="pointer-events-none absolute left-0 bottom-0 h-32 w-32 rounded-full bg-blue-600/20 blur-[60px]" />

            {/* Main Content & Typography */}
            <div className="relative z-20 my-2 sm:my-3 max-w-[75%] sm:max-w-[70%]">
              <h3 className="text-xl sm:text-2xl lg:text-[26px] font-black text-white leading-[1.15] tracking-tight">
                Engineering <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-300">
                  Project Organization
                </span>
              </h3>
              <p className="mt-2 text-xs sm:text-[13px] text-slate-300 font-medium leading-relaxed">
                Create engineering projects, maintain project details, organize team assignments, and track project progress.
              </p>
            </div>

            {/* Right Graphic: 5.svg */}
            <div className="pointer-events-none absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 w-28 sm:w-36 md:w-40 h-36 sm:h-44 flex items-center justify-center opacity-35 sm:opacity-85 sm:group-hover:opacity-100 transition-opacity animate-float">
              <img
                src="/images/5.svg"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-contain drop-shadow-[0_0_35px_rgba(56,189,248,0.5)]"
              />
            </div>
          </motion.div>

          {/* ========================================================= */}
          {/* CARD 2 (Top-Right): "A Staking/Platform..." + 3D Token in Hand */}
          {/* ========================================================= */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="group relative min-h-[220px] sm:min-h-[250px] rounded-[20px] sm:rounded-[24px] border border-cyan-400/25 bg-gradient-to-br from-[#0C2569] via-[#081B50] to-[#040E2C] p-5 sm:p-6 shadow-[0_20px_50px_rgba(2,8,28,0.7)] overflow-hidden flex flex-col justify-between"
          >
            {/* Ambient volumetric lighting */}
            <div className="pointer-events-none absolute right-8 top-8 h-52 w-52 rounded-full bg-indigo-500/25 blur-[80px] group-hover:bg-indigo-500/35 transition-all" />

            {/* Main Content & Typography */}
            <div className="relative z-20 my-2 sm:my-3 max-w-[75%] sm:max-w-[70%]">
              <h3 className="text-base sm:text-lg lg:text-xl font-extrabold text-white leading-snug tracking-wider uppercase font-mono">
                Design Asset &amp; <br />
                <span className="text-cyan-300">Revision Management</span>
              </h3>
              <p className="mt-2 text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                Maintain CAD references, component specifications, supporting documents, and design revision histories.
              </p>
            </div>

            {/* Right Graphic: Design Asset & Revision Management.svg */}
            <div className="pointer-events-none absolute right-1 sm:right-3 bottom-1 sm:bottom-2 w-28 sm:w-36 md:w-40 h-36 sm:h-44 flex items-center justify-center opacity-35 sm:opacity-90 group-hover:opacity-100 transition-opacity">
              <img
                src="/images/Design Asset & Revision Management.svg"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-contain drop-shadow-[0_0_35px_rgba(99,102,241,0.5)]"
              />
            </div>
          </motion.div>

          {/* ========================================================= */}
          {/* CARD 3 (Bottom-Left): "YOUR 24/7 STRATEGIST." + Parachute */}
          {/* ========================================================= */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="group relative min-h-[220px] sm:min-h-[250px] rounded-[20px] sm:rounded-[24px] border border-cyan-400/25 bg-gradient-to-br from-[#0C2569] via-[#081B50] to-[#040E2C] p-5 sm:p-6 shadow-[0_20px_50px_rgba(2,8,28,0.7)] overflow-hidden flex flex-col justify-between"
          >
            {/* Ambient volumetric lighting */}
            <div className="pointer-events-none absolute right-12 bottom-12 h-52 w-52 rounded-full bg-cyan-500/20 blur-[80px] group-hover:bg-cyan-500/30 transition-all" />

            {/* Main Content & Typography */}
            <div className="relative z-20 my-2 sm:my-3 max-w-[75%] sm:max-w-[70%]">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-black text-white leading-tight tracking-tight uppercase">
                Simulation Scenario <br />
                <span className="text-cyan-300">Documentation</span>
              </h3>
              <p className="mt-2 text-xs sm:text-[13px] text-slate-300 leading-relaxed font-normal">
                Document simulation objectives, engineering parameters, material properties, boundary conditions, and associated configurations.
              </p>
            </div>

            {/* Right Graphic: Simulation Scenario Documentation.svg */}
            <div className="pointer-events-none absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 w-28 sm:w-36 md:w-40 h-36 sm:h-44 flex items-center justify-center opacity-35 sm:opacity-90 group-hover:opacity-100 transition-opacity animate-sway">
              <img
                src="/images/Simulation Scenario Documentation.svg"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-contain drop-shadow-[0_0_35px_rgba(56,189,248,0.5)]"
              />
            </div>
          </motion.div>

          {/* ========================================================= */}
          {/* CARD 4 (Bottom-Right): "This is only the beginning." + Shield */}
          {/* ========================================================= */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="group relative min-h-[220px] sm:min-h-[250px] rounded-[20px] sm:rounded-[24px] border border-cyan-400/25 bg-gradient-to-br from-[#0C2569] via-[#081B50] to-[#040E2C] p-5 sm:p-6 shadow-[0_20px_50px_rgba(2,8,28,0.7)] overflow-hidden flex flex-col justify-between"
          >
            {/* Ambient volumetric lighting */}
            <div className="pointer-events-none absolute right-8 bottom-8 h-52 w-52 rounded-full bg-blue-500/20 blur-[80px] group-hover:bg-blue-500/30 transition-all" />

            {/* Main Content & Typography */}
            <div className="relative z-20 my-2 sm:my-3 max-w-[75%] sm:max-w-[70%]">
              <h3 className="text-xl sm:text-2xl font-black text-white leading-tight tracking-tight">
                Technical Results <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-indigo-300">
                  &amp; Reporting
                </span>
              </h3>
              <p className="mt-2 text-xs sm:text-[13px] text-slate-300 leading-relaxed font-normal">
                Organize available simulation results, review documented scenarios, track design histories, and generate technical reports.
              </p>
            </div>

            {/* Footer Tagline */}
            <div className="relative z-20">
              <p className="text-[11px] sm:text-xs text-cyan-200/90 font-mono tracking-wide">
                Avenquo is building the future of computational engineering.
              </p>
            </div>

            {/* Right Graphic: 8.svg */}
            <div className="pointer-events-none absolute right-1 sm:right-3 bottom-1 sm:bottom-2 w-28 sm:w-36 md:w-40 h-36 sm:h-44 flex items-center justify-center opacity-35 sm:opacity-90 group-hover:opacity-100 transition-opacity">
              <img
                src="/images/8.svg"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-contain drop-shadow-[0_0_35px_rgba(59,130,246,0.5)]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
