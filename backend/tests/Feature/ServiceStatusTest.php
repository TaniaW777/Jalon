<?php

namespace Tests\Feature;

use Tests\TestCase;

class ServiceStatusTest extends TestCase
{
    public function test_root_returns_api_status_json(): void
    {
        $this->getJson('/')
            ->assertOk()
            ->assertExactJson([
                'app' => config('app.name'),
                'status' => 'ok',
            ]);
    }

    public function test_up_healthcheck_returns_200(): void
    {
        $this->get('/up')->assertOk();
    }
}
