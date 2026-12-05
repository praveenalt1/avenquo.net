import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHead } from '../components/Reveal';
import { site } from '../config/site';

// BA-aligned Engineering Projects Data
interface ProjectItem {
  id: string;
  name: string;
  discipline: 'Aerospace' | 'Thermal' | 'Automotive' | 'Turbomachinery';
  status: 'Active Review' | 'Simulation Verified' | 'Mesh Convergence' | 'Parameter Setup';
  progress: number;
  lead: string;
  updated: string;
  parameters: number;
}

const initialProjects: ProjectItem[] = [
  {
    id: 'PRJ-101',
    name: 'Aero-Bracket Topology Optimization v4',
    discipline: 'Aerospace',
    status: 'Active Review',
    progress: 84,
    lead: 'Nilan Pathmanathan',
    updated: '12m ago',
    parameters: 48,
  },
  {
    id: 'PRJ-102',
    name: 'Cryogenic Liquid Fuel Pump Housing',
    discipline: 'Thermal',
    status: 'Simulation Verified',
    progress: 92,
    lead: 'Dr. Elena Rostova',
    updated: '1h ago',
    parameters: 36,
  },
  {
    id: 'PRJ-103',
    name: 'Lightweight Carbon Chassis Sub-Frame',
    discipline: 'Automotive',
    status: 'Mesh Convergence',
    progress: 68,
    lead: 'Marcus Vance',
    updated: '3h ago',
    parameters: 54,
  },
  {
    id: 'PRJ-104',
    name: 'High-Pressure Turbine Blade Film Cooling',
    discipline: 'Turbomachinery',
    status: 'Parameter Setup',
    progress: 45,
    lead: 'Sarah Chen',
    updated: '5h ago',
    parameters: 32,
  },
];

// BA-aligned CAD & Design Assets
const designAssets = [
  { id: 'AST-801', name: 'Mounting Node Assembly Matrix', format: 'STEP / Parasolid', version: 'Rev 4.2', size: '142.8 MB', state: 'Synchronized', discipline: 'Aerospace' },
  { id: 'AST-802', name: 'Material Constitutive Deck — Ti-6Al-4V', format: 'JSON / Spec', version: 'v2.1', size: '8.4 MB', state: 'Approved', discipline: 'Materials' },
  { id: 'AST-803', name: 'Complete Powertrain Assembly Hierarchy', format: 'OpenUSD Scene', version: 'v5.0', size: '380.2 MB', state: 'Locked', discipline: 'Automotive' },
  { id: 'AST-804', name: 'Structural Constraint & Bolting Rig', format: 'Nastran BDF', version: 'v3.4', size: '24.6 MB', state: 'Ready', discipline: 'FEA Deck' },
];

// BA-aligned Simulation Scenarios
const simulationScenarios = [
  { id: 'SCN-901', name: 'Nonlinear Static Max Load (35kN)', condition: 'Fixed Base Flange · Multi-axial', params: '24 Parameters', status: 'Converged', margin: '+18.4% Yield' },
  { id: 'SCN-902', name: 'Thermal Shock Transient (-50°C to 280°C)', condition: 'Convective Fluid Interface', params: '18 Parameters', status: 'Verified', margin: 'Safe Margin' },
  { id: 'SCN-903', name: 'Random Vibration Power Spectral Density', condition: 'Frequency Sweep 20Hz - 2kHz', params: '14 Parameters', status: 'In Review', margin: '1.24x SF' },
  { id: 'SCN-904', name: 'Aero-elastic Transonic Flutter Mach 0.85', condition: 'Dynamic Pressure 45 kPa', params: '32 Parameters', status: 'Simulating', margin: 'Processing' },
];

// BA-aligned Revisions
const revisionAudit = [
  { rev: 'REV-04', summary: 'Fillet radius thickened to 4.5mm to eliminate localized notch stress', author: 'N. Pathmanathan (Founder)', date: 'Today, 10:45 AM', hash: '0x8f2a...e491', status: 'Approved' },
  { rev: 'REV-03', summary: 'Material substituted with Al 7075-T6 for 18% weight reduction', author: 'Dr. Elena Rostova', date: 'Yesterday, 04:20 PM', hash: '0x3c1b...a720', status: 'Approved' },
  { rev: 'REV-02', summary: 'Boundary constraints adjusted for fixed bolting flanges', author: 'Marcus Vance', date: 'Nov 19, 2026', hash: '0x7e44...c819', status: 'Verified' },
  { rev: 'REV-01', summary: 'Initial CAD baseline uploaded from engineering master deck', author: 'System Ingestion', date: 'Nov 17, 2026', hash: '0x1a99...02ff', status: 'Archived' },
];

