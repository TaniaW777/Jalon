<?php

namespace Tests\Unit;

use App\Models\Application;
use App\Models\UserPreference;
use PHPUnit\Framework\TestCase;

class ApplicationConstantsTest extends TestCase
{
    public function test_application_allowed_statuses_and_types_match_domain_contract(): void
    {
        $this->assertSame(['envoyee', 'entretien', 'acceptee', 'refusee'], Application::STATUSES);
        $this->assertSame(['stage', 'alternance', 'emploi'], Application::TYPES);
    }

    public function test_user_preference_allowed_options_match_domain_contract(): void
    {
        $this->assertSame([5, 7, 10, 14], UserPreference::FOLLOW_UP_DAYS_OPTIONS);
        $this->assertSame(['comfortable', 'compact'], UserPreference::DENSITIES);
    }
}
