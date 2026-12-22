<?php

namespace Tests\Feature;

use App\Models\Application;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ApplicationFilteringAndValidationTest extends TestCase
{
    use RefreshDatabase;

    public function test_search_escapes_sql_wildcards_and_matches_notes_and_poste(): void
    {
        $user = User::factory()->create();

        Application::factory()->create([
            'user_id' => $user->id,
            'entreprise' => 'Studio 100% Web',
            'poste' => 'Développeur Front-End',
            'notes' => 'Rémunération fixe',
        ]);

        Application::factory()->create([
            'user_id' => $user->id,
            'entreprise' => 'Studio 1000 Web',
            'poste' => 'Ingénieur DevOps',
            'notes' => 'Projet docker_compose interne',
        ]);

        Sanctum::actingAs($user);

        $this->getJson('/api/applications?search=100%25')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.entreprise', 'Studio 100% Web');

        $this->getJson('/api/applications?search=docker_compose')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.entreprise', 'Studio 1000 Web');
    }

    public function test_invalid_filter_values_are_safely_ignored(): void
    {
        $user = User::factory()->create();
        Application::factory()->count(2)->create(['user_id' => $user->id]);

        Sanctum::actingAs($user);

        $this->getJson('/api/applications?statut=inconnu&type=invalide')
            ->assertOk()
            ->assertJsonCount(2, 'data');
    }

    public function test_store_accepts_empty_lien_as_null_and_rejects_bad_date_and_long_notes(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $this->postJson('/api/applications', [
            'entreprise' => 'Atelier Clair',
            'poste' => 'Développeur Full Stack',
            'type' => 'emploi',
            'lien' => '   ',
            'date_envoi' => now()->toDateString(),
            'statut' => 'envoyee',
            'notes' => '',
        ])
            ->assertCreated()
            ->assertJsonPath('data.lien', null);

        $this->postJson('/api/applications', [
            'entreprise' => 'Atelier Clair',
            'poste' => 'Développeur Full Stack',
            'type' => 'emploi',
            'date_envoi' => '22/12/2026',
            'statut' => 'envoyee',
            'notes' => str_repeat('a', 5001),
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['date_envoi', 'notes']);
    }
}
