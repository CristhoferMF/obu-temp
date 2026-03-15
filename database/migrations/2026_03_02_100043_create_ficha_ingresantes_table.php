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
        Schema::create('ficha_ingresantes', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('nummat');
            $table->dateTime(column: 'notified_at')->nullable();
            $table->dateTime('completed_at')->nullable();
            $table->string('codper', 10);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ficha_ingresantes');
    }
};
