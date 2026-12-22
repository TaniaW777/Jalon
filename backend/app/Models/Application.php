<?php

namespace App\Models;

use Database\Factories\ApplicationFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Application extends Model
{
    /** @use HasFactory<ApplicationFactory> */
    use HasFactory;

    public const TYPES = ['stage', 'alternance', 'emploi'];

    public const STATUSES = ['envoyee', 'entretien', 'acceptee', 'refusee'];

    protected $fillable = [
        'user_id',
        'entreprise',
        'poste',
        'type',
        'lien',
        'date_envoi',
        'statut',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'date_envoi' => 'date:Y-m-d',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
