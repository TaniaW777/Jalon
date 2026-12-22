import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { getStoredToken, setStoredToken } from '../services/api';

describe('Session expiration (401) and network retry flow', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns to AuthPage with a clear message when stored token is rejected with 401 on startup', async () => {
    setStoredToken('expired-token');

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 401,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({
          code: 'UNAUTHENTICATED',
          message: 'Authentification requise. Veuillez vous connecter.',
        }),
      })
    );

    render(<App />);

    expect(
      await screen.findByText('Votre session a expiré. Veuillez vous reconnecter.')
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Se connecter' })).toBeInTheDocument();
    expect(getStoredToken()).toBeNull();
  });

  it('returns to AuthPage with a clear message when an active session receives 401 from /applications', async () => {
    setStoredToken('valid-then-expired');

    const mockFetch = vi.fn((url) => {
      if (String(url).endsWith('/auth/me')) {
        return Promise.resolve({
          ok: true,
          status: 200,
          headers: new Headers({ 'content-type': 'application/json' }),
          json: async () => ({
            user: {
              id: 1,
              name: 'Tania',
              email: 'tania@jalon.fr',
              prefs: {
                followUpDays: 7,
                alertFollowUp: true,
                alertInterview: true,
                density: 'comfortable',
                cardGlow: true,
              },
              read_notification_ids: [],
            },
          }),
        });
      }

      return Promise.resolve({
        ok: false,
        status: 401,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({
          code: 'UNAUTHENTICATED',
          message: 'Authentification requise.',
        }),
      });
    });

    vi.stubGlobal('fetch', mockFetch);

    render(<App />);

    expect(
      await screen.findByText('Votre session a expiré. Veuillez vous reconnecter.')
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Se connecter' })).toBeInTheDocument();
    expect(getStoredToken()).toBeNull();
  });

  it('displays error banner and reloads applications when clicking Réessayer', async () => {
    const user = userEvent.setup();
    setStoredToken('valid-token');
    let appCalls = 0;

    vi.stubGlobal(
      'fetch',
      vi.fn((url) => {
        if (String(url).endsWith('/auth/me')) {
          return Promise.resolve({
            ok: true,
            status: 200,
            headers: new Headers({ 'content-type': 'application/json' }),
            json: async () => ({
              user: { id: 1, name: 'Tania', email: 'tania@jalon.fr' },
            }),
          });
        }

        appCalls += 1;
        if (appCalls === 1) {
          return Promise.reject(new TypeError('Network down'));
        }

        return Promise.resolve({
          ok: true,
          status: 200,
          headers: new Headers({ 'content-type': 'application/json' }),
          json: async () => ({
            data: [
              {
                id: 1,
                entreprise: 'Atelier Kora',
                poste: 'Développeur React',
                type: 'stage',
                lien: null,
                date_envoi: '2026-12-20',
                statut: 'envoyee',
                notes: '',
              },
            ],
          }),
        });
      })
    );

    render(<App />);

    expect(
      await screen.findByText(/Impossible de contacter le serveur/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Réessayer' }));

    expect(await screen.findByText('Atelier Kora')).toBeInTheDocument();
  });
});
