import React, { useState } from 'react';

interface HeroSectionProps {
  onSelectTab: (tab: string) => void;
  onOpenTerminal?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectTab, onOpenTerminal }) => {
  const [activePreview, setActivePreview] = useState<'daraja' | 'maintenance' | 'tiers'>('tiers');

  return (
    <section className="bg-[#12201A] text-[#F3EEDF] pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-[#34483E] relative overflow-hidden">
      {/* Subtle organic radial glow */}
      <div 
        className="absolute top-0 right-0 w-[600px] h-[500px] pointer-events-none opacity-20"
        style={{
          background: 'radial-gradient(circle at 75% 25%, #E0C080 0%, transparent 65%)'
        }}
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Thesis & Call to Action */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-[#E0C080]">
              <span className="w-2 h-2 rounded-full bg-[#E0C080] animate-pulse" />
              <span>SOVEREIGN TRUST & EVIDENCE PROTOCOL · NAIROBI PILOT 01</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-medium leading-[1.12] tracking-tight text-[#F3EEDF] text-balance">
              A tenant-controlled trust and evidence layer for Africa’s informal rental economy.
            </h1>

            <p className="text-base sm:text-lg text-[#C5CBC0] max-w-[52ch] leading-relaxed">
              Upholding epistemic humility, preserving tenant data sovereignty, displaying open disputes neutrally without penalty, and maintaining strict transparency around data provenance (Tiers A through D).
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onSelectTab('doctrine')}
                className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1C1B16] bg-[#E0C080] hover:bg-[#ECD39B] rounded transition-colors shadow-sm"
              >
                Constitutional Doctrine →
              </button>
              
              <button
                onClick={() => onSelectTab('pilot')}
                className="px-4 py-2.5 text-xs sm:text-sm font-medium text-[#F3EEDF] hover:text-[#E0C080] border border-[#34483E] hover:border-[#7C5A2A] rounded transition-colors"
              >
                Pilot 01 Scoreboard
              </button>

              <button
                onClick={() => onSelectTab('passport')}
                className="px-4 py-2.5 text-xs sm:text-sm font-medium text-[#F3EEDF] hover:text-[#E0C080] border border-[#34483E] hover:border-[#7C5A2A] rounded transition-colors"
              >
                Passport Simulator 🧪
              </button>

              <button
                onClick={onOpenTerminal || (() => onSelectTab('terminal'))}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#E0C080] bg-[#1B2D25] border border-[#7C5A2A] hover:bg-[#253D32] rounded transition-colors"
              >
                Pilot 01 Terminal 🔒
              </button>
            </div>

            {/* Nairobi Documentary Photo with Curatorial Caption */}
            <div className="pt-4 border-t border-[#34483E]/70 flex items-center gap-4">
              <div className="w-20 h-14 shrink-0 rounded overflow-hidden border border-[#34483E] bg-[#1B2D25]">
                <img 
                  src="/src/assets/images/hero_nairobi_tenancy_1791095892268.jpg" 
                  alt="Nairobi Kilimani and Roysambu residential architecture"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
              <div className="text-xs text-[#9FA99F] space-y-0.5">
                <p className="text-[#EDE8DA] font-medium">Grounded in Nairobi Informal Housing Reality</p>
                <p>M-Pesa Statement Feeds (Tier C) · Bilateral Caretaker Vouchers (Tier B) · Neutral Dispute Ledger</p>
              </div>
            </div>
          </div>

          {/* Right Column: Evidence Architecture Preview */}
          <div className="lg:col-span-6">
            <div className="bg-[#F6F2E8] text-[#1C1B16] rounded-md shadow-2xl border border-[#D5CBB0] overflow-hidden">
              {/* Preview Mode Switcher */}
              <div className="px-5 py-3.5 bg-[#ECE5D3] border-b border-[#D5CBB0] flex items-center justify-between">
                <div className="font-serif font-semibold text-sm text-[#1C1B16]">
                  Epistemic Provenance Engine
                </div>
                <div className="inline-flex rounded border border-[#D5CBB0] bg-[#FDFBF7] p-0.5 text-xs">
                  <button
                    onClick={() => setActivePreview('tiers')}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      activePreview === 'tiers' ? 'bg-[#12201A] text-[#E0C080] font-bold' : 'text-[#55503F]'
                    }`}
                  >
                    4 Evidence Tiers
                  </button>
                  <button
                    onClick={() => setActivePreview('daraja')}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      activePreview === 'daraja' ? 'bg-[#12201A] text-[#E0C080] font-bold' : 'text-[#55503F]'
                    }`}
                  >
                    Safaricom Tier C
                  </button>
                  <button
                    onClick={() => setActivePreview('maintenance')}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      activePreview === 'maintenance' ? 'bg-[#12201A] text-[#E0C080] font-bold' : 'text-[#55503F]'
                    }`}
                  >
                    Caretaker Tier B
                  </button>
                </div>
              </div>

              {/* Preview Body */}
              <div className="p-6 text-xs space-y-4">
                {activePreview === 'tiers' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-[#1C1B16]">The 4 Provenance Tiers</span>
                      <span className="px-2 py-0.5 bg-[#12201A] text-[#E0C080] font-mono text-[10px] rounded font-bold">
                        Rule 04: Explicit Origin
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="p-2.5 bg-[#FDFBF7] border border-[#D5CBB0] rounded flex justify-between items-center">
                        <span className="font-mono font-bold text-[#2A2210]">Tier A: Self-Declared</span>
                        <span className="text-[11px] text-[#55503F]">Single-party declaration (e.g. tenant note)</span>
                      </div>
                      <div className="p-2.5 bg-[#FDFBF7] border border-[#D5CBB0] rounded flex justify-between items-center">
                        <span className="font-mono font-bold text-[#1A1608]">Tier B: Counterparty Confirmed</span>
                        <span className="text-[11px] text-[#55503F]">Bilateral voucher / Caretaker acknowledgement</span>
                      </div>
                      <div className="p-2.5 bg-[#FDFBF7] border border-[#D5CBB0] rounded flex justify-between items-center">
                        <span className="font-mono font-bold text-[#8C6E33]">Tier C: Independently Corroborated</span>
                        <span className="text-[11px] text-[#55503F]">Safaricom statement feed / KPLC meter token</span>
                      </div>
                      <div className="p-2.5 bg-[#FDFBF7] border border-[#D5CBB0] rounded flex justify-between items-center">
                        <span className="font-mono font-bold text-[#2C2C55]">Tier D: Authoritatively Determined</span>
                        <span className="text-[11px] text-[#55503F]">Rent Restriction Tribunal (RRT) decree</span>
                      </div>
                    </div>
                    <p className="text-[#55503F] text-[11px] leading-relaxed">
                      Every record explicitly declares who attested, when, and their financial interest. No black-box scores.
                    </p>
                  </div>
                )}

                {activePreview === 'daraja' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-[#1C1B16]">Safaricom Statement Corroboration</span>
                      <span className="px-2 py-0.5 bg-[#12201A] text-[#E0C080] font-mono text-[10px] rounded font-bold">
                        Confirmed by Safaricom
                      </span>
                    </div>
                    <div className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-2">
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="text-[#55503F]">Unit 4B (Sample Data):</span>
                        <span className="font-bold text-[#1C1B16]">KES 27,500 Statement Match</span>
                      </div>
                      <div className="flex justify-between font-mono text-[10px] text-[#7C5A2A]">
                        <span>Txn: QK749102MA</span>
                        <span>Corroborated to Tier C</span>
                      </div>
                    </div>
                    <p className="text-[#55503F] text-[11px] leading-relaxed">
                      Matches the Safaricom statement reference against the tenant's unit account number, providing an independent third-party record without manual slip entry.
                    </p>
                  </div>
                )}

                {activePreview === 'maintenance' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-[#1C1B16]">Caretaker Agency Attestation (Tier B)</span>
                      <span className="px-2 py-0.5 bg-[#7C5A2A] text-white font-mono text-[10px] rounded font-bold">
                        Declared Agency
                      </span>
                    </div>
                    <div className="p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded space-y-1.5">
                      <div className="flex justify-between text-[11px]">
                        <span className="font-semibold text-[#1C1B16]">Burst PVC Elbow (Unit 4B):</span>
                        <span className="font-mono text-[#7C5A2A] font-bold">Normal Wear & Tear</span>
                      </div>
                      <p className="text-[10px] text-[#55503F]">
                        Recorded by Caretaker Juma Otieno (#CT-804) acting as landlord's agent. Provides contemporaneous documentation for deposit review—not legal immunity.
                      </p>
                    </div>
                    <p className="text-[#55503F] text-[11px] leading-relaxed">
                      Under Constitutional Rule 01 (Evidence, Never Authority), the caretaker's classification is factual evidence for bilateral negotiations, not a judicial verdict.
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom Card Footer */}
              <div className="px-5 py-3 bg-[#ECE5D3] border-t border-[#D5CBB0] flex items-center justify-between text-[11px] text-[#55503F]">
                <span>RentalMind Constitutional Protocol v1.0</span>
                <button
                  onClick={() => onSelectTab('doctrine')}
                  className="text-[#7C5A2A] font-semibold hover:underline"
                >
                  View Constitutional Tenets →
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
