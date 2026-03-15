<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\RoleAndPermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->artisan('db:seed', ['--class' => RoleAndPermissionSeeder::class]);
        $this->app->make(\Spatie\Permission\PermissionRegistrar::class)->forgetCachedPermissions();
    }

    public function test_guests_are_redirected_to_the_login_page()
    {
        $this->get(route('dashboard'))->assertRedirect(route('login'));
    }

    public function test_authenticated_admins_can_visit_the_route()
    {
        $user = User::factory()->admin()->create();
        $this->actingAs($user);
        $this->get(route('dashboard'))->assertOk();
    }

    public function test_authenticated_alumnos_must_redirect_to_the_solicitudes_alumno_page()
    {
        $user = User::factory()->alumno()->create();
        $this->actingAs($user);

        $this->get(route('dashboard'))->assertRedirect(route('solicitudes.alumno'));
    }
}
