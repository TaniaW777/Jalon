<?php

namespace Tests\Unit;

use App\Models\Application;
use App\Models\User;
use App\Policies\ApplicationPolicy;
use PHPUnit\Framework\TestCase;

class ApplicationPolicyTest extends TestCase
{
    public function test_owner_can_view_update_and_delete_application(): void
    {
        $policy = new ApplicationPolicy;
        $owner = new User;
        $owner->id = 42;

        $application = new Application;
        $application->user_id = 42;

        $this->assertTrue($policy->viewAny($owner));
        $this->assertTrue($policy->create($owner));
        $this->assertTrue($policy->view($owner, $application));
        $this->assertTrue($policy->update($owner, $application));
        $this->assertTrue($policy->delete($owner, $application));
    }

    public function test_other_user_is_denied_view_update_and_delete(): void
    {
        $policy = new ApplicationPolicy;
        $other = new User;
        $other->id = 99;

        $application = new Application;
        $application->user_id = 42;

        $this->assertFalse($policy->view($other, $application));
        $this->assertFalse($policy->update($other, $application));
        $this->assertFalse($policy->delete($other, $application));
    }
}
