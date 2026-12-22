import { STATUS_ORDER, TYPE_ORDER } from '../data/constants';

export function computeStatusCounts(apps) {
  return STATUS_ORDER.reduce((acc, s) => {
    acc[s] = apps.filter((a) => a.statut === s).length;
    return acc;
  }, {});
}

export function computeTypeCounts(apps) {
  return TYPE_ORDER.reduce((acc, t) => {
    acc[t] = apps.filter((a) => (a.type || 'stage') === t).length;
    return acc;
  }, {});
}

export function computeResponseRate(totalApps, sentCount) {
  if (!totalApps || totalApps <= 0) return 0;
  return Math.round(((totalApps - (sentCount || 0)) / totalApps) * 100);
}
