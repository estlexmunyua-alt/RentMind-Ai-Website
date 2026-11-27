import React, { useState } from 'react';

interface InvestorGateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlock: () => void;
}

export const InvestorGateModal: React.FC<InvestorGateModalProps> = ({
  isOpen,
  onClose,
  onUnlock,
}) => {
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState(false);

  if (!isOpen) return null;

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    // Allow accredited access or demo acknowledgment
    onUnlock();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#12201A]/80 backdrop-blur-xs">
      <div className="bg-[#FDFBF7] border-2 border-[#7C5A2A] rounded-lg max-w-md w-full p-6 text-[#1C1B16] space-y-4 shadow-2xl relative">
        <div className="flex items-center justify-between pb-3 border-b border-[#D5CBB0]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B8863F] animate-pulse" />
            <h3 className="font-serif text-lg font-bold text-[#1C1B16]">
              Investor Material & TAM Projections Gated
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#55503F] hover:text-[#1C1B16] font-bold text-lg"
          >
            ×
          </button>
        </div>

        <div className="p-3 bg-[#FFF8E7] border border-[#B8863F] rounded text-xs text-[#7C5A2A] space-y-1">
          <strong className="block text-[#1C1B16]">Constitutional Doctrine Rule:</strong>
          <p className="leading-relaxed">
            RentalMind strictly prohibits unverified forward financial projections from masquerading as operational evidence. Empirical pilot telemetry takes precedence over speculative TAM models.
          </p>
        </div>

        <p className="text-xs text-[#55503F] leading-relaxed">
          The financial model contains synthetic unit economics (SaaS per-door fees + fintech collection take-rates) for institutional SACCO and investor evaluation. It is intentionally removed from the public navigation to prevent misrepresenting current pilot progress.
        </p>

        <form onSubmit={handleUnlock} className="space-y-3 pt-2">
          <button
            type="submit"
            className="w-full py-2.5 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold text-xs rounded transition-colors shadow-xs"
          >
            Acknowledge Doctrine & Access Gated Model →
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2 bg-[#ECE5D3] hover:bg-[#D5CBB0] text-[#55503F] font-semibold text-xs rounded transition-colors"
          >
            Return to Public Protocol Front Door
          </button>
        </form>
      </div>
    </div>
  );
};
