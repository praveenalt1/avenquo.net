import Seo from '../components/Seo';
import Reveal, { SectionHead } from '../components/Reveal';
import { site } from '../config/site';

const groups = [
  { name: 'Executive Leadership', desc: 'Directing strategic initiatives in computational design and engineering cloud platforms.' },
  { name: 'Simulation & Systems Architecture', desc: 'Overseeing schema definitions, FEA/CFD parameter models, and CAD interoperability.' },
  { name: 'Engineering Documentation & QA', desc: 'Ensuring AS9100/ISO traceability standards, revision integrity, and audit logging.' },
];

export default function About() {
  return (
    <div className="pt-24 bg-[#08152E] min-h-screen">
      <Seo title="About — Avenquo" description="Avenquo mission, corporate vision, and organizational governance." path="/about" />
      <section className="section">
        <div className="container-x">
          <Reveal className="mb-12 max-w-4xl">
            <span className="rounded-full bg-cyan-400/15 border border-cyan-400/30 px-3.5 py-1 text-xs font-semibold text-cyan-200 uppercase tracking-wider font-mono">
              Company Overview
            </span>
            <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl text-white">
              About Avenquo
            </h1>
            <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-slate-300">
              <p>
                Avenquo provides a centralized workspace for managing engineering projects, design records, simulation configurations, and technical documentation. It helps engineering teams maintain organized workflows, track design revisions, and improve project visibility.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 mt-8">
            <Reveal>
              <div className="rounded-3xl border border-white/20 bg-white/[0.06] p-8 shadow-xl backdrop-blur-2xl h-full">
                <span className="rounded-full bg-cyan-400/15 border border-cyan-400/30 px-3 py-1 text-xs font-semibold text-cyan-200">
                  Our Mission
                </span>
                <h2 className="text-2xl font-black text-white mt-4">Make Complex Engineering Traceable &amp; Collaborative</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  To simplify engineering project management by providing structured tools for organizing design records, managing simulation configurations, and improving technical collaboration.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="rounded-3xl border border-white/20 bg-white/[0.06] p-8 shadow-xl backdrop-blur-2xl h-full">
                <span className="rounded-full bg-violet-400/15 border border-violet-400/30 px-3 py-1 text-xs font-semibold text-violet-200">
                  Our Vision
                </span>
                <h2 className="text-2xl font-black text-white mt-4">Pioneering the Next Era of Computational Design</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  To create a more connected engineering environment where design knowledge, technical information, and simulation workflows are organized and accessible.
                </p>
              </div>
            </Reveal>
          </div>

        </div>
      </section>

      {/* Leadership & Teams */}
      <section id="team" className="section pt-0">
        <div className="container-x">
          <SectionHead title="Organizational Structure." />
          <div className="rounded-3xl border border-cyan-400/40 bg-white/[0.06] p-8 shadow-xl backdrop-blur-2xl mb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-bold text-cyan-200 uppercase tracking-wider font-mono">
                  Founder &amp; Managing Director
                </span>
                <h3 className="text-3xl font-black text-white mt-2">{site.founder}</h3>
                <p className="text-xs text-slate-300 mt-1">Founder, Avenquo Associates · Leading computational design and engineering platforms.</p>
              </div>
              <span className="rounded-2xl bg-white/10 border border-white/20 px-4 py-2 font-mono text-xs text-cyan-300">
                Founded: Sept 22, 2023
              </span>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {groups.map((g) => (
              <div key={g.name} className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 shadow-xl">
                <h3 className="font-bold text-white text-lg">{g.name}</h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">{g.desc}</p>
                <p className="mt-4 font-mono text-[11px] text-cyan-300/80">Active Divisions: Colombo / New York</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
