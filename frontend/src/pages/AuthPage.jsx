import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import authHeroImg from '../assets/auth-hero.png';
import { JalonLogo } from '../components/JalonLogo';
import { FloatingInput } from '../components/FloatingInput';

export function AuthPage({ onSuccess }) {
  const [mode, setMode] = useState('login');
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [form, setForm] = useState({ nom: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.email.trim() || !form.password.trim()) {
      setError('Veuillez renseigner votre adresse email et votre mot de passe.');
      return;
    }
    if (mode === 'register') {
      if (!form.nom.trim()) return setError('Veuillez indiquer votre nom.');
      if (form.password !== form.confirm) {
        return setError('Les mots de passe ne correspondent pas.');
      }
    }
    const trimmedEmail = form.email.trim();
    const fallbackName = trimmedEmail.split('@')[0]?.replace(/[._-]+/g, ' ').trim() || 'Utilisateur';
    const displayName =
      mode === 'register'
        ? form.nom.trim()
        : fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1);

    onSuccess({
      name: displayName,
      email: trimmedEmail,
    });
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-5xl rounded-[28px] bg-white p-4 sm:p-6 shadow-[0_24px_70px_-18px_rgba(15,23,42,0.1)] overflow-hidden grid md:grid-cols-2 gap-6 sm:gap-10">
        {/* Halo lavande en haut à droite */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-45 blur-3xl"
          style={{ background: '#C4B5FD' }}
        />

        {/* Panneau gauche : illustration complète */}
        <div className="relative flex items-center justify-center rounded-[24px] bg-gradient-to-b from-[#5862F9] via-[#5962F8] to-[#626CFA] overflow-hidden w-full aspect-[3/4] max-h-[420px] sm:max-h-[480px] md:aspect-auto md:max-h-none md:h-full md:min-h-[480px]">
          <img
            src={authHeroImg}
            alt="Simplifiez le suivi de vos candidatures — Suivez chaque étape de votre parcours tech jusqu'au sommet."
            className="h-full w-full object-contain object-center select-none"
          />
        </div>

        {/* Formulaire à droite */}
        <div className="relative z-10 flex flex-col justify-center px-2 sm:px-8 py-4">
          <div className="flex items-center justify-center mb-5">
            <JalonLogo className="h-12 sm:h-14 w-auto" />
          </div>

          <div className="text-center mb-6">
            <h2 className="text-2xl sm:text-[26px] font-bold text-[#0F172A]">
              {mode === 'login' ? 'Bon retour parmi nous' : 'Créer un compte'}
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              {mode === 'login'
                ? 'Connectez-vous à votre espace personnel'
                : 'Renseignez vos informations pour commencer'}
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <FloatingInput
                label="Nom"
                value={form.nom}
                onChange={(e) => setForm({ ...form, nom: e.target.value })}
                placeholder="Tania"
              />
            )}
            <FloatingInput
              label="Adresse email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="exemple@gmail.com"
            />
            <FloatingInput
              label="Mot de passe"
              type={showPwd ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••••••"
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  aria-label={showPwd ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                  className="text-[#64748B] hover:text-[#0F172A]"
                >
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
            />
            {mode === 'register' && (
              <FloatingInput
                label="Confirmer le mot de passe"
                type={showConfirmPwd ? 'text' : 'password'}
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                placeholder="••••••••••••"
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowConfirmPwd(!showConfirmPwd)}
                    aria-label={
                      showConfirmPwd
                        ? 'Masquer la confirmation du mot de passe'
                        : 'Afficher la confirmation du mot de passe'
                    }
                    className="text-[#64748B] hover:text-[#0F172A]"
                  >
                    {showConfirmPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                }
              />
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#5A67F2] py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(90,103,242,0.35)] transition hover:bg-[#4F5CE6] active:scale-[0.98]"
            >
              {mode === 'login' ? 'Se connecter' : "S'inscrire"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#64748B]">
            {mode === 'login' ? 'Pas encore de compte ? ' : 'Déjà un compte ? '}
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setError('');
              }}
              className="font-semibold text-[#5A67F2] hover:underline"
            >
              {mode === 'login' ? "S'inscrire" : 'Se connecter'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
