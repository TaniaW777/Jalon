import React, { useState, useMemo } from 'react';
import authHeroImg from './assets/auth-hero.png';
import { JalonLogo } from './components/JalonLogo';
import { GlowCard, FloatingInput, CenteredModal } from './components/ui';
import { NotificationsPage } from './components/NotificationsPage';
import { SettingsPage } from './components/SettingsPage';
import {
  LayoutDashboard,
  List,
  Columns3,
  Clock,
  BarChart3,
  Briefcase,
  GraduationCap,
  Building2,
  CheckCircle2,
  CheckCheck,
  Plus,
  Search,
  Bell,
  Settings,
  LogOut,
  Eye,
  EyeOff,
  ExternalLink,
  X,
  Edit3,
  Trash2,
  Send,
  CalendarClock,
  XCircle,
  Filter,
  Sparkles,
} from 'lucide-react';

// --- CONFIGURATION DES STATUTS ---
const STATUS_CONFIG = {
  envoyee: {
    label: 'Envoyée',
    short: 'En montée',
    icon: Send,
    color: '#FF7B54',
    bg: '#FFF1EC',
    text: '#C2410C',
    dot: '#FF7B54',
  },
  entretien: {
    label: 'Entretien',
    short: "Camp d'étape",
    icon: CalendarClock,
    color: '#EAB308',
    bg: '#FEF9C3',
    text: '#A16207',
    dot: '#EAB308',
  },
  acceptee: {
    label: 'Acceptée',
    short: 'Sommet',
    icon: CheckCircle2,
    color: '#16A34A',
    bg: '#DCFCE7',
    text: '#15803D',
    dot: '#16A34A',
  },
  refusee: {
    label: 'Refusée',
    short: 'Camp de base',
    icon: XCircle,
    color: '#64748B',
    bg: '#F1F5F9',
    text: '#475569',
    dot: '#94A3B8',
  },
};

const STATUS_ORDER = ['envoyee', 'entretien', 'acceptee', 'refusee'];

const TYPE_CONFIG = {
  stage: {
    label: 'Stage',
    sidebarLabel: 'Stages',
    icon: GraduationCap,
  },
  alternance: {
    label: 'Alternance',
    sidebarLabel: 'Alternance',
    icon: Building2,
  },
  emploi: {
    label: 'Emploi',
    sidebarLabel: 'Emploi',
    icon: Briefcase,
  },
};

const TYPE_ORDER = ['stage', 'alternance', 'emploi'];

const daysAgoISO = (days) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().split('T')[0];
};

const TODAY_ISO = daysAgoISO(0);

// --- DONNÉES D'EXEMPLE ---
const INITIAL_APPLICATIONS = [
  {
    id: '1',
    entreprise: 'Atelier Kora',
    poste: 'Développeur Front-End React — Stage',
    type: 'stage',
    lien: 'https://atelierkora.com/jobs/react',
    date_envoi: daysAgoISO(12),
    statut: 'envoyee',
    notes: "Candidature envoyée via le site carrière avec portfolio. Relancer avec le lien du projet de fin d'études.",
  },
  {
    id: '2',
    entreprise: 'NovaTech Labs',
    poste: 'Ingénieur Full Stack Laravel / React',
    type: 'emploi',
    lien: 'https://novatech.example/careers',
    date_envoi: daysAgoISO(4),
    statut: 'entretien',
    notes: 'Entretien technique prévu jeudi à 14h30. Préparer la démo API REST.',
  },
  {
    id: '3',
    entreprise: 'Solaria Systems',
    poste: 'Développeur Python & IA — Stage',
    type: 'stage',
    lien: 'https://solaria.example/ai-stage',
    date_envoi: daysAgoISO(18),
    statut: 'acceptee',
    notes: 'Offre reçue ! Contrat de 6 mois, début février.',
  },
  {
    id: '4',
    entreprise: 'Fintech Sahel',
    poste: 'Développeur Mobile React Native',
    type: 'alternance',
    lien: 'https://fintechsahel.example/jobs',
    date_envoi: daysAgoISO(9),
    statut: 'envoyee',
    notes: 'Échange rapide sur LinkedIn avec le lead mobile avant envoi.',
  },
  {
    id: '5',
    entreprise: 'Lumina Studio',
    poste: 'UI Engineer (React & Animations)',
    type: 'emploi',
    lien: 'https://lumina.example/ui',
    date_envoi: daysAgoISO(2),
    statut: 'envoyee',
    notes: 'Studio orienté design éditorial. Lettre personnalisée jointe.',
  },
  {
    id: '6',
    entreprise: 'Borealis Cloud',
    poste: 'Ingénieur Backend Node.js',
    type: 'emploi',
    lien: 'https://borealis.example/backend',
    date_envoi: daysAgoISO(15),
    statut: 'refusee',
    notes: 'Poste pourvu en interne. Garder le contact.',
  },
];

// --- UTILITAIRES ---
const getDaysSince = (isoDate) => {
  if (!isoDate) return 0;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(isoDate + 'T00:00:00');
  return Math.max(0, Math.floor((now - target) / 86400000));
};

const needsFollowUp = (app, followUpDays = 7) =>
  app.statut === 'envoyee' && getDaysSince(app.date_envoi) >= followUpDays;

