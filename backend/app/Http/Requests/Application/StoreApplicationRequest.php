<?php

namespace App\Http\Requests\Application;

use App\Models\Application;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreApplicationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'entreprise' => is_string($this->entreprise) ? trim($this->entreprise) : $this->entreprise,
            'poste' => is_string($this->poste) ? trim($this->poste) : $this->poste,
            'type' => $this->type ?? 'stage',
            'statut' => $this->statut ?? 'envoyee',
            'lien' => is_string($this->lien) && trim($this->lien) === '' ? null : (is_string($this->lien) ? trim($this->lien) : $this->lien),
        ]);
    }

    public function rules(): array
    {
        return [
            'entreprise' => ['required', 'string', 'max:255'],
            'poste' => ['required', 'string', 'max:255'],
            'type' => ['required', 'string', Rule::in(Application::TYPES)],
            'lien' => ['nullable', 'string', 'url:http,https', 'max:2048'],
            'date_envoi' => ['required', 'date_format:Y-m-d', 'before_or_equal:today'],
            'statut' => ['required', 'string', Rule::in(Application::STATUSES)],
            'notes' => ['nullable', 'string', 'max:5000'],
        ];
    }

    public function messages(): array
    {
        return [
            'entreprise.required' => "Veuillez renseigner le nom de l'entreprise.",
            'entreprise.max' => "Le nom de l'entreprise ne doit pas dépasser 255 caractères.",
            'poste.required' => "Veuillez renseigner l'intitulé du poste.",
            'poste.max' => "L'intitulé du poste ne doit pas dépasser 255 caractères.",
            'type.required' => 'Veuillez sélectionner un type de poste.',
            'type.in' => 'Le type de poste doit être stage, alternance ou emploi.',
            'lien.url' => "Le lien de l'offre doit être une URL valide (http:// ou https://).",
            'lien.max' => "Le lien de l'offre est trop long.",
            'date_envoi.required' => "Veuillez renseigner la date d'envoi.",
            'date_envoi.date_format' => "La date d'envoi doit être au format AAAA-MM-JJ.",
            'date_envoi.before_or_equal' => "La date d'envoi ne peut pas être dans le futur.",
            'statut.required' => 'Veuillez sélectionner un statut.',
            'statut.in' => 'Le statut doit être envoyee, entretien, acceptee ou refusee.',
            'notes.max' => 'Les notes ne doivent pas dépasser 5000 caractères.',
        ];
    }
}
