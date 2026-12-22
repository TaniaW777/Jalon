<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $pref = $this->preference;

        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'prefs' => [
                'followUpDays' => $pref?->follow_up_days ?? 7,
                'alertFollowUp' => $pref?->alert_follow_up ?? true,
                'alertInterview' => $pref?->alert_interview ?? true,
                'density' => $pref?->density ?? 'comfortable',
                'cardGlow' => $pref?->card_glow ?? true,
            ],
            'read_notification_ids' => $this->readNotificationEntries
                ->pluck('notification_key')
                ->values()
                ->all(),
            'created_at' => $this->created_at?->toISOString(),
        ];
    }
}
