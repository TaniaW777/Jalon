<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthEdgeCasesTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_normalizes_email_case_and_whitespace(): void
    {
        User::factory()->create([
            'email' => 'tania@jalon.fr',
            'password' => 'secret123',
        ]);

        $this->postJson('/api/auth/login', [
            'email' => '  TANIA@Jalon.FR  ',
            'password' => 'secret123',
        ])
            ->assertOk()
            ->assertJsonPath('user.email', 'tania@jalon.fr');
    }

    public function test_login_validates_missing_or_invalid_fields_with_422(): void
    {
        $this->postJson('/api/auth/login', [
            'email' => 'pas-un-email',
            'password' => '',
        ])
            ->assertUnprocessable()
            ->assertJsonPath('code', 'VALIDATION_ERROR')
            ->assertJsonValidationErrors(['email', 'password']);
    }

    public function test_revoked_token_is_rejected_and_other_device_token_remains_valid(): void
    {
        $user = User::factory()->create();
        $tokenA = $user->createToken('appareil-a')->plainTextToken;
        $tokenB = $user->createToken('appareil-b')->plainTextToken;

        $this->withToken($tokenA)
            ->postJson('/api/auth/logout')
            ->assertNoContent();

        $this->app['auth']->forgetGuards();

        $this->withToken($tokenA)
            ->getJson('/api/auth/me')
            ->assertUnauthorized()
            ->assertJsonPath('code', 'UNAUTHENTICATED');

        $this->app['auth']->forgetGuards();

        $this->withToken($tokenB)
            ->getJson('/api/auth/me')
            ->assertOk()
            ->assertJsonPath('user.id', $user->id);
    }
}
