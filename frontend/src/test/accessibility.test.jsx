import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CenteredModal } from '../components/CenteredModal';
import { ApplicationRow } from '../components/ApplicationRow';
import { Sidebar } from '../components/Sidebar';
import { KanbanColumn } from '../components/KanbanColumn';

describe('Accessibility (keyboard navigation and ARIA)', () => {
  it('traps focus in CenteredModal, closes on Escape, and locks body scroll', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    const { rerender } = render(
      <CenteredModal open onClose={onClose} ariaLabel="Fenêtre test">
        <button type="button">Action 1</button>
        <button type="button">Action 2</button>
      </CenteredModal>
    );

    expect(screen.getByRole('dialog', { name: 'Fenêtre test' })).toHaveAttribute(
      'aria-modal',
      'true'
    );
    expect(document.body.style.overflow).toBe('hidden');

    // Close button is focused first; Tab cycles through Action 1 -> Action 2 -> back to Close
    expect(screen.getByRole('button', { name: 'Fermer' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Action 1' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Action 2' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Fermer' })).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);

    rerender(
      <CenteredModal open={false} onClose={onClose} ariaLabel="Fenêtre test">
        <button type="button">Action 1</button>
      </CenteredModal>
    );
    expect(document.body.style.overflow).toBe('');
  });

  it('activates ApplicationRow with Enter and Space keys', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const app = {
      id: 1,
      entreprise: 'Atelier Kora',
      poste: 'React',
      type: 'stage',
      date_envoi: '2026-12-10',
      statut: 'envoyee',
      lien: 'https://atelierkora.com',
    };

    render(
      <table>
        <tbody>
          <ApplicationRow app={app} followUpDays={7} onSelect={onSelect} />
        </tbody>
      </table>
    );

    const row = screen.getByRole('row', { name: /Atelier Kora/i });
    row.focus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onSelect).toHaveBeenCalledTimes(2);
  });

  it('exposes aria-current on active navigation item in Sidebar and keyboard move buttons in KanbanColumn', async () => {
    const user = userEvent.setup();
    const onMoveStatus = vi.fn();

    render(
      <>
        <Sidebar
          page="kanban"
          onSelectPage={vi.fn()}
          followUpsCount={2}
          typeFilter="all"
          typeCounts={{ stage: 2, alternance: 1, emploi: 3 }}
          onSelectType={vi.fn()}
          user={{ name: 'Tania', email: 'tania@jalon.fr' }}
          onLogout={vi.fn()}
        />
        <KanbanColumn
          status="envoyee"
          applications={[
            {
              id: 5,
              entreprise: 'Lumina Studio',
              poste: 'UI Engineer',
              date_envoi: '2026-12-20',
              statut: 'envoyee',
            },
          ]}
          followUpDays={7}
          onDragStartApp={vi.fn()}
          onDropStatus={vi.fn()}
          onMoveStatus={onMoveStatus}
          onSelectApp={vi.fn()}
        />
      </>
    );

    expect(screen.getByRole('navigation', { name: 'Navigation principale' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Colonnes (Kanban)' })).toHaveAttribute(
      'aria-current',
      'page'
    );

    const moveBtn = screen.getByRole('button', {
      name: 'Déplacer Lumina Studio vers Entretien',
    });
    await user.click(moveBtn);
    expect(onMoveStatus).toHaveBeenCalledWith(5, 'entretien');
  });
});
