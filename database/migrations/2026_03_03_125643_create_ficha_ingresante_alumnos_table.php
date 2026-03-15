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
        Schema::create('ficha_ingresante_alumnos', function (Blueprint $table) {
            $table->id();
            $table->foreignUuid('ficha_ingresante_id')->constrained('ficha_ingresantes')->onDelete('cascade');
            $table->string('cod_est_civ', 2);
            $table->string('sexo', 1);
            $table->string('cel');
            $table->string('tel')->nullable();
            $table->string('mail_pers');
            $table->string('ubigeo_dom');
            $table->string('dir_dom');
            $table->boolean('is_alt_ubigeo')->default(false);
            $table->string('ubigeo_alt')->nullable();
            $table->string('dir_alt')->nullable();
            $table->string('cod_inst_proc', 2);
            $table->string('inst_proc');
            $table->boolean('has_trabajo');
            $table->string('dir_trabajo')->nullable();
            $table->boolean('if_aporta_pension');
            $table->string('cod_seg_med', 2);
            $table->string('cod_sang', 2);
            $table->boolean('if_discapacidad');
            $table->boolean('if_enfermedad');
            $table->boolean('if_hermanos');
            $table->string(column: 'hermanos_comentario')->nullable();
            $table->text('comentarios')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ficha_ingresante_alumnos');
    }
};
