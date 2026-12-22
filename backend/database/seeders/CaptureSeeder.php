<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class CaptureSeeder extends Seeder
{
    public const DEMO_EMAIL = 'camille.demo@jalon.example';

    public const DEMO_PASSWORD = 'JalonDemo2026!';

    public function run(): void
    {
        $user = User::updateOrCreate(
            ['email' => self::DEMO_EMAIL],
            [
                'name' => 'Camille',
                'password' => self::DEMO_PASSWORD,
            ],
        );

        $user->applications()->delete();
        $user->readNotificationEntries()->delete();
        $user->preference()->updateOrCreate(
            ['user_id' => $user->id],
            [
                'follow_up_days' => 7,
                'alert_follow_up' => true,
                'alert_interview' => true,
                'density' => 'comfortable',
                'card_glow' => true,
            ],
        );

        $fixtures = [
            [
                'entreprise' => 'Atelier Kora',
                'poste' => 'Développeur Front-End React — Stage',
                'type' => 'stage',
                'lien' => 'https://atelierkora.example/jobs/react',
                'date_envoi' => now()->subDays(11)->toDateString(),
                'statut' => 'envoyee',
                'notes' => 'Candidature envoyée avec portfolio React. Relance prévue cette semaine.',
            ],
            [
                'entreprise' => 'NovaTech Labs',
                'poste' => 'Ingénieur Full Stack Laravel / React',
                'type' => 'emploi',
                'lien' => 'https://novatech.example/careers/fullstack',
                'date_envoi' => now()->subDays(3)->toDateString(),
                'statut' => 'entretien',
                'notes' => 'Entretien technique jeudi à 14h30. Préparer la démo API REST et les tests Feature.',
            ],
            [
                'entreprise' => 'Solaria Systems',
                'poste' => 'Développeur Python & IA — Stage',
                'type' => 'stage',
                'lien' => 'https://solaria.example/stages/ia',
                'date_envoi' => now()->subDays(5)->toDateString(),
                'statut' => 'acceptee',
                'notes' => 'Offre confirmée pour un stage de 6 mois avec intégration en février.',
            ],
            [
                'entreprise' => 'Fintech Sahel',
                'poste' => 'Développeur Mobile React Native',
                'type' => 'alternance',
                'lien' => 'https://fintechsahel.example/jobs/mobile',
                'date_envoi' => now()->subDays(9)->toDateString(),
                'statut' => 'envoyee',
                'notes' => 'Premier échange positif avec le responsable technique avant envoi du CV.',
            ],
            [
                'entreprise' => 'Lumina Studio',
                'poste' => 'UI Engineer (React & Design System)',
                'type' => 'emploi',
                'lien' => 'https://lumina.example/jobs/ui-engineer',
                'date_envoi' => now()->subDays(1)->toDateString(),
                'statut' => 'envoyee',
                'notes' => 'Lettre personnalisée centrée sur l’accessibilité et la performance front-end.',
            ],
            [
                'entreprise' => 'Borealis Cloud',
                'poste' => 'Ingénieur Back-End PHP / Laravel',
                'type' => 'alternance',
                'lien' => 'https://borealis.example/careers/backend',
                'date_envoi' => now()->subDays(6)->toDateString(),
                'statut' => 'refusee',
                'notes' => 'Poste pourvu en interne. Retour constructif de l’équipe recrutement.',
            ],
        ];

        foreach ($fixtures as $item) {
            $user->applications()->create($item);
        }
    }
}
