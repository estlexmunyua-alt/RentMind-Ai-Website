import React, { useState } from 'react';

interface JoinPilotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const JoinPilotModal: React.FC<JoinPilotModalProps> = ({ isOpen, onClose }) => {
  type RoleType = 'tenant' | 'landlord' | 'ambassador' | 'institutional';
  const [role, setRole] = useState<RoleType>('tenant');
  const [fullName, setFullName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [estate, setEstate] = useState('Roysambu');
  const [unitCount, setUnitCount] = useState('1');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
      <div 
        className="w-full max-w-lg bg-[#F6F2E8] border border-[#D5CBB0] rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
      >
        <div className="p-4 bg-[#12201A] text-[#F3EEDF] flex items-center justify-between border-b border-[#34483E]">
          <div>
            <div className="text-xs uppercase tracking-wider text-[#E0C080] font-mono">
              Pilot 01 · Nairobi · Preparing
            </div>
            <h3 className="font-serif text-base font-semibold mt-0.5">
              Join Pilot 01
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#C5CBC0] hover:text-[#F3EEDF] text-lg leading-none"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="p-6 overflow-y-auto text-xs text-[#1C1B16] space-y-4">
          {submitted ? (
            <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#12201A] text-[#E0C080] text-xl font-bold grid place-items-center">
                ✓
              </div>
              <h4 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Pilot 01 Enrolment Registered
              </h4>
              <p className="text-[#55503F] leading-relaxed">
                Thank you, <strong>{fullName}</strong>. Rebeccah Ndegwa and our Nairobi field team will reach out at <strong>{phoneOrEmail}</strong> regarding property onboarding in {estate}.
              </p>
              <div className="p-3 bg-[#ECE5D3] rounded text-[11px] text-[#7C5A2A] font-mono">
                Pilot Dossier Ref: NBI-P01-{Math.floor(1000 + Math.random() * 9000)}
              </div>
              <button
                onClick={onClose}
                className="mt-2 px-5 py-2 text-xs font-semibold bg-[#12201A] text-[#E0C080] rounded hover:bg-[#1B2D25]"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-[#55503F] leading-relaxed">
                Tenants, landlords, and property managers: tell us where you live or manage. Lenders, SACCOs, and funders: partner with us on Pilot 01.
              </p>

              <div>
                <label className="block font-semibold mb-1 text-[#1C1B16]">Your Role</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'tenant', label: 'Tenant' },
                    { id: 'landlord', label: 'Landlord / Manager' },
                    { id: 'ambassador', label: 'Ambassador' },
                    { id: 'institutional', label: 'Lender / Funder' },
                  ].map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id as any)}
                      className={`p-2 rounded text-left border transition-colors ${
                        role === r.id
                          ? 'border-[#12201A] bg-[#ECE5D3] font-semibold text-[#1C1B16]'
                          : 'border-[#D5CBB0] bg-[#FDFBF7] text-[#55503F]'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#1C1B16]">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Grace Muthoni"
                    className="w-full p-2.5 bg-[#FDFBF7] border border-[#D5CBB0] rounded text-[#1C1B16]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#1C1B16]">Mobile Phone (M-Pesa / WhatsApp) or Email</label>
                  <input
                    type="text"
                    value={phoneOrEmail}
                    onChange={(e) => setPhoneOrEmail(e.target.value)}
                    placeholder="+254 7XX XXX XXX or name@domain.com"
                    className="w-full p-2.5 bg-[#FDFBF7] border border-[#D5CBB0] rounded font-mono text-[#1C1B16]"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1 text-[#1C1B16]">Nairobi Estate / Area</label>
                    <select
                      value={estate}
                      onChange={(e) => setEstate(e.target.value)}
                      className="w-full p-2.5 bg-[#FDFBF7] border border-[#D5CBB0] rounded text-[#1C1B16]"
                    >
                      <option value="Roysambu">Roysambu</option>
                      <option value="Kilimani">Kilimani</option>
                      <option value="Pipeline (Embakasi)">Pipeline (Embakasi)</option>
                      <option value="South B">South B</option>
                      <option value="Rongai">Rongai</option>
                      <option value="Westlands">Westlands</option>
                      <option value="Other Nairobi Estate">Other Nairobi Estate</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1 text-[#1C1B16]">Units / Scope</label>
                    <input
                      type="text"
                      value={unitCount}
                      onChange={(e) => setUnitCount(e.target.value)}
                      placeholder="e.g. 1 unit or 36-unit block"
                      className="w-full p-2.5 bg-[#FDFBF7] border border-[#D5CBB0] rounded font-mono text-[#1C1B16]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#1C1B16]">Brief Notes / Specific Interests (Optional)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    placeholder="Tell us about your tenancy, property management workflow, or integration needs..."
                    className="w-full p-2.5 bg-[#FDFBF7] border border-[#D5CBB0] rounded resize-none text-[#1C1B16]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold text-xs rounded transition-colors shadow-sm"
                >
                  Join Pilot 01 →
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
