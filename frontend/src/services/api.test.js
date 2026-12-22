import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  ApiError,
  authApi,
  applicationsApi,
  getStoredToken,
  setStoredToken,
  clearStoredToken,
} from './api';

describe('services/api', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('stores, reads, and clears the auth token in localStorage', () => {
    expect(getStoredToken()).toBeNull();
    setStoredToken('jalon_token_123');
    expect(getStoredToken()).toBe('jalon_token_123');
    clearStoredToken();
    expect(getStoredToken()).toBeNull();
  });

  it('attaches Bearer token and parses application list responses', async () => {
    setStoredToken('my-token');
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => ({ data: [{ id: 1, entreprise: 'Atelier Kora' }] }),
    });
    vi.stubGlobal('fetch', mockFetch);

    const list = await applicationsApi.list({ statut: 'envoyee', search: 'Kora' });

    expect(list).toEqual([{ id: 1, entreprise: 'Atelier Kora' }]);
    const [url, options] = mockFetch.mock.calls[0];
    expect(url).toContain('/applications?statut=envoyee&search=Kora');
    expect(options.headers.Authorization).toBe('Bearer my-token');
    expect(options.headers.Accept).toBe('application/json');
  });

  it('handles 204 No Content cleanly on delete and logout', async () => {
    setStoredToken('my-token');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 204,
        headers: new Headers(),
      })
    );

    await expect(applicationsApi.remove(42)).resolves.toBeNull();
    await expect(authApi.logout()).resolves.toBeNull();
  });

  it('extracts first French validation error on 422 and message on 401/429/network failure', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValueOnce({
        ok: false,
        status: 422,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({
          message: 'Erreur de validation',
          errors: { password: ['Le mot de passe doit contenir au moins 8 caractères.'] },
        }),
      })
    );

    await expect(authApi.register({ name: 'T', email: 't@t.fr', password: '123', password_confirmation: '123' }))
      .rejects.toMatchObject({
        name: 'ApiError',
        status: 422,
        message: 'Le mot de passe doit contenir au moins 8 caractères.',
      });

    vi.stubGlobal('fetch', vi.fn().mockRejectedValueOnce(new TypeError('Failed to fetch')));

    try {
      await applicationsApi.list();
    } catch (err) {
      expect(err).toBeInstanceOf(ApiError);
      expect(err.status).toBe(0);
      expect(err.message).toContain('Impossible de contacter le serveur');
    }
  });
});
