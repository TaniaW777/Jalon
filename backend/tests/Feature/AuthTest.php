<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\RateLimiter;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_register_with_valid_data_and_receives_token(): void
    {
        $response = $this->postJson('/api/auth/register', [
            'name' => 'Tania',
            'email' => 'Tania@Jalon.fr',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
        ]);

        $response
            ->assertCreated()
            ->assertJsonStructure([
                'user' => ['id', 'name', 'email', 'created_at'],
                'token',
            ])
            ->assertJsonPath('user.name', 'Tania')
            ->assertJsonPath('user.email', 'tania@jalon.fr');

        $this->assertDatabaseHas('users', [
            'email' => 'tania@jalon.fr',
            'name' => 'Tania',
        ]);
    }

    public function test_register_rejects_password_shorter_than_8_characters(): void
    {
        $response = $this->postJson('/api/auth/register', [
            'name' => 'Tania',
            'email' => 'tania@jalon.fr',
            'password' => '1234567',
            'password_confirmation' => '1234567',
        ]);

        $response
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['password'])
            ->assertJsonPath('errors.password.0', 'Le mot de passe doit contenir au moins 8 caractères.');
    }

    public function test_register_rejects_duplicate_email_and_mismatched_password(): void
    {
        User::factory()->create(['email' => 'tania@jalon.fr']);

        $response = $this->postJson('/api/auth/register', [
            'name' => 'Tania',
            'email' => 'tania@jalon.fr',
            'password' => 'secret123',
            'password_confirmation' => 'autre1234',
        ]);

        $response
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['email', 'password']);
    }

    public function test_user_can_login_with_valid_credentials(): void
    {
        $user = User::factory()->create([
            'email' => 'tania@jalon.fr',
            'password' => 'secret123',
        ]);

        $response = $this->postJson('/api/auth/login', [
            'email' => 'tania@jalon.fr',
            'password' => 'secret123',
        ]);

        $response
            ->assertOk()
            ->assertJsonPath('user.id', $user->id)
            ->assertJsonPath('user.email', 'tania@jalon.fr')
            ->assertJsonStructure(['user', 'token']);
    }

    public function test_login_rejects_invalid_credentials(): void
    {
        User::factory()->create([
            'email' => 'tania@jalon.fr',
            'password' => 'secret123',
        ]);

        $response = $this->postJson('/api/auth/login', [
            'email' => 'tania@jalon.fr',
            'password' => 'mauvais-mdp',
        ]);

        $response
            ->assertUnauthorized()
            ->assertJsonPath('message', 'Adresse email ou mot de passe incorrect.');
    }

    public function test_login_is_rate_limited_after_five_attempts(): void
    {
        $email = 'throttle@jalon.fr';
        RateLimiter::clear($email.'|127.0.0.1');

        User::factory()->create([
            'email' => $email,
            'password' => 'secret123',
        ]);

        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/auth/login', [
                'email' => $email,
                'password' => 'wrongpass',
            ])->assertUnauthorized();
        }

        $this->postJson('/api/auth/login', [
            'email' => $email,
            'password' => 'wrongpass',
        ])
            ->assertStatus(429)
            ->assertJsonPath('message', 'Trop de tentatives de connexion. Veuillez réessayer dans une minute.');
    }

    public function test_authenticated_user_can_fetch_me_and_logout_revokes_token(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('test-token')->plainTextToken;

        $this->withToken($token)
            ->getJson('/api/auth/me')
            ->assertOk()
            ->assertJsonPath('user.id', $user->id);

        $this->withToken($token)
            ->postJson('/api/auth/logout')
            ->assertNoContent();

        $this->assertDatabaseCount('personal_access_tokens', 0);
    }

    public function test_unauthenticated_request_to_me_returns_401(): void
    {
        $this->getJson('/api/auth/me')
            ->assertUnauthorized()
            ->assertJsonPath('message', 'Authentification requise. Veuillez vous connecter.');
    }
}
