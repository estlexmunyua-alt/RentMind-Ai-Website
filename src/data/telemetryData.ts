/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * RentalMind AI — Live Telemetry vs Simulator Architecture
 * Enforces strict epistemic humility: never turning uncertainty or pre-pilot preparation into fake certainty.
 */

export interface SystemReadinessItem {
  id: string;
  name: string;
  status: 'Active' | 'Connected' | 'Pending' | 'Preparing';
  channel: string;
  description: string;
  badgeColor: string;
}

export interface LivePilotTelemetry {
  status: string;
  statusBadge: string;
  phase: string;
  deploymentZone: string;
  householdsOnboarded: number;
  recordsCreated: number;
  propertiesParticipating: number;
  recordsTierBOrHigherPct: number | null;
  independentlyCorroboratedTierCPct: number | null;
  participatingLandlords: number;
  institutionalReviewers: number;
  readinessChecklist: SystemReadinessItem[];
  lastTelemetryPing: string;
  isLive: boolean;
}

/**
 * DEFAULT LIVE PUBLIC SCOREBOARD METRICS
 * Set strictly to pre-pilot initialization state per the RentalMind Constitutional Doctrine:
 * householdsOnboarded: 0, recordsCreated: 0, status: "Pilot 01 · Cohort Selection & Setup in Progress"
 */
export const LIVE_PILOT_TELEMETRY: LivePilotTelemetry = {
  status: "Pilot 01 · Roysambu 38-Unit Cohort Validation Preparing",
  statusBadge: "Status: Preparing Infrastructure & Cohort Onboarding",
  phase: "Pre-Pilot Infrastructure & Field Readiness Phase",
  deploymentZone: "Nairobi Metropolitan Area (Roysambu Cohort)",
  householdsOnboarded: 0,
  recordsCreated: 0,
  propertiesParticipating: 0,
  recordsTierBOrHigherPct: null, // Displays as "—" to reflect pre-pilot state
  independentlyCorroboratedTierCPct: null, // Displays as "—"
  participatingLandlords: 0,
  institutionalReviewers: 0,
  readinessChecklist: [
    {
      id: 'daraja-stk',
      name: 'Daraja STK Push Endpoint',
      status: 'Active',
      channel: 'Safaricom Daraja API v2 / Lipa Na M-Pesa Online',
      description: 'Webhook callback listeners & merchant ledger verification active for automated rent capture.',
      badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300'
    },
    {
      id: 'ussd-gw',
      name: 'USSD Gateway *384*44#',
      status: 'Connected',
      channel: "Africa's Talking USSD Telephony Bridge",
      description: 'Low-latency session handler connected for feature phone offline cash voucher counter-attestation.',
      badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300'
    },
    {
      id: 'cohort-onboarding',
      name: 'Cohort Onboarding',
      status: 'Preparing',
      channel: 'Roysambu 38-Unit Cohort & Landlord Protocol',
      description: 'Unit verification, caretaker mandate binding, and baseline tenant onboarding in preparation.',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300'
    }
  ],
  lastTelemetryPing: '2026-10-04T12:00:00Z',
  isLive: true
};
