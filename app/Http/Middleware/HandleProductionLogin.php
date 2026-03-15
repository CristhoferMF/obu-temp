<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

class HandleProductionLogin
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (false === app()->isProduction()) {
            return $next($request);
        }

        if (str_ends_with($request->headers->get('referer'), 'login') || $request->routeIs('login') || $request->path() === '/') {

            Auth::guard('web')->logout();

            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return Inertia::location(config('auth-fcctp-provider.app_url') . "/dashboard");
        }

        return $next($request);
    }
}
