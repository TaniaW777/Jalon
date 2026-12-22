import { useState } from 'react';
import { DEFAULT_PREFS } from '../data/constants';

export function useAuth(onNotify) {
  const [user, setUser] = useState(null);
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);

  const login = (nextUser) => {
    setUser(nextUser);
  };

  const logout = () => {
    setUser(null);
  };

  const saveSettings = ({ user: nextUser, prefs: nextPrefs }) => {
    setUser(nextUser);
    setPrefs(nextPrefs);
    if (onNotify) onNotify('Paramètres enregistrés avec succès.');
  };

  return {
    user,
    prefs,
    login,
    logout,
    saveSettings,
  };
}
