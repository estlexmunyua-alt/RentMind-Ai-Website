/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { RentalMindPublicSite } from './components/RentalMindPublicSite';
import { LandlordPlatform } from './components/LandlordPlatform';
import { TenantPortal } from './components/TenantPortal';
import { CaretakerApp } from './components/CaretakerApp';
import { TicketVerificationView } from './components/TicketVerificationView';
import { StakeholderValueHub } from './components/StakeholderValueHub';
import { AuthModal } from './components/AuthModal';
import { JoinPilotModal } from './components/JoinPilotModal';
import { InvestorGateModal } from './components/InvestorGateModal';
import { Footer } from './components/Footer';
import { CaretakerProfile, MaintenanceEvidencePhoto, MaintenanceTicket } from './types/rentalmind';
import { CARETAKER_STAFF_REGISTRY, INITIAL_MAINTENANCE_TICKETS } from './data/mockData';
import { buildTicketVerificationUrl, parseTicketVerificationFromUrl } from './utils/ticketQr';

export default function App() {
  // Public front door is default; operational terminal is isolated
  const [activeTab, setActiveTab] = useState<string>('public');
  const [terminalSubTab, setTerminalSubTab] = useState<'landlord' | 'tenant' | 'caretaker'>('landlord');
  const [verifiedTicketContext, setVerifiedTicketContext] = useState<{
    ticketId: string;
    snapshot: MaintenanceTicket | null;
  } | null>(() => {
    if (typeof window === 'undefined') return null;
    const parsed = parseTicketVerificationFromUrl(window.location.search);
    return parsed.ticketId ? { ticketId: parsed.ticketId, snapshot: parsed.snapshot } : null;
  });
  
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isPilotModalOpen, setIsPilotModalOpen] = useState(false);
  const [isInvestorGateOpen, setIsInvestorGateOpen] = useState(false);
  const [isInvestorUnlocked, setIsInvestorUnlocked] = useState(false);

  // Synchronized Maintenance Tickets across Landlord, Tenant, and Caretaker
  const [tickets, setTickets] = useState<MaintenanceTicket[]>(() => {
    const saved = localStorage.getItem('rentalmind_maintenance_tickets');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return INITIAL_MAINTENANCE_TICKETS;
  });

  useEffect(() => {
    localStorage.setItem('rentalmind_maintenance_tickets', JSON.stringify(tickets));
  }, [tickets]);

  // Active Caretaker
  const [activeCaretaker, setActiveCaretaker] = useState<CaretakerProfile>(() => {
    const saved = localStorage.getItem('rentalmind_active_caretaker');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return CARETAKER_STAFF_REGISTRY[0];
  });

  // Handler for tenant adding a new repair ticket in the terminal
  const handleTenantSubmitTicket = (newTicketData: Partial<MaintenanceTicket>) => {
    const id = `TKT-2026-${Math.floor(100 + Math.random() * 900)}`;
    const fullTicket: MaintenanceTicket = {
      id,
      propertyId: newTicketData.propertyId || 'c1',
      propertyName: newTicketData.propertyName || 'Riverside Heights',
      unitNumber: newTicketData.unitNumber || 'Flat 4B',
      category: newTicketData.category || 'Plumbing & Water',
      title: newTicketData.title || 'Reported maintenance defect',
      description: newTicketData.description || '',
      urgency: newTicketData.urgency || 'urgent',
      status: 'reported',
      reportedAt: newTicketData.reportedAt || new Date().toISOString().replace('T', ' ').substring(0, 16) + ' EAT',
      tenantContactPhone: newTicketData.tenantContactPhone || '+254 722 345 890',
      assignedCaretakerBadge: 'CT-804',
      assignedCaretakerName: 'Juma Otieno',
      fieldNotes: [
        {
          id: `fn-${Date.now()}`,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' EAT',
          staffBadge: 'SYSTEM',
          note: 'Ticket dispatched automatically to resident caretaker queue (Sample Data).',
        },
      ],
      photos: [],
    };

    setTickets([fullTicket, ...tickets]);
    alert(`Repair request ${id} dispatched to Caretaker Juma Otieno (#CT-804) (Sample Data).`);
  };

  const clearVerificationMode = () => {
    setVerifiedTicketContext(null);
    if (typeof window !== 'undefined' && window.location.search.includes('verifyTicket')) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  const handlePreviewTenantVerification = (ticket: MaintenanceTicket) => {
    setVerifiedTicketContext({ ticketId: ticket.id, snapshot: ticket });
    if (typeof window !== 'undefined') {
      const nextUrl = buildTicketVerificationUrl(ticket);
      window.history.replaceState({}, '', nextUrl);
    }
    const el = document.getElementById('main-content');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddTenantEvidence = (
    ticketId: string,
    payload: { note?: string; photo?: MaintenanceEvidencePhoto }
  ) => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 16) + ' EAT';

    setTickets((prev) => {
      const exists = prev.some((t) => t.id === ticketId);
      const baseList =
        exists || !verifiedTicketContext?.snapshot
          ? prev
          : [verifiedTicketContext.snapshot, ...prev];

      return baseList.map((t) => {
        if (t.id !== ticketId) return t;
        const nextFieldNotes = payload.note
          ? [
              ...t.fieldNotes,
              {
                id: `fn-tenant-${Date.now()}`,
                timestamp,
                staffBadge: 'TENANT (Tier A)',
                note: payload.note,
              },
            ]
          : t.fieldNotes;

        const nextPhotos = payload.photo ? [...t.photos, payload.photo] : t.photos;

        return {
          ...t,
          fieldNotes: nextFieldNotes,
          photos: nextPhotos,
        };
      });
    });
  };

  const handleOpenTerminal = () => {
    clearVerificationMode();
    setActiveTab('terminal');
    const el = document.getElementById('main-content');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const resolvedVerifiedTicket = verifiedTicketContext
    ? tickets.find((t) => t.id === verifiedTicketContext.ticketId) || verifiedTicketContext.snapshot
    : null;

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#F6F2E8] text-[#1C1B16] selection:bg-[#E0C080]/30 selection:text-[#12201A]">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          clearVerificationMode();
          setActiveTab(tab);
          const el = document.getElementById('main-content');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenTerminal={handleOpenTerminal}
        onJoinPilot={() => setIsPilotModalOpen(true)}
      />

      {/* Main Content Area */}
      <main id="main-content" className="flex-1 max-w-[1120px] w-full mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-12">
        
        {/* ============================================================== */}
        {/* TENANT QR TICKET VERIFICATION VIEW (MOBILE SCAN LANDING)       */}
        {/* ============================================================== */}
        {verifiedTicketContext ? (
          resolvedVerifiedTicket ? (
            <TicketVerificationView
              ticket={resolvedVerifiedTicket}
              onAddTenantEvidence={handleAddTenantEvidence}
              onExitVerification={() => {
                clearVerificationMode();
                setActiveTab('public');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : (
            <div className="max-w-lg mx-auto p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg text-center space-y-4">
              <h2 className="font-serif text-xl font-semibold text-[#1C1B16]">
                Ticket Verification Record Unavailable
              </h2>
              <p className="text-xs text-[#55503F] leading-relaxed">
                Could not load verification snapshot for ticket <span className="font-mono font-semibold">{verifiedTicketContext.ticketId}</span>. Ask the caretaker to regenerate the QR code.
              </p>
              <button
                onClick={() => {
                  clearVerificationMode();
                  setActiveTab('public');
                }}
                className="px-4 py-2 bg-[#12201A] text-[#E0C080] text-xs font-semibold rounded"
              >
                ← Return to Public Site
              </button>
            </div>
          )
        ) : (
          <>
            {/* ============================================================== */}
            {/* PUBLIC FRONT DOOR (CANONICAL NARRATIVE AS SPECIFIED) */}
            {/* ============================================================== */}
            {activeTab === 'public' && (
              <RentalMindPublicSite
                onJoinPilot={() => setIsPilotModalOpen(true)}
                onPartnerWithUs={() => setIsPilotModalOpen(true)}
                onOpenTerminal={handleOpenTerminal}
              />
            )}

        {/* ============================================================== */}
        {/* RESTRICTED OPERATIONAL VIEW: PILOT 01 TERMINAL */}
        {/* ============================================================== */}
        {activeTab === 'terminal' && (
          <div className="space-y-6">
            {/* Terminal Top Navigation Bar */}
            <div className="bg-[#12201A] text-[#F3EEDF] p-4 rounded-lg border border-[#34483E] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E0C080] animate-pulse" />
                <span className="font-mono text-xs font-bold text-[#E0C080]">
                  PILOT 01 OPERATIONAL TERMINAL (SAMPLE DATA WORKSPACE)
                </span>
              </div>

              {/* Terminal Sub-Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'landlord', label: 'Landlord Evidence Terminal' },
                  { id: 'tenant', label: 'Tenant Resident Portal' },
                  { id: 'caretaker', label: 'Caretaker Operations 🔒' },
                ].map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setTerminalSubTab(st.id as any)}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors ${
                      terminalSubTab === st.id
                        ? 'bg-[#E0C080] text-[#1C1B16]'
                        : 'bg-[#1B2D25] text-[#C5CBC0] hover:text-[#F3EEDF] border border-[#34483E]'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}

                <button
                  onClick={() => setActiveTab('public')}
                  className="px-3 py-1 text-xs font-medium text-[#C5CBC0] hover:text-[#E0C080] border border-[#7C5A2A] rounded transition-colors ml-2"
                >
                  ← Return to Public Front Door
                </button>
              </div>
            </div>

            {/* Terminal Workspace Tabs */}
            {terminalSubTab === 'landlord' && (
              <LandlordPlatform tickets={tickets} />
            )}

            {terminalSubTab === 'tenant' && (
              <TenantPortal
                tickets={tickets}
                onSubmitTicket={handleTenantSubmitTicket}
              />
            )}

            {terminalSubTab === 'caretaker' && (
              <CaretakerApp
                initialCaretaker={activeCaretaker}
                onOpenAuthModal={() => setIsAuthModalOpen(true)}
                externalTickets={tickets}
                onTicketsChange={setTickets}
                onPreviewTenantVerification={handlePreviewTenantVerification}
              />
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* GATED RESEARCH VIEW: INVESTOR & TAM PROJECTIONS */}
        {/* ============================================================== */}
        {activeTab === 'gated-investor' && isInvestorUnlocked && (
          <div className="space-y-6">
            <div className="p-4 bg-[#FFF8E7] border-2 border-[#B8863F] rounded-lg text-xs text-[#7C5A2A] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <strong className="block text-[#1C1B16] text-sm">
                  Gated Research Material · Speculative Venture Model
                </strong>
                <p>
                  Isolated from public telemetry to uphold epistemic humility. Forward TAM multipliers and revenue projections do not constitute verified pilot performance.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('public')}
                className="px-3 py-1.5 bg-[#12201A] text-[#E0C080] text-xs font-semibold rounded shrink-0"
              >
                ← Exit to Public Front Door
              </button>
            </div>

            <StakeholderValueHub />
          </div>
        )}
          </>
        )}

      </main>

      {/* Caretaker Authentication & Mandate Gateway Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onCaretakerLogin={(ct) => {
          setActiveCaretaker(ct);
          setActiveTab('terminal');
          setTerminalSubTab('caretaker');
          const el = document.getElementById('main-content');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Join Pilot 01 Intake Modal */}
      <JoinPilotModal
        isOpen={isPilotModalOpen}
        onClose={() => setIsPilotModalOpen(false)}
      />

      {/* Investor Material Gate Modal */}
      <InvestorGateModal
        isOpen={isInvestorGateOpen}
        onClose={() => setIsInvestorGateOpen(false)}
        onUnlock={() => {
          setIsInvestorUnlocked(true);
          setActiveTab('gated-investor');
          const el = document.getElementById('main-content');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Footer */}
      <Footer
        onNavigate={(tab) => {
          clearVerificationMode();
          if (tab === 'terminal') {
            handleOpenTerminal();
            return;
          }
          setActiveTab('public');
          const sectionMap: Record<string, string> = {
            pillars: 'pillars-section',
            stakeholders: 'stakeholders-section',
            architecture: 'architecture-section',
            'product-proof': 'product-proof-section',
            'passport-simulator': 'passport-simulator-section',
            pilot: 'pilot-section',
            constitution: 'constitution-section',
          };
          const targetId = sectionMap[tab];
          if (targetId) {
            setTimeout(() => {
              document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
            }, 80);
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        onOpenInvestorGate={() => {
          clearVerificationMode();
          setIsInvestorGateOpen(true);
        }}
      />
    </div>
  );
}
