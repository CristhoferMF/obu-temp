<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('solicitudes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('solicitante_id')->constrained('users')->cascadeOnDelete();
            $table->dateTime('iniciado_at');
            $table->dateTime('finalizado_at')->nullable();
            $table->text('comentarios_solicitud')->nullable();
            $table->char('cod_motivo', 4);
            $table->string('tipo_solicitud')->comment('App\Models\TipoSolicitud');
            $table->json('tags')->nullable();
            $table->integer('estado')->comment('0 = pendiente, 1 = aprobado, 2 = observado, 3 = rechazado');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('solicitudes');
    }
};
