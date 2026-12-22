<?php

namespace Database\Factories;

use App\Models\Application;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Application>
 */
class ApplicationFactory extends Factory
{
    protected $model = Application::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'entreprise' => fake()->company(),
            'poste' => fake()->jobTitle(),
            'type' => fake()->randomElement(Application::TYPES),
            'lien' => fake()->url(),
            'date_envoi' => fake()->dateTimeBetween('-30 days', 'now')->format('Y-m-d'),
            'statut' => fake()->randomElement(Application::STATUSES),
            'notes' => fake()->sentence(),
        ];
    }
}
