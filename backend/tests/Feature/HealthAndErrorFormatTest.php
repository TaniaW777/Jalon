<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class HealthAndErrorFormatTest extends TestCase
{
    use RefreshDatabase;

    public function test_unknown_api_route_returns_standard_404_json(): void
    {
        $this->getJson('/api/route-inexistante')
            ->assertNotFound()
            ->assertExactJson([
                'code' => 'NOT_FOUND',
                'message' => 'Ressource introuvable.',
            ]);
    }

    public function test_missing_application_returns_french_model_404_json(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->getJson('/api/applications/999999')
            ->assertNotFound()
            ->assertExactJson([
                'code' => 'NOT_FOUND',
                'message' => 'Candidature introuvable.',
            ]);
    }

    public function test_disallowed_http_method_returns_standard_405_json(): void
    {
        $this->deleteJson('/api/auth/login')
            ->assertStatus(405)
            ->assertExactJson([
                'code' => 'METHOD_NOT_ALLOWED',
                'message' => 'Méthode HTTP non autorisée pour cette route.',
            ]);
    }
}
