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
        Schema::create('inscripcion_actividad_extras', function (Blueprint $table) {
            $table->id();

            $table->integer('m_curso_act_ext_id');
            $table->string('nummat');
            $table->string('alumno')->nullable();
            $table->string('codper');

            $table->unique(['m_curso_act_ext_id', 'nummat', 'codper'], 'ins_act_ext_m_curso_act_ext_id_nummat_codper_unique');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('inscripcion_actividad_extras', function (Blueprint $table) {
            $table->dropUnique('ins_act_ext_m_curso_act_ext_id_nummat_codper_unique');
        });
        Schema::dropIfExists('inscripcion_actividad_extras');
    }
};