// Bar Chart Monthly Data
const monthlyBarData = [
  { month: 'Jan', params: 22, converged: 18, pVal: '28,450', cVal: '24,120' },
  { month: 'Feb', params: 29, converged: 24, pVal: '34,200', cVal: '30,100' },
  { month: 'Mar', params: 36, converged: 31, pVal: '39,800', cVal: '35,400' },
  { month: 'Apr', params: 44, converged: 39, pVal: '43,787', cVal: '39,784' },
  { month: 'May', params: 38, converged: 33, pVal: '40,120', cVal: '36,500' },
  { month: 'Jun', params: 34, converged: 30, pVal: '36,900', cVal: '32,800' },
  { month: 'Jul', params: 42, converged: 38, pVal: '42,400', cVal: '38,900' },
];

export default function Platform() {
  const [activeNav, setActiveNav] = useState<'dashboard' | 'projects' | 'assets' | 'scenarios' | 'revisions'>('dashboard');
  const [activeBarIdx, setActiveBarIdx] = useState<number>(3); // April as active in screenshot
  const [searchQuery, setSearchQuery] = useState('');
  const [disciplineFilter, setDisciplineFilter] = useState<string>('All');
  const [notificationCount, setNotificationCount] = useState<number>(3);
  const [showNotificationPopup, setShowNotificationPopup] = useState<boolean>(false);

  useEffect(() => {
    const onTabSelect = (e: Event) => {
      const tab = (e as CustomEvent<'dashboard' | 'projects' | 'assets' | 'scenarios' | 'revisions'>).detail;
      if (tab) setActiveNav(tab);
    };
    window.addEventListener('avenquo:platform-tab', onTabSelect);
    return () => window.removeEventListener('avenquo:platform-tab', onTabSelect);
  }, []);

  // Filter projects based on search & discipline
  const filteredProjects = initialProjects.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDisc = disciplineFilter === 'All' || p.discipline === disciplineFilter;
    return matchesSearch && matchesDisc;
  });

  return (
    <section id="platform" className="section relative overflow-hidden bg-[#0A1A3A]">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[1000px] rounded-full bg-indigo-500/15 blur-[150px]" />
      <div className="pointer-events-none absolute -bottom-20 right-10 h-[450px] w-[450px] rounded-full bg-cyan-500/15 blur-[130px]" />

      <div className="container-x relative z-10 max-w-7xl">
        <SectionHead title="A Unified Workspace for the Entire Engineering & Simulation Lifecycle.">
          Avenquo brings project governance, technical CAD specifications, simulation parameters, and analysis documentation together. Experience the live interactive workspace designed for computational design teams.
        </SectionHead>

        {/* Master Application Window Container in DealDeck-style light aesthetic */}
        <div className="mt-8 rounded-[28px] sm:rounded-[36px] border border-white/25 bg-[#EDEFF5] p-2.5 sm:p-5 shadow-[0_25px_70px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
          {/* Outer App Frame Controls */}
          <div className="flex items-center justify-between px-3 py-2 pb-3.5 border-b border-slate-200/80 mb-3 text-slate-600 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
              <span className="h-3 w-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
              <span className="h-3 w-3 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
              <span className="ml-3 font-semibold text-slate-700 hidden sm:inline">avenquo.net // Engineering Workspace v4.2 · Live Session</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-100 border border-emerald-300 px-2.5 sm:px-3 py-0.5 text-[10px] sm:text-[11px] font-bold text-emerald-700 whitespace-nowrap">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Cloud Sync Active
              </span>
            </div>
          </div>

          {/* Mobile Navigation Tab Bar (visible on < lg) */}
          <div className="flex lg:hidden overflow-x-auto gap-1.5 p-1.5 bg-white rounded-2xl border border-slate-200/70 shadow-sm scrollbar-none mb-3">
            <button
              onClick={() => setActiveNav('dashboard')}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeNav === 'dashboard' ? 'bg-[#3758F9] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              📊 Overview
            </button>
            <button
              onClick={() => setActiveNav('projects')}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeNav === 'projects' ? 'bg-[#3758F9] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              📁 Projects (4)
            </button>
            <button
              onClick={() => setActiveNav('assets')}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeNav === 'assets' ? 'bg-[#3758F9] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              📦 CAD Assets
            </button>
            <button
              onClick={() => setActiveNav('scenarios')}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeNav === 'scenarios' ? 'bg-[#3758F9] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              ⚡ Simulations
            </button>
            <button
              onClick={() => setActiveNav('revisions')}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeNav === 'revisions' ? 'bg-[#3758F9] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              🕒 Audit Trail
            </button>
          </div>

          {/* Main SaaS Dashboard Layout: Sidebar + Canvas */}
          <div className="flex flex-col lg:flex-row gap-4 items-stretch">
            {/* ========================================================= */}
            {/* LEFT SIDEBAR (Desktop matching DealDeck screenshot) */}
            {/* ========================================================= */}
            <aside className="hidden lg:flex w-64 shrink-0 rounded-2xl sm:rounded-3xl bg-white p-5 shadow-sm border border-slate-200/60 flex-col justify-between">
              <div>
                {/* Brand Logo */}
                <div className="flex items-center gap-2.5 pb-6 border-b border-slate-100">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[#3758F9] to-cyan-400 text-white shadow-md font-black text-lg">
                    A
                  </div>
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Avenquo</h2>
                    <p className="text-[10px] text-slate-600 font-mono">Engineering Cloud</p>
                  </div>
                </div>

                {/* Navigation Sections */}
                <div className="mt-5 space-y-6">
                  {/* Section 1: MENU */}
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600 px-3 mb-2 font-mono">
                      Menu
                    </p>
                    <nav className="space-y-1">
                      <button
                        onClick={() => setActiveNav('dashboard')}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all text-left ${
                          activeNav === 'dashboard'
                            ? 'bg-[#3758F9] text-white shadow-[0_4px_14px_rgba(55,88,249,0.35)]'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <span>Dashboard</span>
                      </button>

                      <button
                        onClick={() => setActiveNav('projects')}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all text-left ${
                          activeNav === 'projects'
                            ? 'bg-[#3758F9] text-white shadow-[0_4px_14px_rgba(55,88,249,0.35)]'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span>Projects</span>
                        </div>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full ${activeNav === 'projects' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>
                          4
                        </span>
                      </button>

                      <button
                        onClick={() => setActiveNav('assets')}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all text-left ${
                          activeNav === 'assets'
                            ? 'bg-[#3758F9] text-white shadow-[0_4px_14px_rgba(55,88,249,0.35)]'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <span>CAD & 3D Assets</span>
                      </button>

                      <button
                        onClick={() => setActiveNav('scenarios')}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all text-left ${
                          activeNav === 'scenarios'
                            ? 'bg-[#3758F9] text-white shadow-[0_4px_14px_rgba(55,88,249,0.35)]'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <span>Simulations</span>
                      </button>
                    </nav>
                  </div>

                  {/* Section 2: GOVERNANCE & TRACEABILITY */}
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600 px-3 mb-2 font-mono">
                      Governance
                    </p>
                    <nav className="space-y-1">
                      <button
                        onClick={() => setActiveNav('revisions')}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all text-left ${
                          activeNav === 'revisions'
                            ? 'bg-[#3758F9] text-white shadow-[0_4px_14px_rgba(55,88,249,0.35)]'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>Revision Audit</span>
                        </div>
                        <span className="h-2 w-2 rounded-full bg-cyan-500" />
                      </button>

                      <button
                        onClick={() => alert('Opening Verification Reports export console...')}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all text-left"
                      >
                        <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>Verification Docs</span>
                      </button>
                    </nav>
                  </div>
                </div>
              </div>

              {/* Bottom Card (matching Upgrade Pro card in DealDeck screenshot) */}
              <div className="mt-6 rounded-2xl bg-[#09152C] p-4 text-white relative overflow-hidden shadow-lg border border-slate-800">
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-20 w-20 rounded-full bg-cyan-500/20 blur-xl" />
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-cyan-300 text-sm mb-3">
                  ★
                </div>
                <h4 className="text-xs font-bold text-white">Avenquo Enterprise</h4>
                <p className="mt-1 text-[11px] text-slate-300 leading-snug">
                  Manage infinite CAD revisions & verified simulations.
                </p>
                <a
                  href="/#contact"
                  className="mt-3 block w-full py-2 rounded-xl bg-[#3758F9] hover:bg-[#2F4EE0] text-center text-[11px] font-bold text-white shadow-md transition-colors"
                >
                  Contact Engineering Team
                </a>
              </div>
            </aside>

            {/* ========================================================= */}
            {/* RIGHT MAIN WORKSPACE CANVAS */}
            {/* ========================================================= */}
            <main className="flex-1 min-w-0 flex flex-col gap-4">
              {/* TOP HEADER BAR (matching DealDeck screenshot) */}
              <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl sm:rounded-3xl bg-white p-3.5 sm:p-5 shadow-sm border border-slate-200/60">
                <div>
                  <h1 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight">
                    {activeNav === 'dashboard' && 'Engineering Overview'}
                    {activeNav === 'projects' && 'Engineering Projects & Revisions'}
                    {activeNav === 'assets' && 'CAD & 3D Asset Repository'}
                    {activeNav === 'scenarios' && 'Simulation Parameter Scenarios'}
                    {activeNav === 'revisions' && 'Immutable Design Audit Trail'}
                  </h1>
                  <p className="text-[11px] sm:text-xs text-slate-600 font-medium mt-0.5">
                    Friday, November 21st 2026 · Avenquo Cloud v4.2
                  </p>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 self-end sm:self-auto">
                  {/* Search Bar */}
                  <div className="relative hidden md:block">
                    <input
                      type="text"
                      placeholder="Search parameters, CAD, projects..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-56 lg:w-60 rounded-full border border-slate-200 bg-[#F4F5FA] py-2 pl-9 pr-4 text-xs text-slate-800 placeholder:text-slate-600 focus:border-[#3758F9] focus:outline-none"
                    />
                    <svg className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>

                  {/* Notification Bell */}
                  <div className="relative">
                    <button
                      onClick={() => setShowNotificationPopup(!showNotificationPopup)}
                      className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors shadow-sm"
                      aria-label="View notifications"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                      {notificationCount > 0 && (
                        <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">
                          {notificationCount}
                        </span>
                      )}
                    </button>

                    {/* Notification Popup Dropdown */}
                    {showNotificationPopup && (
                      <div className="absolute right-0 top-12 z-50 w-72 rounded-2xl bg-white p-3 shadow-xl border border-slate-200 text-xs">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-100 font-bold text-slate-800">
                          <span>Notifications</span>
                          <button onClick={() => setNotificationCount(0)} className="text-[10px] text-[#3758F9] hover:underline">Mark all read</button>
                        </div>
                        <div className="mt-2 space-y-2">
                          <p className="p-2 rounded-xl bg-slate-50 text-slate-700">✓ Revision REV-04 approved by Lead Architect</p>
                          <p className="p-2 rounded-xl bg-slate-50 text-slate-700">✓ Nonlinear Static Load reached convergence</p>
                          <p className="p-2 rounded-xl bg-slate-50 text-slate-700">✓ New CAD Assembly synced from STEP master</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* User Profile Pill */}
                  <div className="flex items-center gap-2 sm:gap-2.5 rounded-full border border-slate-200 bg-white p-1 sm:p-1.5 pr-2.5 sm:pr-3 shadow-sm">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                      alt={site.founder}
                      className="h-7 w-7 sm:h-8 sm:w-8 rounded-full object-cover"
                    />
                    <div className="hidden sm:block text-left">
                      <p className="text-xs font-bold text-slate-900 leading-none">{site.founder}</p>
                      <p className="text-[10px] text-slate-600 mt-0.5">Lead Architect</p>
                    </div>
                  </div>
                </div>
              </header>

              {/* ========================================================= */}
              {/* TAB CONTENT: DASHBOARD (Exact Match to DealDeck UI) */}
              {/* ========================================================= */}
              {activeNav === 'dashboard' && (
                <div className="space-y-4">
                  {/* ROW 1: 4 KPI CARDS (Matching DealDeck layout - 2 cols on mobile, 4 on desktop) */}
                  <div className="grid gap-2.5 sm:gap-4 grid-cols-2 lg:grid-cols-4">
                    {/* Card 1: Primary Colored Card (DealDeck Royal Blue) */}
                    <div className="rounded-2xl sm:rounded-3xl bg-[#3758F9] p-3.5 sm:p-5 text-white shadow-md relative overflow-hidden flex flex-col justify-between min-h-[125px] sm:h-36">
                      <div className="flex items-center justify-between">
                        <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-white/20 text-white shadow-sm">
                          <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                          </svg>
                        </div>
                        <span className="rounded-full bg-emerald-400/25 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold text-emerald-200 border border-emerald-400/30">
                          +18.4%
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] sm:text-xs text-white/80 font-medium line-clamp-1">Active Projects</p>
                        <div className="flex items-baseline gap-1.5 sm:gap-2 mt-0.5">
                          <span className="text-xl sm:text-2xl lg:text-3xl font-black text-white">42</span>
                          <span className="text-[9px] sm:text-[10px] text-white/70 hidden sm:inline">vs last cycle</span>
                        </div>
                      </div>
                    </div>

                    {/* Card 2: White Card (Total Orders -> Documented Scenarios) */}
                    <div className="rounded-2xl sm:rounded-3xl bg-white p-3.5 sm:p-5 shadow-sm border border-slate-200/60 flex flex-col justify-between min-h-[125px] sm:h-36">
                      <div className="flex items-center justify-between">
                        <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                          <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold text-emerald-700 border border-emerald-200">
                          +12.4%
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] sm:text-xs text-slate-600 font-medium line-clamp-1">Scenarios</p>
                        <div className="flex items-baseline gap-1.5 sm:gap-2 mt-0.5">
                          <span className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900">34.760</span>
                          <span className="text-[9px] sm:text-[10px] text-slate-600 hidden sm:inline">logged</span>
                        </div>
                      </div>
                    </div>

                    {/* Card 3: White Card (Visitor -> Design Revisions) */}
                    <div className="rounded-2xl sm:rounded-3xl bg-white p-3.5 sm:p-5 shadow-sm border border-slate-200/60 flex flex-col justify-between min-h-[125px] sm:h-36">
                      <div className="flex items-center justify-between">
                        <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                          <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </div>
                        <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold text-blue-700 border border-blue-200">
                          100%
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] sm:text-xs text-slate-600 font-medium line-clamp-1">Design Revisions</p>
                        <div className="flex items-baseline gap-1.5 sm:gap-2 mt-0.5">
                          <span className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900">14.987</span>
                          <span className="text-[9px] sm:text-[10px] text-slate-600 hidden sm:inline">audited</span>
                        </div>
                      </div>
                    </div>

                    {/* Card 4: White Card (Total Sold Products -> Managed CAD Assets) */}
                    <div className="rounded-2xl sm:rounded-3xl bg-white p-3.5 sm:p-5 shadow-sm border border-slate-200/60 flex flex-col justify-between min-h-[125px] sm:h-36">
                      <div className="flex items-center justify-between">
                        <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                          <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                          </svg>
                        </div>
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] sm:text-[10px] font-bold text-emerald-700 border border-emerald-200">
                          +12.1%
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] sm:text-xs text-slate-600 font-medium line-clamp-1">CAD Assets</p>
                        <div className="flex items-baseline gap-1.5 sm:gap-2 mt-0.5">
                          <span className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900">12.987</span>
                          <span className="text-[9px] sm:text-[10px] text-slate-600 hidden sm:inline">synced</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ROW 2: SPLIT VIEW - BAR CHART (Left) & TWO STAT WIDGETS (Right) */}
                  <div className="grid gap-4 grid-cols-1 lg:grid-cols-12">
                    {/* LEFT: Simulation Throughput Bar Chart (matching "Customer Habbits") */}
                    <div className="lg:col-span-8 rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-sm border border-slate-200/60 flex flex-col justify-between">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                        <div>
                          <h3 className="text-base sm:text-lg font-bold text-slate-900">
                            Simulation Throughput &amp; Parameter Convergence
                          </h3>
                          <p className="text-xs text-slate-600 mt-0.5">
                            Track documented parameters vs converged solver verification
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2 text-[11px] text-slate-600 font-medium">
                            <span className="flex items-center gap-1">
                              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" /> Parameters Logged
                            </span>
                            <span className="flex items-center gap-1">
                              <span className="h-2.5 w-2.5 rounded-full bg-[#3758F9]" /> Solver Converged
                            </span>
                          </div>
                          <select className="rounded-xl border border-slate-200 bg-[#F4F5FA] px-3 py-1 text-xs text-slate-700 focus:outline-none">
                            <option>This year</option>
                            <option>Last 6 months</option>
                          </select>
                        </div>
                      </div>

                      {/* Interactive Bar Chart Canvas */}
                      <div className="relative pt-12 pb-2">
                        {/* Tooltip over hovered month (matching screenshot callout bubble) */}
                        {activeBarIdx !== null && (
                          <div
                            className="absolute -top-1 z-30 -translate-x-1/2 rounded-2xl bg-slate-900 p-2.5 text-white shadow-xl text-[11px] pointer-events-none transition-all duration-200"
                            style={{ left: `${(activeBarIdx + 0.5) * (100 / monthlyBarData.length)}%` }}
                          >
                            <div className="flex items-center gap-1.5 font-bold">
                              <span className="h-2 w-2 rounded-full bg-white" />
                              <span>{monthlyBarData[activeBarIdx].pVal} Parameters</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-cyan-300 font-bold mt-0.5">
                              <span className="h-2 w-2 rounded-full bg-[#3758F9]" />
                              <span>{monthlyBarData[activeBarIdx].cVal} Converged</span>
                            </div>
                            <div className="absolute left-1/2 -bottom-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-slate-900" />
                          </div>
                        )}

                        {/* Y-axis grid lines */}
                        <div className="absolute inset-x-0 top-12 bottom-8 flex flex-col justify-between pointer-events-none text-[10px] text-slate-300">
                          <div className="border-b border-dashed border-slate-100 flex justify-between"><span>60k</span></div>
                          <div className="border-b border-dashed border-slate-100 flex justify-between"><span>40k</span></div>
                          <div className="border-b border-dashed border-slate-100 flex justify-between"><span>20k</span></div>
                          <div className="border-b border-dashed border-slate-100 flex justify-between"><span>0k</span></div>
                        </div>

                        {/* Bar Columns */}
                        <div className="relative z-10 flex items-end justify-between gap-2 h-56 pt-4 px-2">
                          {monthlyBarData.map((d, idx) => {
                            const isHovered = activeBarIdx === idx;
                            return (
                              <div
                                key={d.month}
                                onMouseEnter={() => setActiveBarIdx(idx)}
                                className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end cursor-pointer group"
                              >
                                <div className="flex items-end justify-center gap-1 w-full h-full pb-1">
                                  {/* Light Grey Bar (Parameters) */}
                                  <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${d.params * 2.2}%` }}
                                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                                    className={`w-3 sm:w-4 rounded-full transition-all ${
                                      isHovered ? 'bg-slate-400' : 'bg-slate-200'
                                    }`}
                                  />
                                  {/* Deep Blue Bar (Converged) */}
                                  <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${d.converged * 2.2}%` }}
                                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                                    className={`w-3 sm:w-4 rounded-full transition-all ${
                                      isHovered
                                        ? 'bg-[#2948E4] shadow-[0_0_12px_rgba(55,88,249,0.5)]'
                                        : 'bg-[#3758F9]'
                                    }`}
                                  />
                                </div>
                                <span className={`text-[11px] font-semibold transition-colors ${isHovered ? 'text-slate-900 font-bold' : 'text-slate-600'}`}>
                                  {d.month}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* RIGHT COLUMN: DISCIPLINE RADIAL GAUGE + ENGINEERING HUBS */}
                    <div className="lg:col-span-4 flex flex-col gap-4">
                      {/* Top Widget: Multi-Ring Circular Radial Gauge (matching "Product Statistic") */}
                      <div className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-sm border border-slate-200/60">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-bold text-slate-900">Discipline Distribution</h4>
                          <span className="text-[11px] text-slate-600 font-medium">All Disciplines</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mb-4">Track simulation scenarios across domains</p>

                        <div className="flex items-center gap-4">
                          {/* 3-Ring SVG Arc Gauge */}
                          <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                            <svg className="h-full w-full rotate-[-90deg]" viewBox="0 0 100 100">
                              {/* Background rings */}
                              <circle cx="50" cy="50" r="40" stroke="#F1F5F9" strokeWidth="6" fill="transparent" />
                              <circle cx="50" cy="50" r="32" stroke="#F1F5F9" strokeWidth="6" fill="transparent" />
                              <circle cx="50" cy="50" r="24" stroke="#F1F5F9" strokeWidth="6" fill="transparent" />

                              {/* Active arcs (Blue, Red, Slate) matching screenshot */}
                              <circle
                                cx="50"
                                cy="50"
                                r="40"
                                stroke="#3758F9"
                                strokeWidth="6"
                                strokeDasharray="251.2"
                                strokeDashoffset="75"
                                strokeLinecap="round"
                                fill="transparent"
                              />
                              <circle
                                cx="50"
                                cy="50"
                                r="32"
                                stroke="#EF4444"
                                strokeWidth="6"
                                strokeDasharray="201"
                                strokeDashoffset="80"
                                strokeLinecap="round"
                                fill="transparent"
                              />
                              <circle
                                cx="50"
                                cy="50"
                                r="24"
                                stroke="#64748B"
                                strokeWidth="6"
                                strokeDasharray="150"
                                strokeDashoffset="55"
                                strokeLinecap="round"
                                fill="transparent"
                              />
                            </svg>
                            {/* Inside Counter */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                              <span className="text-base font-black text-slate-900 leading-none">9.829</span>
                              <span className="text-[9px] text-emerald-600 font-bold mt-0.5">+5.34%</span>
                            </div>
                          </div>

                          {/* Stat List */}
                          <div className="space-y-2 flex-1 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-slate-700 font-medium">
                                <span className="h-2 w-2 rounded-full bg-[#3758F9]" /> Aerospace
                              </span>
                              <div className="flex items-center gap-1">
                                <span className="font-bold text-slate-900">4.287</span>
                                <span className="text-[10px] text-emerald-600 font-semibold">+8.2%</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-slate-700 font-medium">
                                <span className="h-2 w-2 rounded-full bg-[#EF4444]" /> Fluid &amp; Thermal
                              </span>
                              <div className="flex items-center gap-1">
                                <span className="font-bold text-slate-900">3.128</span>
                                <span className="text-[10px] text-emerald-600 font-semibold">+4.1%</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-slate-700 font-medium">
                                <span className="h-2 w-2 rounded-full bg-slate-500" /> Automotive
                              </span>
                              <div className="flex items-center gap-1">
                                <span className="font-bold text-slate-900">2.414</span>
                                <span className="text-[10px] text-red-500 font-semibold">-1.0%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Widget: Engineering Hubs Bubble Clusters (matching "Customer Growth") */}
                      <div className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-sm border border-slate-200/60">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-bold text-slate-900">Global Engineering Hubs</h4>
                          <span className="text-[11px] text-slate-600 font-medium">Live Cluster</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mb-4">Track active engineering teams by region</p>

                        <div className="flex items-center gap-4">
                          {/* Overlapping Bubble Cluster Visualization */}
                          <div className="relative h-24 w-28 shrink-0">
                            <div className="absolute top-2 left-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#3758F9] text-white font-bold text-xs shadow-md">
                              2.417
                            </div>
                            <div className="absolute bottom-1 left-1 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-white font-bold text-[11px] shadow-sm">
                              2.281
                            </div>
                            <div className="absolute bottom-1 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-cyan-600 text-white font-bold text-[10px]">
                              812
                            </div>
                            <div className="absolute top-1 left-1 flex h-7 w-7 items-center justify-center rounded-full bg-blue-300 text-slate-800 font-bold text-[9px]">
                              287
                            </div>
                          </div>

                          {/* Country List matching BA requirements */}
                          <div className="space-y-1.5 flex-1 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-slate-700">
                                <span>🇺🇸</span> United States (NY)
                              </span>
                              <span className="font-bold text-slate-900 font-mono">2,281</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-slate-700">
                                <span>🇱🇰</span> Sri Lanka (Gampaha)
                              </span>
                              <span className="font-bold text-slate-900 font-mono">2,417</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-slate-700">
                                <span>🇩🇪</span> Germany (Frankfurt)
                              </span>
                              <span className="font-bold text-slate-900 font-mono">812</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-slate-700">
                                <span>🇦🇺</span> Australia (Sydney)
                              </span>
                              <span className="font-bold text-slate-900 font-mono">287</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB CONTENT: PROJECTS VIEW (BA Requirement 3.1) */}
              {/* ========================================================= */}
              {activeNav === 'projects' && (
                <div className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-sm border border-slate-200/60 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Engineering Projects Directory</h3>
                      <p className="text-xs text-slate-600">Managing technical specifications, milestones, and multidisciplinary lead assignments.</p>
                    </div>
                    {/* Discipline Filter Pills */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {['All', 'Aerospace', 'Thermal', 'Automotive', 'Turbomachinery'].map((d) => (
                        <button
                          key={d}
                          onClick={() => setDisciplineFilter(d)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                            disciplineFilter === d ? 'bg-[#3758F9] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {filteredProjects.map((p) => (
                      <div key={p.id} className="rounded-2xl border border-slate-200/80 bg-[#F9FAFC] p-4 hover:border-[#3758F9]/40 transition-colors">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-100 text-[#3758F9] text-xs font-bold">
                              {p.discipline[0]}
                            </span>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-bold text-slate-900 text-sm">{p.name}</h4>
                                <span className="font-mono text-[10px] text-slate-600">[{p.id}]</span>
                              </div>
                              <p className="text-xs text-slate-600 mt-0.5">Lead: {p.lead} · {p.parameters} Engineering Parameters</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-xs font-bold text-emerald-700">
                              {p.status}
                            </span>
                            <span className="text-xs font-mono font-bold text-slate-700">{p.progress}%</span>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-3 h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                          <div className="h-full rounded-full bg-[#3758F9] transition-all duration-500" style={{ width: `${p.progress}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB CONTENT: CAD & 3D ASSETS VIEW (BA Requirement 3.1) */}
              {/* ========================================================= */}
              {activeNav === 'assets' && (
                <div className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-sm border border-slate-200/60 space-y-4">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-base font-bold text-slate-900">CAD Specifications &amp; 3D Model Vault</h3>
                    <p className="text-xs text-slate-600">Multi-CAD interoperability vault supporting STEP, Parasolid, Nastran BDF, and OpenUSD assemblies.</p>
                  </div>

                  <div className="overflow-x-auto -mx-1 sm:mx-0">
                    <table className="w-full text-left text-xs min-w-[540px]">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-600 font-mono">
                          <th className="py-2.5 font-semibold">Asset ID</th>
                          <th className="py-2.5 font-semibold">Technical Asset Name</th>
                          <th className="py-2.5 font-semibold">Geometry Format</th>
                          <th className="py-2.5 font-semibold">Revision</th>
                          <th className="py-2.5 font-semibold">Payload Size</th>
                          <th className="py-2.5 font-semibold">Vault State</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium">
                        {designAssets.map((a) => (
                          <tr key={a.id} className="hover:bg-slate-50 transition-colors">
                            <td className="py-3 font-mono font-bold text-slate-700">{a.id}</td>
                            <td className="py-3 font-bold text-slate-900">{a.name}</td>
                            <td className="py-3 text-slate-600 font-mono">{a.format}</td>
                            <td className="py-3 font-mono text-[#3758F9] font-bold">{a.version}</td>
                            <td className="py-3 text-slate-600 font-mono">{a.size}</td>
                            <td className="py-3">
                              <span className="rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-[10px] font-bold text-[#3758F9]">
                                {a.state}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB CONTENT: SIMULATION SCENARIOS (BA Requirement 3.2) */}
              {/* ========================================================= */}
              {activeNav === 'scenarios' && (
                <div className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-sm border border-slate-200/60 space-y-4">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-base font-bold text-slate-900">Simulation Scenarios &amp; Boundary Conditions</h3>
                    <p className="text-xs text-slate-600">Configured FEA, CFD, and dynamic load scenarios with parametric inputs and convergence verification.</p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {simulationScenarios.map((s) => (
                      <div key={s.id} className="rounded-2xl border border-slate-200/80 bg-[#F9FAFC] p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-bold text-slate-600">{s.id}</span>
                          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                            {s.status}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm">{s.name}</h4>
                        <p className="text-xs text-slate-600 font-mono">Condition: {s.condition}</p>
                        <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs font-semibold">
                          <span className="text-[#3758F9] font-mono">{s.params}</span>
                          <span className="text-slate-700">{s.margin}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ========================================================= */}
              {/* TAB CONTENT: REVISIONS & TRACEABILITY (BA Requirement 3.3) */}
              {/* ========================================================= */}
              {activeNav === 'revisions' && (
                <div className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-sm border border-slate-200/60 space-y-4">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-base font-bold text-slate-900">Immutable Design Revision History</h3>
                    <p className="text-xs text-slate-600">AS9100/ISO-compliant engineering audit trail linking design modifications to validated simulation histories.</p>
                  </div>

                  <div className="space-y-3">
                    {revisionAudit.map((r) => (
                      <div key={r.rev} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-[#F9FAFC] p-4">
                        <div className="flex items-start gap-3">
                          <span className="rounded-xl bg-[#3758F9] px-2.5 py-1 text-xs font-black text-white font-mono shrink-0">
                            {r.rev}
                          </span>
                          <div>
                            <p className="text-xs font-bold text-slate-900 leading-snug">{r.summary}</p>
                            <p className="text-[11px] text-slate-600 mt-1">
                              Author: <span className="font-semibold text-slate-700">{r.author}</span> · {r.date}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-[10px] text-slate-600 bg-slate-200/60 px-2 py-0.5 rounded">
                            {r.hash}
                          </span>
                          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                            {r.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </section>
  );
}
