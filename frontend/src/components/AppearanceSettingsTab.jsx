import React from 'react';
import { Check } from 'lucide-react';
import { ToggleSwitch } from './ToggleSwitch';

const DENSITY_OPTIONS = [
  {
    id: 'comfortable',
    title: 'Confortable',
    desc: 'Espacement aéré recommandé pour le suivi quotidien.',
  },
  {
    id: 'compact',
    title: 'Compacte',
    desc: 'Affiche davantage d’informations à l’écran.',
  },
];

export function AppearanceSettingsTab({ draftPrefs, onChangePrefs }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#0F172A]">Apparence</h2>
        <p className="mt-0.5 text-xs text-[#64748B]">
          Ajustez le confort visuel de votre espace Jalon.
        </p>
      </div>

      <div className="space-y-2.5">
        <p className="text-xs font-semibold text-[#1E293B]">Densité d&apos;affichage</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {DENSITY_OPTIONS.map((opt) => {
            const selected = draftPrefs.density === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangePrefs((prev) => ({ ...prev, density: opt.id }))}
                className={`rounded-2xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A67F2] focus-visible:ring-offset-2 ${
                  selected
                    ? 'border-[#5A67F2] bg-[#F8FAFF] shadow-[0_4px_14px_rgba(90,103,242,0.12)]'
                    : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#0F172A]">{opt.title}</span>
                  {selected && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#5A67F2] text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[#64748B]">{opt.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      <ToggleSwitch
        id="toggle-card-glow"
        label="Halo interactif sur les cartes"
        description="Active l’effet lumineux discret qui suit le curseur sur les cartes du tableau de bord."
        checked={draftPrefs.cardGlow}
        onChange={(val) => onChangePrefs((prev) => ({ ...prev, cardGlow: val }))}
      />
    </div>
  );
}
