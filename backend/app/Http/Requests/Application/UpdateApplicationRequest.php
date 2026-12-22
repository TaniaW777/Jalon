<?php

namespace App\Http\Requests\Application;

use App\Models\Application;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateApplicationRequest extends FormRequest
{
    public function authorize(): bool
    {
        $application = $this->route('application');

        return $application !== null && (bool) $this->user()?->can('update', $application);
    }

    protected function prepareForValidation(): void
    {
        $merged = [];

        if ($this->has('entreprise') && is_string($this->entreprise)) {
            $merged['entreprise'] = trim($this->entreprise);
        }

        if ($this->has('poste') && is_string($this->poste)) {
            $merged['poste'] = trim($this->poste);
        }

        if ($this->has('lien')) {
            $merged['lien'] = is_string($this->lien) && trim($this->lien) === ''
                ? null
                : (is_string($this->lien) ? trim($this->lien) : $this->lien);
        }

        if ($merged !== []) {
            $this->merge($merged);
        }
    }

    public function rules(): array
    {
        return [
            'entreprise' => ['sometimes', 'required', 'string', 'max:255'],
            'poste' => ['sometimes', 'required', 'string', 'max:255'],
            'type' => ['sometimes', 'required', 'string', Rule::in(Application::TYPES)],
            'lien' => ['sometimes', 'nullable', 'string', 'url:http,https', 'max:2048'],
            'date_envoi' => ['sometimes', 'required', 'date_format:Y-m-d', 'before_or_equal:today'],
            'statut' => ['sometimes', 'required', 'string', Rule::in(Application::STATUSES)],
            'notes' => ['sometimes', 'nullable', 'string', 'max:5000'],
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
