import { Link } from 'react-router-dom';
import { SectionHead } from '../components/Reveal';
import { site } from '../config/site';
import { useFormspree } from '../lib/useFormspree';
import { FormStatusMsg } from './Contact';

export default function Demo() {
  const { status, message, submit } = useFormspree(site.formspree.demo);
  const busy = status === 'loading';

  return (
    <section id="demo" className="section relative overflow-hidden bg-[#08152E]">
      <div className="container-x relative z-10 grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-cyan-200 mb-6 backdrop-blur-md">
            <span>✦ Live Interactive Walkthrough</span>
          </div>
          <SectionHead title="Experience the Avenquo Workspace in Action.">
            Schedule a personalized walkthrough of the engineering project dashboards, CAD reference vaults, simulation parameter tracking, and automated reporting suite.
          </SectionHead>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/#platform" className="btn-ghost">
              Explore Platform Modules
            </Link>
            <Link to="/contact" className="btn-ghost">
              Contact Enterprise Sales
            </Link>
          </div>
        </div>

        {/* Demo Request Card */}
        <div className="rounded-3xl border border-white/20 bg-white/[0.08] p-8 shadow-2xl backdrop-blur-2xl">
          <h3 className="text-xl font-bold text-white mb-2">Request Technical Demonstration</h3>
          <p className="text-xs text-slate-300 mb-6">Our computational engineering specialists will configure a scenario session matched to your domain.</p>

          <form onSubmit={submit} className="space-y-4" aria-label="Request a live demo">
            <input type="hidden" name="_subject" value="Avenquo demo request" />
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="d-name">Full Name</label>
                <input id="d-name" name="name" required autoComplete="name" className="field" placeholder="e.g. Dr. Alex Vance" />
              </div>
              <div>
                <label className="label" htmlFor="d-email">Engineering Email</label>
                <input id="d-email" name="email" type="email" required autoComplete="email" className="field" placeholder="name@company.com" />
              </div>
              <div>
                <label className="label" htmlFor="d-co">Organization / Company</label>
                <input id="d-co" name="company" required autoComplete="organization" className="field" placeholder="AeroDynamics Corp" />
              </div>
              <div>
                <label className="label" htmlFor="d-job">Role / Job Title</label>
                <input id="d-job" name="job_title" autoComplete="organization-title" className="field" placeholder="Lead Simulation Engineer" />
              </div>
              <div>
                <label className="label" htmlFor="d-disc">Primary Discipline</label>
                <input id="d-disc" name="discipline" className="field" placeholder="Structural FEA / CFD" />
              </div>
              <div>
                <label className="label" htmlFor="d-team">Team Size</label>
                <input id="d-team" name="team_size" type="number" min={1} className="field" placeholder="10" />
              </div>
            </div>

            <div>
              <label className="label" htmlFor="d-msg">Project Requirements / Workflow Context</label>
              <textarea id="d-msg" name="message" rows={3} className="field" placeholder="Tell us about your current design asset and simulation management setup..." />
            </div>

            <button
              className="w-full py-4 rounded-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400 text-white font-bold text-sm shadow-[0_0_25px_rgba(139,92,246,0.45)] hover:shadow-[0_0_35px_rgba(6,182,212,0.65)] hover:-translate-y-0.5 transition-all disabled:opacity-50"
              disabled={busy}
            >
              {busy ? 'Submitting Request…' : 'Schedule Technical Demo'}
            </button>

            <FormStatusMsg status={status} message={message} ok="Thank you. We have received your demo request and our engineering team will be in touch shortly." />
          </form>
        </div>
      </div>
    </section>
  );
}
