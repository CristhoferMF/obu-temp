<?php

namespace App\Providers;

use App\Guards\JwtFcctpAuthGuard;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\ServiceProvider;
use Illuminate\Foundation\Application;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Auth::extend('jwt-fcctpauth', function (Application $app, string $name, array $config) {
            return new JwtFcctpAuthGuard(
                $app->make('request')
            );
        });
    }
}
