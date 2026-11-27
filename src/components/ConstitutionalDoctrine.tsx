import React, { useState } from 'react';
import { CONSTITUTIONAL_TENETS } from '../data/mockData';
import { PROVENANCE_TIERS, ProvenanceTier } from '../types/rentalmind';

export const ConstitutionalDoctrine: React.FC = () => {
  const [selectedTenet, setSelectedTenet] = useState(0);

  const comparisonRows = [
    {
      dimension: 'Decision-Making Authority',
      crbApproach: 'Calculates an opaque 300–850 credit score with automated algorithmic accept/reject thresholds.',
      rentalMindApproach: 'Evidence, never authority. Strictly delivers source-attributed records across Tiers A–D. Underwriters and courts preserve full discretion.',
    },
    {
      dimension: 'Tenant Data Sovereignty',
      crbApproach: 'Scraped, aggregated into centralized predatory registries without continuous consent, and monetized.',
      rentalMindApproach: 'Tenant holds cryptographic sovereignty. Records are private by default; access requires explicit, time-bound, revocable tenant authorization.',
    },
    {
      dimension: 'Dispute Handling',
      crbApproach: 'Open maintenance or utility disputes trigger punitive score downgrades, treating pending claims as default.',
      rentalMindApproach: 'Pending is not guilty. Unresolved disputes are recorded neutrally displaying both tenant and landlord positions with zero score penalty.',
    },
    {
      dimension: 'Evidence Provenance',
      crbApproach: 'Vague binary stamps like "Verified" without declaring who verified, when, or what financial interest was at stake.',
      rentalMindApproach: 'Four explicit provenance tiers (A through D) with declared counterparty interest, source timestamps, and independent third-party corroboration.',
    },
    {
      dimension: 'Informal Tenancy Capture',
      crbApproach: 'Ignores cash-and-mobile split payments, verbal agreements, and informal caretaker receipts, leaving 85%+ unbanked.',
      rentalMindApproach: 'Engineered for Nairobi reality: captures M-Pesa statements, USSD *384*44# offline caretaker handshakes, and paper carbon vouchers.',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="bg-[#ECE5D3] p-6 sm:p-8 rounded-lg border border-[#D5CBB0] space-y-4">
        <div>
          <span className="inline-block px-2.5 py-0.5 border border-[#7C5A2A] text-[#7C5A2A] font-mono text-xs font-semibold rounded mb-2">
            RentalMind Constitutional Doctrine v1.0
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl text-[#1C1B16] font-medium leading-tight">
            Non-Negotiable Operating Principles
          </h2>
          <p className="text-sm sm:text-base text-[#55503F] max-w-3xl mt-2 leading-relaxed">
            RentalMind AI rejects credit scoring black boxes, automated algorithmic reject recommendations, and hand-waving startup hype. Our architecture is governed by four immutable constitutional tenets.
          </p>
        </div>

        {/* 4 Tenet Cards */}
        <div className="pt-4 border-t border-[#D5CBB0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {CONSTITUTIONAL_TENETS.map((tenet, idx) => (
            <div
              key={tenet.number}
              onClick={() => setSelectedTenet(idx)}
              className={`p-4 rounded border cursor-pointer transition-all select-none ${
                selectedTenet === idx
                  ? 'bg-[#12201A] text-[#F3EEDF] border-[#12201A] shadow-md'
                  : 'bg-[#FDFBF7] text-[#1C1B16] border-[#D5CBB0] hover:bg-[#F6F2E8]'
              }`}
            >
              <span className={`font-mono text-xs font-bold block mb-1 ${selectedTenet === idx ? 'text-[#E0C080]' : 'text-[#7C5A2A]'}`}>
                Rule {tenet.number}
              </span>
              <h4 className="font-serif text-base font-semibold mb-1">
                {tenet.title}
              </h4>
              <p className={`text-[11px] leading-relaxed line-clamp-3 ${selectedTenet === idx ? 'text-[#C5CBC0]' : 'text-[#55503F]'}`}>
                {tenet.principle}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Tenet Deep Dive */}
      <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-mono text-[#7C5A2A]">
          <span>CONSTITUTIONAL ARTICLE {CONSTITUTIONAL_TENETS[selectedTenet].number}</span>
          <span>·</span>
          <span>CORE STATUTORY MANDATE</span>
        </div>
        <h3 className="font-serif text-xl font-bold text-[#1C1B16]">
          {CONSTITUTIONAL_TENETS[selectedTenet].title}
        </h3>
        <p className="text-sm font-medium text-[#7C5A2A] italic">
          "{CONSTITUTIONAL_TENETS[selectedTenet].principle}"
        </p>
        <p className="text-xs sm:text-sm text-[#55503F] leading-relaxed max-w-3xl">
          {CONSTITUTIONAL_TENETS[selectedTenet].description}
        </p>
      </div>

      {/* The 4 Provenance Tiers (A through D) */}
      <div className="p-6 bg-[#ECE5D3] border border-[#D5CBB0] rounded-lg space-y-4">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
            The 4-Tier Provenance Ladder (Tiers A through D)
          </h3>
          <p className="text-xs text-[#55503F] mt-1">
            Nothing is simply "verified". Every single rental record is explicitly classified by its evidentiary origin:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          {(['A', 'B', 'C', 'D'] as ProvenanceTier[]).map((tierKey) => {
            const t = PROVENANCE_TIERS[tierKey];
            return (
              <div key={tierKey} className="p-4 bg-[#FDFBF7] border border-[#D5CBB0] rounded-md space-y-2 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-2 border-b border-[#D5CBB0]">
                    <span
                      style={{ backgroundColor: t.badgeBg, color: t.badgeFg }}
                      className="px-2 py-0.5 font-mono text-xs font-bold rounded"
                    >
                      Tier {t.tier}
                    </span>
                    <span className="font-mono text-[10px] text-[#55503F] font-semibold">{t.subtitle}</span>
                  </div>
                  <h4 className="font-serif text-sm font-bold text-[#1C1B16] mt-2">{t.title}</h4>
                  <p className="text-[#55503F] text-[11px] leading-relaxed mt-1">{t.description}</p>
                </div>
                <div className="pt-2 border-t border-[#D5CBB0] text-[10px] font-mono text-[#7C5A2A]">
                  <strong>Standard:</strong> {t.evidentiaryStandard}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Direct Contrast: Conventional Bureau vs RentalMind Protocol */}
      <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-4 shadow-xs">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#1C1B16]">
            Architectural Contrast: Conventional Credit Bureaus vs. RentalMind Protocol
          </h3>
          <p className="text-xs text-[#55503F] mt-1">
            Why opaque scoring fails informal rental markets and how source attribution solves it:
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#D5CBB0] font-mono text-[10px] uppercase text-[#7C5A2A]">
                <th className="py-2.5 w-1/5">Dimension</th>
                <th className="py-2.5 w-2/5 text-[#55503F]">Conventional Credit Bureaus (CRBs)</th>
                <th className="py-2.5 w-2/5 text-[#1C1B16] font-bold">RentalMind Evidence Protocol</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D5CBB0]">
              {comparisonRows.map((row, i) => (
                <tr key={i} className="hover:bg-[#F6F2E8]/60 transition-colors">
                  <td className="py-3 font-semibold text-[#1C1B16] pr-4">{row.dimension}</td>
                  <td className="py-3 text-[#55503F] pr-4 leading-relaxed">{row.crbApproach}</td>
                  <td className="py-3 text-[#1C1B16] leading-relaxed bg-[#ECE5D3]/40 px-2 rounded">
                    {row.rentalMindApproach}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
