import { getDaysSince, needsFollowUp } from './dates';

export function deriveNotifications(apps, { followUpDays = 7, alertFollowUp = true, alertInterview = true } = {}) {
  const items = [];

  apps.forEach((app) => {
    const days = getDaysSince(app.date_envoi);

    if (alertFollowUp && needsFollowUp(app, followUpDays)) {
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
    } else if (alertInterview && app.statut === 'entretien') {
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
}
