import { useState } from 'react';
import { daysAgoISO, TODAY_ISO } from '../utils/dates';

const isValidHttpUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

const createEmptyForm = () => ({
  entreprise: '',
  poste: '',
  type: 'stage',
  lien: '',
  date_envoi: daysAgoISO(0),
  statut: 'envoyee',
  notes: '',
});

export function useApplicationForm(onSaveApplication) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(createEmptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const openCreate = () => {
    setEditing(null);
    setForm(createEmptyForm());
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (app) => {
    setEditing(app);
    setForm({
      entreprise: app.entreprise,
      poste: app.poste,
      type: app.type || 'stage',
      lien: app.lien || '',
      date_envoi: app.date_envoi,
      statut: app.statut,
      notes: app.notes || '',
    });
    setFormError('');
    setModalOpen(true);
  };

  const closeModal = () => {
    if (submitting) return;
    setFormError('');
    setModalOpen(false);
  };

  const updateForm = (nextForm) => {
    setForm(nextForm);
    if (formError) setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!form.entreprise.trim() || !form.poste.trim() || !form.date_envoi) {
      setFormError('Veuillez renseigner les champs obligatoires.');
      return;
    }

    if (form.date_envoi > TODAY_ISO) {
      setFormError("La date d'envoi ne peut pas être dans le futur.");
      return;
    }

    const trimmedLien = form.lien?.trim() || '';
    if (trimmedLien && !isValidHttpUrl(trimmedLien)) {
      setFormError("Le lien de l'offre doit commencer par http:// ou https://.");
      return;
    }

    setSubmitting(true);
    setFormError('');
    try {
      await onSaveApplication(form, editing);
      setModalOpen(false);
    } catch (err) {
      setFormError(err?.message || "Impossible d'enregistrer cette candidature.");
    } finally {
      setSubmitting(false);
    }
  };

  return {
    modalOpen,
    editing,
    form,
    setForm: updateForm,
    submitting,
    formError,
    openCreate,
    openEdit,
    closeModal,
    handleSubmit,
  };
}
