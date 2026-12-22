import {
  Briefcase,
  GraduationCap,
  Building2,
  CheckCircle2,
  Send,
  CalendarClock,
  XCircle,
} from 'lucide-react';

export const STATUS_CONFIG = {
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

export const STATUS_ORDER = ['envoyee', 'entretien', 'acceptee', 'refusee'];

export const TYPE_CONFIG = {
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

export const TYPE_ORDER = ['stage', 'alternance', 'emploi'];

export const DEFAULT_PREFS = {
  followUpDays: 7,
  alertFollowUp: true,
  alertInterview: true,
  weeklySummary: false,
  density: 'comfortable',
  cardGlow: true,
};
