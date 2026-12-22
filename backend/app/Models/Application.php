<?php

namespace App\Models;

use Database\Factories\ApplicationFactory;
use Illuminate\Database\Eloquent\Builder;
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

    public function scopeForStatus(Builder $query, ?string $status): Builder
    {
        if ($status !== null && in_array($status, self::STATUSES, true)) {
            $query->where('statut', $status);
        }

        return $query;
    }

    public function scopeForType(Builder $query, ?string $type): Builder
    {
        if ($type !== null && in_array($type, self::TYPES, true)) {
            $query->where('type', $type);
        }

        return $query;
    }

    public function scopeSearch(Builder $query, ?string $term): Builder
    {
        $cleanTerm = $term !== null ? trim($term) : '';

        if ($cleanTerm === '') {
            return $query;
        }

        $escaped = str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $cleanTerm);
        $pattern = "%{$escaped}%";

        return $query->where(function (Builder $subQuery) use ($pattern) {
            $subQuery
                ->where('entreprise', 'like', $pattern)
                ->orWhere('poste', 'like', $pattern)
                ->orWhere('notes', 'like', $pattern);
        });
    }
}
