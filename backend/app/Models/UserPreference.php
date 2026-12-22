<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserPreference extends Model
{
    public const FOLLOW_UP_DAYS_OPTIONS = [5, 7, 10, 14];

    public const DENSITIES = ['comfortable', 'compact'];

    protected $fillable = [
        'user_id',
        'follow_up_days',
        'alert_follow_up',
        'alert_interview',
        'density',
        'card_glow',
    ];

    protected function casts(): array
    {
        return [
            'follow_up_days' => 'integer',
            'alert_follow_up' => 'boolean',
            'alert_interview' => 'boolean',
            'card_glow' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
