import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthPage } from './AuthPage';

describe('pages/AuthPage', () => {
  it('validates login fields in French before calling onLogin', async () => {
    const user = userEvent.setup();
    const onLogin = vi.fn();

    render(<AuthPage onLogin={onLogin} onRegister={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: 'Se connecter' }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Veuillez renseigner votre adresse email.'
    );
    expect(onLogin).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText('Adresse email'), 'mauvais-email');
    await user.type(screen.getByLabelText('Mot de passe'), 'password123');
    await user.click(screen.getByRole('button', { name: 'Se connecter' }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Veuillez saisir une adresse email valide.'
    );
  });

  it('enforces 8-character minimum password on registration and displays server errors', async () => {
    const user = userEvent.setup();
    const onRegister = vi.fn().mockRejectedValue(new Error('Cette adresse email est déjà utilisée.'));

    render(<AuthPage onLogin={vi.fn()} onRegister={onRegister} />);

    await user.click(screen.getByRole('button', { name: "S'inscrire" }));
    await user.type(screen.getByLabelText('Nom'), 'Tania');
    await user.type(screen.getByLabelText('Adresse email'), 'tania@jalon.fr');
    await user.type(screen.getByLabelText('Mot de passe'), '1234567');
    await user.type(screen.getByLabelText('Confirmer le mot de passe'), '1234567');
    await user.click(screen.getByRole('button', { name: "S'inscrire" }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Le mot de passe doit contenir au moins 8 caractères.'
    );
    expect(onRegister).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText('Mot de passe'), '8');
    await user.type(screen.getByLabelText('Confirmer le mot de passe'), '8');
    await user.click(screen.getByRole('button', { name: "S'inscrire" }));

    expect(onRegister).toHaveBeenCalledWith({
      name: 'Tania',
      email: 'tania@jalon.fr',
      password: '12345678',
      password_confirmation: '12345678',
    });
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Cette adresse email est déjà utilisée.'
    );
  });
});
