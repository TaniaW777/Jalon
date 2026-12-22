<?php

namespace Tests\Feature;

use App\Models\Application;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ApplicationTest extends TestCase
{
    use RefreshDatabase;

    public function test_unauthenticated_user_cannot_access_applications(): void
    {
        $this->getJson('/api/applications')->assertUnauthorized();
        $this->postJson('/api/applications', [])->assertUnauthorized();
    }

    public function test_user_lists_only_their_own_applications_with_filters(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();

        Application::factory()->create([
            'user_id' => $owner->id,
            'entreprise' => 'Atelier Kora',
            'poste' => 'Développeur React',
            'type' => 'stage',
            'statut' => 'envoyee',
            'date_envoi' => now()->subDays(5)->toDateString(),
        ]);

        Application::factory()->create([
            'user_id' => $owner->id,
            'entreprise' => 'NovaTech Labs',
            'poste' => 'Ingénieur Laravel',
            'type' => 'emploi',
            'statut' => 'entretien',
            'date_envoi' => now()->subDays(1)->toDateString(),
        ]);

        Application::factory()->create([
            'user_id' => $other->id,
            'entreprise' => 'Entreprise Autre Utilisateur',
            'poste' => 'Secret',
            'type' => 'stage',
            'statut' => 'envoyee',
        ]);

        Sanctum::actingAs($owner);

        $this->getJson('/api/applications')
            ->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonPath('data.0.entreprise', 'NovaTech Labs')
            ->assertJsonPath('data.1.entreprise', 'Atelier Kora');

        $this->getJson('/api/applications?statut=entretien')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.entreprise', 'NovaTech Labs');

        $this->getJson('/api/applications?type=stage&search=Kora')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.entreprise', 'Atelier Kora');
    }

    public function test_user_can_create_an_application(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $date = now()->subDays(2)->toDateString();

        $response = $this->postJson('/api/applications', [
            'entreprise' => 'Lumina Studio',
            'poste' => 'UI Engineer',
            'type' => 'alternance',
            'lien' => 'https://lumina.example/ui',
            'date_envoi' => $date,
            'statut' => 'envoyee',
            'notes' => 'Portfolio envoyé.',
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('data.entreprise', 'Lumina Studio')
            ->assertJsonPath('data.type', 'alternance')
            ->assertJsonPath('data.statut', 'envoyee')
            ->assertJsonPath('data.date_envoi', $date);

        $this->assertDatabaseHas('applications', [
            'user_id' => $user->id,
            'entreprise' => 'Lumina Studio',
            'type' => 'alternance',
        ]);
    }

    public function test_create_application_validates_fields_with_french_messages(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $response = $this->postJson('/api/applications', [
            'entreprise' => '',
            'poste' => '',
            'type' => 'freelance',
            'lien' => 'pas-une-url',
            'date_envoi' => now()->addDays(2)->toDateString(),
            'statut' => 'inconnu',
        ]);

        $response
            ->assertUnprocessable()
            ->assertJsonValidationErrors([
                'entreprise',
                'poste',
                'type',
                'lien',
                'date_envoi',
                'statut',
            ])
            ->assertJsonPath('errors.date_envoi.0', "La date d'envoi ne peut pas être dans le futur.");
    }

    public function test_user_can_show_and_partially_patch_own_application(): void
    {
        $user = User::factory()->create();
        $application = Application::factory()->create([
            'user_id' => $user->id,
            'entreprise' => 'Solaria Systems',
            'statut' => 'envoyee',
            'notes' => 'Note initiale',
        ]);

        Sanctum::actingAs($user);

        $this->getJson("/api/applications/{$application->id}")
            ->assertOk()
            ->assertJsonPath('data.id', $application->id);

        $this->patchJson("/api/applications/{$application->id}", [
            'statut' => 'entretien',
        ])
            ->assertOk()
            ->assertJsonPath('data.statut', 'entretien')
            ->assertJsonPath('data.entreprise', 'Solaria Systems');

        $this->patchJson("/api/applications/{$application->id}", [
            'notes' => 'Entretien technique confirmé.',
        ])
            ->assertOk()
            ->assertJsonPath('data.notes', 'Entretien technique confirmé.');

        $this->assertDatabaseHas('applications', [
            'id' => $application->id,
            'statut' => 'entretien',
            'notes' => 'Entretien technique confirmé.',
        ]);
    }

    public function test_user_can_delete_own_application(): void
    {
        $user = User::factory()->create();
        $application = Application::factory()->create(['user_id' => $user->id]);

        Sanctum::actingAs($user);

        $this->deleteJson("/api/applications/{$application->id}")
            ->assertNoContent();

        $this->assertDatabaseMissing('applications', ['id' => $application->id]);
    }

    public function test_user_cannot_view_update_or_delete_another_users_application(): void
    {
        $owner = User::factory()->create();
        $intruder = User::factory()->create();

        $application = Application::factory()->create([
            'user_id' => $owner->id,
            'entreprise' => 'Confidentiel SA',
            'statut' => 'envoyee',
        ]);

        Sanctum::actingAs($intruder);

        $this->getJson("/api/applications/{$application->id}")
            ->assertForbidden();

        $this->patchJson("/api/applications/{$application->id}", [
            'statut' => 'acceptee',
        ])->assertForbidden();

        $this->patchJson("/api/applications/{$application->id}", [
            'statut' => 'invalide',
        ])->assertForbidden();

        $this->deleteJson("/api/applications/{$application->id}")
            ->assertForbidden();

        $this->assertDatabaseHas('applications', [
            'id' => $application->id,
            'entreprise' => 'Confidentiel SA',
            'statut' => 'envoyee',
        ]);
    }
}
