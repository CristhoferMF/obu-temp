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
        Schema::table('solicitudes', function (Blueprint $table) {
            $table->string('nummat', 12)->after('id')->nullable();
            $table->index('nummat');
            $table->dropConstrainedForeignId('solicitante_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('solicitudes', function (Blueprint $table) {
            $table->dropColumn('nummat');
            $table->integer('solicitante_id')->after('id')->nullable();
            $table->index('solicitante_id');
        });
    }
};
