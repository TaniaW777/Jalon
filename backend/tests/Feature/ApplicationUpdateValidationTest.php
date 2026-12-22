<?php

namespace Tests\Feature;

use App\Models\Application;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ApplicationUpdateValidationTest extends TestCase
{
    use RefreshDatabase;

    public function test_patch_rejects_non_http_urls_future_dates_and_invalid_enum_values(): void
    {
        $user = User::factory()->create();
        $application = Application::factory()->create([
            'user_id' => $user->id,
            'statut' => 'envoyee',
            'type' => 'stage',
        ]);

        Sanctum::actingAs($user);

        $this->patchJson("/api/applications/{$application->id}", [
            'entreprise' => '   ',
            'type' => 'cdi',
            'statut' => 'archivee',
            'lien' => 'javascript:alert(1)',
            'date_envoi' => now()->addDay()->toDateString(),
        ])
            ->assertUnprocessable()
            ->assertJsonPath('code', 'VALIDATION_ERROR')
            ->assertJsonValidationErrors([
                'entreprise',
                'type',
                'statut',
                'lien',
                'date_envoi',
            ]);
    }

    public function test_patch_can_clear_lien_to_null(): void
    {
        $user = User::factory()->create();
        $application = Application::factory()->create([
            'user_id' => $user->id,
            'lien' => 'https://example.com/offre',
        ]);

        Sanctum::actingAs($user);

        $this->patchJson("/api/applications/{$application->id}", [
            'lien' => '',
        ])
            ->assertOk()
            ->assertJsonPath('data.lien', null);

        $this->assertDatabaseHas('applications', [
            'id' => $application->id,
            'lien' => null,
        ]);
    }
}
