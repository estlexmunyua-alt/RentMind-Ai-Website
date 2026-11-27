import React, { useState } from 'react';
import { LIVE_PILOT_TELEMETRY } from '../data/telemetryData';
import { sandboxData } from '../data/mockData';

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
  // Interactive sample record in Passport section
  const [selectedRecordIndex, setSelectedRecordIndex] = useState(1); // default August rent paid
  const [selectedEstate, setSelectedEstate] = useState(sandboxData.cohorts[0]);
  const [detailsExpanded, setDetailsExpanded] = useState(false);

  const samplePassportRecords = [
    {
      title: 'July rent paid',
      source: 'Landlord statement',
      tier: 'Tier B',
      tierName: 'Counterparty Confirmed',
      origin: 'Landlord signed quarterly ledger review',
      confidence: 'Tier B, Counterparty Confirmed',
      declaredInterest: 'Interested party (Landlord)',
      notes: 'Acknowledged directly by property owner statement.',
    },
    {
      title: 'August rent paid',
      source: 'Bank payment confirmation',
      tier: 'Tier C',
      tierName: 'Independently Corroborated',
      origin: 'Bank payment confirmation (Equity Bank statement feed)',
      confidence: 'Tier C, Independently Corroborated',
      declaredInterest: 'None',
      notes: 'Backed by evidence from outside the tenancy.',
    },
    {
      title: "Water account in tenant's name",
      source: 'Utility provider record',
      tier: 'Tier C',
      tierName: 'Independently Corroborated',
      origin: 'Nairobi City Water & Sewerage Co. API verify token',
      confidence: 'Tier C, Independently Corroborated',
      declaredInterest: 'None',
      notes: 'Third-party evidence confirming continuous occupancy and utility solvency.',
    },
    {
      title: 'Leaking roof reported',
      source: 'Tenant statement',
      tier: 'Tier A',
      tierName: 'Self-Declared',
      origin: 'Tenant statement (Timestamped in-app report with photo)',
      confidence: 'Tier A, Self-Declared',
      declaredInterest: 'Interested party (Tenant)',
      notes: 'Single-party maintenance claim, recorded openly without penalty.',
    },
  ];

  const currentRecord = samplePassportRecords[selectedRecordIndex];

  return (
    <div className="space-y-16 lg:space-y-20">
      
      {/* ============================================================== */}
      {/* 1. HERO SECTION */}
      {/* ============================================================== */}
      <section className="bg-[#12201A] text-[#F3EEDF] -mt-10 sm:-mt-14 -mx-4 sm:-mx-6 px-4 sm:px-6 py-16 lg:py-20 border-b border-[#34483E] relative overflow-hidden">
        <div 
          className="absolute top-0 right-0 w-[550px] h-[450px] pointer-events-none opacity-20"
          style={{ background: 'radial-gradient(circle at 75% 25%, #E0C080 0%, transparent 65%)' }}
        />

        <div className="max-w-[1120px] mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1B2D25] border border-[#7C5A2A] text-[#E0C080] font-mono text-xs rounded">
            <span className="w-2 h-2 rounded-full bg-[#E0C080] animate-pulse" />
            <span>Pilot 01 · Nairobi · Preparing</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-tight text-[#F3EEDF] max-w-4xl text-balance">
            Turn rental history into trusted economic evidence.
          </h1>

          <p className="text-base sm:text-xl text-[#C5CBC0] max-w-2xl leading-relaxed">
            A trust layer for Africa's informal rental market. Tenants carry a portable, sourced record of their rental history and choose who sees it.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onJoinPilot}
              className="px-6 py-3 text-sm font-semibold text-[#1C1B16] bg-[#E0C080] hover:bg-[#ECD39B] rounded transition-colors shadow-sm"
            >
              Join Pilot 01
            </button>

            <button
              onClick={onPartnerWithUs}
              className="px-5 py-3 text-sm font-medium text-[#F3EEDF] hover:text-[#E0C080] border border-[#34483E] hover:border-[#7C5A2A] rounded transition-colors"
            >
              Partner with us
            </button>

            <button
              onClick={onOpenTerminal}
              className="px-4 py-3 text-xs sm:text-sm font-mono text-[#C5CBC0] hover:text-[#E0C080] transition-colors"
            >
              Pilot 01 Terminal 🔒
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. RENTAL PASSPORT (SAMPLE DATA · ILLUSTRATIVE RECORD) */}
      {/* ============================================================== */}
      <section id="passport-section" className="space-y-6 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#D5CBB0]">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B16]">
              Rental Passport
            </h2>
            <p className="text-xs sm:text-sm text-[#7C5A2A] font-mono mt-0.5">
              Sample data · illustrative record
            </p>
          </div>
          <span className="text-xs text-[#55503F]">
            Click any record below to inspect how certainty was established:
          </span>
        </div>

        {/* 4 Sample Records Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {samplePassportRecords.map((rec, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedRecordIndex(idx)}
              className={`p-4 rounded-lg border cursor-pointer transition-all select-none ${
                selectedRecordIndex === idx
                  ? 'bg-[#12201A] text-[#F3EEDF] border-[#12201A] shadow-md scale-[1.01]'
                  : 'bg-[#FDFBF7] text-[#1C1B16] border-[#D5CBB0] hover:bg-[#F6F2E8]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded ${
                    selectedRecordIndex === idx
                      ? 'bg-[#E0C080] text-[#1C1B16]'
                      : 'bg-[#ECE5D3] text-[#7C5A2A]'
                  }`}
                >
                  {rec.tier}
                </span>
                <span className="text-[10px] font-mono opacity-70">
                  Record 0{idx + 1}
                </span>
              </div>
              <h4 className="font-serif text-base font-semibold mb-1">
                {rec.title}
              </h4>
              <p className={`text-xs ${selectedRecordIndex === idx ? 'text-[#C5CBC0]' : 'text-[#55503F]'}`}>
                {rec.source}
              </p>
            </div>
          ))}
        </div>

        {/* Selected Record Detail Box */}
        <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-4 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-4 border-b border-[#D5CBB0] text-xs">
            <div>
              <span className="font-mono text-[#7C5A2A] block uppercase text-[10px]">Origin</span>
              <span className="font-semibold text-sm text-[#1C1B16]">{currentRecord.origin}</span>
            </div>
            <div>
              <span className="font-mono text-[#7C5A2A] block uppercase text-[10px]">Confidence</span>
              <span className="font-semibold text-sm text-[#1C1B16]">{currentRecord.confidence}</span>
            </div>
            <div>
              <span className="font-mono text-[#7C5A2A] block uppercase text-[10px]">Declared interest</span>
              <span className="font-semibold text-sm text-[#1C1B16]">{currentRecord.declaredInterest}</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#55503F] italic">
            "{currentRecord.notes}"
          </p>

          <div className="pt-2 border-t border-[#D5CBB0] space-y-1 text-sm text-[#1C1B16]">
            <p className="font-medium">
              RentalMind never turns uncertainty into certainty. It records how certainty was established.
            </p>
            <p className="text-xs text-[#55503F]">
              A Passport is not a credit score. It is a portfolio of housing evidence the tenant controls and shares by choice.
            </p>
          </div>
        </div>

        {/* Provenance Ladder Bar */}
        <div className="p-4 bg-[#ECE5D3] border border-[#D5CBB0] rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-mono text-[#1C1B16]">
          <span className="font-bold">A Self-declared</span>
          <span className="text-[#7C5A2A]">→</span>
          <span className="font-bold">B Counterparty confirmed</span>
          <span className="text-[#7C5A2A]">→</span>
          <span className="font-bold">C Independently corroborated</span>
          <span className="text-[#7C5A2A]">→</span>
          <span className="font-bold">D Authoritatively determined</span>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. BEFORE VS WITH RENTALMIND */}
      {/* ============================================================== */}
      <section className="space-y-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B16]">
          The Evidence Transformation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Before RentalMind */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-5">
            <h3 className="font-serif text-lg font-semibold text-[#8A3F35]">
              Before RentalMind
            </h3>
            <p className="text-xs sm:text-sm text-[#55503F] leading-relaxed">
              WhatsApp messages · M-Pesa and payment messages · Paper agreements · Bank statements · Utility records · Landlord records
            </p>
            <div className="text-center font-bold text-[#7C5A2A] text-lg">
              ↓
            </div>
            <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-center font-mono font-bold text-sm text-[#8A3F35]">
              Fragmented evidence
            </div>
          </div>

          {/* With RentalMind */}
          <div className="p-6 bg-[#12201A] text-[#F3EEDF] border border-[#34483E] rounded-lg space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#E0C080]">
              With RentalMind
            </h3>
            <p className="text-xs sm:text-sm text-[#C5CBC0] leading-relaxed">
              Payment · Tenancy · Maintenance · Utility · Agreement · Dispute
            </p>
            <div className="text-center font-bold text-[#E0C080] text-sm">
              ↓
            </div>
            <div className="p-2.5 bg-[#1B2D25] border border-[#7C5A2A] rounded text-center font-mono text-xs text-[#E0C080]">
              Structured rental record
            </div>
            <div className="text-center font-bold text-[#E0C080] text-sm">
              ↓
            </div>
            <div className="p-2.5 bg-[#1B2D25] border border-[#7C5A2A] rounded text-center font-mono text-xs text-[#C5CBC0]">
              Source + timestamp + counterparty + evidence tier
            </div>
            <div className="text-center font-bold text-[#E0C080] text-sm">
              ↓
            </div>
            <div className="p-3 bg-[#E0C080] text-[#1C1B16] rounded text-center font-serif font-bold text-sm shadow-xs">
              Portable Rental Passport
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 4. THE THREE STEPS */}
      {/* ============================================================== */}
      <section id="how-it-works-section" className="space-y-6 scroll-mt-20">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B16]">
          How it Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
            <span className="font-mono text-2xl font-bold text-[#7C5A2A] block">
              1
            </span>
            <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
              Record
            </h3>
            <p className="text-xs sm:text-sm text-[#55503F] leading-relaxed">
              Rent payments, tenancy dates and maintenance requests are logged with a time stamp and the name of the party who supplied them.
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
            <span className="font-mono text-2xl font-bold text-[#7C5A2A] block">
              2
            </span>
            <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
              Corroborate
            </h3>
            <p className="text-xs sm:text-sm text-[#55503F] leading-relaxed">
              A record moves from self-declared to confirmed to independently corroborated as a bank, utility or court backs it up. AI helps with extraction, reconciliation and anomaly detection. It never decides who is trustworthy.
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
            <span className="font-mono text-2xl font-bold text-[#7C5A2A] block">
              3
            </span>
            <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
              Share
            </h3>
            <p className="text-xs sm:text-sm text-[#55503F] leading-relaxed">
              The tenant decides who sees the Passport. Each lender or landlord makes its own decision.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. STAKEHOLDERS & PILOT PARTICIPANTS */}
      {/* ============================================================== */}
      <section className="p-6 sm:p-8 bg-[#ECE5D3] border border-[#D5CBB0] rounded-lg space-y-6">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B16]">
            Tenants and landlords run the pilot. Ambassadors and lenders extend it.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold block uppercase text-[10px]">Core participants</span>
            <p className="font-semibold text-sm text-[#1C1B16]">Tenants</p>
            <p className="font-semibold text-sm text-[#1C1B16]">Landlords & managers</p>
          </div>

          <div className="p-4 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold block uppercase text-[10px]">Distribution and onboarding</span>
            <p className="font-semibold text-sm text-[#1C1B16]">Ambassadors</p>
          </div>

          <div className="p-4 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold block uppercase text-[10px]">Later</span>
            <p className="font-semibold text-sm text-[#1C1B16]">Financial institutions</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#D5CBB0] text-xs sm:text-sm">
          <div className="space-y-2">
            <h4 className="font-serif font-semibold text-base text-[#1C1B16]">They receive</h4>
            <ul className="space-y-1.5 text-[#55503F]">
              <li className="flex items-center gap-2"><span>·</span> <span>Portable, sourced rental history</span></li>
              <li className="flex items-center gap-2"><span>·</span> <span>Control over who sees it</span></li>
              <li className="flex items-center gap-2"><span>·</span> <span>Clear tenancy records</span></li>
              <li className="flex items-center gap-2"><span>·</span> <span>A record lenders can choose to weigh</span></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-serif font-semibold text-base text-[#1C1B16]">They contribute</h4>
            <ul className="space-y-1.5 text-[#55503F]">
              <li className="flex items-center gap-2"><span>·</span> <span>Payment history</span></li>
              <li className="flex items-center gap-2"><span>·</span> <span>Maintenance reports</span></li>
              <li className="flex items-center gap-2"><span>·</span> <span>Permission to share</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. FOR LENDERS */}
      {/* ============================================================== */}
      <section id="lenders-section" className="p-6 sm:p-8 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-6 shadow-xs scroll-mt-20">
        <div className="space-y-2 max-w-3xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B16]">
            For lenders: tenancy evidence you can weigh for yourself.
          </h2>
          <p className="text-xs sm:text-sm text-[#55503F] leading-relaxed">
            Tenants who share a Passport give you sourced rental documentation in one standard format. Underwriting, compliance and the lending decision stay entirely with you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded space-y-1">
            <strong className="text-[#1C1B16] block font-medium">Tenant-authorized</strong>
            <p className="text-[#55503F] text-xs">Never pulled without consent</p>
          </div>

          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded space-y-1">
            <strong className="text-[#1C1B16] block font-medium">Source attribution</strong>
            <p className="text-[#55503F] text-xs">Every record names its source and its interest</p>
          </div>

          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded space-y-1">
            <strong className="text-[#1C1B16] block font-medium">Neutral disputes</strong>
            <p className="text-[#55503F] text-xs">Open disputes shown neutrally, with both sides</p>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={onPartnerWithUs}
            className="px-5 py-2.5 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold text-xs rounded transition-colors"
          >
            Talk to us about integration →
          </button>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. HOW TO READ A RECORD */}
      {/* ============================================================== */}
      <section className="space-y-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B16]">
            How to read a record
          </h2>
        </div>

        <div className="overflow-x-auto border border-[#D5CBB0] rounded-lg bg-[#FDFBF7]">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <tbody className="divide-y divide-[#D5CBB0]">
              <tr className="hover:bg-[#F6F2E8]/60">
                <td className="py-3 px-4 font-mono font-bold text-[#7C5A2A] w-24">Tier A</td>
                <td className="py-3 px-4 font-semibold text-[#1C1B16] w-56">Self-Declared</td>
                <td className="py-3 px-4 text-[#55503F]">One party, not yet corroborated</td>
              </tr>
              <tr className="hover:bg-[#F6F2E8]/60">
                <td className="py-3 px-4 font-mono font-bold text-[#7C5A2A] w-24">Tier B</td>
                <td className="py-3 px-4 font-semibold text-[#1C1B16] w-56">Counterparty Confirmed</td>
                <td className="py-3 px-4 text-[#55503F]">Acknowledged by another party to the tenancy</td>
              </tr>
              <tr className="hover:bg-[#F6F2E8]/60">
                <td className="py-3 px-4 font-mono font-bold text-[#7C5A2A] w-24">Tier C</td>
                <td className="py-3 px-4 font-semibold text-[#1C1B16] w-56">Independently Corroborated</td>
                <td className="py-3 px-4 text-[#55503F]">Bank, utility or signed-agreement evidence</td>
              </tr>
              <tr className="hover:bg-[#F6F2E8]/60">
                <td className="py-3 px-4 font-mono font-bold text-[#7C5A2A] w-24">Tier D</td>
                <td className="py-3 px-4 font-semibold text-[#1C1B16] w-56">Authoritatively Determined</td>
                <td className="py-3 px-4 text-[#55503F]">Court, tribunal or regulator decision</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 8. PILOT 01 · NAIROBI · PREPARING (PRESERVING PILOTING PROTOCOL) */}
      {/* ============================================================== */}
      <section id="pilot-section" className="space-y-8 scroll-mt-20">
        <div className="bg-[#ECE5D3] p-6 sm:p-8 rounded-lg border border-[#D5CBB0] space-y-4">
          <div>
            <span className="inline-block px-2.5 py-0.5 border border-[#7C5A2A] text-[#7C5A2A] font-mono text-xs font-semibold rounded mb-2">
              Pilot 01 · Nairobi · Preparing
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl text-[#1C1B16] font-medium leading-tight">
              Can better rental evidence create measurable trust?
            </h2>
            <p className="text-sm sm:text-base text-[#55503F] max-w-3xl mt-2 leading-relaxed">
              Our hypothesis: if rent payments, tenancy events and maintenance requests are captured as source-attributed records, tenants and landlords can build a more portable and credible tenancy history than informal records allow.
            </p>
          </div>

          {/* Real-Time System Readiness Checklist (Preserved) */}
          <div className="pt-3 border-t border-[#D5CBB0] space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-[#7C5A2A]">
              <span>SYSTEM READINESS CHECKLIST</span>
              <span>LIVE TELEMETRY GATEWAY</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {LIVE_PILOT_TELEMETRY.readinessChecklist.map((item) => (
                <div key={item.id} className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded flex justify-between items-center text-xs">
                  <div>
                    <span className="font-medium text-[#1C1B16] block">{item.name}</span>
                    <span className="text-[10px] text-[#55503F]">{item.channel}</span>
                  </div>
                  <span className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded uppercase border ${
                    item.status === 'Active' || item.status === 'Connected'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-amber-50 text-amber-800 border-amber-300'
                  }`}>
                    ● {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* The Five Questions */}
          <div className="pt-4 border-t border-[#D5CBB0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
            <div className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
              <span className="font-mono text-[#7C5A2A] font-bold block">Capture</span>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                Can ordinary rental transactions become structured records without adding work for landlords or tenants?
              </p>
            </div>
            <div className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
              <span className="font-mono text-[#7C5A2A] font-bold block">Corroboration</span>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                Can records move reliably from self-declared to confirmed to independently corroborated?
              </p>
            </div>
            <div className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
              <span className="font-mono text-[#7C5A2A] font-bold block">Utility</span>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                Does a portable record help a tenant prove housing history, or a landlord manage tenancies?
              </p>
            </div>
            <div className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
              <span className="font-mono text-[#7C5A2A] font-bold block">Trust</span>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                Do participants understand and trust the evidence tiers?
              </p>
            </div>
            <div className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
              <span className="font-mono text-[#7C5A2A] font-bold block">Economic value</span>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                Will institutions find the evidence useful enough to use?
              </p>
            </div>
          </div>

          {/* Pilot design principle */}
          <aside className="border-l-4 border-[#B8863F] pl-4 py-1 text-xs text-[#55503F] max-w-3xl space-y-1">
            <strong className="font-serif text-[#1C1B16] text-sm block">Pilot design principle</strong>
            <p className="leading-relaxed">
              Pilot 01 is designed for learning, not scale. We will begin with an accessible cohort and refine the participant mix, workflows and measurement framework as field evidence emerges. Cohort size, property mix and duration will be set by the operational needs of the experiment, not fixed for appearance.
            </p>
          </aside>
        </div>

        {/* Scoreboard Table (Strictly As Specified) */}
        <div className="border border-[#D5CBB0] rounded-lg bg-[#FDFBF7] p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D5CBB0]">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
                Scoreboard
              </h3>
            </div>
            <button
              onClick={onJoinPilot}
              className="px-4 py-2 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold text-xs rounded transition-colors shrink-0"
            >
              Join Pilot 01 →
            </button>
          </div>

          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <tbody className="divide-y divide-[#D5CBB0]">
              <tr>
                <td className="py-2.5 font-medium text-[#1C1B16]">Households onboarded</td>
                <td className="py-2.5 text-right font-mono text-[#7C5A2A]">Not yet measured</td>
              </tr>
              <tr>
                <td className="py-2.5 font-medium text-[#1C1B16]">Properties participating</td>
                <td className="py-2.5 text-right font-mono text-[#7C5A2A]">Not yet measured</td>
              </tr>
              <tr>
                <td className="py-2.5 font-medium text-[#1C1B16]">Rental records created</td>
                <td className="py-2.5 text-right font-mono text-[#7C5A2A]">Not yet measured</td>
              </tr>
              <tr>
                <td className="py-2.5 font-medium text-[#1C1B16]">Records at Tier B or higher</td>
                <td className="py-2.5 text-right font-mono text-[#7C5A2A]">Not yet measured</td>
              </tr>
              <tr>
                <td className="py-2.5 font-medium text-[#1C1B16]">Independently corroborated records</td>
                <td className="py-2.5 text-right font-mono text-[#7C5A2A]">Not yet measured</td>
              </tr>
              <tr>
                <td className="py-2.5 font-medium text-[#1C1B16]">Participating landlords and property managers</td>
                <td className="py-2.5 text-right font-mono text-[#7C5A2A]">Not yet measured</td>
              </tr>
              <tr>
                <td className="py-2.5 font-medium text-[#1C1B16]">Institutional users</td>
                <td className="py-2.5 text-right font-mono text-[#7C5A2A]">Not yet measured</td>
              </tr>
            </tbody>
          </table>

          <p className="text-xs text-[#55503F] pt-2 border-t border-[#D5CBB0] italic">
            We will publish these figures as the pilot progresses.
          </p>
        </div>

        {/* What we know today vs What the pilot must teach us */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
              What we know today
            </h3>
            <ul className="space-y-2 text-[#55503F] leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-[#7C5A2A] font-bold">·</span>
                <span>The system exists. A working prototype demonstrates the core workflow, including rental records, payment-related workflows and the foundations of the Rental Passport.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#7C5A2A] font-bold">·</span>
                <span>The evidence model is defined. Four provenance tiers run from self-declared evidence to authoritative determination.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#7C5A2A] font-bold">·</span>
                <span>The operating principles are defined. The RentalMind Constitution sets the rules for evidence, consent, disputes, provenance and institutional decision-making.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
              What the pilot must teach us
            </h3>
            <p className="text-xs text-[#7C5A2A] italic">
              Left open on purpose, to be determined during pilot design:
            </p>
            <ul className="space-y-2 text-[#55503F] leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-[#7C5A2A] font-bold">·</span>
                <span>The right number of households and property mix</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#7C5A2A] font-bold">·</span>
                <span>The right pilot duration and level of onboarding help</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#7C5A2A] font-bold">·</span>
                <span>Which records are easiest or hardest to corroborate</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#7C5A2A] font-bold">·</span>
                <span>Whether landlords and tenants use the workflows consistently</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#7C5A2A] font-bold">·</span>
                <span>Whether a Passport is useful beyond the original tenancy</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Pilot method: how it evolves and what we measure */}
        <div className="p-6 bg-[#ECE5D3] border border-[#D5CBB0] rounded-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
              Pilot method: how it evolves and what we measure
            </h3>
            <button
              onClick={() => setDetailsExpanded(!detailsExpanded)}
              className="text-xs font-semibold text-[#7C5A2A] hover:underline"
            >
              {detailsExpanded ? 'Collapse Method −' : 'Expand Full Methodology +'}
            </button>
          </div>

          {detailsExpanded && (
            <div className="space-y-4 pt-2 border-t border-[#D5CBB0] text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
                  <strong className="text-[#7C5A2A] block font-mono">01. Configure</strong>
                  <p className="text-[#55503F] text-[11px] mt-1">Select properties, landlords, and tenants and set baseline workflows.</p>
                </div>
                <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
                  <strong className="text-[#7C5A2A] block font-mono">02. Observe</strong>
                  <p className="text-[#55503F] text-[11px] mt-1">Run inside real tenancies and note friction, adaptation, and abandonment.</p>
                </div>
                <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
                  <strong className="text-[#7C5A2A] block font-mono">03. Measure</strong>
                  <p className="text-[#55503F] text-[11px] mt-1">Assess adoption, record quality, corroboration, reconciliation, and trust.</p>
                </div>
                <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
                  <strong className="text-[#7C5A2A] block font-mono">04. Refine</strong>
                  <p className="text-[#55503F] text-[11px] mt-1">Change workflows and architecture based on real field observations.</p>
                </div>
                <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
                  <strong className="text-[#7C5A2A] block font-mono">05. Decide</strong>
                  <p className="text-[#55503F] text-[11px] mt-1">Expand, redesign, or discontinue specific workflows as evidence supports.</p>
                </div>
              </div>
            </div>
          )}

          <p className="text-xs text-[#55503F] leading-relaxed pt-1">
            We are seeking support for pilot deployment and onboarding, product development, security and privacy, evaluation and data infrastructure, and institutional engagement.
          </p>
        </div>

        {/* Nairobi Cohort Typology Selector (Preserved) */}
        <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D5CBB0]">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Nairobi Pilot Cohort Typologies
              </h3>
              <p className="text-xs text-[#55503F]">
                Selected candidate neighborhoods for the initial learning experiment:
              </p>
            </div>
            <div className="flex flex-wrap gap-1">
              {sandboxData.cohorts.map((est) => (
                <button
                  key={est.name}
                  onClick={() => setSelectedEstate(est)}
                  className={`px-3 py-1.5 text-xs rounded transition-colors ${
                    selectedEstate.name === est.name
                      ? 'bg-[#12201A] text-[#E0C080] font-bold'
                      : 'bg-[#ECE5D3] text-[#55503F] hover:text-[#1C1B16]'
                  }`}
                >
                  {est.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <span className="font-semibold text-[#7C5A2A] font-mono text-[11px]">
                NEIGHBORHOOD: {selectedEstate.name.toUpperCase()}
              </span>
              <h4 className="font-serif text-base font-semibold text-[#1C1B16]">{selectedEstate.typology}</h4>
              <p className="text-[#55503F] leading-relaxed">{selectedEstate.informalDynamics}</p>
            </div>
            <div className="p-4 bg-[#F6F2E8] rounded border border-[#D5CBB0] space-y-2">
              <div className="text-[#55503F] text-[11px]">
                <strong>Candidate Cohort Size:</strong> {selectedEstate.households} Units planned
              </div>
              <div className="text-[#55503F] text-[11px]">
                <strong>Tenancy Dynamics:</strong> Prevalent split payments, utility submetering, and caretaker cash receipts.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 9. THE TEAM BUILDING THE TRUST LAYER */}
      {/* ============================================================== */}
      <section id="team-section" className="space-y-6 scroll-mt-20">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B16]">
            The team building the trust layer.
          </h2>
          <p className="text-xs sm:text-sm text-[#55503F] mt-1">
            Technical architecture, property-market access, finance and governance, with policy capability being added.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {/* Alex Munyua */}
          <div className="p-5 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-2.5">
            <div className="w-10 h-10 rounded-full bg-[#12201A] text-[#E0C080] font-serif font-bold grid place-items-center text-sm">
              AM
            </div>
            <div>
              <div className="font-semibold text-sm text-[#1C1B16]">Alex Munyua</div>
              <div className="text-[11px] text-[#7C5A2A] font-semibold">Founder, Technical Lead & AI Architect</div>
            </div>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              Leads product architecture, AI workflows and transaction infrastructure. Seven-plus years turning research into working systems, from predictive models for energy hubs to a community microgrid framework. Published policy analyst at Tuko and systems translator for an Afro-descendant regenerative community initiative.
            </p>
          </div>

          {/* Rebeccah Ndegwa */}
          <div className="p-5 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-2.5">
            <div className="w-10 h-10 rounded-full bg-[#12201A] text-[#E0C080] font-serif font-bold grid place-items-center text-sm">
              RN
            </div>
            <div>
              <div className="font-semibold text-sm text-[#1C1B16]">Rebeccah Ndegwa</div>
              <div className="text-[11px] text-[#7C5A2A] font-semibold">Strategic Consultant & Pilot Lead</div>
            </div>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              Managing Director of Qwetucasa Real Estates in Nairobi, running landlord relationships, lease negotiations and property performance reporting. Leads our field pilots and keeps the product aligned with how property managers work.
            </p>
          </div>

          {/* James Kabue, MBA */}
          <div className="p-5 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-2.5">
            <div className="w-10 h-10 rounded-full bg-[#12201A] text-[#E0C080] font-serif font-bold grid place-items-center text-sm">
              JK
            </div>
            <div>
              <div className="font-semibold text-sm text-[#1C1B16]">James Kabue, MBA</div>
              <div className="text-[11px] text-[#7C5A2A] font-semibold">Operations & Financial Strategy Lead</div>
            </div>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              CPA(K) and Executive MBA in Strategic Management, with over a decade in finance leadership across hotel and company finance and a public constituency development fund. Leads fiscal modeling, governance and compliance.
            </p>
          </div>

          {/* Joining soon */}
          <div className="p-5 bg-[#FDFBF7] border border-dashed border-[#B8863F] rounded-lg space-y-2.5">
            <div className="w-10 h-10 rounded-full border border-dashed border-[#7C5A2A] text-[#7C5A2A] font-serif font-bold grid place-items-center text-sm">
              +
            </div>
            <div>
              <div className="font-semibold text-sm text-[#1C1B16]">Joining soon</div>
              <div className="text-[11px] text-[#7C5A2A] font-semibold">Policy, Regulatory & Landlord Engagement Lead</div>
            </div>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              Will align RentalMind with municipal housing regulation, build our compliance frameworks and represent landlords in the work.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 10. FOUR COMMITMENTS WRITTEN INTO OUR CONSTITUTION */}
      {/* ============================================================== */}
      <section id="constitution-section" className="p-6 sm:p-8 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-6 shadow-xs scroll-mt-20">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1B16]">
            Four commitments written into our constitution.
          </h2>
          <p className="text-xs sm:text-sm text-[#55503F] mt-1">
            These are system constraints, not brand values. Every feature we ship traces back to one of them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded-md space-y-1">
            <strong className="text-[#1C1B16] block font-serif text-base">We provide evidence, not authority.</strong>
            <p className="text-[#55503F] text-xs leading-relaxed">
              Lenders, courts and landlords keep their own decisions. We never approve, reject or rank.
            </p>
          </div>

          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded-md space-y-1">
            <strong className="text-[#1C1B16] block font-serif text-base">The tenant controls the record.</strong>
            <p className="text-[#55503F] text-xs leading-relaxed">
              We maintain it. The tenant chooses whether to share it.
            </p>
          </div>

          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded-md space-y-1">
            <strong className="text-[#1C1B16] block font-serif text-base">Pending is not guilty.</strong>
            <p className="text-[#55503F] text-xs leading-relaxed">
              An open dispute shows both sides and never lowers anyone's standing on its own.
            </p>
          </div>

          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded-md space-y-1">
            <strong className="text-[#1C1B16] block font-serif text-base">Nothing is simply "Verified."</strong>
            <p className="text-[#55503F] text-xs leading-relaxed">
              Each record shows its origin, its confidence tier and any interest its source has.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#D5CBB0] space-y-3 text-xs text-[#55503F] leading-relaxed">
          <p>
            <strong className="text-[#1C1B16]">What we are not:</strong> a lender, a SACCO, a credit reference bureau, a debt collector, or a property owner or manager.
          </p>
          <p>
            <strong className="text-[#1C1B16]">What we will never do:</strong> sell a tenant's history without consent, turn an open dispute into a negative mark, present self-reported information as independently verified, create a hidden tenant score, or let an AI model silently decide anyone's housing or financial eligibility.
          </p>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 11. JOIN PILOT 01 CALL TO ACTION */}
      {/* ============================================================== */}
      <section className="bg-[#12201A] text-[#F3EEDF] p-8 sm:p-10 rounded-lg border border-[#34483E] text-center space-y-5">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F3EEDF]">
          Join Pilot 01.
        </h2>
        <p className="text-sm sm:text-base text-[#C5CBC0] max-w-xl mx-auto leading-relaxed">
          Tenants, landlords and property managers: tell us where you live or manage. Lenders and funders: partner with us.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onJoinPilot}
            className="px-6 py-3 text-sm font-semibold text-[#1C1B16] bg-[#E0C080] hover:bg-[#ECD39B] rounded transition-colors shadow-sm"
          >
            Join Pilot 01
          </button>
          <button
            onClick={onPartnerWithUs}
            className="px-6 py-3 text-sm font-medium text-[#F3EEDF] hover:text-[#E0C080] border border-[#34483E] hover:border-[#7C5A2A] rounded transition-colors"
          >
            Partner with us
          </button>
        </div>
      </section>

    </div>
  );
};
