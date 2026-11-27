import React, { useState } from 'react';
import { LIVE_PILOT_TELEMETRY } from '../data/telemetryData';
import { sandboxData } from '../data/mockData';
import { PassportExplorer } from './PassportExplorer';

interface RentalMindPublicSiteProps {
  onJoinPilot: () => void;
  onPartnerWithUs: () => void;
  onOpenTerminal: () => void;
}

export const RentalMindPublicSite: React.FC<RentalMindPublicSiteProps> = ({
  onJoinPilot,
  onPartnerWithUs,
  onOpenTerminal,
}) => {
  // Interactive illustrative record in Rental Passport inspector (defaults to Equity Bank Tier C)
  const [selectedRecordIndex, setSelectedRecordIndex] = useState(1);
  const [selectedEstate, setSelectedEstate] = useState(sandboxData.cohorts[0]); // Roysambu 38-unit cohort default

  const samplePassportRecords = [
    {
      title: 'July rent paid',
      source: 'Landlord statement',
      tier: 'Tier B',
      origin: 'Landlord signed monthly ledger review',
      confidence: 'Tier B · Counterparty Confirmed',
      declaredInterest: 'Interested party (Landlord)',
      notes: 'Acknowledged directly by property owner statement.',
    },
    {
      title: 'August rent paid',
      source: 'Equity Bank settlement feed',
      tier: 'Tier C',
      origin: 'Bank payment confirmation (Equity Bank statement feed)',
      confidence: 'Tier C · Independently Corroborated',
      declaredInterest: 'None',
      notes: 'Backed by evidence from outside the tenancy.',
    },
    {
      title: "Water account in tenant's name",
      source: 'Utility provider record',
      tier: 'Tier C',
      origin: 'Nairobi City Water & Sewerage Co. account verification',
      confidence: 'Tier C · Independently Corroborated',
      declaredInterest: 'None',
      notes: 'Third-party utility evidence confirming continuous occupancy and account standing.',
    },
    {
      title: 'Leaking roof reported',
      source: 'Tenant statement & photo',
      tier: 'Tier A',
      origin: 'Tenant timestamped maintenance report with photo attachment',
      confidence: 'Tier A · Self-Declared',
      declaredInterest: 'Interested party (Tenant)',
      notes: 'Single-party claim recorded openly alongside any caretaker response without penalty.',
    },
  ];

  const primaryPillars = [
    {
      num: '01',
      title: 'Verified Discovery & Onboarding',
      description:
        'Protects house-hunting tenants from fraudulent agents and fake listings while reducing prolonged vacancy losses for landlords and legitimate letting agents.',
      footer: 'Verified properties · Accountable managers',
    },
    {
      num: '02',
      title: 'Automated Rent, Utility & Repair Capture',
      description:
        'Reconciles split mobile/cash payments, utility submeters, and caretaker maintenance logs automatically via Safaricom Daraja STK Push and USSD *384*44#.',
      footer: 'Safaricom Daraja STK Push · USSD *384*44#',
    },
    {
      num: '03',
      title: 'Portable, Corroborated Tenancy Evidence',
      description:
        'Compounds everyday transactions into a tenant-controlled Rental Passport backed by provenance tiers (Tiers A–D) that landlords, SACCOs, and lenders can trust.',
      footer: 'Tiers A–D provenance · Shared by consent',
    },
  ];

  const loopSteps = [
    {
      step: '01',
      title: 'Onboard Safely',
      body: 'Tenants discover genuine vacant units tied to verified properties and accountable estate managers—cutting broker fraud and vacancy time before move-in.',
    },
    {
      step: '02',
      title: 'Record Automatically',
      body: 'Daraja STK Push captures digital rent, USSD *384*44# confirms split cash notes, utility submeters log consumption, and QR-linked tickets track repairs.',
    },
    {
      step: '03',
      title: 'Corroborate Transparently',
      body: 'AI extracts receipts, reconciles split payments, and flags anomalies as records advance across Tiers A–D with explicit origin, timestamp, and neutral dispute logs.',
    },
    {
      step: '04',
      title: 'Share by Choice',
      body: 'Tenants own their compiled Rental Passport and grant time-bound access to future landlords, SACCOs, or housing lenders who retain 100% of their decisions.',
    },
  ];

  const currentRecord = samplePassportRecords[selectedRecordIndex];

  return (
    <div className="space-y-16 lg:space-y-20">
      {/* ============================================================== */}
      {/* 1. ABOVE-THE-FOLD HERO + 3 PRIMARY COMMERCIAL PILLARS          */}
      {/* ============================================================== */}
      <div className="space-y-8">
        <section className="bg-[#12201A] text-[#F3EEDF] -mt-10 sm:-mt-14 -mx-4 sm:-mx-6 px-4 sm:px-6 pt-10 pb-12 lg:py-14 border-b border-[#34483E]">
          <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Full Lifecycle Positioning & Primary CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="font-mono text-xs text-[#E0C080] tracking-wide">
                  Rental Operations &amp; Evidence Infrastructure · Nairobi, Kenya
                </p>

                <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.15rem] font-medium leading-[1.1] tracking-tight text-[#F3EEDF] text-balance">
                  One operating system from safe move-in to bank-verifiable rental history.
                </h1>

                <p className="text-base sm:text-lg text-[#C5CBC0] max-w-2xl leading-relaxed">
                  RentalMind AI removes operational and financial friction across Africa’s urban rental lifecycle—eliminating broker fraud at discovery, automating split rent, utility, and repair reconciliation, and turning verified payment discipline into a tenant-owned Rental Passport.
                </p>
              </div>

              <div className="space-y-5 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={onJoinPilot}
                    className="px-6 py-3 text-sm font-semibold text-[#1C1B16] bg-[#E0C080] hover:bg-[#ECD39B] rounded transition-colors shadow-xs whitespace-nowrap"
                  >
                    Join Pilot 01
                  </button>

                  <button
                    onClick={onOpenTerminal}
                    className="px-5 py-3 text-sm font-semibold text-[#E0C080] bg-[#1B2D25] hover:bg-[#23392F] border border-[#7C5A2A] rounded transition-colors whitespace-nowrap"
                  >
                    Pilot 01 Terminal 🔒
                  </button>

                  <button
                    onClick={onPartnerWithUs}
                    className="px-4 py-3 text-sm font-medium text-[#C5CBC0] hover:text-[#F3EEDF] transition-colors whitespace-nowrap"
                  >
                    Partner with us →
                  </button>
                </div>

                {/* Live Rail Status Indicators */}
                <div className="pt-4 border-t border-[#34483E] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  {LIVE_PILOT_TELEMETRY.readinessChecklist.map((rail) => (
                    <div key={rail.id} className="space-y-0.5">
                      <div className="font-mono text-[11px] text-[#E0C080] font-semibold">
                        {rail.name}
                      </div>
                      <div className="text-[#C5CBC0]">
                        Status: <span className="font-semibold text-[#F3EEDF]">{rail.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Grounded Nairobi Visual + Operational Summary */}
            <div className="lg:col-span-5 flex flex-col bg-[#1B2D25] border border-[#34483E] rounded-lg overflow-hidden">
              <div className="relative h-52 sm:h-60 lg:flex-1 bg-[#0B1410]">
                <img
                  src="/images/hero-nairobi-tenancy.jpg"
                  alt="Nairobi urban residential apartment building in warm morning light"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12201A] via-[#12201A]/35 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-xs">
                  <p className="font-mono text-[11px] text-[#E0C080]">
                    End-to-End Urban Rental Infrastructure
                  </p>
                  <p className="font-serif text-base text-[#F3EEDF] mt-0.5">
                    Safe Discovery · Automated Capture · Corroborated Records
                  </p>
                </div>
              </div>

              <div className="p-5 space-y-2.5 text-xs bg-[#16261F] border-t border-[#34483E]">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[#C5CBC0]">Move-in protection</span>
                  <span className="font-mono text-[#E0C080] text-right">Verified listings &amp; managers</span>
                </div>
                <div className="flex items-baseline justify-between gap-3 pt-2 border-t border-[#34483E]/70">
                  <span className="text-[#C5CBC0]">Payment &amp; repair rails</span>
                  <span className="font-mono text-[#E0C080] text-right">Daraja STK · USSD *384*44#</span>
                </div>
                <div className="flex items-baseline justify-between gap-3 pt-2 border-t border-[#34483E]/70">
                  <span className="text-[#C5CBC0]">Tenancy portability</span>
                  <span className="font-mono text-[#E0C080] text-right">Tiers A–D Rental Passport</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Primary Commercial Pillars Directly Below the Hero */}
        <section id="pillars-section" className="grid grid-cols-1 md:grid-cols-3 gap-5 scroll-mt-20">
          {primaryPillars.map((pillar) => (
            <article
              key={pillar.num}
              className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-[#7C5A2A] block tabular-nums">
                  {pillar.num}. Core Pillar
                </span>
                <h2 className="font-serif text-xl font-semibold text-[#1C1B16]">
                  {pillar.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#55503F] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[#D5CBB0] font-mono text-[11px] text-[#7C5A2A]">
                {pillar.footer}
              </div>
            </article>
          ))}
        </section>
      </div>

      {/* ============================================================== */}
      {/* 2. STAKEHOLDER VALUE MATRIX (SCANNABLE 3-COLUMN ALIGNMENT)     */}
      {/* ============================================================== */}
      <section id="stakeholders-section" className="space-y-6 scroll-mt-20">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs text-[#7C5A2A]">Stakeholder Value Matrix</p>
          <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1C1B16] text-balance">
            Distinct operational value for every party in the rental lifecycle.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Landlords & Letting Agents */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="font-mono text-xs font-semibold text-[#7C5A2A] block">
                Landlords &amp; Letting Agents
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
                Faster occupancy &amp; clean books
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#55503F] leading-relaxed">
                <li>· Fill verified vacant units faster and reduce prolonged vacancy loss</li>
                <li>· Eliminate manual reconciliation of split mobile/cash rent and utility bills</li>
                <li>· Maintain timestamped caretaker and repair logs with fewer move-out disputes</li>
              </ul>
            </div>
            <button
              onClick={onJoinPilot}
              className="text-left text-xs font-semibold text-[#12201A] hover:text-[#7C5A2A] underline underline-offset-4"
            >
              Enrol properties in Pilot 01 →
            </button>
          </div>

          {/* Tenants */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="font-mono text-xs font-semibold text-[#7C5A2A] block">
                Tenants
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
                Fraud-free search &amp; portable history
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#55503F] leading-relaxed">
                <li>· Find genuine vacant homes safely without broker fraud or fake listings</li>
                <li>· Log rent payments and repairs effortlessly via STK Push, USSD, or QR scan</li>
                <li>· Own a portable Rental Passport shared strictly by explicit consent</li>
              </ul>
            </div>
            <button
              onClick={onJoinPilot}
              className="text-left text-xs font-semibold text-[#12201A] hover:text-[#7C5A2A] underline underline-offset-4"
            >
              Register your tenancy →
            </button>
          </div>

          {/* Lenders & SACCOs */}
          <div
            id="lenders-section"
            className="p-6 bg-[#12201A] text-[#F3EEDF] border border-[#34483E] rounded-lg flex flex-col justify-between space-y-5 scroll-mt-24"
          >
            <div className="space-y-3">
              <span className="font-mono text-xs font-semibold text-[#E0C080] block">
                Lenders &amp; SACCOs
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#F3EEDF]">
                Standardized evidence, 100% your decision
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#C5CBC0] leading-relaxed">
                <li>· Access standardized, tenant-authorized, source-attributed cash-flow evidence</li>
                <li>· Inspect provenance tier (A–D) and neutral dispute context at a glance</li>
                <li>· Retain 100% of underwriting, compliance, and lending authority in-house</li>
              </ul>
            </div>
            <button
              onClick={onPartnerWithUs}
              className="px-4 py-2.5 bg-[#E0C080] hover:bg-[#ECD39B] text-[#1C1B16] font-semibold text-xs rounded transition-colors w-fit"
            >
              Partner on SACCO &amp; lender integration →
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. PROGRESSIVE SYSTEM DEPTH: FLOW, PROVENANCE, AI & DISPUTES   */}
      {/* ============================================================== */}
      <section id="architecture-section" className="space-y-10 scroll-mt-20">
        {/* The Evidence Transformation & 4-Step Operational Loop */}
        <div className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs text-[#7C5A2A]">
              The Evidence Transformation &amp; How It Works
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1C1B16] text-balance">
              Turning fragmented rental reality into a four-step evidence loop.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Fragmented Status Quo */}
            <div className="lg:col-span-4 p-6 bg-[#ECE5D3] border border-[#D5CBB0] rounded-lg flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="font-mono text-xs font-semibold text-[#8A3F35] block">
                  Before RentalMind · Fragmented Informal Records
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
                  Dispersed proof that disappears on move-out
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#55503F]">
                  <li>· WhatsApp threads &amp; unverified broker chats</li>
                  <li>· Mixed M-Pesa &amp; cash payment messages</li>
                  <li>· Paper carbon notes &amp; oral agreements</li>
                  <li>· Unlogged repair requests &amp; deposit disputes</li>
                </ul>
              </div>
              <p className="pt-3 border-t border-[#D5CBB0] text-xs font-mono font-semibold text-[#8A3F35]">
                Result: Prolonged vacancies &amp; zero portable credit proof
              </p>
            </div>

            {/* 4-Step Operational Loop */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {loopSteps.map((item) => (
                <div
                  key={item.step}
                  className="p-5 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-2"
                >
                  <div className="font-mono text-xs font-bold text-[#7C5A2A] tabular-nums">
                    Step {item.step}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#55503F] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Provenance Engine (Single Deduplicated Tiers A–D Table), AI Role & Neutral Disputes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Tiers A-D Table (Presented Once Cleanly) */}
          <div className="lg:col-span-7 space-y-3">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1B16]">
                Provenance Engine: Evidence Tiers (A–D)
              </h3>
              <p className="text-xs sm:text-sm text-[#55503F] mt-1">
                Every event declares its source, timestamp, and interest—no vague “verified” badges.
              </p>
            </div>

            <div className="overflow-x-auto border border-[#D5CBB0] rounded-lg bg-[#FDFBF7]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <tbody className="divide-y divide-[#D5CBB0]">
                  <tr>
                    <td className="py-3 px-4 font-mono font-bold text-[#7C5A2A] w-20">Tier A</td>
                    <td className="py-3 px-4 font-semibold text-[#1C1B16] w-48">Self-Declared</td>
                    <td className="py-3 px-4 text-[#55503F]">Single-party declaration (e.g. tenant or landlord note), not yet corroborated.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono font-bold text-[#7C5A2A] w-20">Tier B</td>
                    <td className="py-3 px-4 font-semibold text-[#1C1B16] w-48">Counterparty Confirmed</td>
                    <td className="py-3 px-4 text-[#55503F]">Acknowledged by the counterparty or landlord’s on-site caretaker (declared interest).</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono font-bold text-[#7C5A2A] w-20">Tier C</td>
                    <td className="py-3 px-4 font-semibold text-[#1C1B16] w-48">Independently Corroborated</td>
                    <td className="py-3 px-4 text-[#55503F]">Confirmed via Bank, Safaricom M-Pesa, or utility feeds (e.g. KPLC / Water).</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono font-bold text-[#7C5A2A] w-20">Tier D</td>
                    <td className="py-3 px-4 font-semibold text-[#1C1B16] w-48">Authoritatively Determined</td>
                    <td className="py-3 px-4 text-[#55503F]">Formal court, Rent Restriction Tribunal (RRT), or regulatory ruling.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Role & Neutral Dispute Handling */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-2">
              <span className="font-mono text-xs font-semibold text-[#7C5A2A] block">
                AI’s Exact Role
              </span>
              <h4 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Extraction, reconciliation &amp; anomaly detection—never credit scoring
              </h4>
              <p className="text-xs sm:text-sm text-[#55503F] leading-relaxed">
                AI parses messy payment slips, matches split cash/M-Pesa settlements against lease schedules, and flags ledger mismatches for human review. It never computes hidden scores or decides eligibility.
              </p>
            </div>

            <div className="p-5 bg-[#ECE5D3] border border-[#D5CBB0] rounded-lg space-y-2">
              <span className="font-mono text-xs font-semibold text-[#7C5A2A] block">
                Neutral Dispute Handling
              </span>
              <h4 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Both sides visible without automatic penalty
              </h4>
              <p className="text-xs sm:text-sm text-[#55503F] leading-relaxed">
                When a borehole outage offset, utility meter reading, or repair bill is contested, RentalMind records both tenant and landlord statements side by side. Pending disputes never automatically penalize either party’s standing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. INTERACTIVE PRODUCT PROOF: PASSPORT, SIMULATOR & TERMINAL   */}
      {/* ============================================================== */}
      <section id="product-proof-section" className="space-y-10 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3 border-b border-[#D5CBB0]">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[#7C5A2A]">Interactive Product Proof</p>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1C1B16]">
              Inspect what the platform produces in live operation.
            </h2>
            <p className="text-xs sm:text-sm text-[#55503F]">
              Sample Rental Passport records (including the Equity Bank Tier C feed), interactive protocol simulator, and multi-role Pilot 01 Terminal.
            </p>
          </div>
          <button
            onClick={onOpenTerminal}
            className="px-4 py-2.5 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold text-xs rounded transition-colors whitespace-nowrap shrink-0"
          >
            Launch Pilot 01 Terminal 🔒
          </button>
        </div>

        {/* Sample Rental Passport Inspector */}
        <div id="passport-section" className="space-y-4 scroll-mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1B16]">
              Sample Rental Passport Record
            </h3>
            <span className="font-mono text-xs text-[#7C5A2A]">
              Sample data · click any entry to inspect provenance
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {samplePassportRecords.map((rec, idx) => (
              <button
                key={rec.title}
                type="button"
                onClick={() => setSelectedRecordIndex(idx)}
                className={`text-left p-4 rounded-lg border transition-colors ${
                  selectedRecordIndex === idx
                    ? 'bg-[#12201A] text-[#F3EEDF] border-[#12201A]'
                    : 'bg-[#FDFBF7] text-[#1C1B16] border-[#D5CBB0] hover:bg-[#F6F2E8]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2 font-mono text-[11px]">
                  <span className={selectedRecordIndex === idx ? 'text-[#E0C080] font-bold' : 'text-[#7C5A2A] font-bold'}>
                    {rec.tier}
                  </span>
                  <span className="opacity-70 tabular-nums">Record 0{idx + 1}</span>
                </div>
                <h4 className="font-serif text-base font-semibold mb-1">{rec.title}</h4>
                <p className={`text-xs ${selectedRecordIndex === idx ? 'text-[#C5CBC0]' : 'text-[#55503F]'}`}>
                  {rec.source}
                </p>
              </button>
            ))}
          </div>

          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-4 border-b border-[#D5CBB0] text-xs">
              <div>
                <span className="font-mono text-[#7C5A2A] block text-[11px]">Origin</span>
                <span className="font-semibold text-sm text-[#1C1B16]">{currentRecord.origin}</span>
              </div>
              <div>
                <span className="font-mono text-[#7C5A2A] block text-[11px]">Confidence</span>
                <span className="font-semibold text-sm text-[#1C1B16]">{currentRecord.confidence}</span>
              </div>
              <div>
                <span className="font-mono text-[#7C5A2A] block text-[11px]">Declared Interest</span>
                <span className="font-semibold text-sm text-[#1C1B16]">{currentRecord.declaredInterest}</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
              <p className="text-[#1C1B16] font-medium">
                RentalMind records how certainty was established—never turning uncertainty into certainty or hidden credit scores.
              </p>
              <span className="font-mono text-[#7C5A2A] italic shrink-0">
                “{currentRecord.notes}”
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Passport Simulator */}
        <div id="passport-simulator-section" className="space-y-4 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1B16]">
                Interactive Passport Simulator
              </h3>
              <p className="text-xs text-[#55503F]">
                Execute synthetic Safaricom Daraja STK Push and USSD *384*44# events locally without altering live pilot metrics.
              </p>
            </div>
          </div>
          <PassportExplorer onJoinPilot={onJoinPilot} />
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. PILOT 01 NAIROBI: COMMERCIAL VALIDATION, TELEMETRY & TEAM   */}
      {/* ============================================================== */}
      <section id="pilot-section" className="space-y-8 scroll-mt-20">
        <div className="bg-[#ECE5D3] p-6 sm:p-8 rounded-lg border border-[#D5CBB0] space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <p className="font-mono text-xs font-semibold text-[#7C5A2A]">
                {LIVE_PILOT_TELEMETRY.status}
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl text-[#1C1B16] font-semibold leading-tight">
                Pilot 01 Nairobi · Commercial Field Validation
              </h2>
              <p className="text-sm sm:text-base text-[#55503F] leading-relaxed">
                Disciplined operational rollout starting in the <strong>Roysambu 38-unit cohort</strong> to validate automated rent and utility reconciliation, split cash/M-Pesa capture, caretaker workflow adoption, and property unit economics under live tenancy conditions.
              </p>
            </div>
            <button
              onClick={onJoinPilot}
              className="px-5 py-2.5 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold text-xs rounded transition-colors whitespace-nowrap shrink-0"
            >
              Join Pilot 01 →
            </button>
          </div>

          {/* Live Telemetry Gateway */}
          <div className="pt-4 border-t border-[#D5CBB0] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#7C5A2A]">
              <span>Live Telemetry Gateway</span>
              <span>Production Ledger Isolated From Sandbox</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {LIVE_PILOT_TELEMETRY.readinessChecklist.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-[#FDFBF7] border border-[#D5CBB0] rounded-md flex flex-col justify-between gap-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#1C1B16]">{item.name}</span>
                    <span className="font-mono text-[11px] font-bold text-[#7C5A2A]">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#55503F] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Compact Target Validation KPIs Panel + Cohort Context */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
            {/* Compact Target Validation KPIs Panel */}
            <div className="lg:col-span-6 p-5 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-4">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#D5CBB0]">
                <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                  Target Validation KPIs (Pre-Pilot Baseline)
                </h3>
                <span className="font-mono text-[11px] text-[#7C5A2A]">Live Ledger: 0</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded">
                  <span className="text-[#55503F] block">Roysambu Target Cohort</span>
                  <strong className="font-mono text-lg text-[#1C1B16] tabular-nums">38 Units</strong>
                  <span className="text-[11px] text-[#7C5A2A] block">0 onboarded (Preparing)</span>
                </div>
                <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded">
                  <span className="text-[#55503F] block">Production Records</span>
                  <strong className="font-mono text-lg text-[#1C1B16] tabular-nums">0 Logged</strong>
                  <span className="text-[11px] text-[#7C5A2A] block">Published on cohort activation</span>
                </div>
                <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded">
                  <span className="text-[#55503F] block">Tier B/C Corroboration</span>
                  <strong className="font-mono text-sm text-[#7C5A2A]">Not yet measured</strong>
                  <span className="text-[11px] text-[#55503F] block">Target: STK &amp; USSD capture</span>
                </div>
                <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded">
                  <span className="text-[#55503F] block">Unit Economics &amp; Adoption</span>
                  <strong className="font-mono text-sm text-[#7C5A2A]">Not yet measured</strong>
                  <span className="text-[11px] text-[#55503F] block">Tracked across landlords &amp; SACCOs</span>
                </div>
              </div>
            </div>

            {/* Roysambu & Nairobi Corridor Selector */}
            <div className="lg:col-span-6 p-5 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
              <div className="space-y-2 pb-2.5 border-b border-[#D5CBB0]">
                <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                  Nairobi Field Corridors (Anchor: Roysambu 38-Unit Cohort)
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {sandboxData.cohorts.map((est) => (
                    <button
                      key={est.name}
                      type="button"
                      onClick={() => setSelectedEstate(est)}
                      className={`px-2.5 py-1 text-xs rounded transition-colors whitespace-nowrap ${
                        selectedEstate.name === est.name
                          ? 'bg-[#12201A] text-[#E0C080] font-semibold'
                          : 'bg-[#ECE5D3] text-[#55503F] hover:text-[#1C1B16]'
                      }`}
                    >
                      {est.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="font-mono text-[11px] font-semibold text-[#7C5A2A]">
                  {selectedEstate.name} · {selectedEstate.households}-Unit Validation Profile
                </div>
                <h4 className="font-serif text-base font-semibold text-[#1C1B16]">
                  {selectedEstate.typology}
                </h4>
                <p className="text-[#55503F] leading-relaxed">{selectedEstate.informalDynamics}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Leadership Team Profiles (Preserved) */}
        <div id="team-section" className="space-y-5 pt-2 scroll-mt-20">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B16]">
              Leadership &amp; Field Execution Team
            </h3>
            <p className="text-xs sm:text-sm text-[#55503F] mt-1">
              Technical architecture, Nairobi property operations, financial governance, and policy alignment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-5 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-[#12201A] text-[#E0C080] font-serif font-bold grid place-items-center text-sm">
                AM
              </div>
              <div>
                <div className="font-semibold text-sm text-[#1C1B16]">Alex Munyua</div>
                <div className="text-[11px] text-[#7C5A2A] font-semibold">Founder, Technical Lead &amp; AI Architect</div>
              </div>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                Leads product architecture, AI workflows and transaction infrastructure. Seven-plus years turning research into working systems, from predictive models for energy hubs to a community microgrid framework. Published policy analyst at Tuko and systems translator for an Afro-descendant regenerative community initiative.
              </p>
            </div>

            <div className="p-5 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-[#12201A] text-[#E0C080] font-serif font-bold grid place-items-center text-sm">
                RN
              </div>
              <div>
                <div className="font-semibold text-sm text-[#1C1B16]">Rebeccah Ndegwa</div>
                <div className="text-[11px] text-[#7C5A2A] font-semibold">Strategic Consultant &amp; Pilot Lead</div>
              </div>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                Managing Director of Qwetucasa Real Estates in Nairobi, running landlord relationships, lease negotiations and property performance reporting. Leads our field pilots and keeps the product aligned with how property managers work.
              </p>
            </div>

            <div className="p-5 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-[#12201A] text-[#E0C080] font-serif font-bold grid place-items-center text-sm">
                JK
              </div>
              <div>
                <div className="font-semibold text-sm text-[#1C1B16]">James Kabue, MBA</div>
                <div className="text-[11px] text-[#7C5A2A] font-semibold">Operations &amp; Financial Strategy Lead</div>
              </div>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                CPA(K) and Executive MBA in Strategic Management, with over a decade in finance leadership across hotel and company finance and a public constituency development fund. Leads fiscal modeling, governance and compliance.
              </p>
            </div>

            <div className="p-5 bg-[#FDFBF7] border border-dashed border-[#B8863F] rounded-lg space-y-2.5">
              <div className="w-10 h-10 rounded-full border border-dashed border-[#7C5A2A] text-[#7C5A2A] font-serif font-bold grid place-items-center text-sm">
                +
              </div>
              <div>
                <div className="font-semibold text-sm text-[#1C1B16]">Joining soon</div>
                <div className="text-[11px] text-[#7C5A2A] font-semibold">Policy, Regulatory &amp; Landlord Engagement Lead</div>
              </div>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                Will align RentalMind with municipal housing regulation, build our compliance frameworks and represent landlords in the work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. CONSTITUTIONAL COMMITMENTS & GOVERNANCE BOUNDARIES          */}
      {/* ============================================================== */}
      <section
        id="constitution-section"
        className="p-6 sm:p-8 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-6 scroll-mt-20"
      >
        <div>
          <p className="font-mono text-xs text-[#7C5A2A] mb-1">Governance Moat</p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B16]">
            Four commitments written into our constitution.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded-md space-y-1">
            <strong className="text-[#1C1B16] block font-serif text-base">
              We provide evidence, not authority.
            </strong>
            <p className="text-[#55503F] text-xs leading-relaxed">
              Lenders, SACCOs, courts, and landlords preserve their own decisions. RentalMind never approves, rejects, or ranks.
            </p>
          </div>

          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded-md space-y-1">
            <strong className="text-[#1C1B16] block font-serif text-base">
              The tenant controls the record.
            </strong>
            <p className="text-[#55503F] text-xs leading-relaxed">
              We maintain the verifiable ledger; the tenant chooses whether to share it and can revoke access at any time.
            </p>
          </div>

          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded-md space-y-1">
            <strong className="text-[#1C1B16] block font-serif text-base">
              Pending is not guilty.
            </strong>
            <p className="text-[#55503F] text-xs leading-relaxed">
              An open dispute shows both sides neutrally and never lowers anyone’s standing on its own.
            </p>
          </div>

          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded-md space-y-1">
            <strong className="text-[#1C1B16] block font-serif text-base">
              Nothing is simply “Verified.”
            </strong>
            <p className="text-[#55503F] text-xs leading-relaxed">
              Every record displays its origin, confidence tier (A–D), timestamp, and declared source interest.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#D5CBB0] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[#55503F] leading-relaxed">
          <p>
            <strong className="text-[#1C1B16]">Non-Lender &amp; Non-Credit-Bureau Boundaries:</strong> RentalMind AI is not a lender, SACCO, credit reference bureau (CRB), debt collector, property owner, or court.
          </p>
          <p>
            <strong className="text-[#1C1B16]">Prohibited Conduct:</strong> We never sell tenant data without consent, penalize open disputes, mislabel Tier A statements as Tier C proof, or let AI automate credit or housing eligibility.
          </p>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. CLOSING CALL TO ACTION                                      */}
      {/* ============================================================== */}
      <section className="bg-[#12201A] text-[#F3EEDF] p-8 sm:p-10 rounded-lg border border-[#34483E] text-center space-y-5">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F3EEDF]">
          Join Pilot 01 in Nairobi.
        </h2>
        <p className="text-sm sm:text-base text-[#C5CBC0] max-w-2xl mx-auto leading-relaxed">
          Landlords, letting agents, and tenants: enrol properties or tenancies. SACCOs and housing lenders: partner on standardized tenancy evidence integration.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onJoinPilot}
            className="px-6 py-3 text-sm font-semibold text-[#1C1B16] bg-[#E0C080] hover:bg-[#ECD39B] rounded transition-colors shadow-xs"
          >
            Join Pilot 01
          </button>
          <button
            onClick={onOpenTerminal}
            className="px-5 py-3 text-sm font-semibold text-[#E0C080] bg-[#1B2D25] hover:bg-[#23392F] border border-[#7C5A2A] rounded transition-colors"
          >
            Pilot 01 Terminal 🔒
          </button>
          <button
            onClick={onPartnerWithUs}
            className="px-5 py-3 text-sm font-medium text-[#F3EEDF] hover:text-[#E0C080] border border-[#34483E] hover:border-[#7C5A2A] rounded transition-colors"
          >
            Partner with us
          </button>
        </div>
      </section>
    </div>
  );
};
