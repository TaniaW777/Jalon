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

  const openCreate = () => {
    setEditing(null);
    setForm(createEmptyForm());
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
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.entreprise.trim() || !form.poste.trim() || !form.date_envoi) return;
    onSaveApplication(form, editing);
    setModalOpen(false);
  };

  return {
    modalOpen,
    editing,
    form,
    setForm,
    openCreate,
    openEdit,
    closeModal,
    handleSubmit,
  };
}
