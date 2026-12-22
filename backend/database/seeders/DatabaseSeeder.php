<?php

namespace Database\Seeders;

use App\Models\Application;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::firstOrCreate(
            ['email' => 'tania@jalon.fr'],
            [
                'name' => 'Tania',
                'password' => 'password123',
            ],
        );

        if ($user->applications()->exists()) {
            return;
        }

        $demoApplications = [
            [
                'entreprise' => 'Atelier Kora',
                'poste' => 'Développeur Front-End React — Stage',
                'type' => 'stage',
                'lien' => 'https://atelierkora.com/jobs/react',
                'date_envoi' => now()->subDays(12)->toDateString(),
                'statut' => 'envoyee',
                'notes' => "Candidature envoyée via le site carrière avec portfolio. Relancer avec le lien du projet de fin d'études.",
            ],
            [
                'entreprise' => 'NovaTech Labs',
                'poste' => 'Ingénieur Full Stack Laravel / React',
                'type' => 'emploi',
                'lien' => 'https://novatech.example/careers',
                'date_envoi' => now()->subDays(4)->toDateString(),
                'statut' => 'entretien',
                'notes' => 'Entretien technique prévu jeudi à 14h30. Préparer la démo API REST.',
            ],
            [
                'entreprise' => 'Solaria Systems',
                'poste' => 'Développeur Python & IA — Stage',
                'type' => 'stage',
                'lien' => 'https://solaria.example/ai-stage',
                'date_envoi' => now()->subDays(18)->toDateString(),
                'statut' => 'acceptee',
                'notes' => 'Offre reçue ! Contrat de 6 mois, début février.',
            ],
            [
                'entreprise' => 'Fintech Sahel',
                'poste' => 'Développeur Mobile React Native',
                'type' => 'alternance',
                'lien' => 'https://fintechsahel.example/jobs',
                'date_envoi' => now()->subDays(9)->toDateString(),
                'statut' => 'envoyee',
                'notes' => 'Échange rapide sur LinkedIn avec le lead mobile avant envoi.',
            ],
            [
                'entreprise' => 'Lumina Studio',
                'poste' => 'UI Engineer (React & Animations)',
                'type' => 'emploi',
                'lien' => 'https://lumina.example/ui',
                'date_envoi' => now()->subDays(2)->toDateString(),
                'statut' => 'envoyee',
                'notes' => 'Studio orienté design éditorial. Lettre personnalisée jointe.',
            ],
            [
                'entreprise' => 'Borealis Cloud',
                'poste' => 'Ingénieur Backend Node.js',
                'type' => 'emploi',
                'lien' => 'https://borealis.example/backend',
                'date_envoi' => now()->subDays(15)->toDateString(),
                'statut' => 'refusee',
                'notes' => 'Poste pourvu en interne. Garder le contact.',
            ],
        ];

        foreach ($demoApplications as $data) {
            $user->applications()->create($data);
        }
    }
}
