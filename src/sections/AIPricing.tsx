import { Link } from 'react-router-dom';
import Reveal, { SectionHead } from '../components/Reveal';
import { aiPlans } from '../config/site';

export default function AIPricing() {
  return (
    <section className="section relative overflow-hidden bg-[#08152E]" aria-labelledby="aip">
      <div className="container-x relative z-10">
        <SectionHead id="aip" title="Extend Your Engineering Workflow with Intelligent Capabilities.">
          Proposed intelligence add-on tiers. These capabilities represent roadmap extensions designed to augment engineering search, model summarization, and automated compliance reporting.
        </SectionHead>

        <div className="grid gap-6 md:grid-cols-3">
          {aiPlans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <article className="h-full rounded-3xl border border-white/20 bg-white/[0.06] p-8 shadow-xl backdrop-blur-2xl flex flex-col justify-between hover:border-cyan-300/50 hover:bg-white/[0.1] transition-all">
                <div>
                  <span className="rounded-full bg-cyan-400/15 border border-cyan-400/30 px-3 py-1 text-xs font-mono text-cyan-200">
                    Roadmap Concept
                  </span>
                  <h3 className="text-2xl font-black text-white mt-4">{p.name}</h3>
                  <p className="mt-2 text-xs text-slate-300 font-mono">
                    {p.price || 'Pricing upon launch'} · {p.limits}
                  </p>
                  <ul className="my-6 space-y-3 text-sm">
                    {p.items.map((x) => (
                      <li key={x} className="flex items-start gap-2.5 text-slate-200">
                        <span className="text-cyan-300 font-bold">›</span>
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to="/contact" className="w-full py-3.5 rounded-full border border-white/20 bg-white/10 text-center text-xs font-bold text-white hover:bg-white/20 hover:border-cyan-300/40 transition-all">
                  Inquire About Early Access
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
