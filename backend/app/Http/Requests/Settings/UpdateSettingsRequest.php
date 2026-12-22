<?php

namespace App\Http\Requests\Settings;

use App\Models\UserPreference;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class UpdateSettingsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'name' => is_string($this->name) ? trim($this->name) : $this->name,
            'email' => is_string($this->email) ? Str::lower(trim($this->email)) : $this->email,
        ]);
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                'email',
                'max:255',
                Rule::unique('users', 'email')->ignore($this->user()?->id),
            ],
            'prefs' => ['required', 'array'],
            'prefs.followUpDays' => ['required', 'integer', Rule::in(UserPreference::FOLLOW_UP_DAYS_OPTIONS)],
            'prefs.alertFollowUp' => ['required', 'boolean'],
            'prefs.alertInterview' => ['required', 'boolean'],
            'prefs.density' => ['required', 'string', Rule::in(UserPreference::DENSITIES)],
            'prefs.cardGlow' => ['required', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Veuillez renseigner votre nom complet.',
            'name.max' => 'Le nom ne doit pas dépasser 255 caractères.',
            'email.required' => 'Veuillez renseigner une adresse email valide.',
            'email.email' => 'Veuillez renseigner une adresse email valide.',
            'email.unique' => 'Cette adresse email est déjà utilisée par un autre compte.',
            'prefs.required' => 'Les préférences sont requises.',
            'prefs.followUpDays.in' => 'Le délai de relance doit être 5, 7, 10 ou 14 jours.',
            'prefs.density.in' => "La densité d'affichage doit être comfortable ou compact.",
        ];
    }
}
