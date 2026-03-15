<?php

namespace Tests\Feature\Http\Controllers\Api;

use App\Classes\TipoSolicitud\Ley\Orfandad;
use App\Models\Solicitud;
use App\Models\Requisito;
use App\Models\User;
use App\Models\Observacion;
use Database\Seeders\RoleAndPermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SolicitudControllerTest extends TestCase
{
    use RefreshDatabase, WithFaker;

    protected function setUp(): void
    {
        parent::setUp();
        $this->artisan('db:seed', ['--class' => RoleAndPermissionSeeder::class]);
        $this->app->make(\Spatie\Permission\PermissionRegistrar::class)->forgetCachedPermissions();
        Storage::fake('local');
    }

    /** @test */
    public function it_can_list_solicitudes_for_admin()
    {
        $admin = User::factory()->admin()->create();

        $response = $this->actingAs($admin)
            ->getJson(route('api.solicitudes.datatable'));

        $response->assertStatus(200)
            ->assertJsonStructure([
                'data',
                'recordsTotal',
                'recordsFiltered',
                'draw'
            ]);
    }

    /** @test */
    public function it_can_list_own_solicitudes_for_student()
    {
        $user = User::factory()->alumno()->create(['num_mat' => 'A12345']);
        $response = $this->actingAs($user)
            ->getJson(route('api.solicitudes.alumno.datatable'));

        $response->assertStatus(200)
            ->assertJsonStructure([
                'data',
                'recordsTotal',
                'recordsFiltered',
                'draw'
            ]);
    }

    /** @test */
    public function it_can_show_solicitud()
    {
        $user = User::factory()->alumno()->create(['num_mat' => 'A12345']);
        $solicitud = Solicitud::factory()->create(['nummat' => 'A12345']);

        $response = $this->actingAs($user)
            ->getJson(route('api.solicitudes.show', $solicitud));

        $response->assertStatus(200)
            ->assertJsonStructure([
                'id',
                'nummat',
                'estado',
                'created_at',
                'updated_at',
                'm_cliente',
                't_beneficio_beca',
                't_beneficio_motivo',
                'requisitos'
            ]);
    }

    /** @test */
    public function it_can_store_new_solicitud()
    {
        $user = User::factory()->admin()->create();


        $data = [
            'nummat' => '73655784',
            'codper' => '2025-2',
            'tipoSolicitudClassName' => Orfandad::class,
            'comentarios_solicitud' => 'Solicitud de prueba',
        ];

        $response = $this->actingAs($user)
            ->postJson(route('api.solicitudes.store'), $data);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'id',
                'nummat',
                'estado',
                'comentarios_solicitud'
            ]);

        $this->assertDatabaseHas('solicitudes', [
            'nummat' => '73655784',
            'estado' => Solicitud::ESTADO_ESPERA,
        ]);
    }

    /** @test */
    public function it_can_store_renovacion_solicitud()
    {
        $user = User::factory()->alumno()->create(['num_mat' => '73655784']);
        $file = UploadedFile::fake()->create('document.pdf');

        $data = [
            'codper' => '2025-2',
            'tipoSolicitudClassName' => Orfandad::class,
            'comentarios_solicitud' => 'Renovación de beca',
            'requisitos' => [
                $file
            ]
        ];

        $response = $this->actingAs($user)
            ->postJson(route('api.solicitudes.store_renovar'), $data);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'id',
                'nummat',
                'estado',
                'comentarios_solicitud',
                'tags'
            ]);

        $this->assertDatabaseHas('solicitudes', [
            'nummat' => '73655784',
            'estado' => Solicitud::ESTADO_EN_TRAMITE,
        ]);

        Storage::disk('local')->assertExists("requisitos/" . $file->hashName());
    }

    /** @test */
    public function it_can_update_solicitud()
    {
        $user = User::factory()->alumno()->create(['num_mat' => 'A12345']);
        $solicitud = Solicitud::factory()->create([
            'nummat' => 'A12345',
            'estado' => Solicitud::ESTADO_OBSERVADO
        ]);
        $requisito = Requisito::factory()->create([
            'solicitud_id' => $solicitud->id,
            'estado' => Requisito::ESTADO_OBSERVADO
        ]);

        $file = UploadedFile::fake()->create('documento.pdf');

        $data = [
            'requisitos' => [
                [
                    'id' => $requisito->id,
                    'value' => $file
                ]
            ]
        ];

        $response = $this->actingAs($user)
            ->putJson(route('api.solicitudes.update', $solicitud), $data);

        $response->assertStatus(200);

        $this->assertDatabaseHas('requisitos', [
            'id' => $requisito->id,
            'estado' => Requisito::ESTADO_POR_VALIDAR
        ]);
    }

    /** @test */
    public function it_can_update_solicitud_estado()
    {
        $admin = User::factory()->admin()->create();
        $solicitud = Solicitud::factory()
            ->create([
                'estado' => Solicitud::ESTADO_EN_TRAMITE,
                'finalizado_at' => null,
                'nummat' => '73655784' // send mail_inst
            ]);

        $data = [
            'estado' => Solicitud::ESTADO_APROBADO,
            'observacion' => 'Solicitud aprobada'
        ];

        $response = $this->actingAs($admin)
            ->putJson(route('api.solicitudes.update_estado', $solicitud), $data);

        $response->assertStatus(200);

        $this->assertDatabaseHas('solicitudes', [
            'id' => $solicitud->id,
            'estado' => Solicitud::ESTADO_APROBADO,
            'finalizado_at' => now()
        ]);

        $this->assertDatabaseHas('observaciones', [
            'tipo' => Observacion::TIPO_SOLICITUD_APROBADA,
            'solicitud_id' => $solicitud->id
        ]);
    }

    /** @test */
    public function it_can_delete_solicitud()
    {
        $admin = User::factory()->admin()->create();
        $solicitud = Solicitud::factory()->create();

        $response = $this->actingAs($admin)
            ->deleteJson(route('api.solicitudes.destroy', $solicitud));

        $response->assertStatus(204);
        $this->assertSoftDeleted($solicitud);
    }

    /** @test */
    public function it_validates_requisito()
    {
        $controller = new \App\Http\Controllers\Api\SolicitudController();

        // This should not throw an exception
        $this->expectNotToPerformAssertions();

        $reflection = new \ReflectionMethod($controller, 'validateRequisito');
        $reflection->setAccessible(true);

        $file = UploadedFile::fake()->create('document.pdf');
        $reflection->invoke($controller, 'required|file|mimes:pdf|max:1024', 'App\\Classes\\Core\\TipoRequisito', $file);
    }
}
