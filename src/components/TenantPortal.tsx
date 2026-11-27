import React, { useState } from 'react';
import { MaintenanceTicket } from '../types/rentalmind';

interface TenantPortalProps {
  tickets: MaintenanceTicket[];
  onSubmitTicket: (newTicket: Partial<MaintenanceTicket>) => void;
  onExplorePassport?: () => void;
}

export const TenantPortal: React.FC<TenantPortalProps> = ({ tickets, onSubmitTicket, onExplorePassport }) => {
  // Tenant Profile Context
  const tenantInfo = {
    name: 'Faith Wanjiku Mwangi',
    phone: '+254 722 345 890',
    property: 'Riverside Heights',
    unit: 'Flat 4B',
    monthlyRent: 24000,
    waterCharge: 1500,
    serviceCharge: 2000,
    securityDeposit: 24000,
    tenancyDuration: '18 Months',
    onTimePaymentRate: '100%',
    status: 'In Good Standing',
  };

  // Payment State
  const [isStkSending, setIsStkSending] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState<{
    txnCode: string;
    amount: number;
    timestamp: string;
  } | null>(null);

  // New Ticket State
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [category, setCategory] = useState<'Plumbing & Water' | 'Electrical & Power' | 'Locks & Security' | 'Structural & Roofing' | 'Civil & Glazing'>('Plumbing & Water');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState<'routine' | 'urgent' | 'emergency'>('urgent');

  // Filter tickets to this unit
  const myTickets = tickets.filter(t => t.unitNumber.includes('4B') || t.propertyId === 'c1');

  // Trigger STK Push
  const handlePayRent = () => {
    setIsStkSending(true);
    setPaymentSuccess(null);

    setTimeout(() => {
      const total = tenantInfo.monthlyRent + tenantInfo.waterCharge + tenantInfo.serviceCharge;
      const code = 'RL' + Math.floor(100000 + Math.random() * 900000) + 'LA';
      const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' EAT';

      setPaymentSuccess({
        txnCode: code,
        amount: total,
        timestamp,
      });
      setIsStkSending(false);
    }, 1200);
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    onSubmitTicket({
      propertyId: 'c1',
      propertyName: tenantInfo.property,
      unitNumber: tenantInfo.unit,
      category,
      title,
      description,
      urgency,
      status: 'reported',
      reportedAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' EAT',
      tenantContactPhone: tenantInfo.phone,
      assignedCaretakerBadge: 'CT-804',
      assignedCaretakerName: 'Juma Otieno',
      fieldNotes: [],
      photos: [],
    });

    setIsRequestModalOpen(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-8">
      {/* Sample Data Disclaimer */}
      <div className="p-3 bg-[#FFF8E7] border border-[#B8863F] rounded text-xs text-[#7C5A2A] flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono font-semibold">
          ⚠ SIMULATED RESIDENT WORKSPACE · {tenantInfo.name.toUpperCase()} IS A FICTIONAL SAMPLE TENANT PROFILE
        </span>
        <span className="font-mono text-[10px] bg-[#ECE5D3] px-2 py-0.5 rounded text-[#1C1B16] font-bold">
          SAMPLE DATA ONLY
        </span>
      </div>

      {/* Header Banner */}
      <div className="bg-[#ECE5D3] p-6 sm:p-8 rounded-lg border border-[#D5CBB0] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-wider text-[#7C5A2A] font-semibold font-mono">
              Tenant & Resident Portal
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1B16] font-medium mt-1">
              Welcome back, {tenantInfo.name}
            </h2>
            <div className="text-xs text-[#55503F] mt-1 flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#1C1B16]">{tenantInfo.property} · {tenantInfo.unit}</span>
              <span>·</span>
              <span>Deposit Held: KES {tenantInfo.securityDeposit.toLocaleString()}</span>
              <span>·</span>
              <span className="text-[#7C5A2A] font-mono font-semibold">{tenantInfo.status}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setIsRequestModalOpen(true)}
              className="px-4 py-2 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold text-xs rounded transition-colors shadow-xs"
            >
              + Log Repair Request
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Mobile Payment Card + Digital Tenancy Passport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        
        {/* Left Column: Frictionless Mobile Payment & Deposit Security */}
        <div className="lg:col-span-5 space-y-6">
          {/* M-Pesa Payment Box */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-4 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#D5CBB0]">
              <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Frictionless Mobile Payment
              </h3>
              <span className="text-[11px] font-mono text-[#7C5A2A] font-bold">
                M-Pesa STK Direct
              </span>
            </div>

            <p className="text-xs text-[#55503F] leading-relaxed">
              Instant Safaricom Daraja STK prompt dispatched directly to your handset. Zero manual bank reconciliation delays; instant digital receipt issued to your ledger.
            </p>

            <div className="space-y-2 p-3.5 bg-[#F6F2E8] rounded border border-[#D5CBB0] text-xs">
              <div className="flex justify-between text-[#55503F]">
                <span>Monthly Rent:</span>
                <span className="font-mono font-semibold text-[#1C1B16]">KES {tenantInfo.monthlyRent.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#55503F]">
                <span>Water Bill:</span>
                <span className="font-mono font-semibold text-[#1C1B16]">KES {tenantInfo.waterCharge.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#55503F]">
                <span>Service Charge:</span>
                <span className="font-mono font-semibold text-[#1C1B16]">KES {tenantInfo.serviceCharge.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#1C1B16] pt-1.5 border-t border-[#D5CBB0] font-bold text-sm">
                <span>Total Monthly Due:</span>
                <span className="font-mono text-[#7C5A2A]">
                  KES {(tenantInfo.monthlyRent + tenantInfo.waterCharge + tenantInfo.serviceCharge).toLocaleString()}
                </span>
              </div>
            </div>

            {paymentSuccess ? (
              <div className="p-4 bg-[#12201A] text-[#E0C080] rounded border border-[#34483E] text-xs space-y-1.5 animate-fadeIn">
                <div className="font-bold flex items-center justify-between">
                  <span>✓ PAYMENT RECONCILED ON-CHAIN</span>
                  <span className="font-mono text-[10px]">{paymentSuccess.txnCode}</span>
                </div>
                <p className="text-[11px] text-[#C5CBC0]">
                  KES {paymentSuccess.amount.toLocaleString()} received via Safaricom Daraja. Digital ledger receipt updated instantly.
                </p>
                <div className="text-[10px] text-[#C5CBC0] font-mono">
                  Timestamp: {paymentSuccess.timestamp}
                </div>
              </div>
            ) : (
              <button
                onClick={handlePayRent}
                disabled={isStkSending}
                className="w-full py-2.5 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold text-xs rounded transition-colors shadow-sm disabled:opacity-50"
              >
                {isStkSending ? 'Sending Prompt to ' + tenantInfo.phone + '...' : '⚡ Pay via M-Pesa STK Push (1-Tap) →'}
              </button>
            )}

            <div className="text-[10px] text-[#55503F] text-center">
              Sends encrypted Daraja prompt to {tenantInfo.phone}. Enter PIN on handset to confirm.
            </div>
          </div>

          {/* Deposit Security & Move-Out Arbitration Card */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3 shadow-xs">
            <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
              Deposit Security & Fair Move-Out Protection
            </h3>
            <p className="text-xs text-[#55503F] leading-relaxed">
              Every reported repair and move-out inspection requires corroborating photo evidence and staff-stamped vouchers, preventing arbitrary deductions from your KES {tenantInfo.securityDeposit.toLocaleString()} security deposit upon lease termination.
            </p>
            <div className="p-3 bg-[#ECE5D3] rounded border border-[#D5CBB0] text-[11px] text-[#55503F] space-y-1">
              <span className="font-semibold text-[#1C1B16] block">✓ Kenyan Tenancy Law Safeguard:</span>
              <p>
                Normal wear-and-tear is codified as 100% building expense. Only verified tenant negligence with photo proof permits deposit deduction.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Digital Tenancy Passport & Accountable Maintenance Tracking */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Digital Tenancy Passport */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-4 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#D5CBB0]">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                  Digital Tenancy Passport
                </h3>
                <p className="text-[11px] text-[#55503F]">
                  Verifiable on-time payment history and portable reputation profile
                </p>
              </div>
              <span className="px-2.5 py-1 bg-[#12201A] text-[#E0C080] text-xs font-mono font-bold rounded">
                100% On-Time Record
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-[#F6F2E8] rounded">
                <span className="text-[#55503F] text-[10px] block">Verified Tenancy:</span>
                <span className="font-semibold text-[#1C1B16]">{tenantInfo.tenancyDuration}</span>
              </div>
              <div className="p-3 bg-[#F6F2E8] rounded">
                <span className="text-[#55503F] text-[10px] block">On-Time Settlements:</span>
                <span className="font-semibold text-[#1C1B16]">18 of 18 Months</span>
              </div>
              <div className="p-3 bg-[#F6F2E8] rounded col-span-2 sm:col-span-1">
                <span className="text-[#55503F] text-[10px] block">Move-Out Standing:</span>
                <span className="font-semibold text-[#7C5A2A]">Eligible for 100% Refund</span>
              </div>
            </div>

            <div className="p-3 bg-[#ECE5D3] rounded text-[11px] text-[#55503F] flex flex-wrap items-center justify-between gap-2">
              <span>Carry your verified payment record to future premier landlords.</span>
              <div className="flex items-center gap-2">
                {onExplorePassport && (
                  <button
                    onClick={onExplorePassport}
                    className="text-[#12201A] font-semibold hover:underline bg-[#F6F2E8] px-2 py-0.5 rounded border border-[#D5CBB0]"
                  >
                    Open Simulator 🧪
                  </button>
                )}
                <button
                  onClick={() => alert('Digital Tenancy Passport exported as verifiable credential with cryptographic SHA-256 seal.')}
                  className="text-[#7C5A2A] font-semibold hover:underline"
                >
                  Export Passport →
                </button>
              </div>
            </div>
          </div>

          {/* Accountable Maintenance Request Tracking */}
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-4 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#D5CBB0]">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                  Accountable Maintenance Tracking
                </h3>
                <p className="text-[11px] text-[#55503F]">
                  Live repair request status from dispatch to in-field completion
                </p>
              </div>
              <span className="text-xs font-mono text-[#7C5A2A] font-semibold">
                {myTickets.length} Request{myTickets.length !== 1 ? 's' : ''}
              </span>
            </div>

            <div className="space-y-3">
              {myTickets.map((t) => (
                <div key={t.id} className="p-4 bg-[#F6F2E8] border border-[#D5CBB0] rounded-md space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[#7C5A2A] font-bold text-[11px]">{t.id}</span>
                    <span
                      className={`px-2 py-0.5 font-mono text-[10px] font-bold rounded uppercase ${
                        t.status === 'resolved'
                          ? 'bg-[#12201A] text-[#E0C080]'
                          : t.status === 'in_progress'
                          ? 'bg-[#B79A5A] text-white'
                          : 'bg-[#D6C79A] text-[#1C1B16]'
                      }`}
                    >
                      {t.status.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="font-serif font-semibold text-sm text-[#1C1B16]">
                    {t.title}
                  </div>
                  <p className="text-[11px] text-[#55503F] leading-relaxed">
                    {t.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between text-[10px] text-[#55503F] pt-2 border-t border-[#D5CBB0]/60 font-mono">
                    <span>Assigned Caretaker: {t.assignedCaretakerName} (#{t.assignedCaretakerBadge})</span>
                    <span>Reported: {t.reportedAt}</span>
                  </div>

                  {/* Resolution Details & Wear-and-Tear Protection */}
                  {t.resolutionDetails && (
                    <div className="p-2.5 bg-[#FDFBF7] border border-[#D5CBB0] rounded text-[11px] space-y-1">
                      <div className="flex justify-between font-semibold text-[#1C1B16]">
                        <span>Clearance Finding:</span>
                        <span className="uppercase text-[#7C5A2A] font-mono">
                          {t.resolutionDetails.depositLiability.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <p className="text-[#55503F]">{t.resolutionDetails.liabilityNotes}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Log Repair Request Modal */}
      {isRequestModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-[#F6F2E8] border border-[#D5CBB0] rounded-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 bg-[#12201A] text-[#F3EEDF] flex items-center justify-between border-b border-[#34483E]">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#E0C080] font-mono">
                  Accountable Maintenance Request
                </div>
                <h3 className="font-serif text-base font-semibold mt-0.5">
                  Report Defect for {tenantInfo.unit}
                </h3>
              </div>
              <button onClick={() => setIsRequestModalOpen(false)} className="text-[#C5CBC0] hover:text-[#F3EEDF] text-lg">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateRequest} className="p-6 overflow-y-auto space-y-4 text-xs text-[#1C1B16]">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Defect Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full p-2 bg-[#FDFBF7] border border-[#D5CBB0] rounded"
                  >
                    <option value="Plumbing & Water">Plumbing & Water</option>
                    <option value="Electrical & Power">Electrical & Power</option>
                    <option value="Locks & Security">Locks & Security</option>
                    <option value="Structural & Roofing">Structural & Roofing</option>
                    <option value="Civil & Glazing">Civil & Glazing</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Urgency Level</label>
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value as any)}
                    className="w-full p-2 bg-[#FDFBF7] border border-[#D5CBB0] rounded"
                  >
                    <option value="routine">Routine</option>
                    <option value="urgent">⚡ Urgent</option>
                    <option value="emergency">🚨 Emergency</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Issue Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Bathroom basin drain leaking beneath cabinet"
                  className="w-full p-2 bg-[#FDFBF7] border border-[#D5CBB0] rounded"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Defect Details & Access Instructions</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Describe when the issue began and best hours for on-site caretaker inspection..."
                  className="w-full p-2 bg-[#FDFBF7] border border-[#D5CBB0] rounded resize-none"
                  required
                />
              </div>

              <div className="p-3 bg-[#ECE5D3] rounded border border-[#D5CBB0] text-[11px] text-[#55503F]">
                ✓ Acknowledged by caretaker on site with forensic photo evidence. Protected from arbitrary security deposit deductions.
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsRequestModalOpen(false)}
                  className="px-4 py-2 text-xs text-[#55503F]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold text-xs rounded shadow-xs"
                >
                  Submit Repair Request →
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
