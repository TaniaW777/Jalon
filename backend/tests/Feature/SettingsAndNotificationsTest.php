<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class SettingsAndNotificationsTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_update_profile_and_preferences_and_persist_them(): void
    {
        $user = User::factory()->create([
            'name' => 'Tania',
            'email' => 'tania@jalon.fr',
        ]);

        Sanctum::actingAs($user);

        $response = $this->patchJson('/api/settings', [
            'name' => '  Tania W.  ',
            'email' => '  Tania.W@Jalon.fr  ',
            'prefs' => [
                'followUpDays' => 10,
                'alertFollowUp' => false,
                'alertInterview' => true,
                'density' => 'compact',
                'cardGlow' => false,
            ],
        ]);

        $response
            ->assertOk()
            ->assertJsonPath('user.name', 'Tania W.')
            ->assertJsonPath('user.email', 'tania.w@jalon.fr')
            ->assertJsonPath('user.prefs.followUpDays', 10)
            ->assertJsonPath('user.prefs.alertFollowUp', false)
            ->assertJsonPath('user.prefs.alertInterview', true)
            ->assertJsonPath('user.prefs.density', 'compact')
            ->assertJsonPath('user.prefs.cardGlow', false);

        $this->getJson('/api/auth/me')
            ->assertOk()
            ->assertJsonPath('user.name', 'Tania W.')
            ->assertJsonPath('user.prefs.followUpDays', 10)
            ->assertJsonPath('user.prefs.density', 'compact');
    }

    public function test_settings_validation_rejects_invalid_values_and_duplicate_email(): void
    {
        $other = User::factory()->create(['email' => 'pris@jalon.fr']);
        $user = User::factory()->create(['email' => 'moi@jalon.fr']);

        Sanctum::actingAs($user);

        $this->patchJson('/api/settings', [
            'name' => '',
            'email' => $other->email,
            'prefs' => [
                'followUpDays' => 99,
                'alertFollowUp' => true,
                'alertInterview' => true,
                'density' => 'mega',
                'cardGlow' => true,
            ],
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors([
                'name',
                'email',
                'prefs.followUpDays',
                'prefs.density',
            ]);
    }

    public function test_user_can_mark_and_reset_read_notifications_with_strict_isolation(): void
    {
        $userA = User::factory()->create();
        $userB = User::factory()->create();

        Sanctum::actingAs($userA);

        $this->postJson('/api/notifications/read', [
            'notification_keys' => ['followup-1', 'interview-2'],
        ])
            ->assertOk()
            ->assertJsonCount(2, 'read_notification_ids');

        // Idempotent duplicate mark
        $this->postJson('/api/notifications/read', [
            'notification_keys' => ['followup-1', 'accepted-3'],
        ])
            ->assertOk()
            ->assertJsonCount(3, 'read_notification_ids');

        // User B must not see User A's read notifications and deleting B's must not touch A's
        Sanctum::actingAs($userB);

        $this->getJson('/api/notifications/read')
            ->assertOk()
            ->assertJsonCount(0, 'read_notification_ids');

        $this->deleteJson('/api/notifications/read')->assertNoContent();

        // User A still has 3 read notifications, then resets their own
        Sanctum::actingAs($userA);

        $this->getJson('/api/notifications/read')
            ->assertOk()
            ->assertJsonCount(3, 'read_notification_ids');

        $this->deleteJson('/api/notifications/read')->assertNoContent();

        $this->getJson('/api/notifications/read')
            ->assertOk()
            ->assertJsonCount(0, 'read_notification_ids');
    }
}
