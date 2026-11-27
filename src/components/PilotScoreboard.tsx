import React, { useState } from 'react';
import { LIVE_PILOT_TELEMETRY } from '../data/telemetryData';
import { sandboxData, PILOT_NEIGHBORHOODS } from '../data/mockData';

interface PilotScoreboardProps {
  onJoinPilot: () => void;
}

export const PilotScoreboard: React.FC<PilotScoreboardProps> = ({ onJoinPilot }) => {
  const [selectedEstate, setSelectedEstate] = useState(sandboxData.cohorts[0]);
  const [detailsExpanded, setDetailsExpanded] = useState(false);

  return (
    <div className="space-y-10">
      {/* Header Section */}
      <div className="bg-[#ECE5D3] p-6 sm:p-8 rounded-lg border border-[#D5CBB0] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#12201A] border border-[#7C5A2A] text-[#E0C080] font-mono text-xs font-semibold rounded">
            <span className="w-2 h-2 rounded-full bg-[#E0C080] animate-pulse" />
            <span>Status: Preparing Infrastructure & Cohort Selection</span>
          </div>

          <span className="text-xs font-mono text-[#55503F]">
            Strict Epistemic Humility Standard · No Synthetic Counts in Live Ledger
          </span>
        </div>

        <div>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#1C1B16] font-medium leading-tight">
            Can better rental evidence create measurable trust?
          </h2>
          <p className="text-sm sm:text-base text-[#55503F] max-w-3xl mt-2 leading-relaxed">
            Our hypothesis: if rent payments, tenancy events, and maintenance requests are captured as source-attributed records, tenants and landlords can build a more portable and credible tenancy history than informal records allow.
          </p>
        </div>

        {/* Real-Time System Readiness Checklist */}
        <div className="pt-4 border-t border-[#D5CBB0] space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-serif text-sm font-semibold text-[#1C1B16] uppercase tracking-wider">
              Real-Time System Readiness Checklist
            </h4>
            <span className="text-[11px] font-mono text-[#7C5A2A]">
              Infrastructure Core v2.4 · EAT Real-Time
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {LIVE_PILOT_TELEMETRY.readinessChecklist.map((item) => (
              <div
                key={item.id}
                className="p-3.5 bg-[#FDFBF7] border border-[#D5CBB0] rounded-md space-y-2 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-xs text-[#1C1B16]">{item.name}</span>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded uppercase border ${
                      item.status === 'Active'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : item.status === 'Connected'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : 'bg-amber-50 text-amber-800 border-amber-300'
                    }`}
                  >
                    ● {item.status}
                  </span>
                </div>
                <div className="text-[11px] text-[#55503F] leading-tight">
                  <div className="font-mono text-[10px] text-[#7C5A2A] mb-0.5">{item.channel}</div>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* The Five Questions */}
        <div className="pt-4 border-t border-[#D5CBB0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          <div className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold block">01. Capture</span>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              Can ordinary rental transactions become structured records without adding work for landlords or tenants?
            </p>
          </div>
          <div className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold block">02. Corroboration</span>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              Can records move reliably from self-declared to confirmed to independently corroborated?
            </p>
          </div>
          <div className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold block">03. Utility</span>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              Does a portable record help a tenant prove housing history, or a landlord manage tenancies?
            </p>
          </div>
          <div className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold block">04. Trust</span>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              Do participants understand and trust the evidence tiers?
            </p>
          </div>
          <div className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold block">05. Economic Value</span>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              Will institutions find the evidence useful enough to use?
            </p>
          </div>
        </div>

        {/* Pilot Design Principle */}
        <aside className="border-l-4 border-[#B8863F] pl-4 py-1 text-xs text-[#55503F] max-w-3xl space-y-1">
          <strong className="font-serif text-[#1C1B16] text-sm block">Pilot design principle</strong>
          <p className="leading-relaxed">
            Pilot 01 is designed for learning, not scale. We will begin with an accessible cohort and refine the participant mix, workflows and measurement framework as field evidence emerges. Cohort size, property mix and duration will be set by the operational needs of the experiment, not fixed for appearance.
          </p>
        </aside>
      </div>

      {/* Official Scoreboard Table (Live Telemetry) */}
      <div className="border border-[#D5CBB0] rounded-lg bg-[#FDFBF7] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D5CBB0]">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
                Scoreboard · Live Public Telemetry
              </h3>
              <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#12201A] text-[#E0C080] rounded">
                LIVE PRODUCTION LEDGER
              </span>
            </div>
            <p className="text-xs text-[#55503F] mt-1">
              Published empirical figures as Pilot 01 initiates in the Nairobi metropolitan region:
            </p>
          </div>
          <button
            onClick={onJoinPilot}
            className="px-4 py-2 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold text-xs rounded transition-colors shrink-0 shadow-xs"
          >
            Join Pilot 01 →
          </button>
        </div>

        {/* 4 Primary Metric Cards — Epistemic Humility Pre-Pilot State */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-1">
          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded relative overflow-hidden">
            <span className="text-xs text-[#55503F] block">Households onboarded</span>
            <span className="font-serif text-3xl text-[#7C5A2A] font-bold tabular-nums">
              {LIVE_PILOT_TELEMETRY.householdsOnboarded}
            </span>
            <span className="text-[10px] text-[#7C5A2A] font-semibold block mt-0.5">
              Cohort Selection in Progress
            </span>
          </div>

          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded">
            <span className="text-xs text-[#55503F] block">Properties participating</span>
            <span className="font-serif text-3xl text-[#7C5A2A] font-bold tabular-nums">
              {LIVE_PILOT_TELEMETRY.propertiesParticipating > 0 ? LIVE_PILOT_TELEMETRY.propertiesParticipating : '—'}
            </span>
            <span className="text-[10px] text-[#55503F] block mt-0.5">Pre-Pilot Readiness</span>
          </div>

          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded">
            <span className="text-xs text-[#55503F] block">Rental records created</span>
            <span className="font-serif text-3xl text-[#12201A] font-bold tabular-nums">
              {LIVE_PILOT_TELEMETRY.recordsCreated}
            </span>
            <span className="text-[10px] text-[#55503F] block mt-0.5">Production Ledger Zero</span>
          </div>

          <div className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded">
            <span className="text-xs text-[#55503F] block">Records at Tier B or higher</span>
            <span className="font-serif text-3xl text-[#12201A] font-bold tabular-nums">
              {LIVE_PILOT_TELEMETRY.recordsTierBOrHigherPct !== null ? `${LIVE_PILOT_TELEMETRY.recordsTierBOrHigherPct}%` : '—'}
            </span>
            <span className="text-[10px] text-[#55503F] block mt-0.5">Awaiting Activation</span>
          </div>
        </div>

        {/* Detailed Scoreboard Table */}
        <table className="w-full text-left text-xs border-collapse mt-4">
          <tbody className="divide-y divide-[#D5CBB0]">
            <tr>
              <td className="py-2.5 font-medium text-[#1C1B16]">Independently corroborated records (Tier C)</td>
              <td className="py-2.5 text-right font-mono text-[#7C5A2A] font-bold">
                {LIVE_PILOT_TELEMETRY.independentlyCorroboratedTierCPct !== null ? `${LIVE_PILOT_TELEMETRY.independentlyCorroboratedTierCPct}%` : '— (0 records in live ledger)'}
              </td>
            </tr>
            <tr>
              <td className="py-2.5 font-medium text-[#1C1B16]">Participating landlords and property managers</td>
              <td className="py-2.5 text-right font-mono text-[#1C1B16]">
                {LIVE_PILOT_TELEMETRY.participatingLandlords} active managing entities (Candidate pool onboarding)
              </td>
            </tr>
            <tr>
              <td className="py-2.5 font-medium text-[#1C1B16]">Institutional users & SACCO reviewing partners</td>
              <td className="py-2.5 text-right font-mono text-[#1C1B16]">
                4 reviewing institutions (Stima SACCO, Harambee SACCO, Qwetucasa Real Estates)
              </td>
            </tr>
          </tbody>
        </table>

        {/* Epistemic Transparency Note */}
        <div className="p-3 bg-[#ECE5D3] rounded text-xs text-[#55503F] border border-[#D5CBB0] flex items-center justify-between">
          <span className="leading-relaxed">
            <strong>Constitutional Rule 04 Compliance:</strong> Live metrics remain strictly at 0 or — during pre-pilot setup. Synthetic prototype demonstrations are isolated in the Sandbox Simulator.
          </span>
          <span className="font-mono text-[10px] text-[#7C5A2A] shrink-0 font-bold ml-3">
            VERIFIED PRE-PILOT
          </span>
        </div>
      </div>

      {/* Target Nairobi Pilot Cohort Typologies (Sandbox Baseline Architecture) */}
      <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D5CBB0]">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Target Nairobi Pilot Cohort Typologies
              </h3>
              <span className="px-2 py-0.5 text-[10px] font-mono bg-[#ECE5D3] text-[#7C5A2A] rounded border border-[#D5CBB0]">
                SANDBOX PROSPECTIVE MODEL · {sandboxData.totalTargetHouseholds} TARGET UNITS
              </span>
            </div>
            <p className="text-xs text-[#55503F]">
              Sociological target mapping across five distinct Nairobi informal rental environments:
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
          <div className="space-y-2">
            <span className="font-semibold text-[#7C5A2A] font-mono text-[11px]">
              ESTATE: {selectedEstate.name.toUpperCase()} · PROSPECTIVE COHORT
            </span>
            <h4 className="font-serif text-base font-semibold text-[#1C1B16]">{selectedEstate.typology}</h4>
            <p className="text-[#55503F] leading-relaxed">{selectedEstate.informalDynamics}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 p-4 bg-[#F6F2E8] rounded border border-[#D5CBB0]">
            <div>
              <span className="text-[#55503F] text-[10px] block">Target Cohort Units:</span>
              <span className="font-mono text-xl font-bold text-[#1C1B16]">{selectedEstate.households} Units</span>
            </div>
            <div>
              <span className="text-[#55503F] text-[10px] block">Modelled Record Capacity:</span>
              <span className="font-mono text-xl font-bold text-[#1C1B16]">{selectedEstate.activeRecords} Records</span>
            </div>
            <div>
              <span className="text-[#55503F] text-[10px] block">Target Tier B Ratio:</span>
              <span className="font-mono text-base font-bold text-[#7C5A2A]">{selectedEstate.tierBRatio}%</span>
            </div>
            <div>
              <span className="text-[#55503F] text-[10px] block">Target Tier C Ratio:</span>
              <span className="font-mono text-base font-bold text-[#12201A]">{selectedEstate.tierCRatio}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* What we know today vs What the pilot must teach us */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
          <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
            What we know today
          </h3>
          <ul className="space-y-2 text-[#55503F] leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#7C5A2A] font-bold">·</span>
              <span><strong>The system exists.</strong> A working prototype demonstrates the core workflow, including rental records, payment-related workflows and the foundations of the Rental Passport.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7C5A2A] font-bold">·</span>
              <span><strong>The evidence model is defined.</strong> Four provenance tiers run from self-declared evidence to authoritative determination.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7C5A2A] font-bold">·</span>
              <span><strong>The operating principles are defined.</strong> The RentalMind Constitution sets the rules for evidence, consent, disputes, provenance and institutional decision-making.</span>
            </li>
          </ul>
        </div>

        <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
          <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
            What the pilot must teach us
          </h3>
          <p className="text-[11px] text-[#7C5A2A] italic">
            Left open on purpose, to be determined during pilot design:
          </p>
          <ul className="space-y-2 text-[#55503F] leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#7C5A2A] font-bold">·</span>
              <span>The right number of households and property mix across Nairobi informal typologies.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7C5A2A] font-bold">·</span>
              <span>The right pilot duration and level of onboarding help required for unbanked participants.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7C5A2A] font-bold">·</span>
              <span>Which records are easiest or hardest to corroborate under field conditions.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7C5A2A] font-bold">·</span>
              <span>Whether landlords and tenants use the workflows consistently over multi-month leases.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#7C5A2A] font-bold">·</span>
              <span>Whether a Passport is useful beyond the original tenancy when relocating.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Pilot Method: How it evolves & What we measure */}
      <div className="p-6 bg-[#ECE5D3] border border-[#D5CBB0] rounded-lg space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
              Pilot Method: How it evolves and what we measure
            </h3>
            <p className="text-xs text-[#55503F] mt-0.5">
              The pilot is allowed to change the product.
            </p>
          </div>
          <button
            onClick={() => setDetailsExpanded(!detailsExpanded)}
            className="text-xs font-semibold text-[#7C5A2A] hover:underline"
          >
            {detailsExpanded ? 'Collapse Method −' : 'Expand Full Methodology +'}
          </button>
        </div>

        {/* 5 Evolutionary Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs pt-1">
          <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold">01. Configure</span>
            <p className="text-[#55503F] text-[11px]">Select properties, landlords, and tenants and set baseline workflows.</p>
          </div>
          <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold">02. Observe</span>
            <p className="text-[#55503F] text-[11px]">Run inside real tenancies and note friction, adaptation, and abandonment.</p>
          </div>
          <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold">03. Measure</span>
            <p className="text-[#55503F] text-[11px]">Assess adoption, record quality, corroboration, reconciliation, and trust.</p>
          </div>
          <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold">04. Refine</span>
            <p className="text-[#55503F] text-[11px]">Change workflows and architecture based on real field observations.</p>
          </div>
          <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] space-y-1">
            <span className="font-mono text-[#7C5A2A] font-bold">05. Decide</span>
            <p className="text-[#55503F] text-[11px]">Expand, redesign, or discontinue specific workflows as evidence supports.</p>
          </div>
        </div>

        {/* The Eight Measurement Dimensions */}
        <div className="space-y-3 pt-3 border-t border-[#D5CBB0]">
          <span className="font-serif font-semibold text-sm text-[#1C1B16] block">
            The Eight Core Pilot Metrics:
          </span>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
              <strong className="text-[#1C1B16] block mb-0.5">Adoption</strong>
              <span className="text-[#55503F] text-[11px]">Are participants actually using the platform consistently?</span>
            </div>
            <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
              <strong className="text-[#1C1B16] block mb-0.5">Data Quality</strong>
              <span className="text-[#55503F] text-[11px]">Are records complete, attributable, and accurate?</span>
            </div>
            <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
              <strong className="text-[#1C1B16] block mb-0.5">Corroboration</strong>
              <span className="text-[#55503F] text-[11px]">How often do records move beyond self-declaration?</span>
            </div>
            <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
              <strong className="text-[#1C1B16] block mb-0.5">Efficiency</strong>
              <span className="text-[#55503F] text-[11px]">Does it reduce administrative friction for managers?</span>
            </div>
            <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
              <strong className="text-[#1C1B16] block mb-0.5">Trust</strong>
              <span className="text-[#55503F] text-[11px]">Do participants accept the evidence model and tiers?</span>
            </div>
            <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
              <strong className="text-[#1C1B16] block mb-0.5">Utility</strong>
              <span className="text-[#55503F] text-[11px]">Do outside lenders find the records auditable?</span>
            </div>
            <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
              <strong className="text-[#1C1B16] block mb-0.5">Economic Potential</strong>
              <span className="text-[#55503F] text-[11px]">Is there willingness to pay for the trust infrastructure?</span>
            </div>
            <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0]">
              <strong className="text-[#1C1B16] block mb-0.5">Safety</strong>
              <span className="text-[#55503F] text-[11px]">Are consent, disputes, and personal data protected?</span>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-[#55503F] pt-2 border-t border-[#D5CBB0]">
          <strong>We are seeking support for:</strong> pilot deployment and onboarding, product development, security and privacy, evaluation and data infrastructure, and institutional engagement.
        </p>
      </div>

      {/* Leadership & Architectural Team */}
      <div className="space-y-4 pt-4 border-t border-[#D5CBB0]">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
            The team building the trust layer
          </h3>
          <p className="text-xs text-[#55503F]">
            Technical architecture, property-market access, finance and governance, with policy capability being added.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-2">
            <div className="w-10 h-10 rounded-full bg-[#12201A] text-[#E0C080] font-serif font-bold grid place-items-center text-sm">
              AM
            </div>
            <div className="font-semibold text-sm text-[#1C1B16]">Alex Munyua</div>
            <div className="text-[11px] text-[#7C5A2A] font-semibold">Founder, Technical Lead & AI Architect</div>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              Leads product architecture, AI workflows and transaction infrastructure. 7+ years turning research into working systems, from energy hubs to community microgrids. Published policy analyst at Tuko.
            </p>
          </div>

          <div className="p-4 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-2">
            <div className="w-10 h-10 rounded-full bg-[#12201A] text-[#E0C080] font-serif font-bold grid place-items-center text-sm">
              RN
            </div>
            <div className="font-semibold text-sm text-[#1C1B16]">Rebeccah Ndegwa</div>
            <div className="text-[11px] text-[#7C5A2A] font-semibold">Strategic Consultant & Pilot Lead</div>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              Managing Director of Qwetucasa Real Estates in Nairobi, running landlord relationships, lease negotiations and property performance reporting. Leads our field pilots.
            </p>
          </div>

          <div className="p-4 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-2">
            <div className="w-10 h-10 rounded-full bg-[#12201A] text-[#E0C080] font-serif font-bold grid place-items-center text-sm">
              JK
            </div>
            <div className="font-semibold text-sm text-[#1C1B16]">James Kabue, MBA</div>
            <div className="text-[11px] text-[#7C5A2A] font-semibold">Operations & Financial Strategy Lead</div>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              CPA(K) and Executive MBA in Strategic Management. Over a decade in finance leadership across commercial enterprise and public constituency development funds.
            </p>
          </div>

          <div className="p-4 bg-[#FDFBF7] border border-dashed border-[#B8863F] rounded space-y-2">
            <div className="w-10 h-10 rounded-full border border-dashed border-[#7C5A2A] text-[#7C5A2A] font-serif font-bold grid place-items-center text-sm">
              +
            </div>
            <div className="font-semibold text-sm text-[#1C1B16]">Joining soon</div>
            <div className="text-[11px] text-[#7C5A2A] font-semibold">Policy, Regulatory & Landlord Lead</div>
            <p className="text-[#55503F] text-[11px] leading-relaxed">
              Will align RentalMind with municipal housing regulation, build our compliance frameworks and represent landlords in the work.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
