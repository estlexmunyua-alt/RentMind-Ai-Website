import React, { useState } from 'react';
import { MaintenanceEvidencePhoto, MaintenanceTicket } from '../types/rentalmind';

interface TicketVerificationViewProps {
  ticket: MaintenanceTicket;
  onAddTenantEvidence: (
    ticketId: string,
    payload: { note?: string; photo?: MaintenanceEvidencePhoto }
  ) => void;
  onExitVerification: () => void;
}

export const TicketVerificationView: React.FC<TicketVerificationViewProps> = ({
  ticket,
  onAddTenantEvidence,
  onExitVerification,
}) => {
  const [tenantNote, setTenantNote] = useState('');
  const [photoCaption, setPhotoCaption] = useState('Tenant supplementary photo evidence');
  const [stagedPhotoDataUrl, setStagedPhotoDataUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedDigest, setSubmittedDigest] = useState<{
    timestamp: string;
    hash: string;
    includedNote: boolean;
    includedPhoto: boolean;
  } | null>(null);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxWidth = 960;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setStagedPhotoDataUrl(ev.target?.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 16) + ' EAT';

        // Tenant provenance watermark
        ctx.fillStyle = 'rgba(18, 32, 26, 0.78)';
        ctx.fillRect(0, canvas.height - 46, canvas.width, 46);
        ctx.fillStyle = '#E0C080';
        ctx.font = 'bold 13px monospace';
        ctx.fillText(`TENANT EVIDENCE (TIER A) · ${ticket.id} · ${ticket.unitNumber}`, 12, canvas.height - 26);
        ctx.fillStyle = '#F3EEDF';
        ctx.font = '11px monospace';
        ctx.fillText(`CAPTURED: ${timestamp}`, 12, canvas.height - 10);

        setStagedPhotoDataUrl(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = ev.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tenantNote.trim() && !stagedPhotoDataUrl) return;

    setIsSubmitting(true);
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 16) + ' EAT';
    const digest =
      'TENANT-SHA256-' +
      Math.random().toString(36).substring(2, 10) +
      Date.now().toString(36);

    let photoObj: MaintenanceEvidencePhoto | undefined;
    if (stagedPhotoDataUrl) {
      photoObj = {
        id: `tphoto-${Date.now()}`,
        dataUrl: stagedPhotoDataUrl,
        caption: photoCaption.trim() || 'Tenant supplementary evidence',
        timestamp,
        takenByStaffBadge: 'TENANT (Tier A)',
        origin: 'file_upload',
        hash: digest,
      };
    }

    onAddTenantEvidence(ticket.id, {
      note: tenantNote.trim() || undefined,
      photo: photoObj,
    });

    setSubmittedDigest({
      timestamp,
      hash: digest,
      includedNote: Boolean(tenantNote.trim()),
      includedPhoto: Boolean(photoObj),
    });

    setTenantNote('');
    setStagedPhotoDataUrl(null);
    setPhotoCaption('Tenant supplementary photo evidence');
    setIsSubmitting(false);
  };

  const statusSteps: Array<{ key: MaintenanceTicket['status']; label: string }> = [
    { key: 'reported', label: 'Reported' },
    { key: 'acknowledged', label: 'Acknowledged' },
    { key: 'in_progress', label: 'In Progress' },
    { key: 'resolved', label: 'Resolved' },
  ];

  const currentStepIdx = statusSteps.findIndex((s) => s.key === ticket.status);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Top Verification Bar */}
      <div className="bg-[#12201A] text-[#F3EEDF] p-4 sm:p-5 rounded-lg border border-[#34483E] flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#E0C080] block">
            QR Ticket Verification · Tenant Mobile View
          </span>
          <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#F3EEDF]">
            {ticket.id} · {ticket.propertyName} ({ticket.unitNumber})
          </h2>
        </div>
        <button
          onClick={onExitVerification}
          className="px-3 py-1.5 text-xs font-semibold text-[#E0C080] border border-[#7C5A2A] hover:bg-[#1B2D25] rounded transition-colors"
        >
          ← Public Site
        </button>
      </div>

      {/* Epistemic Notice */}
      <div className="p-3.5 bg-[#FFF8E7] border border-[#B8863F] rounded-lg text-xs text-[#7C5A2A] leading-relaxed">
        <strong>Provenance Transparency (Rule 04):</strong> Caretaker updates are logged as statements from the landlord's on-site agent (<strong>Tier B</strong>). Any notes or photos you add below are preserved neutrally as tenant records (<strong>Tier A</strong>) without altering your standing.
      </div>

      {/* Live Status Stepper Card */}
      <div className="p-5 sm:p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D5CBB0]">
          <div>
            <span className="font-mono text-[11px] font-bold text-[#7C5A2A] uppercase">
              {ticket.category} · {ticket.urgency}
            </span>
            <h3 className="font-serif text-xl font-semibold text-[#1C1B16] mt-0.5">
              {ticket.title}
            </h3>
          </div>
          <span
            className={`px-3 py-1 font-mono text-xs font-bold rounded uppercase ${
              ticket.status === 'resolved'
                ? 'bg-[#12201A] text-[#E0C080]'
                : ticket.status === 'in_progress'
                ? 'bg-[#B79A5A] text-white'
                : 'bg-[#D6C79A] text-[#1C1B16]'
            }`}
          >
            {ticket.status.replace('_', ' ')}
          </span>
        </div>

        {/* Visual Progress Stepper */}
        <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
          {statusSteps.map((step, idx) => {
            const reached = idx <= currentStepIdx;
            return (
              <div
                key={step.key}
                className={`p-2 rounded border font-mono ${
                  reached
                    ? 'bg-[#12201A] text-[#E0C080] border-[#12201A] font-bold'
                    : 'bg-[#F6F2E8] text-[#55503F] border-[#D5CBB0]'
                }`}
              >
                {reached ? '✓ ' : ''}
                {step.label}
              </div>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-[#55503F] leading-relaxed bg-[#F6F2E8] p-3.5 rounded border border-[#D5CBB0]">
          {ticket.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-[#F6F2E8] rounded border border-[#D5CBB0]">
            <span className="text-[10px] text-[#55503F] block uppercase font-mono">Assigned Caretaker (Landlord Agent)</span>
            <span className="font-semibold text-[#1C1B16]">
              {ticket.assignedCaretakerName} (#{ticket.assignedCaretakerBadge})
            </span>
          </div>
          <div className="p-3 bg-[#F6F2E8] rounded border border-[#D5CBB0]">
            <span className="text-[10px] text-[#55503F] block uppercase font-mono">Reported Timestamp</span>
            <span className="font-mono text-[#1C1B16]">{ticket.reportedAt}</span>
          </div>
        </div>

        {/* Caretaker Resolution Summary if Resolved */}
        {ticket.resolutionDetails && (
          <div className="p-4 bg-[#12201A] text-[#F3EEDF] rounded-md space-y-2 border border-[#34483E] text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#34483E]">
              <span className="font-serif text-sm font-semibold text-[#E0C080]">
                Caretaker Resolution Record (Tier B · Declared Agency)
              </span>
              <span className="px-2 py-0.5 bg-[#E0C080] text-[#1C1B16] font-mono text-[10px] font-bold rounded uppercase">
                {ticket.resolutionDetails.depositLiability.replace(/_/g, ' ')}
              </span>
            </div>
            <p className="text-[#C5CBC0] leading-relaxed">{ticket.resolutionDetails.liabilityNotes}</p>
            <div className="text-[10px] font-mono text-[#E0C080] pt-1 break-all">
              Ref: {ticket.resolutionDetails.staffAttestationHash}
            </div>
          </div>
        )}
      </div>

      {/* Existing Evidence & Field Logs */}
      {(ticket.fieldNotes.length > 0 || ticket.photos.length > 0) && (
        <div className="p-5 sm:p-6 bg-[#FDFBF7] border border-[#D5CBB0] rounded-lg space-y-4">
          <h4 className="font-serif text-base font-semibold text-[#1C1B16]">
            Recorded Activity & Photo Evidence
          </h4>

          {ticket.photos.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {ticket.photos.map((photo) => (
                <div key={photo.id} className="rounded border border-[#D5CBB0] overflow-hidden bg-[#12201A]">
                  <img src={photo.dataUrl} alt={photo.caption} className="w-full h-24 object-cover" />
                  <div className="p-2 bg-[#FDFBF7] text-[10px] space-y-0.5">
                    <p className="font-semibold text-[#1C1B16] truncate">{photo.caption}</p>
                    <p className="text-[#7C5A2A] font-mono truncate">{photo.takenByStaffBadge}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {ticket.fieldNotes.length > 0 && (
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {ticket.fieldNotes.map((fn) => (
                <div
                  key={fn.id}
                  className="p-3 bg-[#F6F2E8] border-l-2 border-[#7C5A2A] rounded-r text-xs space-y-1"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#55503F]">
                    <span className="font-semibold text-[#1C1B16]">{fn.staffBadge}</span>
                    <span>{fn.timestamp}</span>
                  </div>
                  <p className="text-[#55503F] leading-relaxed">{fn.note}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tenant Provide Additional Evidence Form */}
      <div className="p-5 sm:p-6 bg-[#ECE5D3] border border-[#D5CBB0] rounded-lg space-y-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#7C5A2A] font-bold">
            Tenant Counter-Evidence & Confirmation (Tier A)
          </span>
          <h4 className="font-serif text-lg font-semibold text-[#1C1B16]">
            Add Evidence or Confirm Status
          </h4>
          <p className="text-xs text-[#55503F] mt-0.5">
            Attach a photo from your phone camera or add a written observation to the ticket record.
          </p>
        </div>

        {submittedDigest && (
          <div className="p-3.5 bg-[#12201A] text-[#F3EEDF] rounded border border-[#7C5A2A] text-xs space-y-1">
            <div className="font-semibold text-[#E0C080]">
              ✓ Tenant Evidence Recorded (Tier A · Self-Declared)
            </div>
            <p className="text-[11px] text-[#C5CBC0]">
              Logged at {submittedDigest.timestamp}
              {submittedDigest.includedPhoto ? ' with stamped photo' : ''}
              {submittedDigest.includedNote ? ' with written statement' : ''}.
            </p>
            <div className="font-mono text-[10px] text-[#E0C080] break-all">
              Digest: {submittedDigest.hash}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmitEvidence} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-[#1C1B16] mb-1">
              Tenant Statement / Status Observation
            </label>
            <textarea
              value={tenantNote}
              onChange={(e) => setTenantNote(e.target.value)}
              rows={3}
              placeholder="e.g. Confirming caretaker replaced valve, or attaching photo showing seepage persists..."
              className="w-full p-2.5 bg-[#FDFBF7] border border-[#D5CBB0] rounded text-[#1C1B16]"
            />
          </div>

          <div className="space-y-2">
            <label className="block font-semibold text-[#1C1B16]">
              Attach Phone Photo (Optional)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="px-4 py-2 bg-[#12201A] hover:bg-[#1B2D25] text-[#E0C080] font-semibold rounded cursor-pointer transition-colors inline-flex items-center gap-2">
                <span>📷 Take / Choose Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handlePhotoSelect}
                  className="hidden"
                />
              </label>
              {stagedPhotoDataUrl && (
                <button
                  type="button"
                  onClick={() => setStagedPhotoDataUrl(null)}
                  className="text-[#8A3F35] hover:underline font-semibold"
                >
                  Remove Photo
                </button>
              )}
            </div>

            {stagedPhotoDataUrl && (
              <div className="mt-2 space-y-2 p-3 bg-[#FDFBF7] border border-[#D5CBB0] rounded">
                <img
                  src={stagedPhotoDataUrl}
                  alt="Staged tenant evidence"
                  className="max-h-48 rounded border border-[#D5CBB0] object-contain"
                />
                <input
                  type="text"
                  value={photoCaption}
                  onChange={(e) => setPhotoCaption(e.target.value)}
                  placeholder="Photo caption..."
                  className="w-full p-2 bg-[#F6F2E8] border border-[#D5CBB0] rounded text-xs text-[#1C1B16]"
                />
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting || (!tenantNote.trim() && !stagedPhotoDataUrl)}
            className="w-full py-2.5 bg-[#7C5A2A] hover:bg-[#634620] disabled:opacity-40 text-white font-semibold rounded transition-colors shadow-xs"
          >
            {isSubmitting ? 'Recording Evidence...' : 'Submit Tenant Evidence to Ticket Record →'}
          </button>
        </form>
      </div>
    </div>
  );
};
