<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\UpdateSettingsRequest;
use App\Http\Resources\UserResource;
use Illuminate\Http\JsonResponse;

class SettingsController extends Controller
{
    public function update(UpdateSettingsRequest $request): JsonResponse
    {
        $user = $request->user();
        $validated = $request->validated();

        $user->update([
            'name' => $validated['name'],
            'email' => $validated['email'],
        ]);

        $prefs = $validated['prefs'];
        $user->preference()->updateOrCreate(
            ['user_id' => $user->id],
            [
                'follow_up_days' => $prefs['followUpDays'],
                'alert_follow_up' => $prefs['alertFollowUp'],
                'alert_interview' => $prefs['alertInterview'],
                'density' => $prefs['density'],
                'card_glow' => $prefs['cardGlow'],
            ],
        );

        $user->load(['preference', 'readNotificationEntries']);

        return response()->json([
            'user' => new UserResource($user),
        ]);
    }
}
