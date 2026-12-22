import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import authHeroImg from '../assets/auth-hero.png';
import { JalonLogo } from '../components/JalonLogo';
import { FloatingInput } from '../components/FloatingInput';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthPage({ onLogin, onRegister, sessionMessage = '', onClearSessionMessage }) {
  const [mode, setMode] = useState('login');
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [form, setForm] = useState({ nom: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
    if (sessionMessage && onClearSessionMessage) onClearSessionMessage();
  };

  const handleToggleMode = () => {
    setMode((prev) => (prev === 'login' ? 'register' : 'login'));
    setForm((prev) => ({ ...prev, confirm: '' }));
    setShowPwd(false);
    setShowConfirmPwd(false);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setError('');

    const trimmedEmail = form.email.trim();
    const trimmedName = form.nom.trim();

    if (mode === 'register' && !trimmedName) {
      setError('Veuillez indiquer votre nom complet.');
      return;
    }
    if (!trimmedEmail) {
      setError('Veuillez renseigner votre adresse email.');
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError('Veuillez saisir une adresse email valide.');
      return;
    }
    if (!form.password.trim()) {
      setError('Veuillez renseigner votre mot de passe.');
      return;
    }
    if (mode === 'register') {
      if (form.password.length < 8) {
        setError('Le mot de passe doit contenir au moins 8 caractères.');
        return;
      }
      if (form.password !== form.confirm) {
        setError('Les mots de passe ne correspondent pas.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'register') {
        await onRegister({
          name: trimmedName,
          email: trimmedEmail,
          password: form.password,
          password_confirmation: form.confirm,
        });
      } else {
        await onLogin({
          email: trimmedEmail,
          password: form.password,
        });
      }
    } catch (err) {
      setError(err?.message || 'Une erreur est survenue lors de la connexion.');
    } finally {
      setSubmitting(false);
    }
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

          {sessionMessage && !error && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-800"
            >
              {sessionMessage}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {mode === 'register' && (
              <FloatingInput
                id="auth-nom"
                label="Nom"
                value={form.nom}
                onChange={(e) => updateField('nom', e.target.value)}
                placeholder="Tania"
                autoComplete="name"
                required
              />
            )}
            <FloatingInput
              id="auth-email"
              label="Adresse email"
              type="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="exemple@gmail.com"
              autoComplete="email"
              required
            />
            <FloatingInput
              id="auth-password"
              label="Mot de passe"
              type={showPwd ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => updateField('password', e.target.value)}
              placeholder="••••••••••••"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              required
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  aria-label={showPwd ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                  className="text-[#64748B] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] rounded"
                >
                  {showPwd ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                </button>
              }
            />
            {mode === 'register' && (
              <FloatingInput
                id="auth-confirm"
                label="Confirmer le mot de passe"
                type={showConfirmPwd ? 'text' : 'password'}
                value={form.confirm}
                onChange={(e) => updateField('confirm', e.target.value)}
                placeholder="••••••••••••"
                autoComplete="new-password"
                required
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowConfirmPwd(!showConfirmPwd)}
                    aria-label={
                      showConfirmPwd
                        ? 'Masquer la confirmation du mot de passe'
                        : 'Afficher la confirmation du mot de passe'
                    }
                    className="text-[#64748B] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] rounded"
                  >
                    {showConfirmPwd ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                  </button>
                }
              />
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-[#5A67F2] py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(90,103,242,0.35)] transition hover:bg-[#4F5CE6] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {submitting
                ? mode === 'login'
                  ? 'Connexion…'
                  : 'Création du compte…'
                : mode === 'login'
                  ? 'Se connecter'
                  : "S'inscrire"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#64748B]">
            {mode === 'login' ? 'Pas encore de compte ? ' : 'Déjà un compte ? '}
            <button
              type="button"
              onClick={handleToggleMode}
              disabled={submitting}
              className="font-semibold text-[#5A67F2] hover:underline disabled:opacity-60"
            >
              {mode === 'login' ? "S'inscrire" : 'Se connecter'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
