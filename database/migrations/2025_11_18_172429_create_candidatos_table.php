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
        Schema::create('candidatos', function (Blueprint $table) {
            $table->id();
            $table->char('nummat', 12);
            $table->char('codalu', 10);
            $table->string('alumno');
            $table->char('cod_esc', 2);
            $table->char('cod_beca', 4);
            $table->char('cod_motivo', 4);
            $table->char('codper', 8);
            $table->timestamps();

            $table->unique(['nummat', 'codper']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('candidatos');
    }
};
