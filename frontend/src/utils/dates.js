export const daysAgoISO = (days) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().split('T')[0];
};

export const TODAY_ISO = daysAgoISO(0);

export const getDaysSince = (isoDate) => {
  if (!isoDate) return 0;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(isoDate + 'T00:00:00');
  return Math.max(0, Math.floor((now - target) / 86400000));
};

export const needsFollowUp = (app, followUpDays = 7) =>
  app.statut === 'envoyee' && getDaysSince(app.date_envoi) >= followUpDays;

export const formatDateFR = (isoDate) => {
  if (!isoDate) return '—';
  return new Date(isoDate + 'T00:00:00').toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};
