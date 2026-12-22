import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ApplicationDetailModal } from './ApplicationDetailModal';

describe('components/ApplicationDetailModal', () => {
  const app = {
    id: 10,
    entreprise: 'NovaTech Labs',
    poste: 'Full Stack Laravel / React',
    type: 'emploi',
    lien: 'https://novatech.example/careers',
    date_envoi: '2026-12-18',
    statut: 'entretien',
    notes: 'Note initiale',
  };

  it('triggers onChangeNotes, onBlurNotes, status change, and displays saved status', async () => {
    const user = userEvent.setup();
    const onChangeNotes = vi.fn();
    const onBlurNotes = vi.fn();
    const onChangeStatus = vi.fn();

    render(
      <ApplicationDetailModal
        application={app}
        open
        onClose={vi.fn()}
        onChangeStatus={onChangeStatus}
        onChangeNotes={onChangeNotes}
        onBlurNotes={onBlurNotes}
        notesStatus={{ state: 'saved', message: 'Enregistré' }}
        onEdit={vi.fn()}
        onDelete={vi.fn()}
      />
    );

    expect(screen.getByText('Enregistré')).toBeInTheDocument();

    const textarea = screen.getByLabelText('Notes');
    await user.type(textarea, '!');
    expect(onChangeNotes).toHaveBeenCalled();

    await user.tab();
    expect(onBlurNotes).toHaveBeenCalledWith(10, 'Note initiale');

    await user.click(screen.getByRole('button', { name: 'Acceptée' }));
    expect(onChangeStatus).toHaveBeenCalledWith(10, 'acceptee');
  });
});
