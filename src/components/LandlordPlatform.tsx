import React, { useState } from 'react';
import { MaintenanceTicket } from '../types/rentalmind';
import { APARTMENT_COMPLEXES } from '../data/mockData';

interface LandlordPlatformProps {
  tickets: MaintenanceTicket[];
}

export const LandlordPlatform: React.FC<LandlordPlatformProps> = ({ tickets }) => {
  const [selectedPropertyId, setSelectedPropertyId] = useState('c1');
  const activeProperty = APARTMENT_COMPLEXES.find(c => c.id === selectedPropertyId) || APARTMENT_COMPLEXES[0];

  // Unit Ledger Records for Riverside Heights (Sample Data / Fictional Profiles)
  const [unitsLedger, setUnitsLedger] = useState([
    { unit: 'Flat 1A', tenant: 'Brian Kiprono', rentKES: 24000, waterKES: 1400, serviceKES: 2000, status: 'Settled', mpesaRef: 'RL891024LA', date: '2026-10-02' },
    { unit: 'Flat 1B', tenant: 'Lucy Muthoni', rentKES: 24000, waterKES: 1650, serviceKES: 2000, status: 'Settled', mpesaRef: 'RL891140KA', date: '2026-10-02' },
    { unit: 'Flat 2A', tenant: 'George Odhiambo', rentKES: 24000, waterKES: 1200, serviceKES: 2000, status: 'Settled', mpesaRef: 'RL892110MA', date: '2026-10-03' },
    { unit: 'Flat 2B', tenant: 'Hellen Chebet', rentKES: 24000, waterKES: 1800, serviceKES: 2000, status: 'Pending STK', mpesaRef: '—', date: 'Due 5th' },
    { unit: 'Flat 3A', tenant: 'John Mwangi', rentKES: 24000, waterKES: 1350, serviceKES: 2000, status: 'Settled', mpesaRef: 'RL893412PA', date: '2026-10-01' },
    { unit: 'Flat 4B', tenant: 'Faith Wanjiku Mwangi', rentKES: 24000, waterKES: 1500, serviceKES: 2000, status: 'Settled', mpesaRef: 'RL894901LA', date: '2026-10-03' },
  ]);

  // Aggregate stats
  const totalRentCollected = unitsLedger
    .filter(u => u.status === 'Settled')
    .reduce((sum, u) => sum + u.rentKES + u.waterKES + u.serviceKES, 0);

  // KRA Section 6A Monthly Rental Income (MRI @ 7.5% statutory rate)
  const kraTaxReserve = Math.round(totalRentCollected * 0.075);

  // Maintenance tickets for this property
  const propertyTickets = tickets.filter(t => t.propertyId === activeProperty.id);

  const handleSendReminderSTK = (unitName: string) => {
    alert(`Safaricom Daraja STK Push prompt simulated for tenant in ${unitName}. Captured under Tier C evidence when confirmed.`);
  };

  return (
    <div className="space-y-8">
      {/* Sample Data Disclaimer Banner */}
      <div className="p-3 bg-[#FFF8E7] border border-[#B8863F] rounded text-xs text-[#7C5A2A] flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono font-semibold">
          ⚠ SIMULATED WORKSPACE · ALL TENANT NAMES (E.G. BRIAN KIPRONO, FAITH WANJIKU) ARE FICTIONAL SAMPLE DATA
        </span>
        <span className="font-mono text-[10px] bg-[#ECE5D3] px-2 py-0.5 rounded text-[#1C1B16] font-bold">
          SAMPLE DATA ONLY
        </span>
      </div>

      {/* Header Banner */}
      <div className="bg-[#ECE5D3] p-6 sm:p-8 rounded-lg border border-[#D5CBB0] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-wider text-[#7C5A2A] font-semibold font-mono">
              Landlord & Property Manager Evidence Terminal
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1B16] font-medium mt-1">
              Receipt Corroboration & Tax Ledgering
            </h2>
            <p className="text-sm text-[#55503F] max-w-2xl mt-1 leading-relaxed">
              Ingest payments confirmed by Safaricom statement feeds (Tier C), inspect bilateral caretaker logs (Tier B with declared agency interest), and compute KRA Section 6A Monthly Rental Income obligations.
            </p>
          </div>

          {/* Property Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-[#55503F] font-medium">Complex:</span>
            <select
              value={selectedPropertyId}
              onChange={(e) => setSelectedPropertyId(e.target.value)}
              className="p-2 bg-[#FDFBF7] border border-[#D5CBB0] rounded text-xs font-semibold text-[#1C1B16]"
            >
              {APARTMENT_COMPLEXES.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.totalUnits} Units)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 4 Value Indicators */}
        <div className="pt-4 border-t border-[#D5CBB0] grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] space-y-1">
            <span className="text-[10px] text-[#55503F] block">M-Pesa Month-To-Date Flow:</span>
            <span className="font-mono text-base font-bold text-[#1C1B16]">
              KES {totalRentCollected.toLocaleString()}
            </span>
            <span className="text-[10px] text-[#7C5A2A] block">Confirmed by Safaricom statement</span>
          </div>

          <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] space-y-1">
            <span className="text-[10px] text-[#55503F] block">KRA Section 6A MRI (7.5%):</span>
            <span className="font-mono text-base font-bold text-[#7C5A2A]">
              KES {kraTaxReserve.toLocaleString()}
            </span>
            <span className="text-[10px] text-[#55503F] block">Resident Landlord Return</span>
          </div>

          <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] space-y-1">
            <span className="text-[10px] text-[#55503F] block">On-Site Caretaker Mandate:</span>
            <span className="font-mono text-base font-bold text-[#12201A]">
              {activeProperty.residentCaretakerBadge}
            </span>
            <span className="text-[10px] text-[#55503F] block">Scoped to {activeProperty.name}</span>
          </div>

          <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] space-y-1">
            <span className="text-[10px] text-[#55503F] block">Contemporaneous Logs:</span>
            <span className="font-mono text-base font-bold text-[#12201A]">
              {propertyTickets.length} Logged
            </span>
            <span className="text-[10px] text-[#55503F] block">Tier B with declared agency</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Collections Ledger & Maintenance Evidence */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        
        {/* Left Column: Automated M-Pesa Collections Ledger */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-4 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D5CBB0]">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                  Rent Roll & Payment Corroboration
                </h3>
                <p className="text-[11px] text-[#55503F]">
                  Transactions matched against Safaricom statement feed (Tier C auditable record)
                </p>
              </div>
              <span className="text-xs font-mono text-[#7C5A2A] font-semibold">
                Paybill 400200 · Active Webhook
              </span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#D5CBB0] text-[#7C5A2A] font-mono text-[10px] uppercase">
                    <th className="py-2">Unit</th>
                    <th className="py-2">Tenant (Sample)</th>
                    <th className="py-2">Rent (KES)</th>
                    <th className="py-2">Water/Svc</th>
                    <th className="py-2">Status</th>
                    <th className="py-2">Evidence Ref</th>
                    <th className="py-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5CBB0]">
                  {unitsLedger.map((row) => (
                    <tr key={row.unit} className="hover:bg-[#F6F2E8]/60 transition-colors">
                      <td className="py-2.5 font-semibold text-[#1C1B16]">{row.unit}</td>
                      <td className="py-2.5 text-[#55503F]">
                        <span>{row.tenant}</span>
                        <span className="text-[9px] font-mono text-[#7C5A2A] block">Sample</span>
                      </td>
                      <td className="py-2.5 font-mono">{row.rentKES.toLocaleString()}</td>
                      <td className="py-2.5 font-mono text-[#55503F]">
                        {(row.waterKES + row.serviceKES).toLocaleString()}
                      </td>
                      <td className="py-2.5">
                        <span
                          className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                            row.status === 'Settled'
                              ? 'bg-[#12201A] text-[#E0C080]'
                              : 'bg-[#B8863F] text-white'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="py-2.5 font-mono text-[#7C5A2A]">
                        {row.mpesaRef !== '—' ? (
                          <span title="Confirmed by Safaricom statement feed">
                            {row.mpesaRef} (Tier C)
                          </span>
                        ) : '—'}
                      </td>
                      <td className="py-2.5 text-right">
                        {row.status === 'Pending STK' ? (
                          <button
                            onClick={() => handleSendReminderSTK(row.unit)}
                            className="px-2 py-1 bg-[#7C5A2A] text-white text-[10px] font-semibold rounded hover:bg-[#634620]"
                          >
                            Send STK →
                          </button>
                        ) : (
                          <span className="text-[10px] text-emerald-800 font-mono font-semibold">Matched ✓</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Reconciliation Note */}
            <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-xs text-[#55503F] space-y-1">
              <strong className="text-[#1C1B16] block">Safaricom Daraja Automated Match</strong>
              <p>
                When a resident completes an M-Pesa prompt, the Daraja G2 callback matches the transaction code directly to the tenant's unit account number (e.g. <code>400200#4B-AMANI</code>), elevating the payment record to Tier C without manual paper deposit slip entry.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Contemporaneous Maintenance Records & KRA MRI Compliance */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Contemporaneous Maintenance Attestations */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-4 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#D5CBB0]">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                  Contemporaneous Maintenance Attestations
                </h3>
                <p className="text-[11px] text-[#55503F]">
                  Tier B evidence with declared caretaker agency interest
                </p>
              </div>
            </div>

            <p className="text-xs text-[#55503F] leading-relaxed">
              Caretakers act as the landlord's on-site agents. Under the RentalMind Constitutional Doctrine (Rule 01 & 04), a caretaker's note is an interested party's statement recorded at <strong>Tier B (Counterparty Confirmed)</strong>. It provides dated, factual documentation to assist bilateral deposit settlements—not legal immunity.
            </p>

            {/* Resolved Tickets Evidence List */}
            <div className="space-y-2.5">
              {propertyTickets.filter(t => t.status === 'resolved' || t.resolutionDetails).length === 0 ? (
                <div className="p-4 bg-[#F6F2E8] border border-dashed border-[#D5CBB0] rounded text-center text-xs text-[#55503F]">
                  No resolved tickets yet. Active tickets being inspected on-site by {activeProperty.residentCaretakerName}.
                </div>
              ) : (
                propertyTickets.filter(t => t.status === 'resolved' || t.resolutionDetails).map(t => (
                  <div key={t.id} className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded space-y-1 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-mono font-bold text-[#7C5A2A] text-[11px]">{t.id} · {t.unitNumber}</span>
                      <span className="px-1.5 py-0.2 bg-[#12201A] text-[#E0C080] font-mono text-[9px] font-bold rounded uppercase">
                        {t.resolutionDetails?.depositLiability.replace(/_/g, ' ')} (Tier B)
                      </span>
                    </div>
                    <div className="font-serif font-semibold text-xs text-[#1C1B16]">{t.title}</div>
                    <p className="text-[10px] text-[#55503F]">{t.resolutionDetails?.liabilityNotes}</p>
                    <div className="text-[9px] font-mono text-[#7C5A2A] pt-1 truncate">
                      Badge: {t.assignedCaretakerBadge} · {t.resolutionDetails?.staffAttestationHash}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Anti-Sabotage Facility Governance Card */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3 shadow-xs">
            <div className="flex items-center justify-between pb-2 border-b border-[#D5CBB0]">
              <h3 className="font-serif text-base font-semibold text-[#1C1B16]">
                Property-Scoped Mandate Governance
              </h3>
              <span className="text-[10px] text-[#7C5A2A] font-mono font-bold">Mandate Bound</span>
            </div>
            <p className="text-xs text-[#55503F] leading-relaxed">
              Caretakers and contractors are bound to their assigned properties. Cross-estate modifications are blocked via mandate access control, maintaining clean audit lines for each building.
            </p>
            <div className="p-3 bg-[#ECE5D3] rounded text-[11px] text-[#55503F] space-y-1">
              <div className="flex justify-between text-[#1C1B16] font-semibold">
                <span>Assigned Superintendent:</span>
                <span>{activeProperty.residentCaretakerName} (#{activeProperty.residentCaretakerBadge})</span>
              </div>
              <div className="flex justify-between text-[#55503F]">
                <span>Scope:</span>
                <span>{activeProperty.name} (Units 1-{activeProperty.totalUnits})</span>
              </div>
            </div>
          </div>

          {/* Regulatory & KRA Tax Compliance (Section 6A MRI) */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3 shadow-xs">
            <h3 className="font-serif text-base font-semibold text-[#1C1B16]">
              KRA Monthly Rental Income (Section 6A MRI)
            </h3>
            <div className="text-xs text-[#55503F] space-y-2 leading-relaxed">
              <p>
                <strong>Statutory Basis:</strong> Codified under <strong>Section 6A of the Income Tax Act (Cap 470)</strong>. MRI is a final tax payable by resident residential landlords receiving gross rental income between KES 288,000 and KES 15,000,000 per annum.
              </p>
              <p>
                <strong>Rate & Due Date:</strong> The statutory rate is <strong>7.5%</strong> on gross residential rent received (subject to legislative review under prospective Finance Bills). It is a direct tax paid by the landlord and filed via KRA iTax by the 20th of the following month—<strong>not a tenant withholding tax</strong> (which is Section 35(1)(c) for non-residents).
              </p>
            </div>
            <button
              onClick={() => alert(`KRA Section 6A MRI Tax Schedule generated for ${activeProperty.name}.\nGross Residential Rent Collected: KES ${totalRentCollected.toLocaleString()}\nMRI Tax (7.5% gross receipts): KES ${kraTaxReserve.toLocaleString()}\nFiling Deadline: 20th of following month via KRA iTax.`)}
              className="w-full py-2 bg-[#12201A] text-[#E0C080] font-semibold text-xs rounded hover:bg-[#1B2D25] transition-colors"
            >
              Export KRA Section 6A MRI Tax Schedule →
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
