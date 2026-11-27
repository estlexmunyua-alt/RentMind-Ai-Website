import React, { useState } from 'react';

export const StakeholderValueHub: React.FC = () => {
  type StakeholderCategory = 'landlords' | 'tenants' | 'caretakers' | 'shareholders';
  const [activeCategory, setActiveCategory] = useState<StakeholderCategory>('landlords');

  // M-Pesa Daraja STK Push Simulator State (for Landlord & Tenant demo)
  const [stkPhone, setStkPhone] = useState('+254 722 345 890');
  const [stkUnit, setStkUnit] = useState('Flat 4B (Riverside Heights)');
  const [stkRentAmount, setStkRentAmount] = useState('24000');
  const [stkWaterAmount, setStkWaterAmount] = useState('1500');
  const [isStkProcessing, setIsStkProcessing] = useState(false);
  const [stkResult, setStkResult] = useState<{
    txnCode: string;
    timestamp: string;
    totalAmount: number;
    unit: string;
    kraTaxReserved: number;
    netToLandlord: number;
  } | null>(null);

  // Shareholder Financial Model Simulator State
  const [portfolioUnits, setPortfolioUnits] = useState<number>(3500);
  const [avgRentKES, setAvgRentKES] = useState<number>(22000);
  const [saasFeePerUnitKES, setSaasFeePerUnitKES] = useState<number>(120);
  const [fintechTakeRatePct, setFintechTakeRatePct] = useState<number>(0.85);

  // Financial Model Calculations
  const monthlyRentVolumeKES = portfolioUnits * avgRentKES;
  const annualRentVolumeKES = monthlyRentVolumeKES * 12;
  const annualRentVolumeUSD = annualRentVolumeKES / 130; // Approx KES/USD

  const monthlySaaSRecurringKES = portfolioUnits * saasFeePerUnitKES;
  const annualSaaSRecurringKES = monthlySaaSRecurringKES * 12;

  const monthlyFintechTakeKES = monthlyRentVolumeKES * (fintechTakeRatePct / 100);
  const annualFintechTakeKES = monthlyFintechTakeKES * 12;

  const totalAnnualRevenueKES = annualSaaSRecurringKES + annualFintechTakeKES;
  const totalAnnualRevenueUSD = totalAnnualRevenueKES / 130;

  // Simulate Daraja STK Push
  const handleTriggerDarajaPush = (e: React.FormEvent) => {
    e.preventDefault();
    setIsStkProcessing(true);
    setStkResult(null);

    setTimeout(() => {
      const rent = parseFloat(stkRentAmount) || 0;
      const water = parseFloat(stkWaterAmount) || 0;
      const total = rent + water;
      const kraMri = Math.round(rent * 0.075); // 7.5% Monthly Rental Income Tax (Kenya Finance Act)
      const net = total - kraMri;

      const randomCode = 'RL' + Math.floor(100000 + Math.random() * 900000) + 'LA';
      const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' EAT';

      setStkResult({
        txnCode: randomCode,
        timestamp,
        totalAmount: total,
        unit: stkUnit,
        kraTaxReserved: kraMri,
        netToLandlord: net,
      });
      setIsStkProcessing(false);
    }, 1200);
  };

  return (
    <div className="space-y-10">
      {/* Header Banner */}
      <div className="bg-[#ECE5D3] p-6 sm:p-8 rounded-lg border border-[#D5CBB0] space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-wider text-[#7C5A2A] font-semibold font-mono">
              Value Architecture & Market Economics
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1B16] font-medium mt-1">
              Transforming Africa’s Informal Housing Economy
            </h2>
            <p className="text-sm text-[#55503F] max-w-3xl mt-1 leading-relaxed">
              RentalMind AI bridges the trust deficit in informal housing by transforming high-friction manual rental flows into an automated, transparent, and cryptographically verified proptech network.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <span className="px-3 py-1 bg-[#12201A] text-[#E0C080] text-xs font-mono font-bold rounded">
              Dual-Engine: SaaS + FinTech
            </span>
          </div>
        </div>

        {/* Stakeholder Category Switcher */}
        <div className="pt-3 border-t border-[#D5CBB0] flex flex-wrap items-center gap-2">
          {[
            { id: 'landlords', label: '1. Landlords & Managers' },
            { id: 'tenants', label: '2. Tenants & Residents' },
            { id: 'caretakers', label: '3. Caretakers & Field Staff' },
            { id: 'shareholders', label: '4. Shareholders & TAM Economics' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors ${
                activeCategory === cat.id
                  ? 'bg-[#12201A] text-[#E0C080] shadow-xs'
                  : 'bg-[#FDFBF7] text-[#55503F] border border-[#D5CBB0] hover:text-[#1C1B16]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* ============================================================== */}
      {/* 1. LANDLORDS & PROPERTY MANAGERS */}
      {/* ============================================================== */}
      {activeCategory === 'landlords' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Feature 1 */}
            <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#12201A] text-[#E0C080] font-mono font-bold grid place-items-center text-xs">
                  01
                </span>
                <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                  Automated M-Pesa Collection & Zero Reconciliation Overhead
                </h3>
              </div>
              <p className="text-xs text-[#55503F] leading-relaxed">
                Direct Safaricom Daraja STK push and real-time webhook callback hooks automatically reconcile rent, water, and service charges against specific units, eliminating manual bank slip verifications and fraudulent transaction messages.
              </p>
              <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-[11px] text-[#7C5A2A] font-mono">
                ✓ Eliminates counterfeit Safaricom SMS scams with cryptographic Daraja API callback confirmation.
              </div>
            </div>

            {/* Feature 2 */}
            <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#12201A] text-[#E0C080] font-mono font-bold grid place-items-center text-xs">
                  02
                </span>
                <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                  Contemporaneous Maintenance Evidence & Deposit Transparency
                </h3>
              </div>
              <p className="text-xs text-[#55503F] leading-relaxed">
                Maintenance observations by on-site caretakers are categorized under Kenyan tenancy norms (normal wear-and-tear vs. tenant damage). Because the caretaker is the landlord's agent, their finding is recorded as Tier B (Counterparty Confirmed) with explicit declared interest—providing contemporaneous factual evidence for bilateral move-out deposit review, never claiming legal immunity.
              </p>
              <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-[11px] text-[#7C5A2A] font-mono">
                ✓ Tier B staff-stamped inspection vouchers provide auditable evidence for move-out deposit settlement.
              </div>
            </div>

            {/* Feature 3 */}
            <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#12201A] text-[#E0C080] font-mono font-bold grid place-items-center text-xs">
                  03
                </span>
                <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                  Property-Scoped Mandate Governance
                </h3>
              </div>
              <p className="text-xs text-[#55503F] leading-relaxed">
                Estate mandate isolation strictly binds caretakers and contractors to their assigned properties, preventing cross-estate alterations, unauthorized work orders, or inter-staff confusion across portfolio buildings.
              </p>
              <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-[11px] text-[#7C5A2A] font-mono">
                ✓ Mandate-bound 403 Forbidden barriers on cross-property dispatches and procurement.
              </div>
            </div>

            {/* Feature 4 */}
            <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#12201A] text-[#E0C080] font-mono font-bold grid place-items-center text-xs">
                  04
                </span>
                <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                  Regulatory & KRA Section 6A Tax Ledgering
                </h3>
              </div>
              <p className="text-xs text-[#55503F] leading-relaxed">
                Streamlined generation of tenancy contracts, automated digital receipts, and integrated KRA PIN / Monthly Rental Income (Section 6A MRI @ statutory 7.5% gross residential rent) ledgering to assist resident landlords in filing monthly iTax returns.
              </p>
              <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-[11px] text-[#7C5A2A] font-mono">
                ✓ Compliant with Section 6A of the Income Tax Act (Cap 470) · Resident Landlord Direct Return (Not Withholding Tax).
              </div>
            </div>

          </div>

          {/* Interactive M-Pesa Daraja STK Push & Reconciliation Simulator */}
          <div className="border border-[#D5CBB0] rounded-lg bg-[#FDFBF7] overflow-hidden">
            <div className="p-5 bg-[#ECE5D3] border-b border-[#D5CBB0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="font-serif text-base font-semibold text-[#1C1B16]">
                  Interactive Daraja STK Push & Automated Ledger Terminal
                </h4>
                <p className="text-xs text-[#55503F]">
                  Experience how landlords collect rent instantly without verifying paper deposit slips:
                </p>
              </div>
              <span className="text-xs font-mono text-[#7C5A2A] font-semibold">
                Safaricom Daraja G2 API
              </span>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form onSubmit={handleTriggerDarajaPush} className="lg:col-span-6 space-y-4 text-xs">
                <div>
                  <label className="block font-semibold mb-1 text-[#1C1B16]">Target Property & Unit</label>
                  <input
                    type="text"
                    value={stkUnit}
                    onChange={(e) => setStkUnit(e.target.value)}
                    className="w-full p-2.5 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-[#1C1B16]"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#1C1B16]">Tenant M-Pesa Handset Number</label>
                  <input
                    type="text"
                    value={stkPhone}
                    onChange={(e) => setStkPhone(e.target.value)}
                    className="w-full p-2.5 bg-[#F6F2E8] border border-[#D5CBB0] rounded font-mono text-[#1C1B16]"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1 text-[#1C1B16]">Rent Charge (KES)</label>
                    <input
                      type="number"
                      value={stkRentAmount}
                      onChange={(e) => setStkRentAmount(e.target.value)}
                      className="w-full p-2.5 bg-[#F6F2E8] border border-[#D5CBB0] rounded font-mono text-[#1C1B16]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1 text-[#1C1B16]">Water / Service (KES)</label>
                    <input
                      type="number"
                      value={stkWaterAmount}
                      onChange={(e) => setStkWaterAmount(e.target.value)}
                      className="w-full p-2.5 bg-[#F6F2E8] border border-[#D5CBB0] rounded font-mono text-[#1C1B16]"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isStkProcessing}
                  className="w-full py-2.5 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold text-xs rounded transition-colors shadow-sm disabled:opacity-50"
                >
                  {isStkProcessing ? 'Dispatching STK Prompt to Handset...' : '⚡ Trigger Live M-Pesa STK Prompt →'}
                </button>
              </form>

              {/* Simulation Response Output */}
              <div className="lg:col-span-6 bg-[#ECE5D3] p-5 rounded-md border border-[#D5CBB0] text-xs space-y-3">
                <span className="font-serif font-semibold text-sm text-[#1C1B16] block">
                  Real-Time Webhook Reconciliation Status
                </span>

                {isStkProcessing ? (
                  <div className="p-8 text-center text-[#55503F] space-y-2">
                    <div className="w-6 h-6 border-2 border-[#7C5A2A] border-t-transparent rounded-full animate-spin mx-auto" />
                    <p>Waiting for subscriber PIN input on handset {stkPhone}...</p>
                  </div>
                ) : stkResult ? (
                  <div className="space-y-3">
                    <div className="p-3 bg-[#12201A] text-[#E0C080] rounded font-mono text-[11px] space-y-1">
                      <div className="flex justify-between">
                        <span>TRANSACTION CODE:</span>
                        <span className="font-bold text-[#F3EEDF]">{stkResult.txnCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>CONFIRMED AMOUNT:</span>
                        <span className="font-bold text-[#F3EEDF]">KES {stkResult.totalAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[#C5CBC0]">
                        <span>DARAJA TIMESTAMP:</span>
                        <span>{stkResult.timestamp}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 p-3 bg-[#FDFBF7] rounded border border-[#D5CBB0] text-[11px]">
                      <div className="flex justify-between text-[#55503F]">
                        <span>Unit Reconciled:</span>
                        <span className="font-semibold text-[#1C1B16]">{stkResult.unit}</span>
                      </div>
                      <div className="flex justify-between text-[#55503F]">
                        <span>KRA MRI Tax Reserved (7.5%):</span>
                        <span className="font-mono text-[#8A3F35]">KES {stkResult.kraTaxReserved.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[#55503F] pt-1 border-t border-[#D5CBB0]">
                        <span className="font-bold text-[#1C1B16]">Net Landlord Credit:</span>
                        <span className="font-mono font-bold text-[#1C1B16]">KES {stkResult.netToLandlord.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="text-[10px] text-[#7C5A2A] font-mono text-center">
                      ✓ Instant ledger reconciliation. Zero manual intervention required.
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center text-[#55503F] text-xs">
                    Click "Trigger Live M-Pesa STK Prompt" to view real-time automated reconciliation.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 2. TENANTS & RESIDENTS */}
      {/* ============================================================== */}
      {activeCategory === 'tenants' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#12201A] text-[#E0C080] font-mono font-bold grid place-items-center text-xs">
                01
              </span>
              <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Deposit Security & Fair Move-Out Arbitration
              </h3>
            </div>
            <p className="text-xs text-[#55503F] leading-relaxed">
              Every reported repair and move-out inspection requires corroborating photo evidence and staff-stamped vouchers, preventing arbitrary and predatory deductions from tenant security deposits upon lease termination.
            </p>
            <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-[11px] text-[#7C5A2A] font-mono">
              ✓ Normal wear-and-tear is codified as 100% landlord expense under constitutional standard.
            </div>
          </div>

          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#12201A] text-[#E0C080] font-mono font-bold grid place-items-center text-xs">
                02
              </span>
              <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Frictionless Mobile Payments
              </h3>
            </div>
            <p className="text-xs text-[#55503F] leading-relaxed">
              Instant M-Pesa STK prompts sent directly to the tenant’s handset, with instant digital ledger receipts, transparent payment schedules, and zero hidden reconciliation delays.
            </p>
            <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-[11px] text-[#7C5A2A] font-mono">
              ✓ Pay rent in 5 seconds via phone PIN; receive instant tamper-evident receipt.
            </div>
          </div>

          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#12201A] text-[#E0C080] font-mono font-bold grid place-items-center text-xs">
                03
              </span>
              <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Accountable Maintenance
              </h3>
            </div>
            <p className="text-xs text-[#55503F] leading-relaxed">
              Live ticket tracking from dispatch to in-field diagnosis and completion, complete with on-site caretaker notes and verified timestamps. No more being ignored for weeks over plumbing leaks.
            </p>
            <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-[11px] text-[#7C5A2A] font-mono">
              ✓ Real-time status updates: Reported → Acknowledged → In Progress → Resolved.
            </div>
          </div>

          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#12201A] text-[#E0C080] font-mono font-bold grid place-items-center text-xs">
                04
              </span>
              <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Digital Tenancy Passport
              </h3>
            </div>
            <p className="text-xs text-[#55503F] leading-relaxed">
              Verifiable on-time payment history and tenant profile that acts as a portable reputation asset for easier access to premier rental properties without depending on predatory credit scores.
            </p>
            <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-[11px] text-[#7C5A2A] font-mono">
              ✓ Tenant owns their history; selective cryptographic sharing with prospective landlords.
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 3. CARETAKERS & FIELD SUPERINTENDENTS */}
      {/* ============================================================== */}
      {activeCategory === 'caretakers' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#12201A] text-[#E0C080] font-mono font-bold grid place-items-center text-xs">
                01
              </span>
              <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Mobile-First In-Field Operations
              </h3>
            </div>
            <p className="text-xs text-[#55503F] leading-relaxed">
              Streamlined dispatch queue with no paper work orders. Caretakers can acknowledge tasks, update repair progress, and close jobs on-site directly from their smartphones or tablets.
            </p>
            <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-[11px] text-[#7C5A2A] font-mono">
              ✓ Replaces lost paper chits with searchable cloud logs.
            </div>
          </div>

          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#12201A] text-[#E0C080] font-mono font-bold grid place-items-center text-xs">
                02
              </span>
              <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Direct Camera Evidence Integration
              </h3>
            </div>
            <p className="text-xs text-[#55503F] leading-relaxed">
              Real-time camera viewfinder allows staff to snap visual proof of damages and repairs, instantly linked to the ticket in Firestore to safeguard their professional integrity against accusations.
            </p>
            <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-[11px] text-[#7C5A2A] font-mono">
              ✓ Automatic staff badge watermarks with immutable SHA-256 hashes.
            </div>
          </div>

          <div className="p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#12201A] text-[#E0C080] font-mono font-bold grid place-items-center text-xs">
                03
              </span>
              <h3 className="font-serif text-lg font-semibold text-[#1C1B16]">
                Clear Property Scope & Anti-Sabotage
              </h3>
            </div>
            <p className="text-xs text-[#55503F] leading-relaxed">
              Estate mandate locking ensures caretakers are only responsible for their designated blocks and units, eliminating confusion, unfair liability, and sabotage over unassigned buildings.
            </p>
            <div className="p-3 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-[11px] text-[#7C5A2A] font-mono">
              ✓ Staff are protected from cross-estate interference.
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 4. SHAREHOLDERS & TAM ECONOMICS */}
      {/* ============================================================== */}
      {activeCategory === 'shareholders' && (
        <div className="space-y-8">
          
          {/* Key Strategic Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-4 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-2">
              <span className="font-mono text-[#7C5A2A] font-bold block text-sm">01. Network Effects</span>
              <h4 className="font-serif font-semibold text-sm text-[#1C1B16]">High-Defensibility Loop</h4>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                Once a landlord onboards a building, 100% of the complex's units, residents, and facility staff become active users, creating high switching costs and near-zero customer churn.
              </p>
            </div>

            <div className="p-4 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-2">
              <span className="font-mono text-[#7C5A2A] font-bold block text-sm">02. Dual-Engine Revenue</span>
              <h4 className="font-serif font-semibold text-sm text-[#1C1B16]">SaaS + FinTech Take-Rate</h4>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                Predictable monthly recurring software subscriptions combined with transactional convenience take-rates on massive, recurring rent payment volumes.
              </p>
            </div>

            <div className="p-4 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-2">
              <span className="font-mono text-[#7C5A2A] font-bold block text-sm">03. Massive TAM</span>
              <h4 className="font-serif font-semibold text-sm text-[#1C1B16]">Sub-Saharan Urban Centers</h4>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                Rapid urbanization with high rental yields across East & Central Africa. In Kenya alone, urban residential rental flows exceed $4.2B annually.
              </p>
            </div>

            <div className="p-4 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-2">
              <span className="font-mono text-[#7C5A2A] font-bold block text-sm">04. Data Moat</span>
              <h4 className="font-serif font-semibold text-sm text-[#1C1B16]">Proprietary Financial Moat</h4>
              <p className="text-[#55503F] text-[11px] leading-relaxed">
                Real transaction flows and property yield histories enable high-margin future expansion into rent guarantees, tenant advance financing, and landlord micro-insurance.
              </p>
            </div>
          </div>

          {/* Interactive Dual-Engine Financial Model Simulator */}
          <div className="p-6 bg-[#12201A] text-[#F3EEDF] rounded-lg border border-[#34483E] space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#34483E]">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#E0C080] font-mono">
                  Investor Financial Architecture
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#F3EEDF] mt-0.5">
                  Dual-Engine Revenue & Portfolio Unit Economics
                </h3>
              </div>
              <span className="text-xs font-mono text-[#C5CBC0]">
                84% Est. Software Gross Margin
              </span>
            </div>

            {/* Interactive Sliders Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1.5 p-3 bg-[#1B2D25] rounded border border-[#34483E]">
                <div className="flex justify-between">
                  <span className="text-[#C5CBC0]">Units Under Management:</span>
                  <span className="font-mono font-bold text-[#E0C080]">{portfolioUnits.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="25000"
                  step="500"
                  value={portfolioUnits}
                  onChange={(e) => setPortfolioUnits(parseInt(e.target.value))}
                  className="w-full accent-[#E0C080]"
                />
                <span className="text-[10px] text-[#9FA99F] block">Scale: 500 to 25,000 units</span>
              </div>

              <div className="space-y-1.5 p-3 bg-[#1B2D25] rounded border border-[#34483E]">
                <div className="flex justify-between">
                  <span className="text-[#C5CBC0]">Avg Monthly Rent:</span>
                  <span className="font-mono font-bold text-[#E0C080]">KES {avgRentKES.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="60000"
                  step="2000"
                  value={avgRentKES}
                  onChange={(e) => setAvgRentKES(parseInt(e.target.value))}
                  className="w-full accent-[#E0C080]"
                />
                <span className="text-[10px] text-[#9FA99F] block">Kenya urban average: KES 22K</span>
              </div>

              <div className="space-y-1.5 p-3 bg-[#1B2D25] rounded border border-[#34483E]">
                <div className="flex justify-between">
                  <span className="text-[#C5CBC0]">SaaS Fee per Unit:</span>
                  <span className="font-mono font-bold text-[#E0C080]">KES {saasFeePerUnitKES}/mo</span>
                </div>
                <input
                  type="range"
                  min="80"
                  max="250"
                  step="10"
                  value={saasFeePerUnitKES}
                  onChange={(e) => setSaasFeePerUnitKES(parseInt(e.target.value))}
                  className="w-full accent-[#E0C080]"
                />
                <span className="text-[10px] text-[#9FA99F] block">Tiered portfolio subscription</span>
              </div>

              <div className="space-y-1.5 p-3 bg-[#1B2D25] rounded border border-[#34483E]">
                <div className="flex justify-between">
                  <span className="text-[#C5CBC0]">Fintech Take-Rate:</span>
                  <span className="font-mono font-bold text-[#E0C080]">{fintechTakeRatePct}%</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="1.5"
                  step="0.05"
                  value={fintechTakeRatePct}
                  onChange={(e) => setFintechTakeRatePct(parseFloat(e.target.value))}
                  className="w-full accent-[#E0C080]"
                />
                <span className="text-[10px] text-[#9FA99F] block">Payment gateway margin</span>
              </div>
            </div>

            {/* Simulated Financial Performance Display */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-[#1B2D25] rounded-md border border-[#34483E] space-y-1">
                <span className="text-xs text-[#C5CBC0] block">Gross Rental Volume (GMV)</span>
                <div className="font-serif text-2xl font-semibold text-[#F3EEDF] tabular-nums">
                  ${Math.round(annualRentVolumeUSD).toLocaleString()}
                </div>
                <span className="text-[11px] text-[#E0C080] font-mono block">
                  KES {Math.round(annualRentVolumeKES / 1000000).toLocaleString()}M Annual Flow
                </span>
              </div>

              <div className="p-4 bg-[#1B2D25] rounded-md border border-[#34483E] space-y-1">
                <span className="text-xs text-[#C5CBC0] block">Annual SaaS Subscription Revenue</span>
                <div className="font-serif text-2xl font-semibold text-[#F3EEDF] tabular-nums">
                  ${Math.round(annualSaaSRecurringKES / 130).toLocaleString()}
                </div>
                <span className="text-[11px] text-[#E0C080] font-mono block">
                  KES {Math.round(annualSaaSRecurringKES / 1000).toLocaleString()}K / Year
                </span>
              </div>

              <div className="p-4 bg-[#1B2D25] rounded-md border border-[#34483E] space-y-1">
                <span className="text-xs text-[#C5CBC0] block">Annual Payment Take-Rate Revenue</span>
                <div className="font-serif text-2xl font-semibold text-[#F3EEDF] tabular-nums">
                  ${Math.round(annualFintechTakeKES / 130).toLocaleString()}
                </div>
                <span className="text-[11px] text-[#E0C080] font-mono block">
                  KES {Math.round(annualFintechTakeKES / 1000).toLocaleString()}K / Year
                </span>
              </div>
            </div>

            {/* Total Blended ARR */}
            <div className="p-4 bg-[#0B1410] rounded-md border border-[#E0C080]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs text-[#C5CBC0] font-mono">TOTAL BLENDED ANNUAL RECURRING REVENUE (ARR)</span>
                <div className="font-serif text-3xl font-bold text-[#E0C080] tabular-nums">
                  ${Math.round(totalAnnualRevenueUSD).toLocaleString()}{' '}
                  <span className="text-sm font-sans font-normal text-[#F3EEDF]">
                    (KES {Math.round(totalAnnualRevenueKES / 1000000 * 10) / 10} Million)
                  </span>
                </div>
              </div>
              <div className="text-right text-xs text-[#C5CBC0] font-mono">
                <div>Scale-to-Zero Cloud Infrastructure</div>
                <div className="text-[#E0C080]">Unit Net Margin: ~76%</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
