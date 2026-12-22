<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ApplicationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'entreprise' => $this->entreprise,
            'poste' => $this->poste,
            'type' => $this->type,
            'lien' => $this->lien,
            'date_envoi' => $this->date_envoi?->format('Y-m-d'),
            'statut' => $this->statut,
            'notes' => $this->notes ?? '',
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
