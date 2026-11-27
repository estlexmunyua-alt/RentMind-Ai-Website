/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { sandboxData } from '../data/mockData';
import { LIVE_PILOT_TELEMETRY } from '../data/telemetryData';
import { ProvenanceTier, PROVENANCE_TIERS, RentalRecord } from '../types/rentalmind';

interface PassportExplorerProps {
  onJoinPilot?: () => void;
}

export const PassportExplorer: React.FC<PassportExplorerProps> = ({ onJoinPilot }) => {
  // Local Sandbox State — explicitly isolated from live telemetry
  const [sandboxRecords, setSandboxRecords] = useState<RentalRecord[]>(sandboxData.sampleRecords);
  const [selectedTier, setSelectedTier] = useState<ProvenanceTier | 'ALL'>('ALL');
  const [expandedRecordId, setExpandedRecordId] = useState<string | null>(sandboxRecords[0]?.id || null);
  const [simulationLog, setSimulationLog] = useState<string | null>(null);
  const [isSimulatingStk, setIsSimulatingStk] = useState(false);
  const [isSimulatingUssd, setIsSimulatingUssd] = useState(false);

  // Filtered sandbox records
  const filteredRecords = selectedTier === 'ALL'
    ? sandboxRecords
    : sandboxRecords.filter((r) => r.tier === selectedTier);

  // Button 1: Simulate STK Push (Updates sandbox state ONLY)
  const handleSimulateStkPush = () => {
    setIsSimulatingStk(true);
    setSimulationLog('Dispatching Safaricom Daraja STK Push prompt to handset +254 722 345 890...');

    setTimeout(() => {
      const newStkRecord: RentalRecord = {
        ...sandboxData.seedStkPush,
        id: `REC-SIM-STK-${Date.now().toString().slice(-4)}`,
        date: new Date().toISOString().substring(0, 10),
      };

      setSandboxRecords((prev) => [newStkRecord, ...prev]);
      setExpandedRecordId(newStkRecord.id);
      setIsSimulatingStk(false);
      setSimulationLog(
        `✓ Simulated STK Push (KES 27,500) successfully captured & corroborated to Tier C via Safaricom Daraja hash. Sandbox state updated (${sandboxRecords.length + 1} records). Live telemetry remains strictly isolated at 0.`
      );
    }, 900);
  };

  // Button 2: Simulate USSD Handshake (Updates sandbox state ONLY)
  const handleSimulateUssdHandshake = () => {
    setIsSimulatingUssd(true);
    setSimulationLog('Opening USSD Session *384*44# with Caretaker Juma Omwamba (#CT-804)...');

    setTimeout(() => {
      const newUssdRecord: RentalRecord = {
        ...sandboxData.seedUssdHandshake,
        id: `REC-SIM-USSD-${Date.now().toString().slice(-4)}`,
        date: new Date().toISOString().substring(0, 10),
      };

      setSandboxRecords((prev) => [newUssdRecord, ...prev]);
      setExpandedRecordId(newUssdRecord.id);
      setIsSimulatingUssd(false);
      setSimulationLog(
        `✓ Simulated Caretaker USSD Handshake (*384*44#) authenticated. KES 8,000 cash notes elevated from Tier A to Tier B. Sandbox state updated (${sandboxRecords.length + 1} records). Live telemetry remains strictly isolated at 0.`
      );
    }, 900);
  };

  // Reset sandbox to initial seed state
  const handleResetSandbox = () => {
    setSandboxRecords(sandboxData.sampleRecords);
    setSimulationLog('Sandbox state reset to initial baseline records.');
    setExpandedRecordId(sandboxData.sampleRecords[0]?.id || null);
  };

  return (
    <div className="space-y-8">
      {/* REQUIRED PROMINENT UI BANNER OVER SAMPLE RECORDS */}
      <div className="bg-[#FFF8E7] border-2 border-[#B8863F] p-5 sm:p-6 rounded-lg text-[#1C1B16] space-y-3 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D5CBB0]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#B8863F] animate-ping" />
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1C1B16]">
              Interactive System Simulator — Synthetic Test Data for Protocol Demonstration
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-[#12201A] text-[#E0C080] font-mono text-[11px] font-bold rounded">
              SANDBOX SIMULATION ENVIRONMENT
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#55503F] leading-relaxed">
          <strong>Strict Epistemic Isolation:</strong> All records, profiles, and transactions displayed in this explorer are synthetic prototype artifacts engineered to demonstrate the RentalMind 4-Tier Provenance Engine, Daraja callbacks, and USSD offline handshakes. Actions executed below update local prototype sandbox memory only and will <span className="font-semibold text-[#1C1B16] underline">never alter live public scoreboard telemetry</span> (which remains at {LIVE_PILOT_TELEMETRY.recordsCreated} records in pre-pilot preparation).
        </p>

        {/* Telemetry Isolation Status Pill */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs font-mono text-[#7C5A2A] bg-[#F6F2E8] p-3 rounded border border-[#D5CBB0]">
          <div>
            <span>Active Sandbox Ledger: </span>
            <strong className="text-[#1C1B16]">{sandboxRecords.length} Synthetic Records</strong>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600" />
            <span>Production Telemetry Isolation: </span>
            <strong className="text-[#12201A]">Active (0 Records in Production)</strong>
          </div>
        </div>
      </div>

      {/* Simulator Action Console */}
      <div className="p-6 bg-[#ECE5D3] border border-[#D5CBB0] rounded-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#7C5A2A] font-semibold">
              Event Ingestion Simulator
            </span>
            <h4 className="font-serif text-lg font-semibold text-[#1C1B16]">
              Trigger Multi-Tier Ingestion & Corroboration
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleSimulateStkPush}
              disabled={isSimulatingStk}
              className="px-4 py-2 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold text-xs rounded transition-colors shadow-xs disabled:opacity-50"
            >
              {isSimulatingStk ? 'Sending STK Push...' : 'Simulate STK Push (KES 27,500) →'}
            </button>

            <button
              onClick={handleSimulateUssdHandshake}
              disabled={isSimulatingUssd}
              className="px-4 py-2 bg-[#7C5A2A] hover:bg-[#634620] text-white font-semibold text-xs rounded transition-colors shadow-xs disabled:opacity-50"
            >
              {isSimulatingUssd ? 'Dialling USSD *384*44#...' : 'Simulate USSD Handshake (*384*44#) →'}
            </button>

            <button
              onClick={handleResetSandbox}
              className="px-3 py-2 border border-[#7C5A2A] text-[#7C5A2A] hover:bg-[#F6F2E8] font-semibold text-xs rounded transition-colors"
            >
              Reset Sandbox
            </button>
          </div>
        </div>

        {/* Live Simulation Log Banner */}
        {simulationLog && (
          <div className="p-3 bg-[#FDFBF7] border border-[#B8863F] rounded text-xs font-mono text-[#1C1B16] flex items-center justify-between">
            <span className="leading-relaxed">{simulationLog}</span>
            <button
              onClick={() => setSimulationLog(null)}
              className="text-[#7C5A2A] hover:text-[#1C1B16] font-bold ml-2"
            >
              ×
            </button>
          </div>
        )}
      </div>

      {/* Tenancy Context Card (Faith Wanjiku Mwangi) */}
      <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D5CBB0]">
          <div>
            <div className="text-xs uppercase font-mono text-[#7C5A2A] font-semibold">
              Synthetic Tenancy Subject · Nairobi Informal Baseline
            </div>
            <h3 className="font-serif text-2xl text-[#1C1B16] font-semibold mt-0.5">
              {sandboxData.primaryProfile.tenantName}
            </h3>
            <p className="text-xs text-[#55503F] mt-1">
              {sandboxData.primaryProfile.property} · {sandboxData.primaryProfile.unitNumber} · {sandboxData.primaryProfile.estate}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-[#12201A] text-[#E0C080] font-mono text-xs font-bold rounded">
              ID: {sandboxData.primaryProfile.id}
            </span>
            <span className="px-3 py-1 bg-[#ECE5D3] text-[#7C5A2A] font-mono text-xs font-bold rounded border border-[#D5CBB0]">
              Rent: KES {sandboxData.primaryProfile.monthlyRentKES.toLocaleString()}/mo
            </span>
          </div>
        </div>

        {/* Provenance Filter Rail */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-[#55503F] font-medium mr-1">Filter Tier:</span>
            {(['ALL', 'A', 'B', 'C', 'D'] as const).map((tier) => (
              <button
                key={tier}
                onClick={() => setSelectedTier(tier)}
                className={`px-3 py-1 rounded font-mono font-semibold transition-colors ${
                  selectedTier === tier
                    ? 'bg-[#12201A] text-[#E0C080]'
                    : 'bg-[#F6F2E8] text-[#55503F] hover:text-[#1C1B16] hover:bg-[#ECE5D3]'
                }`}
              >
                {tier === 'ALL' ? 'All Tiers' : `Tier ${tier}`}
              </button>
            ))}
          </div>

          <span className="text-xs text-[#55503F]">
            Showing <strong>{filteredRecords.length}</strong> of {sandboxRecords.length} synthetic records
          </span>
        </div>
      </div>

      {/* Record List */}
      <div className="space-y-4">
        {filteredRecords.map((record) => {
          const tierDetails = PROVENANCE_TIERS[record.tier];
          const isExpanded = expandedRecordId === record.id;

          return (
            <div
              key={record.id}
              className="bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg overflow-hidden shadow-xs transition-all"
            >
              {/* Record Summary Bar */}
              <div
                onClick={() => setExpandedRecordId(isExpanded ? null : record.id)}
                className="p-5 cursor-pointer hover:bg-[#F6F2E8]/60 flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      style={{ backgroundColor: tierDetails.badgeBg, color: tierDetails.badgeFg }}
                      className="px-2.5 py-0.5 text-xs font-mono font-bold rounded uppercase tracking-wider"
                    >
                      Tier {record.tier} · {tierDetails.title}
                    </span>
                    <span className="text-xs font-mono text-[#55503F]">
                      {record.id}
                    </span>
                    <span className="text-xs text-[#55503F]">·</span>
                    <span className="text-xs text-[#55503F]">{record.date}</span>
                  </div>

                  <h4 className="font-serif text-base sm:text-lg font-semibold text-[#1C1B16]">
                    {record.title}
                  </h4>
                  <p className="text-xs text-[#55503F] max-w-2xl line-clamp-1">
                    {record.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                  {record.amountKES && (
                    <div className="text-right">
                      <span className="text-[10px] text-[#55503F] uppercase block font-mono">Amount</span>
                      <span className="font-serif text-lg font-bold text-[#1C1B16] tabular-nums">
                        KES {record.amountKES.toLocaleString()}
                      </span>
                    </div>
                  )}

                  <span className="text-xs font-semibold text-[#7C5A2A] hover:underline">
                    {isExpanded ? 'Hide Audit Trail ▲' : 'View Audit Trail ▼'}
                  </span>
                </div>
              </div>

              {/* Expanded Evidentiary Details & Audit Trail */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-3 bg-[#F6F2E8] border-t border-[#D5CBB0] space-y-4 text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] space-y-1">
                      <strong className="text-[#1C1B16] block">Data Provenance Origin</strong>
                      <p className="text-[#55503F] font-mono text-[11px]">{record.origin}</p>
                    </div>

                    <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] space-y-1">
                      <strong className="text-[#1C1B16] block">Declared Source Interest</strong>
                      <p className="text-[#55503F] font-mono text-[11px]">{record.declaredInterest}</p>
                    </div>
                  </div>

                  <div className="p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] space-y-1">
                    <strong className="text-[#1C1B16] block">Operational Context & Details</strong>
                    <p className="text-[#55503F] leading-relaxed">{record.details}</p>
                  </div>

                  {/* Cryptographic Hash */}
                  <div className="p-2.5 bg-[#12201A] text-[#E0C080] rounded font-mono text-[11px] flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[#9FA99F]">SHA-256 Digest:</span>
                    <span className="break-all">{record.hash}</span>
                  </div>

                  {/* Audit Trail */}
                  <div className="space-y-2">
                    <strong className="text-[#1C1B16] block uppercase tracking-wider text-[11px] font-mono">
                      Immutable Audit Trail ({record.auditTrail.length} Attestations)
                    </strong>
                    <div className="space-y-2">
                      {record.auditTrail.map((log, idx) => (
                        <div
                          key={idx}
                          className="p-3 bg-[#FDFBF7] border-l-4 border-[#7C5A2A] rounded-r border border-t-[#D5CBB0] border-r-[#D5CBB0] border-b-[#D5CBB0] space-y-1"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-semibold text-[#1C1B16]">{log.actor}</span>
                            <span className="font-mono text-[#55503F] text-[10px]">{log.timestamp}</span>
                          </div>
                          <p className="text-[#55503F]">{log.action}</p>
                          <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-[#7C5A2A]">
                            <span>Ref: {log.evidenceRef}</span>
                            {log.newTier && (
                              <span className="px-1.5 py-0.2 bg-[#ECE5D3] rounded font-bold">
                                → Tier {log.newTier}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
