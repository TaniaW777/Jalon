<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\RateLimiter;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class SecurityTest extends TestCase
{
    use RefreshDatabase;

    public function test_api_responses_include_defensive_security_headers(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $response = $this->getJson('/api/auth/me');

        $response
            ->assertOk()
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'DENY')
            ->assertHeader('Referrer-Policy', 'no-referrer')
            ->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

        $this->assertStringContainsString('no-store', (string) $response->headers->get('Cache-Control'));
    }

    public function test_issued_sanctum_token_has_prefix_and_expires_after_configured_lifetime(): void
    {
        $user = User::factory()->create([
            'email' => 'expire@jalon.fr',
            'password' => 'secret123',
        ]);

        $loginResponse = $this->postJson('/api/auth/login', [
            'email' => 'expire@jalon.fr',
            'password' => 'secret123',
        ])->assertOk();

        $token = $loginResponse->json('token');
        $this->assertStringContainsString('|jalon_', $token);

        $this->withToken($token)
            ->getJson('/api/auth/me')
            ->assertOk();

        $this->travel(8)->days();
        $this->app['auth']->forgetGuards();

        $this->withToken($token)
            ->getJson('/api/auth/me')
            ->assertUnauthorized()
            ->assertJsonPath('code', 'UNAUTHENTICATED');
    }

    public function test_register_endpoint_is_rate_limited(): void
    {
        RateLimiter::clear('127.0.0.1');

        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/auth/register', [
                'name' => 'Test',
                'email' => "rate{$i}@jalon.fr",
                'password' => '123',
                'password_confirmation' => '123',
            ])->assertUnprocessable();
        }

        $this->postJson('/api/auth/register', [
            'name' => 'Test',
            'email' => 'rate6@jalon.fr',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
        ])
            ->assertStatus(429)
            ->assertJsonPath('code', 'TOO_MANY_REQUESTS');
    }

    public function test_cors_allows_configured_frontend_origin_and_blocks_unknown_origin(): void
    {
        $this->withHeaders([
            'Origin' => 'http://localhost:5173',
            'Access-Control-Request-Method' => 'PATCH',
        ])->options('/api/applications')
            ->assertHeader('Access-Control-Allow-Origin', 'http://localhost:5173');

        $evilResponse = $this->withHeaders([
            'Origin' => 'https://evil.example',
            'Access-Control-Request-Method' => 'GET',
        ])->options('/api/applications');

        $this->assertNull($evilResponse->headers->get('Access-Control-Allow-Origin'));
    }
}
