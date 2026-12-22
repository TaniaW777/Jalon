import React, { useState } from 'react';
import { ExternalLink, Edit3, Trash2 } from 'lucide-react';
import { CenteredModal } from './CenteredModal';
import { FloatingInput } from './FloatingInput';
import {
  STATUS_CONFIG,
  STATUS_ORDER,
  TYPE_CONFIG,
} from '../data/constants';
import { formatDateFR, getDaysSince } from '../utils/dates';

export function ApplicationDetailModal({
  application,
  open,
  onClose,
  onChangeStatus,
  onChangeNotes,
  onBlurNotes,
  notesStatus,
  onEdit,
  onDelete,
}) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleClose = () => {
    if (deleting) return;
    if (application && onBlurNotes) {
      onBlurNotes(application.id, application.notes || '');
    }
    setConfirmingDelete(false);
    onClose();
  };

  const handleConfirmDelete = async () => {
    if (!application || deleting) return;
    setDeleting(true);
    try {
      await onDelete(application.id);
      setConfirmingDelete(false);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <CenteredModal
      open={open}
      onClose={handleClose}
      ariaLabel={
        application ? `Carnet de route : ${application.entreprise}` : 'Carnet de route'
      }
    >
      {application && (
        <div className="space-y-5">
          <div className="pr-10">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#5A67F2]">
              Carnet de route
            </p>
            <h2 className="text-2xl font-bold text-[#0F172A] mt-0.5">
              {application.entreprise}
            </h2>
            <p className="text-sm text-[#64748B]">{application.poste}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {STATUS_ORDER.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={application.statut === s}
                onClick={() => onChangeStatus(application.id, s)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-1 ${
                  application.statut === s
                    ? 'bg-[#5A67F2] text-white shadow-[0_4px_14px_rgba(90,103,242,0.22)]'
                    : 'bg-[#F8FAFC] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                }`}
              >
                {STATUS_CONFIG[s].label}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]/70 p-4 space-y-2.5 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-[#64748B]">Type de poste</span>
              <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#334155]">
                {TYPE_CONFIG[application.type || 'stage'].label}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Date d&apos;envoi</span>
              <span className="font-semibold text-[#0F172A] tabular-nums">
                {formatDateFR(application.date_envoi)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Temps écoulé</span>
              <span className="font-semibold text-[#0F172A] tabular-nums">
                {getDaysSince(application.date_envoi)} jour(s)
              </span>
            </div>
            {application.lien && (
              <div className="flex justify-between items-center pt-1">
                <span className="text-[#64748B]">Lien de l&apos;offre</span>
                <a
                  href={application.lien}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#5A67F2] hover:underline"
                >
                  Ouvrir <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <FloatingInput
              id="detail-notes"
              label="Notes"
              multiline
              value={application.notes || ''}
              onChange={(e) => onChangeNotes(application.id, e.target.value)}
              onBlur={(e) => onBlurNotes && onBlurNotes(application.id, e.target.value)}
              placeholder="Ajoutez vos notes, contacts ou prochaines étapes…"
            />
            {notesStatus?.state && notesStatus.state !== 'idle' && (
              <p
                role={notesStatus.state === 'error' ? 'alert' : 'status'}
                className={`text-[11px] font-medium px-1 ${
                  notesStatus.state === 'error'
                    ? 'text-red-600'
                    : notesStatus.state === 'saved'
                      ? 'text-[#15803D]'
                      : 'text-[#64748B]'
                }`}
              >
                {notesStatus.message}
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-[#F1F5F9]">
            {confirmingDelete ? (
              <div className="rounded-xl border border-red-200 bg-red-50/70 p-3 space-y-2.5">
                <p className="text-xs font-medium text-red-800">
                  Supprimer définitivement la candidature chez {application.entreprise} ?
                </p>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => setConfirmingDelete(false)}
                    className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-60"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={handleConfirmDelete}
                    className="rounded-lg bg-[#DC2626] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#B91C1C] disabled:opacity-65"
                  >
                    {deleting ? 'Suppression…' : 'Confirmer la suppression'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmingDelete(false);
                    onEdit(application);
                  }}
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-semibold text-[#0F172A] shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-1"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" /> Modifier
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(true)}
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-[#DC2626] py-2.5 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(220,38,38,0.18)] transition hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-1"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Supprimer
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </CenteredModal>
  );
}
