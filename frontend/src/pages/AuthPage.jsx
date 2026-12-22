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
    onSuccess({
      name: mode === 'register' ? form.nom.trim() : 'Tania',
      email: form.email.trim(),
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

            {mode === 'login' && (
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-xs font-medium text-[#64748B] hover:text-[#5A67F2]"
                >
                  Mot de passe oublié ?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#5A67F2] py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(90,103,242,0.35)] transition hover:bg-[#4F5CE6] active:scale-[0.98]"
            >
              {mode === 'login' ? 'Se connecter' : "S'inscrire"}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-[#94A3B8]">
            <div className="h-px flex-1 bg-[#E2E8F0]" />
            <span>ou se connecter avec</span>
            <div className="h-px flex-1 bg-[#E2E8F0]" />
          </div>

          {/* Boutons ronds Google et Facebook */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onSuccess({ name: 'Tania', email: 'tania@jalon.fr' })}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-white shadow-[0_4px_12px_rgba(15,23,42,0.06)] transition hover:scale-105 hover:shadow-md"
              aria-label="Se connecter avec Google"
              title="Google"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onSuccess({ name: 'Tania', email: 'tania@jalon.fr' })}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-white shadow-[0_4px_12px_rgba(15,23,42,0.06)] transition hover:scale-105 hover:shadow-md"
              aria-label="Se connecter avec Facebook"
              title="Facebook"
            >
              <svg className="h-[22px] w-[22px]" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#1877F2"
                  d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"
                />
              </svg>
            </button>
          </div>

          <p className="mt-5 text-center text-xs text-[#64748B]">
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
