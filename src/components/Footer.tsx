import React from 'react';

interface FooterProps {
  onNavigate: (tab: string) => void;
  onOpenInvestorGate?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenInvestorGate }) => {
  return (
    <footer className="bg-[#12201A] text-[#9FA99F] border-t border-[#34483E] pt-12 pb-14 text-xs">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Top Tier: Brand, Mission, Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-6 space-y-3">
            <div className="font-serif text-xl text-[#F3EEDF] font-semibold">
              Rental<span className="italic text-[#E0C080]">Mind</span> AI
            </div>
            <p className="text-xs text-[#C5CBC0] max-w-md leading-relaxed">
              A tenant-controlled trust and evidence layer for Africa’s informal rental economy. Upholding epistemic humility, preserving data sovereignty, displaying disputes neutrally without penalty, and maintaining strict transparency around data provenance (Tiers A through D).
            </p>
            <div className="text-[11px] text-[#7C5A2A] font-mono">
              Constitutional Evidence Protocol · Nairobi, Kenya
            </div>
          </div>

          <div className="md:col-span-3 space-y-2">
            <div className="font-serif text-[#F3EEDF] font-medium text-sm">
              Protocol Modules
            </div>
            <ul className="space-y-1.5 text-xs text-[#C5CBC0]">
              <li>
                <button
                  onClick={() => onNavigate('public')}
                  className="hover:text-[#E0C080] transition-colors"
                >
                  Public Overview & Doctrine
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('pilot')}
                  className="hover:text-[#E0C080] transition-colors"
                >
                  Pilot 01 Scoreboard (Live Telemetry)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('passport')}
                  className="hover:text-[#E0C080] transition-colors"
                >
                  Passport Simulator 🧪
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('terminal')}
                  className="hover:text-[#E0C080] transition-colors"
                >
                  Pilot 01 Terminal (Operational Demo) 🔒
                </button>
              </li>
              {onOpenInvestorGate && (
                <li>
                  <button
                    onClick={onOpenInvestorGate}
                    className="text-[#7C5A2A] hover:text-[#E0C080] transition-colors font-mono"
                  >
                    Partner & TAM Accreditation [Gated] 🔒
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2">
            <div className="font-serif text-[#F3EEDF] font-medium text-sm">
              Institutional Engagement
            </div>
            <p className="text-[11px] text-[#C5CBC0] leading-relaxed">
              For SACCOs, housing lenders, municipal housing authorities, and researchers evaluating decentralized tenancy evidence:
            </p>
            <a
              href="mailto:pilot@rentalmind.ai?subject=RentalMind%20Pilot%20Evaluation"
              className="inline-block mt-1 text-[#E0C080] hover:underline font-semibold"
            >
              Contact Pilot Leadership →
            </a>
          </div>
        </div>

        {/* Disclaimer / Epistemic Humility Declaration */}
        <div className="pt-6 border-t border-[#34483E] text-[11px] text-[#9FA99F] space-y-2">
          <p>
            <strong className="text-[#EDE8DA]">Epistemic & Legal Transparency:</strong> RentalMind AI is an evidence and trust infrastructure protocol, not a credit bureau, property management agency, or legal court. It does not calculate automated credit scores or grant legal immunity. On-site caretakers act as the landlord's agent; their statements are recorded at Tier B with declared interest. M-Pesa receipts are confirmed by Safaricom statement feeds (Tier C).
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-[#34483E]/60 text-xs">
            <span className="font-serif font-semibold text-[#EDE8DA]">RentalMind AI · Constitutional Doctrine v1.0</span>
            <span className="italic font-mono text-[#E0C080]">Fixed intent. Adaptive mechanism. Traceable always.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
