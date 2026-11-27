import React from 'react';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onOpenInvestorGate?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenInvestorGate }) => {
  return (
    <footer className="bg-[#12201A] text-[#9FA99F] border-t border-[#34483E] pt-12 pb-12 text-xs">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Top Tier: Brand, System Links, Institutional Engagement */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <div className="font-serif text-xl text-[#F3EEDF] font-semibold">
              Rental<span className="italic text-[#E0C080]">Mind</span> AI
            </div>
            <p className="text-xs text-[#C5CBC0] max-w-md leading-relaxed">
              Rental operations and housing evidence infrastructure for Africa’s urban rental markets—connecting verified house discovery, Daraja STK Push &amp; USSD *384*44# capture, provenance verification (Tiers A–D), and tenant-controlled Rental Passports.
            </p>
            <div className="text-[11px] text-[#E0C080] font-mono">
              Nairobi, Kenya · Pilot 01 Field Validation
            </div>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <div className="font-serif text-[#F3EEDF] font-medium text-sm">
              Platform Modules
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#C5CBC0]">
              <li>
                <button
                  onClick={() => onNavigate('pillars')}
                  className="hover:text-[#E0C080] transition-colors text-left"
                >
                  3 Core Pillars
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('stakeholders')}
                  className="hover:text-[#E0C080] transition-colors text-left"
                >
                  Stakeholder Value
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('architecture')}
                  className="hover:text-[#E0C080] transition-colors text-left"
                >
                  Provenance &amp; Flow
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('passport-simulator')}
                  className="hover:text-[#E0C080] transition-colors text-left"
                >
                  Passport Simulator
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('pilot')}
                  className="hover:text-[#E0C080] transition-colors text-left"
                >
                  Pilot 01 Validation
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('constitution')}
                  className="hover:text-[#E0C080] transition-colors text-left"
                >
                  Governance Charter
                </button>
              </li>
              <li className="col-span-2 pt-1">
                <button
                  onClick={() => onNavigate('terminal')}
                  className="text-[#E0C080] hover:underline font-semibold text-left"
                >
                  Open Pilot 01 Terminal 🔒
                </button>
              </li>
              {onOpenInvestorGate && (
                <li className="col-span-2">
                  <button
                    onClick={onOpenInvestorGate}
                    className="text-[#9FA99F] hover:text-[#E0C080] transition-colors font-mono text-left"
                  >
                    Partner &amp; TAM Accreditation [Gated] 🔒
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <div className="font-serif text-[#F3EEDF] font-medium text-sm">
              Institutional Contact
            </div>
            <p className="text-[11px] text-[#C5CBC0] leading-relaxed">
              SACCOs, housing lenders, and property partners evaluating Pilot 01 integration:
            </p>
            <a
              href="mailto:pilot@rentalmind.ai?subject=RentalMind%20Pilot%2001%20Evaluation"
              className="inline-block text-[#E0C080] hover:underline font-semibold"
            >
              pilot@rentalmind.ai →
            </a>
          </div>
        </div>

        {/* Concise Legal Transparency */}
        <div className="pt-6 border-t border-[#34483E] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#9FA99F]">
          <span>
            RentalMind AI is rental operations and evidence infrastructure—not a lender, credit bureau, property owner, or legal tribunal.
          </span>
          <span className="font-mono text-[#E0C080] shrink-0">
            Nairobi, Kenya
          </span>
        </div>

      </div>
    </footer>
  );
};
