import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ApplicationsFilters } from './ApplicationsFilters';

describe('components/ApplicationsFilters', () => {
  it('updates search, status filter, and resets active type filter', async () => {
    const user = userEvent.setup();
    const onSearchChange = vi.fn();
    const onStatusFilterChange = vi.fn();
    const onResetTypeFilter = vi.fn();

    render(
      <ApplicationsFilters
        appsCount={6}
        counts={{ envoyee: 3, entretien: 1, acceptee: 1, refusee: 1 }}
        search=""
        onSearchChange={onSearchChange}
        statusFilter="all"
        onStatusFilterChange={onStatusFilterChange}
        typeFilter="alternance"
        onResetTypeFilter={onResetTypeFilter}
      />
    );

    await user.type(screen.getByPlaceholderText('Rechercher une entreprise, un poste…'), 'Kora');
    expect(onSearchChange).toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: 'Entretien (1)' }));
    expect(onStatusFilterChange).toHaveBeenCalledWith('entretien');

    await user.click(screen.getByRole('button', { name: 'Réinitialiser le filtre Alternance' }));
    expect(onResetTypeFilter).toHaveBeenCalled();
  });
});
