import { useState } from 'react';
import { daysAgoISO } from '../utils/dates';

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
