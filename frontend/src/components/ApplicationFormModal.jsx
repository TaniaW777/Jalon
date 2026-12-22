import React from 'react';
import { CenteredModal } from './CenteredModal';
import { FloatingInput } from './FloatingInput';
import { TODAY_ISO } from '../utils/dates';
import {
  STATUS_CONFIG,
  STATUS_ORDER,
  TYPE_CONFIG,
  TYPE_ORDER,
} from '../data/constants';

export function ApplicationFormModal({
  open,
  editing,
  form,
  onChangeForm,
  submitting = false,
  error = '',
  onClose,
  onSubmit,
}) {
  return (
    <CenteredModal
      open={open}
      onClose={onClose}
      ariaLabel={editing ? "Modifier l'expédition" : 'Nouvelle candidature'}
    >
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <div className="pr-10">
          <h2 className="text-xl font-bold text-[#0F172A]">
            {editing ? "Modifier l'expédition" : 'Nouvelle candidature'}
          </h2>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700"
          >
            {error}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <FloatingInput
            id="modal-entreprise"
            label="Entreprise *"
            value={form.entreprise}
            onChange={(e) => onChangeForm({ ...form, entreprise: e.target.value })}
            placeholder="ex. Atelier Kora"
            required
          />
          <FloatingInput
            id="modal-date-envoi"
            label="Date d'envoi *"
            type="date"
            max={TODAY_ISO}
            value={form.date_envoi}
            onChange={(e) => onChangeForm({ ...form, date_envoi: e.target.value })}
            required
          />
        </div>

        <FloatingInput
          id="modal-poste"
          label="Poste *"
          value={form.poste}
          onChange={(e) => onChangeForm({ ...form, poste: e.target.value })}
          placeholder="ex. Développeur Front-End React — Stage"
          required
        />

        <div className="relative pt-2.5">
          <span className="absolute left-3 top-0 z-10 bg-white px-1.5 text-[11px] font-semibold text-[#1E293B]">
            Type de poste *
          </span>
          <div
            role="group"
            aria-label="Type de poste"
            className="grid grid-cols-3 gap-2 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
          >
            {TYPE_ORDER.map((typeKey) => {
              const cfg = TYPE_CONFIG[typeKey];
              const Icon = cfg.icon;
              const active = form.type === typeKey;
              return (
                <button
                  key={typeKey}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeForm({ ...form, type: typeKey })}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-1 ${
                    active
                      ? 'bg-[#5A67F2] text-white shadow-[0_4px_14px_rgba(90,103,242,0.22)]'
                      : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{cfg.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FloatingInput
            id="modal-lien"
            label="Lien de l'offre"
            type="url"
            value={form.lien}
            onChange={(e) => onChangeForm({ ...form, lien: e.target.value })}
            placeholder="https://..."
          />
          <div className="relative pt-2.5">
            <label
              htmlFor="modal-statut"
              className="absolute left-3 top-0 z-10 bg-white px-1.5 text-[11px] font-semibold text-[#1E293B]"
            >
              Statut *
            </label>
            <select
              id="modal-statut"
              value={form.statut}
              onChange={(e) => onChangeForm({ ...form, statut: e.target.value })}
              className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-sm shadow-[0_2px_10px_rgba(15,23,42,0.03)] outline-none transition hover:border-[#CBD5E1] focus:border-[#5A67F2] focus:shadow-[0_4px_16px_rgba(90,103,242,0.12)]"
            >
              {STATUS_ORDER.map((s) => (
                <option key={s} value={s}>
                  {STATUS_CONFIG[s].label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <FloatingInput
          id="modal-notes"
          label="Notes"
          multiline
          value={form.notes}
          onChange={(e) => onChangeForm({ ...form, notes: e.target.value })}
          placeholder="Détails, contacts, prochaines étapes…"
        />

        <div className="flex justify-end gap-2.5 pt-3 border-t border-[#F1F5F9]">
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-xl px-4 py-2.5 text-xs font-semibold text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#0F172A] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-1"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-[#5A67F2] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(90,103,242,0.24)] transition hover:bg-[#4F5CE6] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-1"
          >
            {submitting ? 'Enregistrement…' : 'Enregistrer'}
          </button>
        </div>
      </form>
    </CenteredModal>
  );
}
