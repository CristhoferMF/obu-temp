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
        Schema::create('ficha_ingresante_parientes', function (Blueprint $table) {
            $table->id();
            $table->foreignUuid('ficha_ingresante_id')->constrained('ficha_ingresantes')->onDelete('cascade');
            $table->string('ap');
            $table->string('am');
            $table->string('nombres');
            $table->date('fec_nac');
            $table->string('tipo_parentesco');
            $table->string('cod_est_civ');
            $table->string('ocupacion')->nullable();
            $table->string('centro_ocupacion')->nullable();
            $table->string('dir_ocupacion')->nullable();
            $table->string('celular');
            $table->boolean('is_paga_pension')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ficha_ingresante_parientes');
    }
};
