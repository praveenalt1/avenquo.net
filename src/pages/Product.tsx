import { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import './Product.css';

type WorkspaceView = 'projects' | 'scenarios' | 'revisions';

const modules = [
  {
    number: '01',
    title: 'Engineering Project & Design Management',
    description: 'Bring project context, design references, ownership, and engineering work into a structured workspace.',
    details: 'Organize mechanical, structural, aerospace, industrial, and R&D work by project.',
  },
  {
    number: '02',
    title: 'Simulation Scenario Documentation',
    description: 'Record the intent and setup around an analysis without running the solver.',
    details: 'Capture objectives, input parameters, boundary conditions, material properties, and test configurations.',
  },
  {
    number: '03',
    title: 'Design Revision & Technical Documentation',
    description: 'Keep design revisions and their supporting technical documents connected to project context.',
    details: 'Make references, revision notes, and documentation easier to review together.',
  },
  {
    number: '04',
    title: 'Simulation Results & Reporting',
    description: 'Organize analysis records and result files, then assemble technical reporting around them.',
    details: 'Compare documented records and report artifacts; computational analysis remains external.',
  },
  {
    number: '05',
    title: 'User Access & Project Governance',
    description: 'Give teams a clear place to coordinate project participation and review responsibilities.',
    details: 'Support role-aware workflows and traceable project activity as the platform evolves.',
  },
];

const workflow = [
  {
    phase: 'Phase 01',
    title: 'Create Engineering Project',
    description: 'Set up a shared project space and capture its engineering context.',
  },
  {
    phase: 'Phase 02',
    title: 'Organize Design Assets',
    description: 'Collect model references, revision history, and technical documents.',
  },
  {
    phase: 'Phase 03',
    title: 'Document Simulation Scenarios',
    description: 'Record objectives, parameters, boundary conditions, materials, and test configurations.',
  },
  {
    phase: 'Phase 04',
    title: 'Review Results & Generate Reports',
    description: 'Relate analysis records and result artifacts to revisions and technical reports.',
  },
];

const workspaceViews: { id: WorkspaceView; label: string }[] = [
  { id: 'projects', label: 'Project records' },
  { id: 'scenarios', label: 'Scenario setup' },
  { id: 'revisions', label: 'Revision comparison' },
];

const workspaceContent: Record<WorkspaceView, {
  eyebrow: string;
  title: string;
  description: string;
  fields: { label: string; value: string }[];
  records: string[];
}> = {
  projects: {
    eyebrow: 'PROJECT RECORD · SAMPLE',
    title: 'Wing bracket study',
    description: 'Illustrative mechanical design project',
    fields: [
      { label: 'Discipline', value: 'Aerospace structures' },
      { label: 'Design reference', value: 'Bracket assembly · Model ref A-17' },
      { label: 'Current revision', value: 'Rev C · Review record' },
      { label: 'Related records', value: '2 scenario notes · 3 documents' },
    ],
    records: ['Wing bracket study', 'Actuator housing review', 'Thermal enclosure concept'],
  },
  scenarios: {
    eyebrow: 'SCENARIO NOTE · SAMPLE',
    title: 'Static load case',
    description: 'Illustrative setup documentation · Not solver output',
    fields: [
      { label: 'Objective', value: 'Document load-path review' },
      { label: 'Input parameters', value: 'Load case LC-02 · Reference only' },
      { label: 'Boundary conditions', value: 'Mounting faces · Defined in scenario note' },
      { label: 'Material / test', value: 'Alloy reference · Bench test configuration B' },
    ],
    records: ['Static load case', 'Modal study setup', 'Thermal cycle notes'],
  },
  revisions: {
    eyebrow: 'REVISION REVIEW · SAMPLE',
    title: 'Bracket assembly',
    description: 'Illustrative comparison of documented design records',
    fields: [
      { label: 'Previous revision', value: 'Rev B · Design reference' },
      { label: 'Current revision', value: 'Rev C · Design reference' },
      { label: 'Change note', value: 'Rib geometry reference updated' },
      { label: 'Linked records', value: 'Scenario note · Analysis record · Report draft' },
    ],
    records: ['Bracket assembly · Rev C', 'Mount plate · Rev B', 'Joint detail · Rev A'],
  },
};

const roadmap = [
  {
    number: '01',
    title: 'Engineering project organization',
    description: 'Shape project workspaces around engineering context, design references, ownership, and related records.',
  },
  {
    number: '02',
    title: 'Simulation scenario documentation',
    description: 'Refine how teams capture objectives, inputs, boundary conditions, materials, and test configurations.',
  },
  {
    number: '03',
    title: 'Revision and result comparison',
    description: 'Develop clearer ways to review design revisions alongside analysis records and result artifacts.',
  },
  {
    number: '04',
    title: 'Technical reporting workflows',
    description: 'Improve how engineering teams collect traceable records and supporting files for technical reports.',
  },
  {
    number: '05',
    title: 'Role and audit governance',
    description: 'Research project access patterns, review responsibilities, and useful activity history.',
  },
  {
    number: '06',
    title: 'Interoperability and AI-readiness research',
    description: 'Explore future metadata and exchange approaches without implying active CAD or solver integrations.',
  },
];

const technologyFoundation = [
  {
    index: '01 / PHYSICS-INFORMED MODELING',
    name: 'NVIDIA PhysicsNeMo SDK',
    description: 'Physics-informed machine learning and surrogate-modeling workflows across engineering domains, including CFD and structural or crash analysis. Relevant to Avenquo’s simulation scenario history, parameter tracking, and future surrogate-modeling research.',
  },
  {
    index: '02 / 3D AND CAE INTEROPERABILITY',
    name: 'NVIDIA OpenUSD Exchange SDK & Omniverse Kit / Kit-CAE',
    description: 'OpenUSD asset and scene exchange with 3D and CAE pipeline tooling. Relevant to organizing CAD and model references and exploring future OpenUSD interoperability concepts.',
  },
  {
    index: '03 / GPU COMPUTING AND VISUALIZATION',
    name: 'NVIDIA cuDSS (CUDA-X Direct Sparse Solver) & RTX',
    description: 'GPU-accelerated direct sparse linear solving for engineering simulation workloads, alongside real-time ray-traced visualization concepts. Presented for technical awareness only.',
  },
];

export default function Product() {
  const [activeView, setActiveView] = useState<WorkspaceView>('projects');
  const activeContent = workspaceContent[activeView];

  return (
    <div className="product-page">
      <Seo
        title="Product — Engineering Design & Simulation Management | Avenquo"
        description="Explore Avenquo's engineering project organization, design revision records, simulation scenario documentation, and technical reporting workflows."
        path="/product"
      />

      <section className="product-hero" aria-labelledby="product-title">
        <div className="product-container product-hero-grid">
          <div className="product-hero-copy">
            <span className="product-eyebrow"><span aria-hidden="true" /> ENGINEERING WORKSPACE</span>
            <h1 id="product-title">Engineering work, <span>clearly connected.</span></h1>
            <p className="product-lead">
              Avenquo helps engineering teams organize projects, design revisions, simulation scenarios, analysis records, and technical reports in one structured workspace.
            </p>
            <div className="product-hero-actions">
              <Link to="/contact" className="product-button product-button-primary">
                Talk with our team <span aria-hidden="true">→</span>
              </Link>
              <a href="#modules" className="product-button product-button-secondary">
                Explore the modules <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p className="product-hero-note">Workflow management for engineering teams—not a CAD authoring or solver execution tool.</p>
          </div>

          <div className="product-hero-visual" aria-label="Illustration of connected engineering project records">
            <div className="product-visual-orbit product-orbit-one" />
            <div className="product-visual-orbit product-orbit-two" />
            <div className="product-visual-glow" />
            <div className="product-project-card">
              <div className="product-project-card-top">
                <span className="product-status-dot" />
                <span>ENGINEERING PROJECT</span>
                <span className="product-card-menu" aria-hidden="true">···</span>
              </div>
              <h2>Propulsion mount assembly</h2>
              <p>Design references · Scenario notes · Technical records</p>
              <div className="product-visual-records">
                <div><span className="product-record-icon">D</span><span>Design assets</span><span>04</span></div>
                <div><span className="product-record-icon">S</span><span>Scenario records</span><span>02</span></div>
                <div><span className="product-record-icon">R</span><span>Revision history</span><span>03</span></div>
              </div>
              <div className="product-visual-footer"><span>WORKSPACE PREVIEW</span><span>ILLUSTRATIVE</span></div>
            </div>
            <div className="product-float-chip product-chip-revision"><span>REV C</span><span>Design record</span></div>
            <div className="product-float-chip product-chip-scenario"><span>SCENARIO</span><span>Setup documented</span></div>
          </div>
        </div>
      </section>

      <section id="modules" className="product-section product-modules" aria-labelledby="modules-title">
        <div className="product-container">
          <div className="product-section-heading">
            <span className="product-eyebrow">CORE WORKFLOW</span>
            <h2 id="modules-title">A connected view of engineering work.</h2>
            <p>Keep project context, design records, and simulation documentation connected from the first reference through technical review.</p>
          </div>

          <div className="product-module-grid">
            {modules.map((module) => (
              <article className="product-module-card" key={module.number}>
                <div className="product-module-number">{module.number}</div>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
                <div className="product-module-detail">{module.details}</div>
              </article>
            ))}
          </div>

          <div className="product-scope-note">
            <span className="product-scope-symbol" aria-hidden="true">i</span>
            <p><strong>Clear scope boundary.</strong> Direct computational simulation, CAD geometry authoring or generation, physics-based solver processing, and live integrations with external CAD or simulation tools are outside the initial core implementation scope.</p>
          </div>
        </div>
      </section>

      <section id="workflow" className="product-section product-workflow" aria-labelledby="workflow-title">
        <div className="product-container">
          <div className="product-section-heading">
            <span className="product-eyebrow">FROM PROJECT TO REPORT</span>
            <h2 id="workflow-title">A practical engineering workflow.</h2>
            <p>Give every stage a clear place for the records and context teams need to review.</p>
          </div>
          <ol className="product-workflow-grid">
            {workflow.map((step, index) => (
              <li className="product-workflow-step" key={step.phase}>
                <div className="product-workflow-marker">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {index < workflow.length - 1 && <span className="product-workflow-connector" aria-hidden="true" />}
                </div>
                <div>
                  <span className="product-workflow-phase">{step.phase}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="product-section product-preview-section" aria-labelledby="preview-title">
        <div className="product-container">
          <div className="product-preview-intro">
            <div className="product-section-heading">
              <span className="product-eyebrow">A CLOSER LOOK</span>
              <h2 id="preview-title">Explore a sample workspace.</h2>
              <p>Switch between illustrative records to see how project context can bring design and simulation documentation together.</p>
            </div>
            <span className="product-sample-label"><span aria-hidden="true" /> ILLUSTRATIVE SAMPLE DATA · FRONTEND-ONLY</span>
          </div>

          <div className="product-workspace">
            <aside className="product-workspace-sidebar" aria-label="Sample workspace views">
              <div className="product-workspace-brand"><span className="product-workspace-mark">A</span><span>AVENQUO <small>WORKSPACE PREVIEW</small></span></div>
              <span className="product-sidebar-label">ENGINEERING RECORDS</span>
              <div className="product-view-switcher" role="group" aria-label="Choose an illustrative workspace view">
                {workspaceViews.map((view) => (
                  <button
                    className={activeView === view.id ? 'product-view-button is-active' : 'product-view-button'}
                    key={view.id}
                    type="button"
                    aria-pressed={activeView === view.id}
                    onClick={() => setActiveView(view.id)}
                  >
                    <span className="product-view-marker" aria-hidden="true">{view.id === 'projects' ? 'P' : view.id === 'scenarios' ? 'S' : 'R'}</span>
                    {view.label}
                    {activeView === view.id && <span className="product-view-current" aria-hidden="true">•</span>}
                  </button>
                ))}
              </div>
              <div className="product-sidebar-project"><span>ACTIVE SAMPLE PROJECT</span><strong>Propulsion mount assembly</strong><small>Illustrative record · Not live data</small></div>
              <div className="product-sidebar-disclaimer">No backend requests or solver execution occur in this preview.</div>
            </aside>

            <div className="product-workspace-panel" aria-live="polite">
              <div className="product-workspace-toolbar">
                <div><span>PROJECTS</span><span aria-hidden="true">/</span><strong>{activeContent.title}</strong></div>
                <span className="product-workspace-tag">SAMPLE RECORD</span>
              </div>
              <div className="product-workspace-content">
                <div className="product-record-list">
                  <span className="product-sidebar-label">RELATED RECORDS</span>
                  {activeContent.records.map((record, index) => (
                    <div className={index === 0 ? 'product-record-item is-current' : 'product-record-item'} key={record}>
                      <span className="product-record-file" aria-hidden="true">{activeView === 'scenarios' ? 'S' : activeView === 'revisions' ? 'R' : 'D'}</span>
                      <span>{record}</span>
                    </div>
                  ))}
                </div>
                <div className="product-record-detail">
                  <span className="product-record-eyebrow">{activeContent.eyebrow}</span>
                  <h3>{activeContent.title}</h3>
                  <p className="product-record-description">{activeContent.description}</p>
                  <dl>
                    {activeContent.fields.map((field) => (
                      <div className="product-record-field" key={field.label}>
                        <dt>{field.label}</dt>
                        <dd>{field.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <div className="product-workspace-footer"><span>ILLUSTRATIVE INTERFACE ONLY</span><span>EXAMPLE RECORDS · NOT CONNECTED TO A LIVE SYSTEM</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="architecture" className="product-section product-architecture" aria-labelledby="architecture-title">
        <div className="product-container">
          <div className="product-section-heading">
            <span className="product-eyebrow">TECHNICAL ARCHITECTURE</span>
            <h2 id="architecture-title">A clear separation of concerns.</h2>
            <p>A conceptual layer model: PHP/Laravel describes workflow concepts, not a claim that a backend implementation or any external integration is active.</p>
          </div>

          <div className="product-architecture-stack">
            <article className="product-architecture-layer">
              <div className="product-layer-index">01</div>
              <div><span className="product-layer-label">INTERFACE</span><h3>Presentation Layer</h3></div>
              <p>Browser-based workspace for engineering project views, record navigation, and review experiences.</p>
              <span className="product-layer-tech">React · TypeScript · Tailwind CSS</span>
            </article>
            <article className="product-architecture-layer">
              <div className="product-layer-index">02</div>
              <div><span className="product-layer-label">WORKFLOW</span><h3>Application &amp; Workflow Layer</h3></div>
              <p>PHP/Laravel workflow concepts for organizing project records, revision relationships, access, and review activity.</p>
              <span className="product-layer-tech">PHP / Laravel concepts</span>
            </article>
            <article className="product-architecture-layer">
              <div className="product-layer-index">03</div>
              <div><span className="product-layer-label">PERSISTENCE</span><h3>Data &amp; File / Object Storage Layer</h3></div>
              <p>SQL records for structured project information alongside file or object storage for model references, documents, and result artifacts.</p>
              <span className="product-layer-tech">SQL records · File / object storage</span>
            </article>
          </div>
          <p className="product-architecture-note">External CAD and solver integrations are not active in the core build. Simulation execution and geometry authoring remain outside the initial scope.</p>
        </div>
      </section>

      <section className="product-section product-nvidia" aria-labelledby="nvidia-title">
        <div className="product-container">
          <div className="product-section-heading">
            <span className="product-eyebrow">TECHNOLOGY FOUNDATION · SHOWCASE ONLY</span>
            <h2 id="nvidia-title">A view toward advanced engineering ecosystems.</h2>
            <p>These NVIDIA SDKs and technologies are presented strictly for technical positioning and awareness in Avenquo’s engineering design and simulation management domain. They are proposed concepts—not implemented, integrated, or deployed as live solver engines or external integrations in the PHP/Laravel web application.</p>
          </div>
          <div className="product-nvidia-grid">
            {technologyFoundation.map((technology) => (
              <article className="product-nvidia-card" key={technology.name}>
                <span className="product-proposed">Proposed</span>
                <span className="product-nvidia-index">{technology.index}</span>
                <h3>{technology.name}</h3>
                <p>{technology.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="product-roadmap" aria-labelledby="roadmap-title">
        <div className="product-container">
          <div className="product-roadmap-heading">
            <span className="product-roadmap-eyebrow">ENGINEERING SYSTEMS / FORWARD PLAN</span>
            <h2 id="roadmap-title">Advanced Technology Roadmap — Q3–Q4 Plan</h2>
            <p>Planned Milestones &amp; Development Stages</p>
          </div>
          <ol className="product-roadmap-grid">
            {roadmap.map((milestone) => (
              <li className="product-roadmap-card" key={milestone.number}>
                <div className="product-roadmap-card-top">
                  <span className="product-roadmap-number">{milestone.number}</span>
                  <span className="product-planned">PLANNED</span>
                </div>
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
              </li>
            ))}
          </ol>
          <p className="product-roadmap-footnote">Roadmap themes are directional plans. No delivery dates or completion commitments are implied.</p>
        </div>
      </section>
    </div>
  );
}
