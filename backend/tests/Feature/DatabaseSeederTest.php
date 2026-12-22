<?php

namespace Tests\Feature;

use App\Models\Application;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DatabaseSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_database_seeder_creates_demo_user_and_applications_idempotently(): void
    {
        $this->seed(DatabaseSeeder::class);

        $user = User::where('email', 'tania@jalon.fr')->first();
        $this->assertNotNull($user);
        $this->assertSame(6, Application::where('user_id', $user->id)->count());

        // Relancer le seeder ne doit pas dupliquer les données
        $this->seed(DatabaseSeeder::class);

        $this->assertSame(1, User::where('email', 'tania@jalon.fr')->count());
        $this->assertSame(6, Application::where('user_id', $user->id)->count());
    }
}
