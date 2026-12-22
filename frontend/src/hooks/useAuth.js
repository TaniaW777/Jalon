import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_PREFS } from '../data/constants';
import {
  authApi,
  settingsApi,
  clearStoredToken,
  getStoredToken,
  setStoredToken,
} from '../services/api';

const SESSION_EXPIRED_MESSAGE = 'Votre session a expiré. Veuillez vous reconnecter.';

export function useAuth(onNotify) {
  const [user, setUser] = useState(null);
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const [readIds, setReadIds] = useState([]);
  const [authLoading, setAuthLoading] = useState(() => Boolean(getStoredToken()));
  const [sessionMessage, setSessionMessage] = useState('');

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
    setSessionMessage('');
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
      .catch((err) => {
        if (cancelled) return;
        clearStoredToken();
        setUser(null);
        setReadIds([]);
        if (err?.status === 401) {
          setSessionMessage(SESSION_EXPIRED_MESSAGE);
        }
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
      setSessionMessage('');
    }
  }, []);

  const handleUnauthorized = useCallback(() => {
    clearStoredToken();
    setUser(null);
    setPrefs(DEFAULT_PREFS);
    setReadIds([]);
    setSessionMessage(SESSION_EXPIRED_MESSAGE);
    if (onNotify) onNotify(SESSION_EXPIRED_MESSAGE);
  }, [onNotify]);

  const clearSessionMessage = useCallback(() => {
    setSessionMessage('');
  }, []);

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
    sessionMessage,
    clearSessionMessage,
    login,
    register,
    logout,
    handleUnauthorized,
    saveSettings,
  };
}
