<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class SettingsAndNotificationsEdgeCasesTest extends TestCase
{
    use RefreshDatabase;

    public function test_unauthenticated_requests_to_settings_and_notifications_return_401(): void
    {
        $this->patchJson('/api/settings', [])->assertUnauthorized();
        $this->getJson('/api/notifications/read')->assertUnauthorized();
        $this->postJson('/api/notifications/read', [])->assertUnauthorized();
        $this->deleteJson('/api/notifications/read')->assertUnauthorized();
    }

    public function test_user_can_save_settings_keeping_their_own_email_and_new_user_gets_default_prefs(): void
    {
        $user = User::factory()->create([
            'name' => 'Tania',
            'email' => 'tania@jalon.fr',
        ]);

        Sanctum::actingAs($user);

        $this->getJson('/api/auth/me')
            ->assertOk()
            ->assertJsonPath('user.prefs', [
                'followUpDays' => 7,
                'alertFollowUp' => true,
                'alertInterview' => true,
                'density' => 'comfortable',
                'cardGlow' => true,
            ]);

        $this->patchJson('/api/settings', [
            'name' => 'Tania Dev',
            'email' => 'tania@jalon.fr',
            'prefs' => [
                'followUpDays' => 14,
                'alertFollowUp' => true,
                'alertInterview' => false,
                'density' => 'comfortable',
                'cardGlow' => true,
            ],
        ])
            ->assertOk()
            ->assertJsonPath('user.name', 'Tania Dev')
            ->assertJsonPath('user.prefs.followUpDays', 14);
    }

    public function test_mark_notifications_read_validates_payload(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->postJson('/api/notifications/read', [
            'notification_keys' => [],
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['notification_keys']);

        $this->postJson('/api/notifications/read', [
            'notification_keys' => [str_repeat('x', 101)],
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['notification_keys.0']);
    }
}
