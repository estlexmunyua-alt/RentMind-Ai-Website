import { DepositLiabilityClassification, MaintenanceTicket } from '../types/rentalmind';

export interface TicketQrSnapshot {
  id: string;
  propertyId: string;
  propertyName: string;
  unitNumber: string;
  category: MaintenanceTicket['category'];
  title: string;
  description: string;
  urgency: MaintenanceTicket['urgency'];
  status: MaintenanceTicket['status'];
  reportedAt: string;
  assignedCaretakerBadge: string;
  assignedCaretakerName: string;
  resolvedAt?: string;
  depositLiability?: DepositLiabilityClassification;
  liabilityNotes?: string;
  staffAttestationHash?: string;
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function buildTicketVerificationUrl(ticket: MaintenanceTicket): string {
  const snapshot: TicketQrSnapshot = {
    id: ticket.id,
    propertyId: ticket.propertyId,
    propertyName: ticket.propertyName,
    unitNumber: ticket.unitNumber,
    category: ticket.category,
    title: ticket.title,
    description: ticket.description.slice(0, 220),
    urgency: ticket.urgency,
    status: ticket.status,
    reportedAt: ticket.reportedAt,
    assignedCaretakerBadge: ticket.assignedCaretakerBadge,
    assignedCaretakerName: ticket.assignedCaretakerName,
    ...(ticket.resolutionDetails
      ? {
          resolvedAt: ticket.resolutionDetails.completedAt,
          depositLiability: ticket.resolutionDetails.depositLiability,
          liabilityNotes: ticket.resolutionDetails.liabilityNotes.slice(0, 160),
          staffAttestationHash: ticket.resolutionDetails.staffAttestationHash,
        }
      : {}),
  };

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const encoded = toBase64Url(JSON.stringify(snapshot));
  return `${origin}/?verifyTicket=${encodeURIComponent(ticket.id)}&s=${encoded}`;
}

export function parseTicketVerificationFromUrl(search: string): {
  ticketId: string | null;
  snapshot: MaintenanceTicket | null;
} {
  const params = new URLSearchParams(search);
  const ticketId = params.get('verifyTicket');
  const encoded = params.get('s');

  if (!ticketId) {
    return { ticketId: null, snapshot: null };
  }

  if (!encoded) {
    return { ticketId, snapshot: null };
  }

  try {
    const parsed = JSON.parse(fromBase64Url(encoded)) as TicketQrSnapshot;
    const reconstructed: MaintenanceTicket = {
      id: parsed.id || ticketId,
      propertyId: parsed.propertyId || 'c1',
      propertyName: parsed.propertyName || 'Assigned Property',
      unitNumber: parsed.unitNumber || 'Unit',
      category: parsed.category || 'Plumbing & Water',
      title: parsed.title || 'Maintenance Ticket',
      description: parsed.description || '',
      urgency: parsed.urgency || 'urgent',
      status: parsed.status || 'reported',
      reportedAt: parsed.reportedAt || '',
      tenantContactPhone: 'Protected via QR verification',
      assignedCaretakerBadge: parsed.assignedCaretakerBadge || 'CT-804',
      assignedCaretakerName: parsed.assignedCaretakerName || 'Estate Caretaker',
      fieldNotes: [],
      photos: [],
      ...(parsed.depositLiability
        ? {
            resolutionDetails: {
              summary: parsed.liabilityNotes || 'On-site inspection recorded.',
              actionTaken: 'Recorded via caretaker field terminal.',
              laborHours: 1,
              depositLiability: parsed.depositLiability,
              liabilityNotes: parsed.liabilityNotes || '',
              staffAttestationHash: parsed.staffAttestationHash || '',
              completedAt: parsed.resolvedAt || '',
            },
          }
        : {}),
    };
    return { ticketId, snapshot: reconstructed };
  } catch {
    return { ticketId, snapshot: null };
  }
}
