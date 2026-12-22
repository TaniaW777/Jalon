import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_PREFS } from '../data/constants';
import {
  authApi,
  clearStoredToken,
  getStoredToken,
  setStoredToken,
} from '../services/api';

export function useAuth(onNotify) {
  const [user, setUser] = useState(null);
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [authLoading, setAuthLoading] = useState(() => Boolean(getStoredToken()));

  const applyAuthenticatedUser = useCallback((userData) => {
    setUser({
      id: userData.id,
      name: userData.name,
      email: userData.email,
    });
    if (userData.prefs) {
      setPrefs({ ...DEFAULT_PREFS, ...userData.prefs });
    }
  }, []);

  useEffect(() => {
    if (!getStoredToken()) return;
    let cancelled = false;

    authApi
      .me()
      .then((res) => {
        if (cancelled) return;
        if (res?.user) {
          applyAuthenticatedUser(res.user);
        } else {
          clearStoredToken();
        }
      })
      .catch(() => {
        if (cancelled) return;
        clearStoredToken();
        setUser(null);
      })
      .finally(() => {
        if (!cancelled) setAuthLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [applyAuthenticatedUser]);

  const login = async (credentials) => {
    const res = await authApi.login(credentials);
    setStoredToken(res.token);
    applyAuthenticatedUser(res.user);
    return res.user;
  };

  const register = async (payload) => {
    const res = await authApi.register(payload);
    setStoredToken(res.token);
    applyAuthenticatedUser(res.user);
    return res.user;
  };

  const logout = useCallback(async () => {
    try {
      if (getStoredToken()) {
        await authApi.logout();
      }
    } catch {
      // Ignore network/401 errors during logout
    } finally {
      clearStoredToken();
      setUser(null);
      setPrefs(DEFAULT_PREFS);
    }
  }, []);

  const handleUnauthorized = useCallback(() => {
    clearStoredToken();
    setUser(null);
    setPrefs(DEFAULT_PREFS);
    if (onNotify) onNotify('Votre session a expiré. Veuillez vous reconnecter.');
  }, [onNotify]);

  const saveSettings = ({ user: nextUser, prefs: nextPrefs }) => {
    setUser((prev) => (prev ? { ...prev, ...nextUser } : nextUser));
    setPrefs(nextPrefs);
    if (onNotify) onNotify('Paramètres enregistrés avec succès.');
  };

  return {
    user,
    prefs,
    authLoading,
    login,
    register,
    logout,
    handleUnauthorized,
    saveSettings,
  };
}
