<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Notification\MarkNotificationsReadRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class ReadNotificationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $ids = $request->user()
            ->readNotificationEntries()
            ->pluck('notification_key')
            ->values()
            ->all();

        return response()->json([
            'read_notification_ids' => $ids,
        ]);
    }

    public function store(MarkNotificationsReadRequest $request): JsonResponse
    {
        $user = $request->user();
        $keys = array_values(array_unique($request->validated('notification_keys')));

        foreach ($keys as $key) {
            $user->readNotificationEntries()->firstOrCreate(
                ['notification_key' => $key],
                ['read_at' => now()],
            );
        }

        $ids = $user->readNotificationEntries()
            ->pluck('notification_key')
            ->values()
            ->all();

        return response()->json([
            'read_notification_ids' => $ids,
        ]);
    }

    public function destroy(Request $request): Response
    {
        $request->user()->readNotificationEntries()->delete();

        return response()->noContent();
    }
}