const formatDateFR = (isoDate) => {
  if (!isoDate) return '—';
  return new Date(isoDate + 'T00:00:00').toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

// --- BADGE STATUT ---
function StatusBadge({ status, showFollowUp = false, days = 0 }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <div className="inline-flex flex-col items-start gap-0.5">
      <span
        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
        style={{ backgroundColor: cfg.bg, color: cfg.text }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: cfg.dot }} />
        {cfg.label}
      </span>
      {showFollowUp && (
        <span className="text-[10px] font-semibold text-[#C2410C] pl-1">
          À relancer · {days} j
        </span>
      )}
    </div>
  );
}

// --- ÉCRAN DE CONNEXION / INSCRIPTION ---
function AuthScreen({ onSuccess }) {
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
      if (form.password !== form.confirm) return setError('Les mots de passe ne correspondent pas.');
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
                <button type="button" className="text-xs font-medium text-[#64748B] hover:text-[#5A67F2]">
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

// --- APPLICATION PRINCIPALE ---
export default function App() {
  const [user, setUser] = useState(null);
  const [apps, setApps] = useState(INITIAL_APPLICATIONS);
  const [page, setPage] = useState('dashboard'); // dashboard | list | kanban | followups | stats | notifications | settings
  const [settingsTab, setSettingsTab] = useState('profile'); // profile | notifications | appearance | account
  const [prefs, setPrefs] = useState({
    followUpDays: 7,
    alertFollowUp: true,
    alertInterview: true,
    weeklySummary: false,
    density: 'comfortable',
    cardGlow: true,
  });
  const [readIds, setReadIds] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all'); // all | stage | alternance | emploi
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [dragId, setDragId] = useState(null);
  const [toast, setToast] = useState('');
  const [form, setForm] = useState(() => ({
    entreprise: '',
    poste: '',
    type: 'stage',
    lien: '',
    date_envoi: daysAgoISO(0),
    statut: 'envoyee',
    notes: '',
  }));

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const counts = useMemo(
    () =>
      STATUS_ORDER.reduce((acc, s) => {
        acc[s] = apps.filter((a) => a.statut === s).length;
        return acc;
      }, {}),
    [apps]
  );

  const typeCounts = useMemo(
    () =>
      TYPE_ORDER.reduce((acc, t) => {
        acc[t] = apps.filter((a) => (a.type || 'stage') === t).length;
        return acc;
      }, {}),
    [apps]
  );

  const followUps = useMemo(
    () => apps.filter((a) => needsFollowUp(a, prefs.followUpDays)),
    [apps, prefs.followUpDays]
  );

  const notifications = useMemo(() => {
    const items = [];
    apps.forEach((app) => {
      const days = getDaysSince(app.date_envoi);
      if (prefs.alertFollowUp && needsFollowUp(app, prefs.followUpDays)) {
        items.push({
          id: `followup-${app.id}`,
          type: 'followup',
          group: 'today',
          priority: 0,
          days,
          app,
          title: `Relance recommandée : ${app.entreprise}`,
          badge: `${days} j`,
          description: `Candidature envoyée il y a ${days} jours sans réponse. Pensez à effectuer une relance.`,
        });
      } else if (prefs.alertInterview && app.statut === 'entretien') {
        items.push({
          id: `interview-${app.id}`,
          type: 'interview',
          group: days === 0 ? 'today' : 'week',
          priority: 1,
          days,
          app,
          title: `Entretien prévu : ${app.entreprise}`,
          badge: 'Entretien',
          description:
            app.notes ||
            'Préparez vos questions et passez en revue la fiche de poste avant votre échange.',
        });
      } else if (app.statut === 'acceptee') {
        items.push({
          id: `accepted-${app.id}`,
          type: 'accepted',
          group: days === 0 ? 'today' : 'week',
          priority: 2,
          days,
          app,
          title: `Offre acceptée : ${app.entreprise}`,
          badge: 'Sommet atteint',
          description:
            app.notes ||
            'Votre candidature a abouti positivement. Consultez les détails dans votre carnet de route.',
        });
      }
    });

    return items.sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      if (a.type === 'followup') return b.days - a.days;
      return (b.app.date_envoi || '').localeCompare(a.app.date_envoi || '');
    });
  }, [apps, prefs.followUpDays, prefs.alertFollowUp, prefs.alertInterview]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !readIds.includes(n.id)).length,
    [notifications, readIds]
  );

  const markAsRead = (id) => {
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const markAllAsRead = () => {
    if (unreadCount === 0) return;
    setReadIds((prev) => {
      const next = new Set(prev);
      notifications.forEach((n) => next.add(n.id));
      return Array.from(next);
    });
    notify('Toutes les notifications ont été marquées comme lues.');
  };

  const openNotificationSettings = () => {
    setSettingsTab('notifications');
    setPage('settings');
  };

  const handleSaveSettings = ({ user: nextUser, prefs: nextPrefs }) => {
    setUser(nextUser);
    setPrefs(nextPrefs);
    notify('Paramètres enregistrés avec succès.');
  };

  const handleResetReadNotifications = () => {
    setReadIds([]);
    notify('Notifications réinitialisées comme non lues.');
  };

  const handleTypeSelect = (typeKey) => {
    setTypeFilter((prev) => (prev === typeKey ? 'all' : typeKey));
    setPage('list');
  };

  const filteredApps = useMemo(() => {
    return apps
      .filter((a) => {
        if (statusFilter !== 'all' && a.statut !== statusFilter) return false;
        if (typeFilter !== 'all' && (a.type || 'stage') !== typeFilter) return false;
        if (!search.trim()) return true;
        const q = search.toLowerCase();
        return (
          a.entreprise.toLowerCase().includes(q) ||
          a.poste.toLowerCase().includes(q) ||
          (a.notes || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (b.date_envoi || '').localeCompare(a.date_envoi || ''));
  }, [apps, search, statusFilter, typeFilter]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      entreprise: '',
      poste: '',
      type: 'stage',
      lien: '',
      date_envoi: daysAgoISO(0),
      statut: 'envoyee',
      notes: '',
    });
    setModalOpen(true);
  };

  const openEdit = (app) => {
    setEditing(app);
    setForm({
      entreprise: app.entreprise,
      poste: app.poste,
      type: app.type || 'stage',
      lien: app.lien || '',
      date_envoi: app.date_envoi,
      statut: app.statut,
      notes: app.notes || '',
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.entreprise.trim() || !form.poste.trim() || !form.date_envoi) return;
    const payload = {
      ...form,
      type: TYPE_ORDER.includes(form.type) ? form.type : 'stage',
    };
    if (editing) {
      const updated = { ...editing, ...payload };
      setApps((prev) => prev.map((a) => (a.id === editing.id ? updated : a)));
      setSelected(updated);
      notify('Expédition mise à jour.');
    } else {
      const created = { ...payload, id: String(Date.now()) };
      setApps((prev) => [created, ...prev]);
      notify('Nouvelle expédition ajoutée !');
    }
    setModalOpen(false);
  };

  const changeStatus = (id, statut) => {
    setApps((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const next = { ...a, statut };
        if (selected?.id === id) setSelected(next);
        return next;
      })
    );
    if (statut === 'acceptee') notify('Sommet atteint ! Félicitations !');
  };

  const removeApp = (id) => {
    setApps((prev) => prev.filter((a) => a.id !== id));
    if (selected?.id === id) setSelected(null);
    notify('Candidature supprimée.');
  };

  if (!user) return <AuthScreen onSuccess={setUser} />;

  const navItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'list', label: 'Candidatures', icon: List },
    { id: 'kanban', label: 'Colonnes (Kanban)', icon: Columns3 },
    { id: 'followups', label: 'Relances à faire', icon: Clock, badge: followUps.length },
    { id: 'stats', label: 'Statistiques', icon: BarChart3 },
  ];

  const responseRate = apps.length
    ? Math.round(((apps.length - counts.envoyee) / apps.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-[#E9EBF0] p-3 sm:p-5 flex justify-center items-start">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-[#1B1D4E] px-4 py-3 text-xs font-semibold text-white shadow-xl">
          <Sparkles className="h-4 w-4 text-[#C7F464]" />
          {toast}
        </div>
      )}

      {/* Grand cadre blanc arrondi flottant */}
      <div
        className={`relative w-full max-w-[1320px] min-h-[820px] rounded-[28px] bg-[#F7F8FC] border border-white shadow-[0_24px_70px_-20px_rgba(15,23,42,0.12)] flex flex-col md:flex-row overflow-hidden ${
          prefs.cardGlow ? '' : 'no-card-glow'
        }`}
      >
        {/* Halo lavande global */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-35 blur-3xl"
          style={{ background: '#C4B5FD' }}
        />

        {/* SIDEBAR GAUCHE */}
        <aside className="w-full md:w-[235px] shrink-0 bg-white border-b md:border-b-0 md:border-r border-[#E2E8F0]/80 p-5 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center px-2 pt-0.5">
              <JalonLogo className="h-10 w-auto" />
            </div>

            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = page === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setPage(item.id)}
                    className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'bg-[#5A67F2] text-white shadow-[0_6px_16px_rgba(90,103,242,0.3)]'
                        : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </span>
                    {item.badge > 0 && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          active ? 'bg-white text-[#5A67F2]' : 'bg-[#FF7B54] text-white'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="pt-2 space-y-2">
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                Types
              </p>
              <div className="flex flex-wrap gap-1.5 md:flex-col md:gap-1 text-xs">
                {TYPE_ORDER.map((typeKey) => {
                  const cfg = TYPE_CONFIG[typeKey];
                  const Icon = cfg.icon;
                  const active = typeFilter === typeKey;
                  return (
                    <button
                      key={typeKey}
                      type="button"
                      onClick={() => handleTypeSelect(typeKey)}
                      aria-pressed={active}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 md:w-full font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-2 ${
                        active
                          ? 'bg-[#EEF2FF] text-[#3442D9] font-semibold'
                          : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{cfg.sidebarLabel}</span>
                      </span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                          active
                            ? 'bg-[#3442D9]/15 text-[#3442D9]'
                            : 'bg-[#F1F5F9] text-[#64748B]'
                        }`}
                      >
                        {typeCounts[typeKey]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-3 md:pt-5 border-t border-[#F1F5F9] space-y-3">
            <button
              type="button"
              onClick={() => setPage('settings')}
              className={`w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2 ${
                page === 'settings'
                  ? 'bg-[#5A67F2] text-white shadow-[0_6px_16px_rgba(90,103,242,0.3)]'
                  : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
              }`}
            >
              <Settings className="h-4 w-4" />
              Paramètres
            </button>

            <div className="hidden md:flex items-center justify-between pt-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1B1D4E] text-xs font-bold text-white">
                  {(user.name[0] || 'J').toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#0F172A] truncate">{user.name}</p>
                  <p className="text-[11px] text-[#64748B] truncate max-w-[115px]">{user.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setUser(null)}
                title="Déconnexion"
                aria-label="Déconnexion"
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2]"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>

        {/* CONTENU PRINCIPAL */}
        <main
          className={`relative z-10 flex-1 overflow-y-auto ${
            prefs.density === 'compact' ? 'p-4 sm:p-6 space-y-4' : 'p-5 sm:p-8 space-y-6'
          }`}
        >
          {/* Header commun */}
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                {page === 'dashboard' && `Bonjour, ${user.name}!`}
                {page === 'list' && 'Candidatures'}
                {page === 'kanban' && 'Vos Expéditions (Colonnes)'}
                {page === 'followups' && 'Relances à faire'}
                {page === 'stats' && 'Statistiques & Bilan'}
                {page === 'notifications' && 'Notifications'}
                {page === 'settings' && 'Paramètres'}
              </h1>
              <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
                {page === 'dashboard' && 'Suivi de vos expéditions vers le sommet tech'}
                {page === 'list' && 'Recherchez, filtrez et gérez toutes vos candidatures'}
                {page === 'kanban' && "Glissez-déposez vos cartes d'une étape à l'autre"}
                {page === 'followups' &&
                  `Candidatures restées envoyées depuis ${prefs.followUpDays} jours ou plus`}
                {page === 'stats' && 'Analyse visuelle de votre parcours vers le sommet'}
                {page === 'notifications' &&
                  'Suivez les alertes, relances et étapes clés de vos candidatures'}
                {page === 'settings' && 'Gérez votre profil, vos préférences et vos rappels'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {page === 'notifications' && (
                <button
                  type="button"
                  onClick={markAllAsRead}
                  disabled={unreadCount === 0}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-semibold text-[#334155] shadow-sm transition hover:border-[#5A67F2] hover:text-[#5A67F2] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2"
                >
                  <CheckCheck className="h-4 w-4" />
                  Tout marquer comme lu
                </button>
              )}
              <button
                type="button"
                onClick={openCreate}
                className="flex items-center gap-1.5 rounded-full bg-[#5A67F2] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_18px_rgba(90,103,242,0.3)] transition hover:bg-[#4F5CE6] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2"
              >
                <Plus className="h-4 w-4" /> Nouvelle expédition
              </button>
              <button
                type="button"
                onClick={() => setPage('notifications')}
                aria-label={
                  unreadCount > 0
                    ? `Notifications (${unreadCount} non lues)`
                    : 'Notifications'
                }
                title="Notifications"
                className={`relative flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2 ${
                  page === 'notifications'
                    ? 'bg-[#5A67F2] border-[#5A67F2] text-white shadow-[0_6px_16px_rgba(90,103,242,0.3)]'
                    : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                }`}
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#3442D9] px-1 text-[9px] font-bold text-white ring-2 ring-white tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setPage('settings')}
                aria-label="Paramètres"
                title="Paramètres"
                className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2 ${
                  page === 'settings'
                    ? 'bg-[#5A67F2] border-[#5A67F2] text-white shadow-[0_6px_16px_rgba(90,103,242,0.3)]'
                    : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                }`}
              >
                <Settings className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* PAGE 1 : TABLEAU DE BORD */}
          {page === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid gap-5 lg:grid-cols-3">
                {/* Carte sombre Vue d'ensemble */}
                <GlowCard className="rounded-[24px] bg-[#1B1D4E] p-6 text-white shadow-lg">
                  <h2 className="text-sm font-semibold text-white/90">Vue d&apos;ensemble</h2>
                  <div className="mt-4 flex items-baseline gap-6">
                    <div>
                      <span className="text-4xl font-bold tabular-nums">{apps.length}</span>
                      <p className="text-[11px] text-white/65">Candidatures lancées</p>
                    </div>
                    <div>
                      <span className="text-4xl font-bold tabular-nums">{counts.acceptee}</span>
                      <p className="text-[11px] text-white/65">Sommet atteint</p>
                    </div>
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-2.5">
                    {['envoyee', 'entretien', 'acceptee'].map((s) => (
                      <div key={s} className="rounded-2xl bg-white p-3 text-center text-[#0F172A]">
                        <p className="text-lg font-bold tabular-nums">{counts[s]}</p>
                        <p className="text-[10px] font-medium text-[#64748B]">
                          {STATUS_CONFIG[s].label}
                        </p>
                      </div>
                    ))}
                  </div>
                </GlowCard>

                {/* Progression hebdomadaire */}
                <GlowCard className="rounded-[24px] bg-white border border-[#E2E8F0]/80 p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-[#0F172A]">Progression hebdomadaire</h2>
                    <p className="text-xs text-[#64748B]">Candidatures & réponses</p>
                  </div>
                  <svg viewBox="0 0 260 110" className="w-full h-28 mt-3">
                    <path
                      d="M10 92 Q45 75 75 82 T140 52 T205 28 T250 40"
                      fill="none"
                      stroke="#1B1D4E"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10 100 Q50 94 90 88 T165 72 T250 56"
                      fill="none"
                      stroke="#5A67F2"
                      strokeWidth="2.5"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                    />
                    <circle cx="205" cy="28" r="5" fill="#5A67F2" />
                  </svg>
                  <div className="flex justify-between text-[10px] font-semibold text-[#94A3B8] px-1">
                    {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
                      <span key={i}>{d}</span>
                    ))}
                  </div>
                </GlowCard>

                {/* Objectif & Succès */}
                <GlowCard className="rounded-[24px] bg-white border border-[#E2E8F0]/80 p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-[#0F172A]">Objectif & Succès</h2>
                    <p className="text-xs text-[#64748B]">Taux de réponse actuel</p>
                  </div>
                  <div className="flex items-center justify-between gap-4 my-2">
                    <ul className="space-y-2 text-xs text-[#475569]">
                      <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#FF7B54]" /> Envoyées ({counts.envoyee})</li>
                      <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#EAB308]" /> Entretiens ({counts.entretien})</li>
                      <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#16A34A]" /> Acceptées ({counts.acceptee})</li>
                    </ul>
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-[8px] border-[#5A67F2]">
                      <div className="text-center">
                        <p className="text-lg font-bold text-[#0F172A] tabular-nums">{responseRate}%</p>
                        <p className="text-[9px] text-[#64748B]">Réponses</p>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </div>

              <div className="grid gap-5 lg:grid-cols-3">
                {/* Objectifs du mois */}
                <GlowCard className="rounded-[24px] bg-white border border-[#E2E8F0]/80 p-6 shadow-sm">
                  <h2 className="text-sm font-bold text-[#0F172A] mb-4">Objectifs du mois</h2>
                  <div className="space-y-3 text-xs text-[#334155]">
                    {[
                      { done: true, text: 'Postuler à 5 offres tech (5/5)' },
                      { done: true, text: 'Préparer entretien NovaTech Labs' },
                      { done: false, text: `Relancer ${followUps.length} candidature(s) en attente` },
                      { done: false, text: 'Mettre à jour le portfolio GitHub' },
                    ].map((goal, idx) => (
                      <div key={idx} className="flex items-center gap-2.5">
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded ${
                            goal.done ? 'bg-[#1B1D4E] text-white' : 'border border-[#CBD5E1]'
                          }`}
                        >
                          {goal.done && '✓'}
                        </span>
                        <span className={goal.done ? 'text-[#64748B]' : 'font-medium'}>{goal.text}</span>
                      </div>
                    ))}
                  </div>
                </GlowCard>

                {/* Candidatures actives */}
                <div className="lg:col-span-2 space-y-3">
                  <h2 className="text-sm font-bold text-[#0F172A]">Candidatures actives ({followUps.length + counts.entretien})</h2>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {apps.slice(0, 2).map((app) => (
                      <GlowCard
                        key={app.id}
                        onClick={() => setSelected(app)}
                        className="cursor-pointer rounded-[20px] bg-white border border-[#E2E8F0]/80 p-4 shadow-sm flex flex-col justify-between"
                      >
                        <div>
                          <p className="font-bold text-sm text-[#0F172A]">{app.entreprise}</p>
                          <p className="text-xs text-[#64748B] mt-1 line-clamp-2">{app.poste}</p>
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                          <StatusBadge
                            status={app.statut}
                            showFollowUp={needsFollowUp(app, prefs.followUpDays)}
                            days={getDaysSince(app.date_envoi)}
                          />
                        </div>
                      </GlowCard>
                    ))}
                    <button
                      onClick={openCreate}
                      className="rounded-[20px] border-2 border-dashed border-[#CBD5E1] bg-white/50 p-4 flex flex-col items-center justify-center gap-2 text-xs font-semibold text-[#475569] transition hover:border-[#5A67F2] hover:text-[#5A67F2]"
                    >
                      <Plus className="h-5 w-5" />
                      Ajouter une expédition
                    </button>
                  </div>
                </div>
              </div>

              {/* Dernières expéditions */}
              <div className="space-y-3">
                <h2 className="text-sm font-bold text-[#0F172A]">Dernières expéditions</h2>
                <div className="grid gap-4 md:grid-cols-3">
                  {apps.slice(0, 3).map((app, idx) => (
                    <GlowCard
                      key={app.id}
                      onClick={() => setSelected(app)}
                      className={`cursor-pointer rounded-[22px] p-5 shadow-sm ${
                        idx === 0
                          ? 'bg-[#1B1D4E] text-white'
                          : 'bg-white border border-[#E2E8F0]/80 text-[#0F172A]'
                      }`}
                    >
                      <p className="font-bold text-sm">{app.entreprise}</p>
                      <p className={`text-xs mt-1 ${idx === 0 ? 'text-white/75' : 'text-[#64748B]'}`}>
                        {app.poste}
                      </p>
                      <p className={`text-[11px] mt-4 font-semibold ${idx === 0 ? 'text-[#C7F464]' : 'text-[#5A67F2]'}`}>
                        Statut : {STATUS_CONFIG[app.statut].label} · {formatDateFR(app.date_envoi)}
                      </p>
                    </GlowCard>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PAGE 2 : LISTE (CANDIDATURES) */}
          {page === 'list' && (
            <div className="rounded-[24px] bg-white border border-[#E2E8F0]/80 p-5 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
                  <input
                    type="text"
                    placeholder="Rechercher une entreprise, un poste…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-full border border-[#E2E8F0] bg-[#F8FAFC] pl-10 pr-4 py-2 text-sm outline-none focus:border-[#5A67F2] focus:bg-white"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Filter className="h-3.5 w-3.5 text-[#94A3B8] mr-1" />
                  <button
                    onClick={() => setStatusFilter('all')}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      statusFilter === 'all' ? 'bg-[#1B1D4E] text-white' : 'bg-[#F1F5F9] text-[#475569]'
                    }`}
                  >
                    Toutes ({apps.length})
                  </button>
                  {STATUS_ORDER.map((s) => (
                    <button
                      key={s}
                      onClick={() => setStatusFilter(s)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        statusFilter === s ? 'bg-[#5A67F2] text-white' : 'bg-[#F1F5F9] text-[#475569]'
                      }`}
                    >
                      {STATUS_CONFIG[s].label} ({counts[s]})
                    </button>
                  ))}
                </div>
              </div>

              {typeFilter !== 'all' && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs text-[#64748B]">Filtre actif :</span>
                  <button
                    type="button"
                    onClick={() => setTypeFilter('all')}
                    aria-label={`Réinitialiser le filtre ${TYPE_CONFIG[typeFilter].label}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#3442D9]/25 bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#3442D9] transition hover:bg-[#E0E7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-2"
                  >
                    <span>{TYPE_CONFIG[typeFilter].label}</span>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E2E8F0] text-[11px] uppercase tracking-wider text-[#64748B]">
                    <tr>
                      <th className="py-3 pr-4">Entreprise</th>
                      <th className="py-3 px-4">Poste</th>
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4">Date d&apos;envoi</th>
                      <th className="py-3 px-4">Statut</th>
                      <th className="py-3 pl-4 text-right">Lien</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {filteredApps.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-10 text-center text-xs text-[#64748B]">
                          Aucune candidature ne correspond aux filtres sélectionnés.
                        </td>
                      </tr>
                    ) : (
                      filteredApps.map((app) => (
                        <tr
                          key={app.id}
                          onClick={() => setSelected(app)}
                          className="cursor-pointer transition hover:bg-[#F8FAFC]"
                        >
                          <td className="py-3.5 pr-4 font-bold text-[#0F172A]">{app.entreprise}</td>
                          <td className="py-3.5 px-4 text-[#475569]">{app.poste}</td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#475569]">
                              {TYPE_CONFIG[app.type || 'stage'].label}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-[#64748B] tabular-nums">{formatDateFR(app.date_envoi)}</td>
                          <td className="py-3.5 px-4">
                            <StatusBadge
                              status={app.statut}
                              showFollowUp={needsFollowUp(app, prefs.followUpDays)}
                              days={getDaysSince(app.date_envoi)}
                            />
                          </td>
                          <td className="py-3.5 pl-4 text-right">
                            {app.lien && (
                              <a
                                href={app.lien}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex text-[#5A67F2] hover:underline"
                              >
                                <ExternalLink className="h-4 w-4" />
                              </a>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PAGE 3 : COLONNES (KANBAN) */}
          {page === 'kanban' && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {STATUS_ORDER.map((status) => {
                const colApps = apps.filter((a) => a.statut === status);
                return (
                  <div
                    key={status}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragId) {
                        changeStatus(dragId, status);
                        setDragId(null);
                      }
                    }}
                    className="rounded-[22px] bg-[#EEF0F6] p-3.5 min-h-[380px] space-y-3"
                  >
                    <div className="flex items-center justify-between px-1">
                      <span className="text-xs font-bold text-[#0F172A]">
                        {STATUS_CONFIG[status].label}
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#475569]">
                        {colApps.length}
                      </span>
                    </div>
                    {colApps.map((app) => (
                      <GlowCard
                        key={app.id}
                        draggable
                        onDragStart={() => setDragId(app.id)}
                        onClick={() => setSelected(app)}
                        className="cursor-grab active:cursor-grabbing rounded-2xl bg-white border border-[#E2E8F0] p-4 shadow-sm"
                      >
                        <p className="font-bold text-sm text-[#0F172A]">{app.entreprise}</p>
                        <p className="text-xs text-[#64748B] mt-1">{app.poste}</p>
                        <div className="mt-3 flex items-center justify-between text-[11px] text-[#64748B]">
                          <span className="tabular-nums">{formatDateFR(app.date_envoi)}</span>
                          {needsFollowUp(app, prefs.followUpDays) && (
                            <span className="rounded-full bg-[#FFF1EC] px-2 py-0.5 font-semibold text-[#C2410C]">
                              À relancer · {getDaysSince(app.date_envoi)} j
                            </span>
                          )}
                        </div>
                      </GlowCard>
                    ))}
                  </div>
                );
              })}
            </div>
          )}

          {/* PAGE 4 : RELANCES À FAIRE */}
          {page === 'followups' && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {followUps.length === 0 ? (
                <div className="col-span-full rounded-[24px] bg-white p-10 text-center border border-[#E2E8F0]">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#16A34A]" />
                  <p className="mt-3 font-bold text-[#0F172A]">Aucune relance en attente</p>
                  <p className="text-xs text-[#64748B] mt-1">Toutes vos candidatures sont à jour.</p>
                </div>
              ) : (
                followUps.map((app) => (
                  <GlowCard
                    key={app.id}
                    onClick={() => setSelected(app)}
                    className="cursor-pointer rounded-[22px] bg-white border border-[#FF7B54]/40 p-5 shadow-sm space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-[#0F172A]">{app.entreprise}</p>
                        <p className="text-xs text-[#64748B]">{app.poste}</p>
                      </div>
                      <span className="rounded-full bg-[#FFF1EC] px-2.5 py-1 text-[11px] font-bold text-[#C2410C] tabular-nums">
                        {getDaysSince(app.date_envoi)} j
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] line-clamp-2">
                      {app.notes || 'Aucune note ajoutée.'}
                    </p>
                    <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
                      <span className="text-[11px] text-[#64748B]">Envoyée le {formatDateFR(app.date_envoi)}</span>
                      <span className="text-xs font-semibold text-[#5A67F2]">Ouvrir la fiche →</span>
                    </div>
                  </GlowCard>
                ))
              )}
            </div>
          )}

          {/* PAGE 5 : STATISTIQUES */}
          {page === 'stats' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'Taux de réponse', value: `${responseRate}%` },
                  { label: 'Total expéditions', value: apps.length },
                  { label: 'Relances en attente', value: followUps.length },
                  { label: 'Offres acceptées', value: counts.acceptee },
                ].map((kpi, i) => (
                  <GlowCard key={i} className="rounded-[22px] bg-white border border-[#E2E8F0] p-5 shadow-sm">
                    <p className="text-xs font-medium text-[#64748B]">{kpi.label}</p>
                    <p className="mt-2 text-3xl font-bold text-[#0F172A] tabular-nums">{kpi.value}</p>
                  </GlowCard>
                ))}
              </div>
              <GlowCard className="rounded-[24px] bg-white border border-[#E2E8F0] p-6 shadow-sm">
                <h2 className="text-sm font-bold text-[#0F172A] mb-4">Répartition par statut</h2>
                <div className="space-y-3">
                  {STATUS_ORDER.map((s) => {
                    const pct = apps.length ? Math.round((counts[s] / apps.length) * 100) : 0;
                    return (
                      <div key={s} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium">
                          <span className="text-[#334155]">{STATUS_CONFIG[s].label}</span>
                          <span className="tabular-nums text-[#64748B]">{counts[s]} ({pct}%)</span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-[#F1F5F9] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${pct}%`, backgroundColor: STATUS_CONFIG[s].color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </GlowCard>
            </div>
          )}

          {/* PAGE 6 : NOTIFICATIONS */}
          {page === 'notifications' && (
            <NotificationsPage
              notifications={notifications}
              readIds={readIds}
              onMarkAsRead={markAsRead}
              onOpenApp={setSelected}
              onOpenNotificationSettings={openNotificationSettings}
              formatDateFR={formatDateFR}
            />
          )}

          {/* PAGE 7 : PARAMÈTRES */}
          {page === 'settings' && (
            <SettingsPage
              activeTab={settingsTab}
              onTabChange={setSettingsTab}
              user={user}
              prefs={prefs}
              appsCount={apps.length}
              readCount={readIds.length}
              onSaveSettings={handleSaveSettings}
              onResetReadNotifications={handleResetReadNotifications}
              onLogout={() => setUser(null)}
            />
          )}
        </main>
      </div>

      {/* MODALE CENTRÉE DE DÉTAIL (CARNET DE ROUTE) */}
      <CenteredModal
        open={Boolean(selected) && !modalOpen}
        onClose={() => setSelected(null)}
        ariaLabel={selected ? `Carnet de route : ${selected.entreprise}` : 'Carnet de route'}
      >
        {selected && (
          <div className="space-y-5">
            <div className="pr-10">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5A67F2]">
                Carnet de route
              </p>
              <h2 className="text-2xl font-bold text-[#0F172A] mt-0.5">{selected.entreprise}</h2>
              <p className="text-sm text-[#64748B]">{selected.poste}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {STATUS_ORDER.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => changeStatus(selected.id, s)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-1 ${
                    selected.statut === s
                      ? 'bg-[#5A67F2] text-white shadow-[0_4px_14px_rgba(90,103,242,0.22)]'
                      : 'bg-[#F8FAFC] text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]'
                  }`}
                >
                  {STATUS_CONFIG[s].label}
                </button>
              ))}
            </div>

            <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]/70 p-4 space-y-2.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#64748B]">Type de poste</span>
                <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#334155]">
                  {TYPE_CONFIG[selected.type || 'stage'].label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Date d&apos;envoi</span>
                <span className="font-semibold text-[#0F172A] tabular-nums">{formatDateFR(selected.date_envoi)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Temps écoulé</span>
                <span className="font-semibold text-[#0F172A] tabular-nums">
                  {getDaysSince(selected.date_envoi)} jour(s)
                </span>
              </div>
              {selected.lien && (
                <div className="flex justify-between items-center pt-1">
                  <span className="text-[#64748B]">Lien de l&apos;offre</span>
                  <a
                    href={selected.lien}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#5A67F2] hover:underline"
                  >
                    Ouvrir <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>

            <FloatingInput
              id="detail-notes"
              label="Notes"
              multiline
              value={selected.notes || ''}
              onChange={(e) => {
                const val = e.target.value;
                setSelected({ ...selected, notes: val });
                setApps((prev) =>
                  prev.map((a) => (a.id === selected.id ? { ...a, notes: val } : a))
                );
              }}
              placeholder="Ajoutez vos notes, contacts ou prochaines étapes…"
            />

            <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => openEdit(selected)}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-semibold text-[#0F172A] shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-1"
              >
                <Edit3 className="h-3.5 w-3.5" /> Modifier
              </button>
              <button
                type="button"
                onClick={() => removeApp(selected.id)}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-[#DC2626] py-2.5 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(220,38,38,0.18)] transition hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-1"
              >
                <Trash2 className="h-3.5 w-3.5" /> Supprimer
              </button>
            </div>
          </div>
        )}
      </CenteredModal>

      {/* MODALE CENTRÉE AJOUT / MODIFICATION */}
      <CenteredModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        ariaLabel={editing ? "Modifier l'expédition" : 'Nouvelle candidature'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="pr-10">
            <h2 className="text-xl font-bold text-[#0F172A]">
              {editing ? "Modifier l'expédition" : 'Nouvelle candidature'}
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FloatingInput
              id="modal-entreprise"
              label="Entreprise *"
              value={form.entreprise}
              onChange={(e) => setForm({ ...form, entreprise: e.target.value })}
              placeholder="ex. Atelier Kora"
              required
            />
            <FloatingInput
              id="modal-date-envoi"
              label="Date d'envoi *"
              type="date"
              max={TODAY_ISO}
              value={form.date_envoi}
              onChange={(e) => setForm({ ...form, date_envoi: e.target.value })}
              required
            />
          </div>

          <FloatingInput
            id="modal-poste"
            label="Poste *"
            value={form.poste}
            onChange={(e) => setForm({ ...form, poste: e.target.value })}
            placeholder="ex. Développeur Front-End React — Stage"
            required
          />

          <div className="relative pt-2.5">
            <span className="absolute left-3 top-0 z-10 bg-white px-1.5 text-[11px] font-semibold text-[#1E293B]">
              Type de poste *
            </span>
            <div
              role="group"
              aria-label="Type de poste"
              className="grid grid-cols-3 gap-2 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
            >
              {TYPE_ORDER.map((typeKey) => {
                const cfg = TYPE_CONFIG[typeKey];
                const Icon = cfg.icon;
                const active = form.type === typeKey;
                return (
                  <button
                    key={typeKey}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setForm({ ...form, type: typeKey })}
                    className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-1 ${
                      active
                        ? 'bg-[#5A67F2] text-white shadow-[0_4px_14px_rgba(90,103,242,0.22)]'
                        : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{cfg.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FloatingInput
              id="modal-lien"
              label="Lien de l'offre"
              type="url"
              value={form.lien}
              onChange={(e) => setForm({ ...form, lien: e.target.value })}
              placeholder="https://..."
            />
            <div className="relative pt-2.5">
              <label
                htmlFor="modal-statut"
                className="absolute left-3 top-0 z-10 bg-white px-1.5 text-[11px] font-semibold text-[#1E293B]"
              >
                Statut *
              </label>
              <select
                id="modal-statut"
                value={form.statut}
                onChange={(e) => setForm({ ...form, statut: e.target.value })}
                className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-sm shadow-[0_2px_10px_rgba(15,23,42,0.03)] outline-none transition hover:border-[#CBD5E1] focus:border-[#5A67F2] focus:shadow-[0_4px_16px_rgba(90,103,242,0.12)]"
              >
                {STATUS_ORDER.map((s) => (
                  <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>
                ))}
              </select>
            </div>
          </div>

          <FloatingInput
            id="modal-notes"
            label="Notes"
            multiline
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Détails, contacts, prochaines étapes…"
          />

          <div className="flex justify-end gap-2.5 pt-3 border-t border-[#F1F5F9]">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl px-4 py-2.5 text-xs font-semibold text-[#475569] transition hover:bg-[#F8FAFC] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-1"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#5A67F2] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_6px_18px_rgba(90,103,242,0.24)] transition hover:bg-[#4F5CE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3442D9] focus-visible:ring-offset-1"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </CenteredModal>
    </div>
  );
}
