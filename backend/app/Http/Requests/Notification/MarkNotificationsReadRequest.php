<?php

namespace App\Http\Requests\Notification;

use Illuminate\Foundation\Http\FormRequest;

class MarkNotificationsReadRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'notification_keys' => ['required', 'array', 'min:1', 'max:200'],
            'notification_keys.*' => ['required', 'string', 'max:100'],
        ];
    }

    public function messages(): array
    {
        return [
            'notification_keys.required' => 'Veuillez fournir au moins une notification à marquer comme lue.',
            'notification_keys.array' => 'Le format des notifications est invalide.',
            'notification_keys.min' => 'Veuillez fournir au moins une notification à marquer comme lue.',
            'notification_keys.*.string' => "L'identifiant de notification doit être une chaîne de caractères.",
            'notification_keys.*.max' => "L'identifiant de notification est trop long.",
        ];
    }
}
