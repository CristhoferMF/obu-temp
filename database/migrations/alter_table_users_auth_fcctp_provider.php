<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {

    public function up()
    {
        Schema::table('users', function (Blueprint $table) {
            $hasProviderColumn = Schema::hasColumn('users', 'provider');
            if (!$hasProviderColumn) {
                $table->string('provider')->nullable()->after('email');
            }
            $hasProviderIdColumn = Schema::hasColumn('users', 'provider_id');
            if (!$hasProviderIdColumn) {
                $table->string('provider_id')->nullable()->after('provider');
            }
            $hasProviderAccessTokenColumn = Schema::hasColumn('users', 'provider_access_token');
            if (!$hasProviderAccessTokenColumn) {
                $table->string('provider_access_token')->nullable()->after('provider_id');
            }
            $table->after("id", function (Blueprint $table) {
                if (false === Schema::hasColumn('users', 'first_name')) {
                    $table->string('first_name')->nullable();
                }
                if (false === Schema::hasColumn('users', 'last_name')) {
                    $table->string('last_name')->nullable();
                }
                if (false === Schema::hasColumn('users', 'num_mat')) {
                    $table->string('num_mat')->nullable();
                }
                if (false === Schema::hasColumn('users', 'identity')) {
                    $table->string('identity')->nullable();
                }
                if (false === Schema::hasColumn('users', 'cod_alu')) {
                    $table->string('cod_alu')->nullable();
                }
            });
        });
    }

    public function down()
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'provider',
                'provider_id',
                'provider_access_token',
                'first_name',
                'last_name',
                'num_mat',
                'identity',
                'cod_alu'
            ]);
        });
    }
}
;
