import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_PREFS } from '../data/constants';
import {
  authApi,
  settingsApi,
  clearStoredToken,
  getStoredToken,
  setStoredToken,
} from '../services/api';

export function useAuth(onNotify) {
  const [user, setUser] = useState(null);
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [readIds, setReadIds] = useState([]);
  const [authLoading, setAuthLoading] = useState(() => Boolean(getStoredToken()));

  const applyAuthenticatedUser = useCallback((userData) => {
    setUser({
      id: userData.id,
      name: userData.name,
      email: userData.email,
    });
    setPrefs(userData.prefs ? { ...DEFAULT_PREFS, ...userData.prefs } : DEFAULT_PREFS);
    if (Array.isArray(userData.read_notification_ids)) {
      setReadIds(userData.read_notification_ids);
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
        setReadIds([]);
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
      setReadIds([]);
    }
  }, []);

  const handleUnauthorized = useCallback(() => {
    clearStoredToken();
    setUser(null);
    setPrefs(DEFAULT_PREFS);
    setReadIds([]);
    if (onNotify) onNotify('Votre session a expiré. Veuillez vous reconnecter.');
  }, [onNotify]);

  const saveSettings = async ({ user: nextUser, prefs: nextPrefs }) => {
    try {
      const res = await settingsApi.update({
        name: nextUser.name,
        email: nextUser.email,
        prefs: nextPrefs,
      });
      if (res?.user) {
        applyAuthenticatedUser(res.user);
      }
      if (onNotify) onNotify('Paramètres enregistrés avec succès.');
      return res?.user;
    } catch (err) {
      if (err?.status === 401) {
        handleUnauthorized();
      }
      throw err;
    }
  };

  return {
    user,
    prefs,
    readIds,
    setReadIds,
    authLoading,
    login,
    register,
    logout,
    handleUnauthorized,
    saveSettings,
  };
}
